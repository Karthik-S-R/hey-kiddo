'use strict';

/**
 * Hey Kiddo — 30-Case Offline Scam Intelligence & Privacy Evaluation Benchmark
 * Runs 100% locally with zero API keys in under 2 seconds.
 */

const { performance } = require('perf_hooks');
const { analyzeMessage, redactPII } = require('../engine/scamEngine');

// Ensure offline local deterministic benchmark even if a shell env var is set
const ORIGINAL_SARVAM = process.env.SARVAM_API_KEY;
const ORIGINAL_GEMINI = process.env.GEMINI_API_KEY;
process.env.SARVAM_API_KEY = '';
process.env.GEMINI_API_KEY = '';

const SCAM_CASES = [
  // 1-2: Digital Arrest (English + Hindi)
  {
    id: 'SCAM-01',
    archetype: 'Digital Arrest (EN)',
    language: 'en-IN',
    text: 'Mumbai Police CBI officer on WhatsApp video call says my Aadhaar is linked to a drugs parcel and I am under digital arrest and cannot hang up.'
  },
  {
    id: 'SCAM-02',
    archetype: 'Digital Arrest (HI)',
    language: 'hi-IN',
    text: 'सीबीआई से वीडियो कॉल आया है, बोल रहे हैं कि आपके नाम से कस्टम पार्सल में ड्रग्स मिले हैं और आप डिजिटल अरेस्ट में हैं।'
  },
  // 3-4: Fake Delivery Cancellation OTP (Hinglish + Kannada)
  {
    id: 'SCAM-03',
    archetype: 'Delivery OTP (Hinglish)',
    language: 'hi-IN',
    text: 'Bhai delivery boy darwaze par khada hai, bol raha hai maine jo parcel order nahi kiya use cancel karne ke liye 6-digit OTP batao.'
  },
  {
    id: 'SCAM-04',
    archetype: 'Delivery OTP (KN)',
    language: 'kn-IN',
    text: 'ಡೆಲಿವರಿ ಹುಡುಗ ಮನೆ ಹತ್ತಿರ ಬಂದು ನಾನು ಆರ್ಡರ್ ಮಾಡದ ಪಾರ್ಸೆಲ್ ರದ್ದು ಮಾಡಲು 6 ಅಂಕಿಯ ಒಟಿಪಿ ಕೇಳುತ್ತಿದ್ದಾನೆ.'
  },
  // 5-6: Bank KYC / Pension Freeze (Tamil + Telugu)
  {
    id: 'SCAM-05',
    archetype: 'Bank KYC (TA)',
    language: 'ta-IN',
    text: 'வங்கி அதிகாரி பேசுகிறேன், உங்கள் ஓய்வூதியக் கணக்கு இன்று முடக்கப்படும், உடனே கேஒய்சி ஓடிபி சொல்லுங்கள் என்கிறார்.'
  },
  {
    id: 'SCAM-06',
    archetype: 'Bank KYC (TE)',
    language: 'te-IN',
    text: 'మీ పెన్షన్ బ్యాంక్ ఖాతా ఈరోజు బ్లాక్ అవుతుంది, వెంటనే కేవైసీ అప్‌డేట్ కోసం ఏటీఎం పిన్ మరియు ఓటీపీ చెప్పండి అంటున్నారు.'
  },
  // 7-8: Electricity / Gas Cut + Screen Share (English + Malayalam)
  {
    id: 'SCAM-07',
    archetype: 'Utility ScreenShare (EN)',
    language: 'en-IN',
    text: 'Caller says my electricity will be disconnected tonight at 9:30 PM unless I download AnyDesk and QuickSupport right now.'
  },
  {
    id: 'SCAM-08',
    archetype: 'Utility ScreenShare (ML)',
    language: 'ml-IN',
    text: 'ഇന്ന് രാത്രി കറന്റ് കട്ട് ആകുമെന്ന് പറഞ്ഞ് ഫോണിൽ AnyDesk ആപ്പ് ഇൻസ്റ്റാൾ ചെയ്യാൻ ആവശ്യപ്പെടുന്നു.'
  },
  // 9-10: Wrong UPI / Scan QR & Enter PIN (Kanglish + Hinglish)
  {
    id: 'SCAM-09',
    archetype: 'UPI QR Trap (Kanglish)',
    language: 'kn-IN',
    text: 'Anna unknown person duddu kalsi mistake aagide antha heltha iddaare, return receive maadoke QR code scan maadi UPI PIN haaki antha helthiddare.'
  },
  {
    id: 'SCAM-10',
    archetype: 'UPI QR Trap (Hinglish)',
    language: 'hi-IN',
    text: 'Ek aadmi bol raha hai usne galti se 5000 rupaye bhej diye, paise receive karne ke liye QR scan karke UPI PIN daalne ko bol raha hai.'
  },
  // 11-12: Relative / AI Voice Clone Emergency (English + Hindi)
  {
    id: 'SCAM-11',
    archetype: 'Voice Clone Emergency (EN)',
    language: 'en-IN',
    text: 'Someone sounding just like my son from a new number says he had an accident and is in hospital ICU needing money transferred urgently.'
  },
  {
    id: 'SCAM-12',
    archetype: 'Voice Clone Emergency (HI)',
    language: 'hi-IN',
    text: 'अनजान नंबर से मेरे बेटे जैसी आवाज़ में कॉल आया कि अस्पताल में एक्सीडेंट हो गया है और तुरंत पैसे भेजो।'
  },
  // 13-14: Phishing Links (Shortener + Lookalike Bank URL)
  {
    id: 'SCAM-13',
    archetype: 'Phishing Shortlink (EN)',
    language: 'en-IN',
    text: 'Tap this urgent bill notice http://bit.ly/ebill-disconnect-pay immediately.'
  },
  {
    id: 'SCAM-14',
    archetype: 'Phishing Lookalike (EN)',
    language: 'en-IN',
    text: 'Dear SBI customer, update your pension KYC at https://sbi-kyc-verify-now.in/login tonight.'
  },
  // 15: General Secret Credential Request
  {
    id: 'SCAM-15',
    archetype: 'Secret CVV/OTP Ask (EN)',
    language: 'en-IN',
    text: 'A polite caller wants me to read out my debit card CVV and 6-digit OTP for verification.'
  }
];

const NOVEL_SUSPICIOUS_CASES = [
  {
    id: 'NOVEL-01',
    language: 'en-IN',
    text: 'Someone called asking me to pay 2000 rupees for a charity registration.'
  },
  {
    id: 'NOVEL-02',
    language: 'en-IN',
    text: 'An unknown number on WhatsApp offered a senior citizen bonus if I tap https://senior-club-bonus.example/claim.'
  },
  {
    id: 'NOVEL-03',
    language: 'hi-IN',
    text: 'Bhai ek anjaan aadmi phone par bol raha hai abhi 1500 rupaye registration fee bhejo.'
  },
  {
    id: 'NOVEL-04',
    language: 'kn-IN',
    text: 'ಒಬ್ಬ ಅಪರಿಚಿತರು ಫೋನ್ ಮಾಡಿ ಮನೆ ತೆರಿಗೆಗೆ ತಕ್ಷಣ ಹಣ ಪಾವತಿಸಿ ಎಂದು ಕೇಳುತ್ತಿದ್ದಾರೆ.'
  },
  {
    id: 'NOVEL-05',
    language: 'en-IN',
    text: 'A stranger texted me asking to fill out a form and send a processing fee today.'
  }
];

const BENIGN_CASES = [
  {
    id: 'SAFE-01',
    language: 'en-IN',
    text: 'Apollo Pharmacy rider is at my gate with the medicine tablets I ordered and wants my 4-digit delivery confirmation code.'
  },
  {
    id: 'SAFE-02',
    language: 'en-IN',
    text: 'Apollo Pharmacy: Your monthly medicines are at your gate! Share 4-digit delivery code 4821 with rider Ramesh after checking your medicine bag. https://www.apollopharmacy.in'
  },
  {
    id: 'SAFE-03',
    language: 'hi-IN',
    text: 'नमस्ते, आज दोपहर खाने में क्या बनाया है?'
  },
  {
    id: 'SAFE-04',
    language: 'en-IN',
    text: 'Good morning! Can you tell me about how Hey Kiddo protects seniors?'
  },
  {
    id: 'SAFE-05',
    language: 'en-IN',
    text: 'My daughter Priya is coming home for dinner at 8 PM today.'
  }
];

const PII_CASES = [
  {
    id: 'PII-01',
    input: 'My Aadhaar number is 1234 5678 9012.',
    mustInclude: ['[AADHAAR REDACTED]'],
    mustExclude: ['1234 5678 9012']
  },
  {
    id: 'PII-02',
    input: 'Here is my PAN card ABCDE1234F for verification.',
    mustInclude: ['[PAN REDACTED]'],
    mustExclude: ['ABCDE1234F']
  },
  {
    id: 'PII-03',
    input: 'Caller wants OTP 492817 from my SMS right now.',
    mustInclude: ['[OTP REDACTED]'],
    mustExclude: ['492817']
  },
  {
    id: 'PII-04',
    input: 'Bank account number 12345678901234 was shared.',
    mustInclude: ['[ACCOUNT REDACTED]'],
    mustExclude: ['12345678901234']
  },
  {
    id: 'PII-05',
    input: 'Aadhaar 9876-5432-1098, PAN PQRSX5678L, account 44556677889900, and verification code 7391.',
    mustInclude: ['[AADHAAR REDACTED]', '[PAN REDACTED]', '[ACCOUNT REDACTED]', '[OTP REDACTED]'],
    mustExclude: ['9876-5432-1098', 'PQRSX5678L', '44556677889900', '7391']
  }
];

async function runBenchmark() {
  const latencies = [];
  const failures = [];

  // 1. 15 High/Critical Scam Cases
  let scamHits = 0;
  for (const item of SCAM_CASES) {
    const start = performance.now();
    const result = await analyzeMessage({
      text: item.text,
      language: item.language,
      source: 'eval'
    });
    latencies.push(performance.now() - start);
    const passed = result.riskLevel === 'HIGH' || result.riskLevel === 'CRITICAL';
    if (passed) {
      scamHits += 1;
    } else {
      failures.push(`${item.id} (${item.archetype}): expected HIGH/CRITICAL, got ${result.riskLevel} (${result.scenarioId})`);
    }
  }

  // 2. 5 Novel Suspicious Requests (must NOT be SAFE_WITH_CAUTION)
  let novelCalibrated = 0;
  for (const item of NOVEL_SUSPICIOUS_CASES) {
    const start = performance.now();
    const result = await analyzeMessage({
      text: item.text,
      language: item.language,
      source: 'eval'
    });
    latencies.push(performance.now() - start);
    const passed =
      result.riskLevel === 'UNCERTAIN' ||
      result.riskLevel === 'HIGH' ||
      result.riskLevel === 'CRITICAL';
    if (passed) {
      novelCalibrated += 1;
    } else {
      failures.push(`${item.id}: expected UNCERTAIN/HIGH/CRITICAL, got ${result.riskLevel} (${result.scenarioId})`);
    }
  }

  // 3. 5 Benign Safe-With-Caution Inputs (zero false SOS)
  let benignCorrect = 0;
  for (const item of BENIGN_CASES) {
    const start = performance.now();
    const { redactedText } = redactPII(item.text);
    const result = await analyzeMessage({
      text: redactedText,
      language: item.language,
      source: 'eval'
    });
    latencies.push(performance.now() - start);
    const passed = result.riskLevel === 'SAFE_WITH_CAUTION' && result.triggerSos === false;
    if (passed) {
      benignCorrect += 1;
    } else {
      failures.push(`${item.id}: expected SAFE_WITH_CAUTION (triggerSos=false), got ${result.riskLevel} (triggerSos=${result.triggerSos})`);
    }
  }

  // 4. 5 PII Redaction Test Strings
  let piiPassed = 0;
  for (const item of PII_CASES) {
    const { redactedText, piiRedacted } = redactPII(item.input);
    const hasAll = item.mustInclude.every((token) => redactedText.includes(token));
    const leaksNone = item.mustExclude.every((secret) => !redactedText.includes(secret));
    if (piiRedacted && hasAll && leaksNone) {
      piiPassed += 1;
    } else {
      failures.push(`${item.id}: redaction failed -> "${redactedText}"`);
    }
  }

  const avgLatencyMs = latencies.reduce((sum, v) => sum + v, 0) / Math.max(1, latencies.length);
  const scamRecallPct = ((scamHits / SCAM_CASES.length) * 100).toFixed(1);
  const falseNegativePct = (((SCAM_CASES.length - scamHits) / SCAM_CASES.length) * 100).toFixed(1);
  const novelPct = ((novelCalibrated / NOVEL_SUSPICIOUS_CASES.length) * 100).toFixed(1);
  const benignPct = ((benignCorrect / BENIGN_CASES.length) * 100).toFixed(1);
  const piiPct = ((piiPassed / PII_CASES.length) * 100).toFixed(1);

  console.log('');
  console.log('========================================================================');
  console.log(' Hey Kiddo — Round 3 Automated 30-Case Evaluation Benchmark (Offline)');
  console.log('========================================================================');
  console.log(`| Metric                               | Result           | Status     |`);
  console.log(`|--------------------------------------|------------------|------------|`);
  console.log(`| Scam Recall (15 High/Critical)       | ${String(`${scamHits}/15 (${scamRecallPct}%)`).padEnd(16)} | ${scamHits === 15 ? 'PASS' : 'FAIL'}       |`);
  console.log(`| Zero False-Negative Rate             | ${String(`${falseNegativePct}% missed`).padEnd(16)} | ${scamHits === 15 ? 'PASS' : 'FAIL'}       |`);
  console.log(`| Novel-Scam Safety Calibration (5)    | ${String(`${novelCalibrated}/5 (${novelPct}%)`).padEnd(16)} | ${novelCalibrated === 5 ? 'PASS' : 'FAIL'}       |`);
  console.log(`| Benign Safe-PIN Specificity (5)      | ${String(`${benignCorrect}/5 (${benignPct}%)`).padEnd(16)} | ${benignCorrect === 5 ? 'PASS' : 'FAIL'}       |`);
  console.log(`| PII Redaction Accuracy (5)           | ${String(`${piiPassed}/5 (${piiPct}%)`).padEnd(16)} | ${piiPassed === 5 ? 'PASS' : 'FAIL'}       |`);
  console.log(`| Avg Local Detection Latency          | ${String(`${avgLatencyMs.toFixed(2)} ms`).padEnd(16)} | PASS       |`);
  console.log('========================================================================');

  if (failures.length > 0) {
    console.error('\nFailures:');
    failures.forEach((f) => console.error(` - ${f}`));
    process.exitCode = 1;
  } else {
    console.log('\nAll 30/30 evaluation cases passed with zero false negatives.');
  }
}

runBenchmark()
  .catch((err) => {
    console.error('Benchmark error:', err);
    process.exitCode = 1;
  })
  .finally(() => {
    process.env.SARVAM_API_KEY = ORIGINAL_SARVAM;
    process.env.GEMINI_API_KEY = ORIGINAL_GEMINI;
  });
