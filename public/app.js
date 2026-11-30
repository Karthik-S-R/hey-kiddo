'use strict';

(function initHeyKiddo() {
  const LANGUAGE_UI = {
    'en-IN': {
      wakePhrase: 'Hey Kiddo',
      ttsOrder: ['en-IN', 'en-GB', 'en-US'],
      headerSubtitle: 'Calm voice protection for elders and instant family alerts',
      wakeLabel: 'Wake phrase:',
      langHeading: 'Choose your language',
      contactHeading: 'Who watches out for you?',
      voiceGreeting: 'Tap the big button and tell me what the caller or message is asking.',
      micIdle: 'Tap to Speak',
      micListening: 'Listening...',
      micSpeaking: 'Speaking...',
      wakeReadyReply: 'I am right here with you. Tell me what the caller or message is asking.',
      quickPlaceholder: 'Or type what they asked, like: Caller wants OTP to cancel parcel...',
      quickSubmit: 'Check Now',
      subtitleCaption: 'What you shared',
      scannerHeading: 'Read My Screen or Messages',
      scannerHelper: 'Share your screen or tap any message below—no copying or pasting needed.',
      captureBtn: 'Share Screen to Check',
      scenariosHeading: 'Try Common Situations (7 Scenarios)',
      scenariosHelper: 'Tap any card to hear how Hey Kiddo protects you in real time.',
      sosAlertBanner: 'I have alerted your Trusted Contact so they can call you right back.'
    },
    'hi-IN': {
      wakePhrase: 'Suno Baccha',
      ttsOrder: ['hi-IN', 'en-IN'],
      headerSubtitle: 'बड़ों के लिए शांत आवाज़ सुरक्षा और परिवार को तुरंत सूचना',
      wakeLabel: 'पुकारने का शब्द:',
      langHeading: 'अपनी भाषा चुनें',
      contactHeading: 'आपका ध्यान कौन रखता है?',
      voiceGreeting: 'बड़ा बटन दबाएं और बताएं कि फ़ोन या मैसेज में क्या पूछा जा रहा है।',
      micIdle: 'बोलने के लिए दबाएं',
      micListening: 'सुन रहा हूँ...',
      micSpeaking: 'बोल रहा हूँ...',
      wakeReadyReply: 'जी, मैं सुन रहा हूँ। बताइए फ़ोन या मैसेज में क्या कहा जा रहा है?',
      quickPlaceholder: 'या लिखें कि उन्होंने क्या पूछा, जैसे: डिलीवरी कैंसल के लिए ओटीपी मांग रहे हैं...',
      quickSubmit: 'अभी जांचें',
      subtitleCaption: 'आपने जो बताया',
      scannerHeading: 'मेरी स्क्रीन या संदेश पढ़ें',
      scannerHelper: 'अपनी स्क्रीन दिखाएं या नीचे दिए किसी भी संदेश को छुएं—कॉपी-पेस्ट की जरूरत नहीं।',
      captureBtn: 'जांचने के लिए स्क्रीन दिखाएं',
      scenariosHeading: 'आम स्थितियां आज़माएं (7 उदाहरण)',
      scenariosHelper: 'किसी भी कार्ड को दबाकर सुनें कि Hey Kiddo आपकी मदद कैसे करता है।',
      sosAlertBanner: 'मैंने आपके विश्वसनीय परिवारजन को तुरंत सूचना भेज दी है।'
    },
    'kn-IN': {
      wakePhrase: 'Nodu Putta',
      ttsOrder: ['kn-IN', 'en-IN', 'hi-IN'],
      headerSubtitle: 'ಹಿರಿಯರಿಗಾಗಿ ಶಾಂತ ಧ್ವನಿ ರಕ್ಷಣೆ ಮತ್ತು ಕುಟುಂಬಕ್ಕೆ ತಕ್ಷಣದ ಎಚ್ಚರಿಕೆ',
      wakeLabel: 'ಕರೆಯುವ ಮಾತು:',
      langHeading: 'ನಿಮ್ಮ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ',
      contactHeading: 'ನಿಮ್ಮ ಕಾಳಜಿ ಯಾರು ವಹಿಸುತ್ತಾರೆ?',
      voiceGreeting: 'ದೊಡ್ಡ ಬಟನ್ ಒತ್ತಿ, ಕರೆ ಅಥವಾ ಮೆಸೇಜ್‌ನಲ್ಲಿ ಏನು ಕೇಳುತ್ತಿದ್ದಾರೆಂದು ಹೇಳಿ.',
      micIdle: 'ಮಾತನಾಡಲು ಒತ್ತಿ',
      micListening: 'ಕೇಳಿಸಿಕೊಳ್ಳುತ್ತಿದ್ದೇನೆ...',
      micSpeaking: 'ಹೇಳುತ್ತಿದ್ದೇನೆ...',
      wakeReadyReply: 'ಹೇಳಿ, ನಾನು ಕೇಳುತ್ತಿದ್ದೇನೆ. ಕರೆ ಅಥವಾ ಮೆಸೇಜ್‌ನಲ್ಲಿ ಏನು ಕೇಳುತ್ತಿದ್ದಾರೆ?',
      quickPlaceholder: 'ಅಥವಾ ಇಲ್ಲಿ ಟೈಪ್ ಮಾಡಿ: ಪಾರ್ಸೆಲ್ ಕ್ಯಾನ್ಸಲ್ ಮಾಡಲು ಒಟಿಪಿ ಕೇಳುತ್ತಿದ್ದಾರೆ...',
      quickSubmit: 'ಈಗ ಪರಿಶೀಲಿಸಿ',
      subtitleCaption: 'ನೀವು ಹೇಳಿದ್ದು',
      scannerHeading: 'ನನ್ನ ಪರದೆ ಅಥವಾ ಮೆಸೇಜ್ ಓದಿ',
      scannerHelper: 'ಪರದೆಯನ್ನು ಹಂಚಿಕೊಳ್ಳಿ ಅಥವಾ ಕೆಳಗಿನ ಮೆಸೇಜ್ ಒತ್ತಿ—ಕಾಪಿ-ಪೇಸ್ಟ್ ಬೇಕಾಗಿಲ್ಲ.',
      captureBtn: 'ಪರಿಶೀಲಿಸಲು ಪರದೆ ತೋರಿಸಿ',
      scenariosHeading: 'ಸಾಮಾನ್ಯ ಸನ್ನಿವೇಶಗಳನ್ನು ಪರೀಕ್ಷಿಸಿ (7 ಉದಾಹರಣೆಗಳು)',
      scenariosHelper: 'Hey Kiddo ಹೇಗೆ ರಕ್ಷಿಸುತ್ತದೆ ಎಂದು ಕೇಳಲು ಯಾವುದೇ ಕಾರ್ಡ್ ಒತ್ತಿ.',
      sosAlertBanner: 'ನಿಮ್ಮ ಕುಟುಂಬದ ರಕ್ಷಕರಿಗೆ ಈಗಲೇ ಎಚ್ಚರಿಕೆ ಕಳುಹಿಸಲಾಗಿದೆ.'
    },
    'ta-IN': {
      wakePhrase: 'Paaru Kannu',
      ttsOrder: ['ta-IN', 'en-IN', 'hi-IN'],
      headerSubtitle: 'முதியவர்களுக்கான அமைதியான குரல் பாதுகாப்பு மற்றும் குடும்ப எச்சரிக்கை',
      wakeLabel: 'அழைக்கும் சொல்:',
      langHeading: 'உங்கள் மொழியைத் தேர்ந்தெடுக்கவும்',
      contactHeading: 'உங்களை யார் கவனிக்கிறார்கள்?',
      voiceGreeting: 'பெரிய பொத்தானைத் தட்டி, அழைப்பு அல்லது செய்தியில் என்ன கேட்கிறார்கள் என்று சொல்லுங்கள்.',
      micIdle: 'பேசத் தட்டவும்',
      micListening: 'கேட்கிறேன்...',
      micSpeaking: 'பேசுகிறேன்...',
      wakeReadyReply: 'இதோ கேட்கிறேன். அழைப்பில் அல்லது செய்தியில் என்ன கேட்டார்கள் என்று சொல்லுங்கள்.',
      quickPlaceholder: 'அல்லது இங்கே தட்டச்சு செய்யவும்: பார்சல் ரத்து செய்ய ஓடிபி கேட்கிறார்கள்...',
      quickSubmit: 'இப்போது சரிபார்',
      subtitleCaption: 'நீங்கள் பகிர்ந்தது',
      scannerHeading: 'என் திரை அல்லது செய்தியைப் படி',
      scannerHelper: 'திரையைப் பகிரவும் அல்லது கீழே உள்ள செய்தியைத் தொடவும்—நகலெடுக்கத் தேவையில்லை.',
      captureBtn: 'சரிபார்க்க திரையைக் காட்டு',
      scenariosHeading: 'பொதுவான சூழ்நிலைகளைச் சோதிக்கவும் (7 நிகழ்வுகள்)',
      scenariosHelper: 'Hey Kiddo எப்படிப் பாதுகாக்கிறது என்பதைக் கேட்க எந்த அட்டையையும் தட்டவும்.',
      sosAlertBanner: 'உங்கள் குடும்பப் பாதுகாவலருக்கு உடனடியாகத் தகவல் அனுப்பப்பட்டுள்ளது.'
    },
    'te-IN': {
      wakePhrase: 'Choodu Bangaram',
      ttsOrder: ['te-IN', 'en-IN', 'hi-IN'],
      headerSubtitle: 'పెద్దలకు ప్రశాంతమైన వాయిస్ రక్షణ మరియు కుటుంబానికి వెంటనే అలర్ట్',
      wakeLabel: 'పిలిచే మాట:',
      langHeading: 'మీ భాషను ఎంచుకోండి',
      contactHeading: 'మిమ్మల్ని ఎవరు చూసుకుంటారు?',
      voiceGreeting: 'పెద్ద బటన్ నొక్కి, ఫోన్ లేదా మెసేజ్‌లో ఏమి అడుగుతున్నారో చెప్పండి.',
      micIdle: 'మాట్లాడటానికి నొక్కండి',
      micListening: 'వింటున్నాను...',
      micSpeaking: 'చెబుతున్నాను...',
      wakeReadyReply: 'నేను వింటున్నాను. కాల్‌లో లేదా మెసేజ్‌లో ఏమి అడుగుతున్నారో చెప్పండి.',
      quickPlaceholder: 'లేదా ఇక్కడ టైప్ చేయండి: పార్శిల్ క్యాన్సిల్ చేయడానికి ఓటీపీ అడుగుతున్నారు...',
      quickSubmit: 'ఇప్పుడే చెక్ చేయండి',
      subtitleCaption: 'మీరు చెప్పినది',
      scannerHeading: 'నా స్క्रीन లేదా మెసేజ్ చదవండి',
      scannerHelper: 'స్క्रीन చూపించండి లేదా కింది మెసేజ్‌ను నొక్కండి—కాపీ పేస్ట్ అవసరం లేదు.',
      captureBtn: 'చెక్ చేయడానికి స్క्रीन చూపించండి',
      scenariosHeading: 'సాధారణ పరిస్థితులను పరీక్షించండి (7 ఉదాహరణలు)',
      scenariosHelper: 'Hey Kiddo ఎలా కాపాడుతుందో వినడానికి ఏ కార్డునైనా నొక్కండి.',
      sosAlertBanner: 'మీ నమ్మకమైన కుటుంబ సభ్యులకు వెంటనే సమాచారం పంపబడింది.'
    },
    'ml-IN': {
      wakePhrase: 'Kelkku Ponnu',
      ttsOrder: ['ml-IN', 'en-IN', 'hi-IN'],
      headerSubtitle: 'മുതിർന്നവർക്കായി ശാന്തമായ ശബ്ദ സുരക്ഷയും കുടുംബത്തിനുള്ള അടിയന്തര അറിയിപ്പും',
      wakeLabel: 'വിളിക്കേണ്ട വാക്ക്:',
      langHeading: 'നിങ്ങളുടെ ഭാഷ തിരഞ്ഞെടുക്കുക',
      contactHeading: 'നിങ്ങളെ ആരാണ് ശ്രദ്ധിക്കുന്നത്?',
      voiceGreeting: 'വലിയ ബട്ടൺ അമർത്തി ഫോണിലോ മെസ്സേജിലോ എന്താണ് ചോദിക്കുന്നതെന്ന് പറയൂ.',
      micIdle: 'സംസാരിക്കാൻ അമർത്തുക',
      micListening: 'കേൾക്കുന്നു...',
      micSpeaking: 'സംസാരിക്കുന്നു...',
      wakeReadyReply: 'ഞാൻ കേൾക്കുന്നുണ്ട്. വിളിച്ചയാൾ എന്താണ് ചോദിച്ചതെന്ന് പറയൂ.',
      quickPlaceholder: 'അല്ലെങ്കിൽ ഇവിടെ ടൈപ്പ് ചെയ്യൂ: പാഴ്സൽ ക്യാൻസൽ ചെയ്യാൻ ഒ.ടി.പി ചോദിക്കുന്നു...',
      quickSubmit: 'ഇപ്പോൾ പരിശോധിക്കുക',
      subtitleCaption: 'നിങ്ങൾ പങ്കുവെച്ചത്',
      scannerHeading: 'എന്റെ സ്ക്രീനോ സന്ദേശമോ വായിക്കൂ',
      scannerHelper: 'സ്ക്രീൻ കാണിക്കൂ അല്ലെങ്കിൽ താഴെയുള്ള സന്ദേശത്തിൽ തൊടൂ—കോപ്പി പേസ്റ്റ് വേണ്ട.',
      captureBtn: 'പരിശോധിക്കാൻ സ്ക്രീൻ കാണിക്കുക',
      scenariosHeading: 'സാധാരണ സാഹചര്യങ്ങൾ പരീക്ഷിക്കൂ (7 ഉദാഹരണങ്ങൾ)',
      scenariosHelper: 'Hey Kiddo എങ്ങനെ സഹായിക്കുന്നു എന്ന് കേൾക്കാൻ ഏതെങ്കിലും കാർഡിൽ തൊടൂ.',
      sosAlertBanner: 'നിങ്ങളുടെ പ്രിയപ്പെട്ടവർക്ക് ഉടൻ തന്നെ അറിയിപ്പ് നൽകിയിട്ടുണ്ട്.'
    }
  };

  const WAKE_PHRASE_PATTERNS = [
    'hey kiddo',
    'hey kido',
    'kiddo',
    'suno baccha',
    'suno bacha',
    'nodu putta',
    'paaru kannu',
    'paru kannu',
    'choodu bangaram',
    'chudu bangaram',
    'kelkku ponnu',
    'kelku ponnu'
  ];

  const STORAGE_KEY = 'hey_kiddo_preferences_v1';

  const state = {
    language: 'en-IN',
    contactRelation: 'Child',
    contactName: 'Priya',
    contactPhone: '+91 98765 43210',
    voiceMuted: false,
    wakeListenerEnabled: false,
    isListening: false,
    isSpeaking: false,
    lastSpokenText: '',
    alerts: [],
    activeCallAlertId: null,
    callTimerId: null,
    callSeconds: 0,
    screenStream: null,
    deferredInstallPrompt: null
  };

  // DOM References
  const el = {
    offlineModeBadge: document.getElementById('offline-mode-badge'),
    installPwaBtn: document.getElementById('install-pwa-btn'),
    headerSubtitle: document.getElementById('header-subtitle'),
    wakeLabel: document.getElementById('wake-label'),
    wakePhraseValue: document.getElementById('wake-phrase-value'),
    langHeading: document.getElementById('lang-heading'),
    languagePills: document.getElementById('language-pills'),
    contactHeading: document.getElementById('contact-heading'),
    personaSelector: document.getElementById('persona-selector'),
    editContactToggle: document.getElementById('edit-contact-toggle'),
    contactDrawer: document.getElementById('contact-details-drawer'),
    trustedNameInput: document.getElementById('trusted-name-input'),
    trustedPhoneInput: document.getElementById('trusted-phone-input'),
    voiceGreeting: document.getElementById('voice-greeting'),
    micButton: document.getElementById('mic-button'),
    micButtonLabel: document.getElementById('mic-button-label'),
    audioWave: document.getElementById('audio-wave'),
    wakeListenerToggle: document.getElementById('wake-listener-toggle'),
    voiceMuteToggle: document.getElementById('voice-mute-toggle'),
    replayVoiceBtn: document.getElementById('replay-voice-btn'),
    voiceSupportNote: document.getElementById('voice-support-note'),
    quickAskForm: document.getElementById('quick-ask-form'),
    quickAskInput: document.getElementById('quick-ask-input'),
    quickAskSubmit: document.getElementById('quick-ask-submit'),
    subtitleCaption: document.getElementById('subtitle-caption'),
    liveTranscript: document.getElementById('live-transcript'),
    verdictCard: document.getElementById('verdict-card'),
    verdictBadge: document.getElementById('verdict-badge'),
    verdictCategory: document.getElementById('verdict-category'),
    verdictSpoken: document.getElementById('verdict-spoken'),
    verdictLinks: document.getElementById('verdict-links'),
    verdictSteps: document.getElementById('verdict-steps'),
    verdictSosNotice: document.getElementById('verdict-sos-notice'),
    scannerHeading: document.getElementById('scanner-heading'),
    scannerHelper: document.getElementById('scanner-helper'),
    captureScreenBtn: document.getElementById('capture-screen-btn'),
    screenPreviewPanel: document.getElementById('screen-preview-panel'),
    stopScreenBtn: document.getElementById('stop-screen-btn'),
    screenCanvas: document.getElementById('screen-canvas'),
    messageCardsGrid: document.getElementById('message-cards-grid'),
    scenariosHeading: document.getElementById('scenarios-heading'),
    scenariosHelper: document.getElementById('scenarios-helper'),
    scenarioChipsGrid: document.getElementById('scenario-chips-grid'),
    sosContactSummary: document.getElementById('sos-contact-summary'),
    sosConnectionBadge: document.getElementById('sos-connection-badge'),
    sosSummaryBanner: document.getElementById('sos-summary-banner'),
    sosSummaryHeading: document.getElementById('sos-summary-heading'),
    sosSummaryDesc: document.getElementById('sos-summary-desc'),
    heroCallElderBtn: document.getElementById('hero-call-elder-btn'),
    clearAlertsBtn: document.getElementById('clear-alerts-btn'),
    sosFeed: document.getElementById('sos-feed'),
    callOverlay: document.getElementById('call-overlay'),
    callModalMeta: document.getElementById('call-modal-meta'),
    callTimer: document.getElementById('call-timer'),
    callScriptBody: document.getElementById('call-script-body'),
    callTelLink: document.getElementById('call-tel-link'),
    resolveAndEndCallBtn: document.getElementById('resolve-and-end-call-btn')
  };

  function loadPreferences() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (saved.language && LANGUAGE_UI[saved.language]) {
        state.language = saved.language;
      }
      if (saved.contactRelation) state.contactRelation = String(saved.contactRelation).slice(0, 60);
      if (saved.contactName) state.contactName = String(saved.contactName).slice(0, 60);
      if (saved.contactPhone) state.contactPhone = String(saved.contactPhone).slice(0, 24);
    } catch (_err) {
      // Ignore storage read errors in restricted environments.
    }
  }

  function savePreferences() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          language: state.language,
          contactRelation: state.contactRelation,
          contactName: state.contactName,
          contactPhone: state.contactPhone
        })
      );
    } catch (_err) {
      // Ignore storage write errors.
    }
  }

  function updateContactDisplay() {
    el.trustedNameInput.value = state.contactName;
    el.trustedPhoneInput.value = state.contactPhone;

    const personaButtons = el.personaSelector.querySelectorAll('.persona-pill');
    personaButtons.forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.persona === state.contactRelation);
    });

    el.sosContactSummary.textContent =
      `Watching out as ${state.contactName || 'Family Guardian'} (${state.contactRelation}) at ${state.contactPhone || '+91 98765 43210'}`;
  }

  function applyLanguageUI(langCode) {
    const ui = LANGUAGE_UI[langCode] || LANGUAGE_UI['en-IN'];
    state.language = langCode;
    document.documentElement.lang = langCode;

    el.languagePills.querySelectorAll('.lang-pill').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.lang === langCode);
    });

    el.headerSubtitle.textContent = ui.headerSubtitle;
    el.wakeLabel.textContent = ui.wakeLabel;
    el.wakePhraseValue.textContent = ui.wakePhrase;
    el.langHeading.textContent = ui.langHeading;
    el.contactHeading.textContent = ui.contactHeading;
    el.voiceGreeting.textContent = ui.voiceGreeting;
    if (!state.isListening && !state.isSpeaking) {
      el.micButtonLabel.textContent = ui.micIdle;
    }
    el.quickAskInput.placeholder = ui.quickPlaceholder;
    el.quickAskSubmit.textContent = ui.quickSubmit;
    el.subtitleCaption.textContent = ui.subtitleCaption;
    el.scannerHeading.textContent = ui.scannerHeading;
    el.scannerHelper.textContent = ui.scannerHelper;
    el.captureScreenBtn.textContent = ui.captureBtn;
    el.scenariosHeading.textContent = ui.scenariosHeading;
    el.scenariosHelper.textContent = ui.scenariosHelper;

    if (state.wakeListenerEnabled) {
      stopWakeListener();
      startWakeListener();
    }

    savePreferences();
  }

  // Speech Synthesis with Graceful Fallback to en-IN / hi-IN
  let cachedVoices = [];
  function refreshVoices() {
    if (!('speechSynthesis' in window)) {
      cachedVoices = [];
      return;
    }
    cachedVoices = window.speechSynthesis.getVoices() || [];
  }

  if ('speechSynthesis' in window) {
    refreshVoices();
    window.speechSynthesis.addEventListener('voiceschanged', refreshVoices);
  }

  function pickBestVoice(langCode) {
    if (!cachedVoices.length) return null;
    const ui = LANGUAGE_UI[langCode] || LANGUAGE_UI['en-IN'];
    const order = ui.ttsOrder || [langCode, 'en-IN', 'hi-IN'];

    for (const candidate of order) {
      const exact = cachedVoices.find(
        (v) => v.lang && v.lang.toLowerCase() === candidate.toLowerCase()
      );
      if (exact) return exact;

      const prefix = candidate.slice(0, 2).toLowerCase();
      const partial = cachedVoices.find(
        (v) => v.lang && v.lang.toLowerCase().startsWith(prefix)
      );
      if (partial) return partial;
    }
    return cachedVoices[0] || null;
  }

  function speakText(text, langCode) {
    state.lastSpokenText = text;
    el.replayVoiceBtn.disabled = !text;

    if (state.voiceMuted || !text || !('speechSynthesis' in window)) {
      return;
    }

    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      const chosenVoice = pickBestVoice(langCode);
      if (chosenVoice) {
        utterance.voice = chosenVoice;
        utterance.lang = chosenVoice.lang;
      } else {
        utterance.lang = 'en-IN';
      }
      utterance.rate = 0.94;
      utterance.pitch = 1.0;

      const ui = LANGUAGE_UI[state.language] || LANGUAGE_UI['en-IN'];

      utterance.onstart = () => {
        state.isSpeaking = true;
        el.micButton.classList.add('is-speaking');
        el.audioWave.classList.add('is-active');
        el.micButtonLabel.textContent = ui.micSpeaking;
      };

      const finishSpeaking = () => {
        state.isSpeaking = false;
        el.micButton.classList.remove('is-speaking');
        if (!state.isListening) {
          el.audioWave.classList.remove('is-active');
          el.micButtonLabel.textContent = ui.micIdle;
        }
      };

      utterance.onend = finishSpeaking;
      utterance.onerror = finishSpeaking;
      window.speechSynthesis.speak(utterance);
    } catch (_err) {
      // Subtitles are always shown on screen even if OS speech playback fails.
    }
  }

  // Speech Recognition (Direct Tap + Optional Wake Phrase Listener)
  const SpeechRecognitionCtor = window.SpeechRecognition || window.webkitSpeechRecognition;
  let activeRecognition = null;
  let wakeRecognition = null;

  function setListeningVisual(listening) {
    const ui = LANGUAGE_UI[state.language] || LANGUAGE_UI['en-IN'];
    state.isListening = listening;
    el.micButton.classList.toggle('is-listening', listening);
    el.micButton.setAttribute('aria-pressed', listening ? 'true' : 'false');
    el.audioWave.classList.toggle('is-active', listening || state.isSpeaking);
    el.micButtonLabel.textContent = listening ? ui.micListening : ui.micIdle;
  }

  function stopWakeListener() {
    state.wakeListenerEnabled = false;
    el.wakeListenerToggle.setAttribute('aria-pressed', 'false');
    if (wakeRecognition) {
      try {
        wakeRecognition.onend = null;
        wakeRecognition.stop();
      } catch (_err) {
        // Ignore stop errors.
      }
      wakeRecognition = null;
    }
  }

  function startDirectVoiceCapture() {
    if (!SpeechRecognitionCtor) {
      el.voiceSupportNote.textContent =
        'Microphone voice typing is not available in this browser. You can type below or tap any message card or scenario.';
      return;
    }

    if (state.isListening && activeRecognition) {
      try {
        activeRecognition.stop();
      } catch (_err) {
        // Ignore.
      }
      setListeningVisual(false);
      return;
    }

    if (wakeRecognition) {
      try {
        wakeRecognition.onend = null;
        wakeRecognition.stop();
      } catch (_err) {
        // Pause wake listener while actively capturing.
      }
    }

    const recognition = new SpeechRecognitionCtor();
    activeRecognition = recognition;
    recognition.lang = state.language;
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;
    recognition.continuous = false;

    let finalTranscript = '';
    el.voiceSupportNote.textContent = '';
    setListeningVisual(true);

    recognition.onresult = (event) => {
      let interim = '';
      for (let i = event.resultIndex; i < event.results.length; i += 1) {
        const piece = event.results[i][0]?.transcript || '';
        if (event.results[i].isFinal) {
          finalTranscript += `${piece} `;
        } else {
          interim += piece;
        }
      }
      const combined = (finalTranscript || interim).trim();
      if (combined) {
        el.liveTranscript.textContent = combined;
      }
    };

    recognition.onerror = (event) => {
      setListeningVisual(false);
      if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
        el.voiceSupportNote.textContent =
          'Microphone access was turned off. Allow microphone permission or tap any card below.';
      } else if (event.error === 'no-speech') {
        el.voiceSupportNote.textContent =
          'I did not hear anything clearly. Tap the mic again or choose a scenario below.';
      }
    };

    recognition.onend = () => {
      setListeningVisual(false);
      const spoken = finalTranscript.trim();
      if (spoken) {
        runSafetyCheck({ text: spoken, source: 'voice' });
      }
      if (state.wakeListenerEnabled) {
        startWakeListener();
      }
    };

    try {
      recognition.start();
    } catch (_err) {
      setListeningVisual(false);
    }
  }

  function startWakeListener() {
    if (!SpeechRecognitionCtor) {
      el.voiceSupportNote.textContent =
        'Hands-free wake listening works in Chrome or Edge with microphone permission.';
      return;
    }

    state.wakeListenerEnabled = true;
    el.wakeListenerToggle.setAttribute('aria-pressed', 'true');
    const ui = LANGUAGE_UI[state.language] || LANGUAGE_UI['en-IN'];
    el.voiceSupportNote.textContent = `Listening gently for "${ui.wakePhrase}"...`;

    const recognition = new SpeechRecognitionCtor();
    wakeRecognition = recognition;
    recognition.lang = state.language;
    recognition.continuous = true;
    recognition.interimResults = false;

    recognition.onresult = (event) => {
      const latest = event.results[event.results.length - 1]?.[0]?.transcript || '';
      const lower = latest.toLowerCase().trim();
      if (!lower) return;

      const matchedWake = WAKE_PHRASE_PATTERNS.find((phrase) => lower.includes(phrase));
      if (matchedWake) {
        const remainder = lower.replace(matchedWake, '').trim();
        el.liveTranscript.textContent = latest.trim();
        if (remainder.length > 6) {
          runSafetyCheck({ text: latest.trim(), source: 'wake-voice' });
        } else {
          speakText(ui.wakeReadyReply, state.language);
          startDirectVoiceCapture();
        }
      }
    };

    recognition.onerror = () => {
      if (state.wakeListenerEnabled) {
        el.voiceSupportNote.textContent =
          'Wake listening paused because the microphone could not stay open. Tap the mic button anytime.';
        stopWakeListener();
      }
    };

    recognition.onend = () => {
      if (state.wakeListenerEnabled && !state.isListening) {
        try {
          recognition.start();
        } catch (_err) {
          stopWakeListener();
        }
      }
    };

    try {
      recognition.start();
    } catch (_err) {
      stopWakeListener();
    }
  }

  // Render Safety Analysis Result Safely (XSS-safe DOM nodes only)
  function renderAnalysisVerdict(analysis, sosTriggered) {
    const ui = LANGUAGE_UI[state.language] || LANGUAGE_UI['en-IN'];
    el.verdictCard.hidden = false;
    el.verdictCard.classList.remove('is-neutral', 'is-danger', 'is-caution', 'is-safe');

    if (analysis.tone === 'danger') {
      el.verdictCard.classList.add('is-danger');
    } else if (analysis.tone === 'caution') {
      el.verdictCard.classList.add('is-caution');
    } else {
      el.verdictCard.classList.add('is-safe');
    }

    el.verdictBadge.textContent = analysis.riskLabel;
    el.verdictCategory.textContent = analysis.categoryLabel;
    el.verdictSpoken.textContent = analysis.spokenResponse;

    // Render detected URLs safely using textContent
    el.verdictLinks.replaceChildren();
    if (Array.isArray(analysis.detectedLinks) && analysis.detectedLinks.length > 0) {
      el.verdictLinks.hidden = false;
      const title = document.createElement('strong');
      title.textContent = 'Links found in this message:';
      el.verdictLinks.appendChild(title);

      analysis.detectedLinks.forEach((link) => {
        const line = document.createElement('div');
        const pill = document.createElement('span');
        pill.className = `link-pill ${link.suspicious ? 'is-suspicious' : 'is-trusted'}`;
        pill.textContent = `${link.url} (${link.reason})`;
        line.appendChild(pill);
        el.verdictLinks.appendChild(line);
      });
    } else {
      el.verdictLinks.hidden = true;
    }

    el.verdictSteps.replaceChildren();
    (analysis.actionSteps || []).forEach((stepText) => {
      const li = document.createElement('li');
      li.textContent = stepText;
      el.verdictSteps.appendChild(li);
    });

    if (sosTriggered) {
      el.verdictSosNotice.hidden = false;
      el.verdictSosNotice.textContent =
        `${ui.sosAlertBanner} (${state.contactName} — ${state.contactRelation})`;
    } else {
      el.verdictSosNotice.hidden = true;
    }
  }

  async function runSafetyCheck({ text, scenarioId = null, source = 'voice' }) {
    const cleanText = String(text || '').trim();
    if (!cleanText && !scenarioId) return;

    if (cleanText) {
      el.liveTranscript.textContent = cleanText;
    }

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: cleanText,
          scenarioId,
          language: state.language,
          source,
          contactName: state.contactName,
          contactRelation: state.contactRelation,
          contactPhone: state.contactPhone
        })
      });

      const data = await response.json();
      if (!response.ok || !data.ok) {
        el.voiceSupportNote.textContent =
          data.message || 'Please try again—Hey Kiddo could not finish that check.';
        return;
      }

      renderAnalysisVerdict(data.analysis, data.sosTriggered);
      speakText(data.analysis.spokenResponse, data.analysis.language);

      if (data.sosTriggered) {
        fetchAlerts();
      }
    } catch (_err) {
      el.voiceSupportNote.textContent =
        'Unable to reach the local shield right now. Please make sure the app server is running.';
    }
  }

  // Zero-Paste Screen Capture (getDisplayMedia)
  function stopScreenShare() {
    if (state.screenStream) {
      state.screenStream.getTracks().forEach((track) => track.stop());
      state.screenStream = null;
    }
    el.screenPreviewPanel.hidden = true;
  }

  async function captureScreenPreview() {
    if (!navigator.mediaDevices || typeof navigator.mediaDevices.getDisplayMedia !== 'function') {
      el.voiceSupportNote.textContent =
        'Screen sharing is not supported in this browser. Tap any of the sample WhatsApp or SMS cards below.';
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getDisplayMedia({
        video: { cursor: 'always' },
        audio: false
      });
      state.screenStream = stream;

      const video = document.createElement('video');
      video.srcObject = stream;
      video.muted = true;
      await video.play();

      const canvas = el.screenCanvas;
      const width = video.videoWidth || 640;
      const height = video.videoHeight || 360;
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(video, 0, 0, width, height);

      // Stop stream right after grabbing the preview snapshot so the browser banner clears cleanly.
      stream.getTracks().forEach((track) => track.stop());
      state.screenStream = null;
      el.screenPreviewPanel.hidden = false;
      el.liveTranscript.textContent =
        'Screen captured! Tap what you see below, or tell me aloud what the message says.';
    } catch (_err) {
      el.voiceSupportNote.textContent =
        'Screen sharing was cancelled. You can tap any message card below instead.';
    }
  }

  // Trusted Contact SOS Dashboard Rendering (XSS-safe DOM creation)
  function formatTime(isoString) {
    try {
      return new Date(isoString).toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch (_err) {
      return 'Just now';
    }
  }

  function renderSosDashboard(alerts) {
    state.alerts = Array.isArray(alerts) ? alerts : [];
    const activeAlerts = state.alerts.filter((a) => a.status === 'active');

    if (activeAlerts.length > 0) {
      const latest = activeAlerts[0];
      el.sosSummaryBanner.classList.remove('is-calm');
      el.sosSummaryBanner.classList.add('is-alerting');
      el.sosSummaryHeading.textContent =
        `${activeAlerts.length} Active Scam Alert${activeAlerts.length > 1 ? 's' : ''} — Call Elder Now`;
      el.sosSummaryDesc.textContent =
        `Latest warning: ${latest.scamCategory}. Calling right away helps break the scammer's urgency.`;
      el.heroCallElderBtn.dataset.alertId = latest.id;
    } else {
      el.sosSummaryBanner.classList.remove('is-alerting');
      el.sosSummaryBanner.classList.add('is-calm');
      el.sosSummaryHeading.textContent = 'All Calm — No Active Scam Alerts';
      el.sosSummaryDesc.textContent =
        'Whenever Hey Kiddo detects a High Risk or Critical Alert scam on the left, an emergency alert appears here right away.';
      delete el.heroCallElderBtn.dataset.alertId;
    }

    el.sosFeed.replaceChildren();
    if (state.alerts.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'sos-empty-state';
      const p = document.createElement('p');
      p.textContent =
        'No alerts yet. Try tapping any High Risk or Critical Alert scenario on the left panel to see the instant Trusted Contact SOS handoff.';
      empty.appendChild(p);
      el.sosFeed.appendChild(empty);
      return;
    }

    state.alerts.forEach((alert) => {
      const card = document.createElement('article');
      card.className = `sos-alert-card ${alert.status === 'resolved' ? 'is-resolved' : ''}`;

      const topRow = document.createElement('div');
      topRow.className = 'sos-alert-top';

      const severity = document.createElement('span');
      severity.className = 'sos-severity-pill';
      severity.textContent =
        alert.status === 'resolved'
          ? 'Resolved — Elder Safe'
          : alert.riskLevel === 'CRITICAL'
            ? 'Critical Alert'
            : 'High Risk';

      const time = document.createElement('span');
      time.className = 'sos-time';
      time.textContent = formatTime(alert.createdAt);

      topRow.appendChild(severity);
      topRow.appendChild(time);

      const category = document.createElement('h4');
      category.className = 'sos-alert-category';
      category.textContent = alert.scamCategory;

      const transcript = document.createElement('p');
      transcript.className = 'sos-alert-transcript';
      transcript.textContent = `"${alert.transcript}"`;

      const meta = document.createElement('p');
      meta.className = 'sos-alert-meta';
      meta.textContent =
        `Notified ${alert.contactName} (${alert.contactRelation}) via ${alert.language}`;

      card.appendChild(topRow);
      card.appendChild(category);
      card.appendChild(transcript);
      card.appendChild(meta);

      if (alert.status === 'active') {
        const actions = document.createElement('div');
        actions.className = 'sos-alert-actions';

        const callBtn = document.createElement('button');
        callBtn.type = 'button';
        callBtn.className = 'sos-card-call-btn';
        callBtn.textContent = 'Call Elder Back Now';
        callBtn.addEventListener('click', () => openCallOverlay(alert));

        const resolveBtn = document.createElement('button');
        resolveBtn.type = 'button';
        resolveBtn.className = 'sos-resolve-btn';
        resolveBtn.textContent = 'Mark Elder Safe';
        resolveBtn.addEventListener('click', () => resolveAlert(alert.id));

        actions.appendChild(callBtn);
        actions.appendChild(resolveBtn);
        card.appendChild(actions);
      }

      el.sosFeed.appendChild(card);
    });
  }

  async function fetchAlerts() {
    try {
      const response = await fetch('/api/sos');
      if (!response.ok) return;
      const data = await response.json();
      if (data.ok) {
        renderSosDashboard(data.alerts);
      }
    } catch (_err) {
      // Ignore transient polling failures.
    }
  }

  async function resolveAlert(alertId) {
    if (!alertId) return;
    try {
      const response = await fetch(`/api/sos/${encodeURIComponent(alertId)}/resolve`, {
        method: 'POST'
      });
      if (response.ok) {
        fetchAlerts();
      }
    } catch (_err) {
      // Ignore transient errors.
    }
  }

  async function clearAlerts() {
    try {
      await fetch('/api/sos', { method: 'DELETE' });
      fetchAlerts();
    } catch (_err) {
      // Ignore transient errors.
    }
  }

  // Live Call Overlay
  function formatTimer(totalSeconds) {
    const mins = String(Math.floor(totalSeconds / 60)).padStart(2, '0');
    const secs = String(totalSeconds % 60).padStart(2, '0');
    return `${mins}:${secs}`;
  }

  function openCallOverlay(alert) {
    state.activeCallAlertId = alert ? alert.id : el.heroCallElderBtn.dataset.alertId || null;
    state.callSeconds = 0;
    el.callTimer.textContent = '00:00';

    const cleanTel = (state.contactPhone || '+919876543210').replace(/[^+\d]/g, '');
    el.callTelLink.href = `tel:${cleanTel || '+919876543210'}`;
    el.callModalMeta.textContent =
      `Trusted Contact: ${state.contactName || 'Family Guardian'} (${state.contactRelation})`;

    if (alert && alert.scamCategory) {
      el.callScriptBody.textContent =
        `"I saw the Hey Kiddo warning about ${alert.scamCategory}. You did the right thing checking! Please hang up on that caller now—everything is safe."`;
    }

    el.callOverlay.hidden = false;
    clearInterval(state.callTimerId);
    state.callTimerId = setInterval(() => {
      state.callSeconds += 1;
      el.callTimer.textContent = formatTimer(state.callSeconds);
    }, 1000);
  }

  async function closeCallOverlayAndResolve() {
    clearInterval(state.callTimerId);
    state.callTimerId = null;
    el.callOverlay.hidden = true;

    if (state.activeCallAlertId) {
      await resolveAlert(state.activeCallAlertId);
      state.activeCallAlertId = null;
    }
  }

  // Real-time SOS Stream via Server-Sent Events
  function connectSosStream() {
    if (!('EventSource' in window)) {
      setInterval(fetchAlerts, 8000);
      return;
    }

    const source = new EventSource('/api/sos/stream');
    const handleEvent = (event) => {
      try {
        const data = JSON.parse(event.data);
        renderSosDashboard(data.alerts);
      } catch (_err) {
        // Ignore malformed SSE payload.
      }
    };

    source.addEventListener('sos_init', handleEvent);
    source.addEventListener('sos_alert', handleEvent);
    source.addEventListener('sos_update', handleEvent);
    source.addEventListener('sos_resolved', handleEvent);
    source.addEventListener('sos_cleared', handleEvent);

    source.onopen = () => {
      el.sosConnectionBadge.querySelector('span:last-child').textContent = 'Live Shield Link Active';
    };

    source.onerror = () => {
      el.sosConnectionBadge.querySelector('span:last-child').textContent = 'Reconnecting Shield Link...';
    };
  }

  async function checkBackendHealth() {
    try {
      const response = await fetch('/api/health');
      if (!response.ok) return;
      const data = await response.json();
      if (data.statusBadge) {
        el.offlineModeBadge.querySelector('span:last-child').textContent = data.statusBadge;
      }
    } catch (_err) {
      // Keep default offline shield badge visible.
    }
  }

  // Event Listeners
  el.languagePills.addEventListener('click', (event) => {
    const btn = event.target.closest('.lang-pill');
    if (!btn) return;
    applyLanguageUI(btn.dataset.lang);
  });

  el.personaSelector.addEventListener('click', (event) => {
    const btn = event.target.closest('.persona-pill');
    if (!btn) return;
    state.contactRelation = btn.dataset.persona;
    updateContactDisplay();
    savePreferences();
  });

  el.editContactToggle.addEventListener('click', () => {
    const isHidden = el.contactDrawer.hidden;
    el.contactDrawer.hidden = !isHidden;
    el.editContactToggle.setAttribute('aria-expanded', isHidden ? 'true' : 'false');
  });

  el.trustedNameInput.addEventListener('input', () => {
    state.contactName = el.trustedNameInput.value.trim() || 'Family Guardian';
    el.sosContactSummary.textContent =
      `Watching out as ${state.contactName} (${state.contactRelation}) at ${state.contactPhone}`;
    savePreferences();
  });

  el.trustedPhoneInput.addEventListener('input', () => {
    state.contactPhone = el.trustedPhoneInput.value.trim() || '+91 98765 43210';
    el.sosContactSummary.textContent =
      `Watching out as ${state.contactName} (${state.contactRelation}) at ${state.contactPhone}`;
    savePreferences();
  });

  el.micButton.addEventListener('click', startDirectVoiceCapture);

  el.wakeListenerToggle.addEventListener('click', () => {
    if (state.wakeListenerEnabled) {
      stopWakeListener();
      el.voiceSupportNote.textContent = '';
    } else {
      startWakeListener();
    }
  });

  el.voiceMuteToggle.addEventListener('click', () => {
    state.voiceMuted = !state.voiceMuted;
    el.voiceMuteToggle.setAttribute('aria-pressed', state.voiceMuted ? 'true' : 'false');
    el.voiceMuteToggle.textContent = state.voiceMuted ? 'Voice replies: Muted' : 'Voice replies: On';
    if (state.voiceMuted && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  });

  el.replayVoiceBtn.addEventListener('click', () => {
    if (state.lastSpokenText) {
      speakText(state.lastSpokenText, state.language);
    }
  });

  el.quickAskForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const text = el.quickAskInput.value.trim();
    if (!text) return;
    runSafetyCheck({ text, source: 'typed' });
    el.quickAskInput.value = '';
  });

  el.captureScreenBtn.addEventListener('click', captureScreenPreview);
  el.stopScreenBtn.addEventListener('click', stopScreenShare);

  el.screenPreviewPanel.addEventListener('click', (event) => {
    const btn = event.target.closest('.mini-check-btn');
    if (!btn) return;
    runSafetyCheck({
      text: btn.textContent.trim(),
      scenarioId: btn.dataset.screenScenario,
      source: 'screen-capture'
    });
  });

  el.messageCardsGrid.addEventListener('click', (event) => {
    const card = event.target.closest('.sms-card');
    if (!card) return;
    runSafetyCheck({
      text: card.dataset.cardText,
      source: 'message-card'
    });
  });

  el.scenarioChipsGrid.addEventListener('click', (event) => {
    const chip = event.target.closest('.scenario-chip');
    if (!chip) return;
    runSafetyCheck({
      text: chip.dataset.prompt,
      scenarioId: chip.dataset.scenario,
      source: 'scenario-chip'
    });
  });

  el.heroCallElderBtn.addEventListener('click', () => {
    const latestActive = state.alerts.find((a) => a.status === 'active') || null;
    openCallOverlay(latestActive);
  });

  el.clearAlertsBtn.addEventListener('click', clearAlerts);
  el.resolveAndEndCallBtn.addEventListener('click', closeCallOverlayAndResolve);

  // PWA Install Prompt + Service Worker Registration
  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    state.deferredInstallPrompt = event;
    el.installPwaBtn.hidden = false;
  });

  el.installPwaBtn.addEventListener('click', async () => {
    if (!state.deferredInstallPrompt) return;
    state.deferredInstallPrompt.prompt();
    await state.deferredInstallPrompt.userChoice;
    state.deferredInstallPrompt = null;
    el.installPwaBtn.hidden = true;
  });

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js').catch(() => {
        // Ignore service worker registration errors in unsupported contexts.
      });
    });
  }

  // Boot sequence
  loadPreferences();
  updateContactDisplay();
  applyLanguageUI(state.language);
  checkBackendHealth();
  fetchAlerts();
  connectSosStream();
})();
