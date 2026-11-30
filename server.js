'use strict';

const path = require('path');
const crypto = require('crypto');
const express = require('express');
const {
  SUPPORTED_LANGUAGES,
  analyzeMessage,
  escapeHtml,
  getOptionalKeyConfig,
  normalizeLanguage,
  sanitizeInput
} = require('./engine/scamEngine');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const OFFLINE_SHIELD_BADGE = 'Running in Local Offline Shield Mode (API Key Optional)';

// In-memory store for real-time Trusted Contact SOS alerts (capped for safety).
const MAX_ALERTS = 50;
const sosAlerts = [];
const sseClients = new Set();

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
  source
}) {
  const cleanTranscript = sanitizeInput(transcript, 1500) || 'Suspicious call or message detected';
  const cleanCategory = sanitizeInput(scamCategory, 160) || 'Urgent Scam Warning';
  const cleanContactName = sanitizeInput(contactName, 80) || 'Family Guardian';
  const cleanRelation = sanitizeInput(contactRelation, 60) || 'Child';
  const cleanPhone = sanitizeInput(contactPhone, 30) || '+91 98765 43210';
  const cleanSource = sanitizeInput(source, 40) || 'voice';

  const alert = {
    id: crypto.randomUUID(),
    status: 'active',
    riskLevel: riskLevel === 'CRITICAL' ? 'CRITICAL' : 'HIGH',
    riskLabel: sanitizeInput(riskLabel, 120) || 'High Risk',
    scamCategory: cleanCategory,
    safeScamCategoryHtml: escapeHtml(cleanCategory),
    transcript: cleanTranscript,
    safeTranscriptHtml: escapeHtml(cleanTranscript),
    language: normalizeLanguage(language),
    contactName: cleanContactName,
    contactRelation: cleanRelation,
    contactPhone: cleanPhone,
    source: cleanSource,
    createdAt: new Date().toISOString(),
    resolvedAt: null
  };

  sosAlerts.unshift(alert);
  if (sosAlerts.length > MAX_ALERTS) {
    sosAlerts.length = MAX_ALERTS;
  }

  broadcastSosSnapshot('sos_alert');
  return alert;
}

/**
 * Health check confirming zero-key Local Offline Shield readiness.
 */
app.get('/api/health', (_req, res) => {
  const keys = getOptionalKeyConfig();
  res.json({
    ok: true,
    app: 'Hey Kiddo',
    statusBadge: OFFLINE_SHIELD_BADGE,
    mode: keys.anyConfigured
      ? 'Local Offline Shield Active (Optional Key Ready)'
      : OFFLINE_SHIELD_BADGE,
    apiKeyConfigured: keys.anyConfigured,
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
    const text = sanitizeInput(body.text || '', 1500);
    const scenarioId = sanitizeInput(body.scenarioId || '', 60) || null;
    const language = normalizeLanguage(body.language);
    const source = sanitizeInput(body.source || 'voice', 40) || 'voice';

    if (!text && !scenarioId) {
      return res.status(400).json({
        ok: false,
        message: 'Please speak or select a message for Hey Kiddo to check.'
      });
    }

    const analysis = await analyzeMessage({
      text,
      language,
      scenarioId,
      source
    });

    let triggeredAlert = null;
    if (analysis.triggerSos) {
      triggeredAlert = createSosAlert({
        scamCategory: analysis.categoryLabel,
        riskLevel: analysis.riskLevel,
        riskLabel: analysis.riskLabel,
        transcript: text || analysis.categoryLabel,
        language,
        contactName: body.contactName,
        contactRelation: body.contactRelation,
        contactPhone: body.contactPhone,
        source
      });
    }

    return res.json({
      ok: true,
      statusBadge: OFFLINE_SHIELD_BADGE,
      analysis,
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
 * Returns the current list of Trusted Contact SOS alerts.
 */
app.get('/api/sos', (_req, res) => {
  res.json({
    ok: true,
    alerts: sosAlerts,
    activeCount: sosAlerts.filter((item) => item.status === 'active').length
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
  const alert = createSosAlert({
    scamCategory: body.scamCategory || 'Elder Requested Immediate Family Help',
    riskLevel: body.riskLevel === 'CRITICAL' ? 'CRITICAL' : 'HIGH',
    riskLabel: body.riskLabel || 'Immediate Check-In Requested',
    transcript: body.transcript || 'Elder tapped the quick help button.',
    language: body.language || 'en-IN',
    contactName: body.contactName,
    contactRelation: body.contactRelation,
    contactPhone: body.contactPhone,
    source: body.source || 'manual'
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
  broadcastSosSnapshot('sos_resolved');

  return res.json({ ok: true, alert: found });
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

  broadcastSosSnapshot('sos_cleared');
  res.json({ ok: true, remaining: sosAlerts.length });
});

// Fallback to index.html for clean PWA navigation.
app.get('*', (_req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Hey Kiddo listening on http://localhost:${PORT}`);
  console.log(OFFLINE_SHIELD_BADGE);
});
