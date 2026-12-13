'use strict';

require('dotenv/config');

const fs = require('fs');
const os = require('os');
const path = require('path');
const crypto = require('crypto');
const express = require('express');
const QRCode = require('qrcode');
const { MsEdgeTTS, OUTPUT_FORMAT } = require('msedge-tts');
const { SarvamAIClient } = require('sarvamai');
const {
  SUPPORTED_LANGUAGES,
  NEURAL_VOICES,
  analyzeMessage,
  escapeHtml,
  getOptionalKeyConfig,
  normalizeLanguage,
  redactPII,
  sanitizeInput
} = require('./engine/scamEngine');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const OFFLINE_SHIELD_BADGE = 'Running in Local Offline Shield Mode (API Key Optional)';
const SARVAM_HYBRID_BADGE = 'Sarvam Live Voice + Offline Shield Ready';
const TTS_CACHE_LIMIT = 50;
const TTS_TIMEOUT_MS = 6000;
const ttsCache = new Map();

const SARVAM_V4_VOICES = {
  'en-IN': 'simran_en_companion',
  'hi-IN': 'roopa_hi_companion',
  'kn-IN': 'chaitra_kn_conversation',
  'ta-IN': 'gokul_ta_narration',
  'te-IN': 'kavitha_te_conversation',
  'ml-IN': 'simran_en_companion'
};

function getShieldStatusBadge() {
  const keys = getOptionalKeyConfig();
  return keys.hasSarvam ? SARVAM_HYBRID_BADGE : OFFLINE_SHIELD_BADGE;
}

async function synthesizeSarvamSpeech(text, langCode) {
  const keys = getOptionalKeyConfig();
  if (!keys.hasSarvam) {
    throw new Error('SARVAM_API_KEY not configured');
  }

  const client = new SarvamAIClient({ apiSubscriptionKey: keys.sarvamKey });
  const speaker = SARVAM_V4_VOICES[langCode] || SARVAM_V4_VOICES['en-IN'];
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TTS_TIMEOUT_MS);

  const callConvert = (requestBody) =>
    client.textToSpeech.convert(requestBody, {
      timeoutInSeconds: Math.ceil(TTS_TIMEOUT_MS / 1000),
      maxRetries: 0,
      abortSignal: controller.signal
    });

  try {
    let response;
    if (langCode === 'ml-IN') {
      // bulbul:v4-flash does not support ml-IN yet; route directly to bulbul:v3.
      response = await callConvert({
        text,
        language_code: 'ml-IN',
        speaker: 'kavitha',
        model: 'bulbul:v3',
        output_audio_codec: 'mp3',
        pace: 0.96,
        speech_sample_rate: 22050,
        enable_preprocessing: true
      });
    } else {
      try {
        response = await callConvert({
          text,
          language_code: langCode,
          speaker,
          model: 'bulbul:v4-flash',
          output_audio_codec: 'mp3',
          pace: 0.96,
          speech_sample_rate: 22050,
          enable_preprocessing: true
        });
      } catch (primaryErr) {
        if (primaryErr && primaryErr.statusCode === 400 && !controller.signal.aborted) {
          response = await callConvert({
            text,
            language_code: langCode,
            speaker: 'kavitha',
            model: 'bulbul:v3',
            output_audio_codec: 'mp3',
            pace: 0.96,
            speech_sample_rate: 22050,
            enable_preprocessing: true
          });
        } else {
          throw primaryErr;
        }
      }
    }

    const b64 = response && Array.isArray(response.audios) ? response.audios[0] : null;
    if (!b64 || typeof b64 !== 'string') {
      throw new Error('Sarvam TTS returned empty audio');
    }

    const buffer = Buffer.from(b64, 'base64');
    if (buffer.length < 100) {
      throw new Error('Sarvam TTS returned invalid audio buffer');
    }

    const isWav = buffer.slice(0, 4).toString('ascii') === 'RIFF';
    return {
      buffer,
      contentType: isWav ? 'audio/wav' : 'audio/mpeg',
      voiceEngine: 'sarvam-bulbul'
    };
  } finally {
    clearTimeout(timer);
  }
}

function escapeXml(text) {
  return String(text || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function synthesizeLiveSpeech(text, langCode) {
  const voice = NEURAL_VOICES[langCode] || NEURAL_VOICES['en-IN'];
  const tts = new MsEdgeTTS({
    connectionTimeoutMs: TTS_TIMEOUT_MS,
    synthesisTimeoutMs: TTS_TIMEOUT_MS
  });

  return new Promise((resolve, reject) => {
    let settled = false;
    const timer = setTimeout(() => {
      if (!settled) {
        settled = true;
        tts.close();
        reject(new Error('TTS synthesis timed out'));
      }
    }, TTS_TIMEOUT_MS);

    const finishError = (err) => {
      clearTimeout(timer);
      if (!settled) {
        settled = true;
        tts.close();
        reject(err);
      }
    };

    tts
      .setMetadata(voice, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3)
      .then(() => {
        if (settled) return;
        const chunks = [];
        const { audioStream } = tts.toStream(escapeXml(text), { rate: '-4%' });

        audioStream.on('data', (chunk) => chunks.push(chunk));
        audioStream.once('error', finishError);
        audioStream.once('end', () => {
          clearTimeout(timer);
          if (!settled) {
            settled = true;
            tts.close();
            const buffer = Buffer.concat(chunks);
            if (buffer.length > 0) {
              resolve(buffer);
            } else {
              reject(new Error('Empty audio buffer'));
            }
          }
        });
      })
      .catch(finishError);
  });
}

// Persistent + Serverless-Safe Store for Trusted Contact SOS alerts and feedback.
const MAX_ALERTS = 50;
const DATA_DIR = path.join(__dirname, 'data');
const ALERTS_FILE = path.join(DATA_DIR, 'alerts.json');
const sosAlerts = [];
const feedbackStats = {
  confirmedScam: 0,
  markedSafe: 0,
  falseAlarmCategories: {}
};
const sseClients = new Set();

function loadAlertStore() {
  try {
    if (!fs.existsSync(ALERTS_FILE)) return;
    const raw = fs.readFileSync(ALERTS_FILE, 'utf8');
    if (!raw) return;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed.alerts)) {
      sosAlerts.push(...parsed.alerts.slice(0, MAX_ALERTS));
    }
    if (parsed.feedbackStats && typeof parsed.feedbackStats === 'object') {
      feedbackStats.confirmedScam = Number(parsed.feedbackStats.confirmedScam) || 0;
      feedbackStats.markedSafe = Number(parsed.feedbackStats.markedSafe) || 0;
      if (
        parsed.feedbackStats.falseAlarmCategories &&
        typeof parsed.feedbackStats.falseAlarmCategories === 'object'
      ) {
        feedbackStats.falseAlarmCategories = { ...parsed.feedbackStats.falseAlarmCategories };
      }
    }
  } catch (err) {
    console.warn('[Store] Starting with fresh in-memory alerts:', err?.message || err);
  }
}

function saveAlertStore() {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(
      ALERTS_FILE,
      JSON.stringify({ alerts: sosAlerts, feedbackStats }, null, 2),
      'utf8'
    );
  } catch (_err) {
    // Graceful in-memory fallback on read-only serverless hosts (e.g., Vercel).
  }
}

function getLocalLanIpv4() {
  const interfaces = os.networkInterfaces();
  const candidates = [];
  for (const [name, list] of Object.entries(interfaces)) {
    if (!Array.isArray(list)) continue;
    if (/docker|veth|br-|wsl|vEthernet|virtual|vmware|vbox|loopback/i.test(name)) continue;
    for (const iface of list) {
      if (!iface || iface.family !== 'IPv4' || iface.internal) continue;
      const addr = iface.address;
      // Skip Docker/WSL 172.16.0.0 - 172.31.255.255 and VirtualBox 192.168.56.x subnets
      if (/^172\.(1[6-9]|2\d|3[01])\./.test(addr) || addr.startsWith('192.168.56.')) continue;
      const isPreferredLan = addr.startsWith('192.168.') || addr.startsWith('10.');
      const isWifi = /wi-?fi|wlan|en0/i.test(name);
      candidates.push({
        addr,
        priority: (isPreferredLan ? 0 : 2) + (isWifi ? 0 : 1)
      });
    }
  }
  candidates.sort((a, b) => a.priority - b.priority);
  return candidates[0]?.addr || null;
}

loadAlertStore();

app.disable('x-powered-by');
app.use(express.json({ limit: '100kb' }));

// Baseline security headers for the PWA and API.
app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

// Serve the installable PWA static assets from public/.
app.use(
  express.static(path.join(__dirname, 'public'), {
    extensions: ['html'],
    setHeaders: (res, filePath) => {
      if (filePath.endsWith('sw.js')) {
        res.setHeader('Cache-Control', 'no-cache');
      }
    }
  })
);

function broadcastSosSnapshot(eventName = 'sos_update') {
  const payload = JSON.stringify({
    alerts: sosAlerts,
    activeCount: sosAlerts.filter((item) => item.status === 'active').length,
    feedbackStats,
    updatedAt: new Date().toISOString()
  });

  for (const client of sseClients) {
    try {
      client.write(`event: ${eventName}\n`);
      client.write(`data: ${payload}\n\n`);
    } catch (_err) {
      sseClients.delete(client);
    }
  }
}

function createSosAlert({
  scamCategory,
  riskLevel,
  riskLabel,
  transcript,
  language,
  contactName,
  contactRelation,
  contactPhone,
  source,
  piiRedacted = false
}) {
  const rawTranscript = sanitizeInput(transcript, 1500) || 'Suspicious call or message detected';
  const { redactedText: cleanTranscript, piiRedacted: serverRedacted } = redactPII(rawTranscript);
  const cleanCategory = sanitizeInput(scamCategory, 160) || 'Urgent Scam Warning';
  const cleanContactName = sanitizeInput(contactName, 80) || 'Family Guardian';
  const cleanRelation = sanitizeInput(contactRelation, 60) || 'Child';
  const cleanPhone = sanitizeInput(contactPhone, 30) || '+91 98765 43210';
  const cleanSource = sanitizeInput(source, 40) || 'voice';
  const normalizedRisk =
    riskLevel === 'CRITICAL'
      ? 'CRITICAL'
      : riskLevel === 'UNCERTAIN'
        ? 'UNCERTAIN'
        : 'HIGH';

  const alert = {
    id: crypto.randomUUID(),
    status: 'active',
    riskLevel: normalizedRisk,
    riskLabel: sanitizeInput(riskLabel, 120) || (normalizedRisk === 'UNCERTAIN' ? 'Quiet Check-In' : 'High Risk'),
    scamCategory: cleanCategory,
    safeScamCategoryHtml: escapeHtml(cleanCategory),
    transcript: cleanTranscript,
    safeTranscriptHtml: escapeHtml(cleanTranscript),
    piiRedacted: Boolean(piiRedacted || serverRedacted),
    language: normalizeLanguage(language),
    contactName: cleanContactName,
    contactRelation: cleanRelation,
    contactPhone: cleanPhone,
    source: cleanSource,
    createdAt: new Date().toISOString(),
    resolvedAt: null,
    feedback: null,
    feedbackAt: null
  };

  sosAlerts.unshift(alert);
  if (sosAlerts.length > MAX_ALERTS) {
    sosAlerts.length = MAX_ALERTS;
  }

  saveAlertStore();
  broadcastSosSnapshot('sos_alert');
  return alert;
}

/**
 * Health check confirming zero-key Local Offline Shield readiness.
 */
app.get('/api/health', (_req, res) => {
  const keys = getOptionalKeyConfig();
  const statusBadge = getShieldStatusBadge();
  res.json({
    ok: true,
    app: 'Hey Kiddo',
    statusBadge,
    mode: statusBadge,
    apiKeyConfigured: keys.anyConfigured,
    sarvamConfigured: keys.hasSarvam,
    languages: Object.keys(SUPPORTED_LANGUAGES),
    activeAlerts: sosAlerts.filter((item) => item.status === 'active').length,
    timestamp: new Date().toISOString()
  });
});

/**
 * Analyzes spoken words, scanned screen notes, or pasted/card SMS text.
 * Automatically triggers a Trusted Contact SOS alert for High or Critical risks.
 */
app.post('/api/analyze', async (req, res) => {
  try {
    const body = req.body && typeof req.body === 'object' ? req.body : {};
    const rawText = sanitizeInput(body.text || '', 1500);
    const { redactedText, piiRedacted: inputPiiRedacted } = redactPII(rawText);
    const scenarioId = sanitizeInput(body.scenarioId || '', 60) || null;
    const cardId = sanitizeInput(body.cardId || '', 60) || null;
    const language = normalizeLanguage(body.language || body.lang);
    const source = sanitizeInput(body.source || 'voice', 40) || 'voice';
    const history = Array.isArray(body.history) ? body.history.slice(-5) : [];
    const skipSos = Boolean(body.skipSos);
    const clientPiiRedacted = Boolean(body.piiRedacted);

      if (!redactedText && !scenarioId) {
        return res.status(400).json({
          ok: false,
          message: 'Please speak or select a message for Hey Kiddo to check.'
        });
      }

      const analysis = await analyzeMessage({
        text: redactedText,
        language,
        scenarioId,
        cardId,
        source,
        history
      });

      const combinedPiiRedacted = Boolean(
        clientPiiRedacted || inputPiiRedacted || analysis.piiRedacted
      );
      analysis.piiRedacted = combinedPiiRedacted;

      let triggeredAlert = null;
      if (analysis.triggerSos && !skipSos) {
        triggeredAlert = createSosAlert({
          scamCategory: analysis.categoryLabel,
          riskLevel: analysis.riskLevel,
          riskLabel: analysis.riskLabel,
          transcript: redactedText || analysis.categoryLabel,
          language,
          contactName: body.contactName,
          contactRelation: body.contactRelation,
          contactPhone: body.contactPhone,
        source,
          piiRedacted: combinedPiiRedacted
        });
      }

      return res.json({
        ok: true,
        statusBadge: getShieldStatusBadge(),
        engineUsed: analysis.engineUsed || 'local-offline',
        piiRedacted: combinedPiiRedacted,
        analysis,
        phoneticSpeech: analysis.phoneticSpeech,
        sosTriggered: Boolean(triggeredAlert),
        alert: triggeredAlert
      });
    } catch (_err) {
      return res.status(500).json({
        ok: false,
        message: 'Hey Kiddo could not finish checking that right now. Please try once more.'
      });
    }
  });

/**
 * 4-tier self-healing neural TTS endpoint:
 * Tier 2 Sarvam bulbul:v4-flash -> Tier 3 msedge-tts fallback -> Tier 4 browser fallback.
 */
app.post('/api/tts', async (req, res) => {
  const body = req.body && typeof req.body === 'object' ? req.body : {};
  const text = sanitizeInput(body.text || '', 800);
  const langCode = normalizeLanguage(body.lang || body.language);

  if (!text) {
    return res.status(400).json({
      ok: false,
      message: 'Please provide text for speech playback.'
    });
  }

  const keys = getOptionalKeyConfig();
  const cacheKey = `${keys.hasSarvam ? 'sarvam' : 'msedge'}::${langCode}::${text}`;
  if (ttsCache.has(cacheKey)) {
    const cached = ttsCache.get(cacheKey);
    ttsCache.delete(cacheKey);
    ttsCache.set(cacheKey, cached);
    res.setHeader('Content-Type', cached.contentType);
    res.setHeader('X-Voice-Engine', cached.voiceEngine);
    res.setHeader('Cache-Control', 'public, max-age=3600');
    return res.send(cached.buffer);
  }

  // Tier 2: Sarvam AI TTS (bulbul:v4-flash) when SARVAM_API_KEY is configured
  if (keys.hasSarvam) {
    try {
      const result = await synthesizeSarvamSpeech(text, langCode);
      if (ttsCache.size >= TTS_CACHE_LIMIT) {
        const oldestKey = ttsCache.keys().next().value;
        ttsCache.delete(oldestKey);
      }
      ttsCache.set(cacheKey, result);
      res.setHeader('Content-Type', result.contentType);
      res.setHeader('X-Voice-Engine', result.voiceEngine);
      res.setHeader('Cache-Control', 'public, max-age=3600');
      return res.send(result.buffer);
    } catch (sarvamErr) {
      console.error(
        `[TTS] Sarvam bulbul fallback to msedge-tts (${langCode}):`,
        sarvamErr?.message || sarvamErr
      );
    }
  }

  // Tier 3: Zero-key automatic msedge-tts fallback
  try {
    const audioBuffer = await synthesizeLiveSpeech(text, langCode);
    const result = {
      buffer: audioBuffer,
      contentType: 'audio/mpeg',
      voiceEngine: 'msedge-fallback'
    };
    if (ttsCache.size >= TTS_CACHE_LIMIT) {
      const oldestKey = ttsCache.keys().next().value;
      ttsCache.delete(oldestKey);
    }
    ttsCache.set(cacheKey, result);
    res.setHeader('Content-Type', result.contentType);
    res.setHeader('X-Voice-Engine', result.voiceEngine);
    res.setHeader('Cache-Control', 'public, max-age=3600');
    return res.send(result.buffer);
  } catch (edgeErr) {
    console.error('[TTS] msedge-tts fallback failed:', edgeErr?.message || edgeErr);
    return res.status(503).json({
      ok: false,
      message: 'Live neural speech is unavailable right now.'
    });
  }
});

/**
 * Returns an offline-generated PNG QR code data URL for pairing a Guardian's phone.
 */
app.get('/api/qr', async (req, res) => {
  try {
    const view = req.query.view === 'elder' ? 'elder' : 'guardian';
    const rawHost = String(req.headers['x-forwarded-host'] || req.headers.host || `localhost:${PORT}`);
    const [hostnamePart, portPart] = rawHost.split(':');
    const isLocalHost = hostnamePart === 'localhost' || hostnamePart === '127.0.0.1';

    let targetUrl;
    if (isLocalHost) {
      const lanIp = getLocalLanIpv4();
      if (lanIp) {
        targetUrl = `http://${lanIp}${portPart ? `:${portPart}` : ''}/?view=${view}`;
      } else {
        const fallbackBase = String(process.env.PUBLIC_URL || 'https://hey-kiddo-demo.vercel.app').replace(/\/+$/, '');
        targetUrl = `${fallbackBase}/?view=${view}`;
      }
    } else {
      targetUrl = `https://${rawHost}/?view=${view}`;
    }

    const dataUrl = await QRCode.toDataURL(targetUrl, {
      width: 220,
      margin: 2,
      color: { dark: '#14532D', light: '#FFFFFF' }
    });

    res.setHeader('Cache-Control', 'no-store');
    return res.json({
      ok: true,
      view,
      url: targetUrl,
      isLanRedirect: isLocalHost && !targetUrl.includes('localhost') && !targetUrl.includes('127.0.0.1'),
      dataUrl
    });
  } catch (err) {
    return res.status(500).json({
      ok: false,
      message: 'Could not generate pairing QR code right now.'
    });
  }
});

/**
 * Returns the current list of Trusted Contact SOS alerts and feedback flywheel stats.
 */
app.get('/api/sos', (_req, res) => {
  res.json({
    ok: true,
    alerts: sosAlerts,
    activeCount: sosAlerts.filter((item) => item.status === 'active').length,
    feedbackStats
  });
});

/**
 * Server-Sent Events stream for instant Trusted Contact Dashboard updates.
 */
app.get('/api/sos/stream', (req, res) => {
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');
  res.flushHeaders?.();

  sseClients.add(res);
  broadcastSosSnapshot('sos_init');

  const keepAlive = setInterval(() => {
    try {
      res.write(': keepalive\n\n');
    } catch (_err) {
      clearInterval(keepAlive);
      sseClients.delete(res);
    }
  }, 25000);

  req.on('close', () => {
    clearInterval(keepAlive);
    sseClients.delete(res);
  });
});

/**
 * Allows creating an explicit SOS alert from the elder interface.
 */
app.post('/api/sos', (req, res) => {
  const body = req.body && typeof req.body === 'object' ? req.body : {};
  const requestedRisk =
    body.riskLevel === 'CRITICAL'
      ? 'CRITICAL'
      : body.riskLevel === 'UNCERTAIN'
        ? 'UNCERTAIN'
        : 'HIGH';
  const alert = createSosAlert({
    scamCategory: body.scamCategory || 'Elder Requested Immediate Family Help',
    riskLevel: requestedRisk,
    riskLabel:
      body.riskLabel ||
      (requestedRisk === 'UNCERTAIN' ? 'Quiet Check-In Requested' : 'Immediate Check-In Requested'),
    transcript: body.transcript || 'Elder tapped the quick help button.',
    language: body.language || 'en-IN',
    contactName: body.contactName,
    contactRelation: body.contactRelation,
    contactPhone: body.contactPhone,
    source: body.source || 'manual',
    piiRedacted: Boolean(body.piiRedacted)
  });

  res.status(201).json({
    ok: true,
    alert
  });
});

/**
 * Marks a specific SOS alert as resolved after the Trusted Contact calls back.
 */
app.post('/api/sos/:id/resolve', (req, res) => {
  const targetId = sanitizeInput(req.params.id || '', 80);
  const found = sosAlerts.find((item) => item.id === targetId);
  if (!found) {
    return res.status(404).json({ ok: false, message: 'Alert not found.' });
  }

  found.status = 'resolved';
  found.resolvedAt = new Date().toISOString();
  saveAlertStore();
  broadcastSosSnapshot('sos_resolved');

  return res.json({ ok: true, alert: found, feedbackStats });
});

/**
 * Records Guardian feedback flywheel verdict ("confirmed_scam" | "marked_safe").
 */
app.post('/api/sos/:id/feedback', (req, res) => {
  const targetId = sanitizeInput(req.params.id || '', 80);
  const found = sosAlerts.find((item) => item.id === targetId);
  if (!found) {
    return res.status(404).json({ ok: false, message: 'Alert not found.' });
  }

  const body = req.body && typeof req.body === 'object' ? req.body : {};
  const verdict = body.verdict === 'confirmed_scam' || body.verdict === 'marked_safe' ? body.verdict : null;
  if (!verdict) {
    return res.status(400).json({ ok: false, message: 'Please provide verdict: confirmed_scam or marked_safe.' });
  }

  // Adjust counts cleanly if Guardian updates a previous verdict on the same alert.
  if (found.feedback === 'confirmed_scam' && verdict !== 'confirmed_scam') {
    feedbackStats.confirmedScam = Math.max(0, feedbackStats.confirmedScam - 1);
  } else if (found.feedback === 'marked_safe' && verdict !== 'marked_safe') {
    feedbackStats.markedSafe = Math.max(0, feedbackStats.markedSafe - 1);
  }

  if (found.feedback !== verdict) {
    if (verdict === 'confirmed_scam') {
      feedbackStats.confirmedScam += 1;
    } else {
      feedbackStats.markedSafe += 1;
      const catKey = found.scamCategory || 'General';
      feedbackStats.falseAlarmCategories[catKey] =
        (feedbackStats.falseAlarmCategories[catKey] || 0) + 1;
    }
  }

  found.feedback = verdict;
  found.feedbackAt = new Date().toISOString();
  if (verdict === 'marked_safe' && found.status === 'active') {
    found.status = 'resolved';
    found.resolvedAt = found.feedbackAt;
  }

  saveAlertStore();
  broadcastSosSnapshot('sos_feedback');

  return res.json({
    ok: true,
    alert: found,
    feedbackStats
  });
});

/**
 * Clears alerts (all alerts, or only resolved alerts when ?scope=resolved).
 */
app.delete('/api/sos', (req, res) => {
  const scope = sanitizeInput(String(req.query.scope || 'all'), 20);
  if (scope === 'resolved') {
    for (let i = sosAlerts.length - 1; i >= 0; i -= 1) {
      if (sosAlerts[i].status === 'resolved') {
        sosAlerts.splice(i, 1);
      }
    }
  } else {
    sosAlerts.length = 0;
  }

  saveAlertStore();
  broadcastSosSnapshot('sos_cleared');
  res.json({ ok: true, remaining: sosAlerts.length, feedbackStats });
});

// Fallback to index.html for clean PWA navigation.
app.get('*', (_req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Hey Kiddo listening on http://localhost:${PORT}`);
  console.log(getShieldStatusBadge());
});
