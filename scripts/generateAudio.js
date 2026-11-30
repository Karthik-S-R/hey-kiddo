'use strict';

const fs = require('fs');
const path = require('path');
const { MsEdgeTTS, OUTPUT_FORMAT } = require('msedge-tts');
const { NEURAL_VOICES, SCENARIO_PROFILES } = require('../engine/scamEngine');

const AUDIO_ROOT = path.join(__dirname, '..', 'public', 'audio');

function escapeXml(text) {
  return String(text || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function synthesizeToBuffer(tts, text) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let settled = false;
    const { audioStream } = tts.toStream(escapeXml(text), { rate: '-4%' });

    const fail = (err) => {
      if (!settled) {
        settled = true;
        reject(err);
      }
    };

    audioStream.on('data', (chunk) => chunks.push(chunk));
    audioStream.once('error', fail);
    audioStream.once('end', () => {
      if (!settled) {
        settled = true;
        resolve(Buffer.concat(chunks));
      }
    });
    audioStream.once('close', () => {
      if (!settled) {
        settled = true;
        const buf = Buffer.concat(chunks);
        if (buf.length > 0) {
          resolve(buf);
        } else {
          reject(new Error('Audio stream closed before receiving MP3 bytes'));
        }
      }
    });
  });
}

async function generateAll() {
  const profiles = Object.values(SCENARIO_PROFILES);
  const languages = Object.keys(NEURAL_VOICES);
  let created = 0;
  let skipped = 0;
  let failed = 0;

  for (const lang of languages) {
    const voice = NEURAL_VOICES[lang];
    const langDir = path.join(AUDIO_ROOT, lang);
    fs.mkdirSync(langDir, { recursive: true });

    const pendingForLang = profiles.filter((profile) => {
      const audioId = profile.audioId || profile.id;
      const outPath = path.join(langDir, `${audioId}.mp3`);
      if (fs.existsSync(outPath) && fs.statSync(outPath).size > 2048) {
        skipped += 1;
        return false;
      }
      return Boolean(profile.spoken && profile.spoken[lang]);
    });

    if (pendingForLang.length === 0) {
      console.log(`[${lang}] All ${profiles.length} clips already exist, skipping.`);
      continue;
    }

    const tts = new MsEdgeTTS({ connectionTimeoutMs: 10000, synthesisTimeoutMs: 20000 });
    try {
      await tts.setMetadata(voice, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);

      for (const profile of pendingForLang) {
        const audioId = profile.audioId || profile.id;
        const outPath = path.join(langDir, `${audioId}.mp3`);
        const text = profile.spoken[lang];

        try {
          const buffer = await synthesizeToBuffer(tts, text);
          if (buffer.length <= 2048) {
            throw new Error(`Synthesized buffer too small (${buffer.length} bytes)`);
          }
          fs.writeFileSync(outPath, buffer);
          created += 1;
          console.log(`[${lang}] Saved ${audioId}.mp3 (${(buffer.length / 1024).toFixed(1)} KB)`);
        } catch (err) {
          failed += 1;
          console.error(`[${lang}] Failed ${audioId}.mp3: ${err.message}`);
        }
      }
    } finally {
      tts.close();
    }
  }

  console.log(`\nSummary: ${created} created, ${skipped} skipped, ${failed} failed.`);
  if (failed > 0) {
    process.exitCode = 1;
  }
}

generateAll().catch((err) => {
  console.error('Audio generation aborted:', err);
  process.exit(1);
});
