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
      voiceGreeting: 'Tap the button and tell me what the caller or message is asking',
      micIdle: 'Tap to Speak',
      micListening: 'Listening',
      micSpeaking: 'Speaking',
      wakeReadyReply: 'I am right here with you. Tell me what the caller or message is asking.',
      wakeReadyPhonetic: 'I am right here with you. Tell me what the caller or message is asking.',
      quickPlaceholder: 'Or type what they asked, e.g. Caller wants OTP to cancel parcel',
      quickSubmit: 'Check Now',
      subtitleCaption: 'What you shared',
      scannerHeading: 'Read My Screen or Messages',
      scannerHelper: 'Share your screen or tap any message below—no copying needed',
      captureBtn: 'Share Screen to Check',
      scenariosHeading: 'Try Common Situations',
      scenariosHelper: 'Tap any card to hear how Hey Kiddo protects you',
      sosAlertBanner: 'Alert sent to your Trusted Contact for a quick callback',
      linksFoundTitle: 'Links found in this message:',
      wakeListenerBtn: 'Listen for wake phrase',
      voiceRepliesOn: 'Voice replies: On',
      voiceRepliesMuted: 'Voice replies: Muted',
      replayAdviceBtn: 'Hear advice again'
    },
    'hi-IN': {
      wakePhrase: 'Suno Baccha',
      ttsOrder: ['hi-IN', 'en-IN'],
      headerSubtitle: 'बड़ों के लिए शांत आवाज़ सुरक्षा और परिवार को तुरंत सूचना',
      wakeLabel: 'पुकारने का शब्द:',
      langHeading: 'अपनी भाषा चुनें',
      contactHeading: 'आपका ध्यान कौन रखता है?',
      voiceGreeting: 'बड़ा बटन दबाएं और बताएं कि फ़ोन या मैसेज में क्या पूछा जा रहा है।',
      micIdle: 'दबाकर बोलें',
      micListening: 'सुन रहा हूँ',
      micSpeaking: 'बोल रहा हूँ',
      wakeReadyReply: 'जी, मैं सुन रहा हूँ। बताइए फ़ोन या मैसेज में क्या कहा जा रहा है?',
      wakeReadyPhonetic: 'Jee, main sun raha hoon. Bataaiye phone ya message mein kya kaha jaa raha hai?',
      quickPlaceholder: 'या लिखें कि उन्होंने क्या पूछा, जैसे: डिलीवरी कैंसल के लिए ओटीपी मांग रहे हैं',
      quickSubmit: 'अभी जांचें',
      subtitleCaption: 'आपने जो बताया',
      scannerHeading: 'मेरी स्क्रीन या संदेश पढ़ें',
      scannerHelper: 'अपनी स्क्रीन दिखाएं या नीचे दिए किसी भी संदेश को छुएं—कॉपी-पेस्ट की जरूरत नहीं।',
      captureBtn: 'जांचने के लिए स्क्रीन दिखाएं',
      scenariosHeading: 'आम स्थितियां आज़माएं',
      scenariosHelper: 'किसी भी कार्ड को दबाकर सुनें कि Hey Kiddo आपकी मदद कैसे करता है।',
      sosAlertBanner: 'मैंने आपके विश्वसनीय परिवारजन को तुरंत सूचना भेज दी है।',
      linksFoundTitle: 'इस संदेश में मिले लिंक:',
      wakeListenerBtn: 'पुकारने का शब्द सुनें',
      voiceRepliesOn: 'आवाज़ में जवाब: चालू',
      voiceRepliesMuted: 'आवाज़ में जवाब: बंद',
      replayAdviceBtn: 'सलाह फिर से सुनें'
    },
    'kn-IN': {
      wakePhrase: 'Nodu Putta',
      ttsOrder: ['kn-IN', 'en-IN', 'hi-IN'],
      headerSubtitle: 'ಹಿರಿಯರಿಗಾಗಿ ಶಾಂತ ಧ್ವನಿ ರಕ್ಷಣೆ ಮತ್ತು ಕುಟುಂಬಕ್ಕೆ ತಕ್ಷಣದ ಎಚ್ಚರಿಕೆ',
      wakeLabel: 'ಕರೆಯುವ ಮಾತು:',
      langHeading: 'ನಿಮ್ಮ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ',
      contactHeading: 'ನಿಮ್ಮ ಕಾಳಜಿ ಯಾರು ವಹಿಸುತ್ತಾರೆ?',
      voiceGreeting: 'ದೊಡ್ಡ ಬಟನ್ ಒತ್ತಿ, ಕರೆ ಅಥವಾ ಮೆಸೇಜ್‌ನಲ್ಲಿ ಏನು ಕೇಳುತ್ತಿದ್ದಾರೆಂದು ಹೇಳಿ.',
      micIdle: 'ಒತ್ತಿ ಮಾತಾಡಿ',
      micListening: 'ಕೇಳುತ್ತಿರುವೆ',
      micSpeaking: 'ಹೇಳುತ್ತಿರುವೆ',
      wakeReadyReply: 'ಹೇಳಿ, ನಾನು ಕೇಳುತ್ತಿದ್ದೇನೆ. ಕರೆ ಅಥವಾ ಮೆಸೇಜ್‌ನಲ್ಲಿ ಏನು ಕೇಳುತ್ತಿದ್ದಾರೆ?',
      wakeReadyPhonetic: 'Heli, naanu keluttiddene. Kare athava message nalli enu keluttiddaare?',
      quickPlaceholder: 'ಅಥವಾ ಇಲ್ಲಿ ಟೈಪ್ ಮಾಡಿ: ಪಾರ್ಸೆಲ್ ಕ್ಯಾನ್ಸಲ್ ಮಾಡಲು ಒಟಿಪಿ ಕೇಳುತ್ತಿದ್ದಾರೆ',
      quickSubmit: 'ಈಗ ಪರಿಶೀಲಿಸಿ',
      subtitleCaption: 'ನೀವು ಹೇಳಿದ್ದು',
      scannerHeading: 'ನನ್ನ ಪರದೆ ಅಥವಾ ಮೆಸೇಜ್ ಓದಿ',
      scannerHelper: 'ಪರದೆಯನ್ನು ಹಂಚಿಕೊಳ್ಳಿ ಅಥವಾ ಕೆಳಗಿನ ಮೆಸೇಜ್ ಒತ್ತಿ—ಕಾಪಿ-ಪೇಸ್ಟ್ ಬೇಕಾಗಿಲ್ಲ.',
      captureBtn: 'ಪರಿಶೀಲಿಸಲು ಪರದೆ ತೋರಿಸಿ',
      scenariosHeading: 'ಸಾಮಾನ್ಯ ಸನ್ನಿವೇಶಗಳನ್ನು ಪರೀಕ್ಷಿಸಿ',
      scenariosHelper: 'Hey Kiddo ಹೇಗೆ ರಕ್ಷಿಸುತ್ತದೆ ಎಂದು ಕೇಳಲು ಯಾವುದೇ ಕಾರ್ಡ್ ಒತ್ತಿ.',
      sosAlertBanner: 'ನಿಮ್ಮ ಕುಟುಂಬದ ರಕ್ಷಕರಿಗೆ ಈಗಲೇ ಎಚ್ಚರಿಕೆ ಕಳುಹಿಸಲಾಗಿದೆ.',
      linksFoundTitle: 'ಈ ಸಂದೇಶದಲ್ಲಿ ಕಂಡುಬಂದ ಲಿಂಕ್‌ಗಳು:',
      wakeListenerBtn: 'ಕರೆಯುವ ಮಾತಿಗಾಗಿ ಕೇಳಿ',
      voiceRepliesOn: 'ಧ್ವನಿ ಉತ್ತರ: ಆನ್',
      voiceRepliesMuted: 'ಧ್ವನಿ ಉತ್ತರ: ಮ್ಯೂಟ್',
      replayAdviceBtn: 'ಸಲಹೆಯನ್ನು ಮತ್ತೆ ಕೇಳಿ'
    },
    'ta-IN': {
      wakePhrase: 'Paaru Kannu',
      ttsOrder: ['ta-IN', 'en-IN', 'hi-IN'],
      headerSubtitle: 'முதியவர்களுக்கான அமைதியான குரல் பாதுகாப்பு மற்றும் குடும்ப எச்சரிக்கை',
      wakeLabel: 'அழைக்கும் சொல்:',
      langHeading: 'உங்கள் மொழியைத் தேர்ந்தெடுக்கவும்',
      contactHeading: 'உங்களை யார் கவனிக்கிறார்கள்?',
      voiceGreeting: 'பெரிய பொத்தானைத் தட்டி, அழைப்பு அல்லது செய்தியில் என்ன கேட்கிறார்கள் என்று சொல்லுங்கள்.',
      micIdle: 'பேச தட்டவும்',
      micListening: 'கேட்கிறேன்',
      micSpeaking: 'பேசுகிறேன்',
      wakeReadyReply: 'இதோ கேட்கிறேன். அழைப்பில் அல்லது செய்தியில் என்ன கேட்டார்கள் என்று சொல்லுங்கள்.',
      wakeReadyPhonetic: 'Idho ketkiren. Azhaippil alladhu seidhiyil enna kettaargal endru sollungal.',
      quickPlaceholder: 'அல்லது இங்கே தட்டச்சு செய்யவும்: பார்சல் ரத்து செய்ய ஓடிபி கேட்கிறார்கள்',
      quickSubmit: 'இப்போது சரிபார்',
      subtitleCaption: 'நீங்கள் பகிர்ந்தது',
      scannerHeading: 'என் திரை அல்லது செய்தியைப் படி',
      scannerHelper: 'திரையைப் பகிரவும் அல்லது கீழே உள்ள செய்தியைத் தொடவும்—நகலெடுக்கத் தேவையில்லை.',
      captureBtn: 'சரிபார்க்க திரையைக் காட்டு',
      scenariosHeading: 'பொதுவான சூழ்நிலைகளைச் சோதிக்கவும்',
      scenariosHelper: 'Hey Kiddo எப்படிப் பாதுகாக்கிறது என்பதைக் கேட்க எந்த அட்டையையும் தட்டவும்.',
      sosAlertBanner: 'உங்கள் குடும்பப் பாதுகாவலருக்கு உடனடியாகத் தகவல் அனுப்பப்பட்டுள்ளது.',
      linksFoundTitle: 'இந்தச் செய்தியில் உள்ள இணைப்புகள்:',
      wakeListenerBtn: 'அழைக்கும் சொல்லைக் கேள்',
      voiceRepliesOn: 'குரல் பதில்: இயக்கம்',
      voiceRepliesMuted: 'குரல் பதில்: அமைதி',
      replayAdviceBtn: 'ஆலோசனையை மீண்டும் கேள்'
    },
    'te-IN': {
      wakePhrase: 'Choodu Bangaram',
      ttsOrder: ['te-IN', 'en-IN', 'hi-IN'],
      headerSubtitle: 'పెద్దలకు ప్రశాంతమైన వాయిస్ రక్షణ మరియు కుటుంబానికి వెంటనే అలర్ట్',
      wakeLabel: 'పిలిచే మాట:',
      langHeading: 'మీ భాషను ఎంచుకోండి',
      contactHeading: 'మిమ్మల్ని ఎవరు చూసుకుంటారు?',
      voiceGreeting: 'పెద్ద బటన్ నొక్కి, ఫోన్ లేదా మెసేజ్‌లో ఏమి అడుగుతున్నారో చెప్పండి.',
      micIdle: 'నొక్కి చెప్పండి',
      micListening: 'వింటున్నాను',
      micSpeaking: 'చెబుతున్నాను',
      wakeReadyReply: 'నేను వింటున్నాను. కాల్‌లో లేదా మెసేజ్‌లో ఏమి అడుగుతున్నారో చెప్పండి.',
      wakeReadyPhonetic: 'Nenu vintunnaanu. Call lo ledaa message lo emi aduguthunnaaro cheppandi.',
      quickPlaceholder: 'లేదా ఇక్కడ టైప్ చేయండి: పార్శిల్ క్యాన్సిల్ చేయడానికి ఓటీపీ అడుగుతున్నారు',
      quickSubmit: 'ఇప్పుడే చెక్ చేయండి',
      subtitleCaption: 'మీరు చెప్పినది',
      scannerHeading: 'నా స్క्रीन లేదా మెసేజ్ చదవండి',
      scannerHelper: 'స్క्रीन చూపించండి లేదా కింది మెసేజ్‌ను నొక్కండి—కాపీ పేస్ట్ అవసరం లేదు.',
      captureBtn: 'చెక్ చేయడానికి స్క्रीन చూపించండి',
      scenariosHeading: 'సాధారణ పరిస్థితులను పరీక్షించండి',
      scenariosHelper: 'Hey Kiddo ఎలా కాపాడుతుందో వినడానికి ఏ కార్డునైనా నొక్కండి.',
      sosAlertBanner: 'మీ నమ్మకమైన కుటుంబ సభ్యులకు వెంటనే సమాచారం పంపబడింది.',
      linksFoundTitle: 'ఈ మెసేజ్‌లో కనిపించిన లింకులు:',
      wakeListenerBtn: 'పిలిచే మాట కోసం వినండి',
      voiceRepliesOn: 'వాయిస్ సమాధానం: ఆన్',
      voiceRepliesMuted: 'వాయిస్ సమాధానం: మ్యూట్',
      replayAdviceBtn: 'సలహాను మళ్లీ వినండి'
    },
    'ml-IN': {
      wakePhrase: 'Kelkku Ponnu',
      ttsOrder: ['ml-IN', 'en-IN', 'hi-IN'],
      headerSubtitle: 'മുതിർന്നവർക്കായി ശാന്തമായ ശബ്ദ സുരക്ഷയും കുടുംബത്തിനുള്ള അടിയന്തര അറിയിപ്പും',
      wakeLabel: 'വിളിക്കേണ്ട വാക്ക്:',
      langHeading: 'നിങ്ങളുടെ ഭാഷ തിരഞ്ഞെടുക്കുക',
      contactHeading: 'നിങ്ങളെ ആരാണ് ശ്രദ്ധിക്കുന്നത്?',
      voiceGreeting: 'വലിയ ബട്ടൺ അമർത്തി ഫോണിലോ മെസ്സേജിലോ എന്താണ് ചോദിക്കുന്നതെന്ന് പറയൂ.',
      micIdle: 'തൊട്ട് പറയൂ',
      micListening: 'കേൾക്കുന്നു',
      micSpeaking: 'പറയുന്നു',
      wakeReadyReply: 'ഞാൻ കേൾക്കുന്നുണ്ട്. വിളിച്ചയാൾ എന്താണ് ചോദിച്ചതെന്ന് പറയൂ.',
      wakeReadyPhonetic: 'Njaan kelkkunnundu. Vilichayaal enthaanu chodhichathennu parayoo.',
      quickPlaceholder: 'അല്ലെങ്കിൽ ഇവിടെ ടൈപ്പ് ചെയ്യൂ: പാഴ്സൽ ക്യാൻസൽ ചെയ്യാൻ ഒ.ടി.പി ചോദിക്കുന്നു',
      quickSubmit: 'ഇപ്പോൾ പരിശോധിക്കുക',
      subtitleCaption: 'നിങ്ങൾ പങ്കുവെച്ചത്',
      scannerHeading: 'എന്റെ സ്ക്രീനോ സന്ദേശമോ വായിക്കൂ',
      scannerHelper: 'സ്ക്രീൻ കാണിക്കൂ അല്ലെങ്കിൽ താഴെയുള്ള സന്ദേശത്തിൽ തൊടൂ—കോപ്പി പേസ്റ്റ് വേണ്ട.',
      captureBtn: 'പരിശോധിക്കാൻ സ്ക്രീൻ കാണിക്കുക',
      scenariosHeading: 'സാധാരണ സാഹചര്യങ്ങൾ പരീക്ഷിക്കൂ',
      scenariosHelper: 'Hey Kiddo എങ്ങനെ സഹായിക്കുന്നു എന്ന് കേൾക്കാൻ ഏതെങ്കിലും കാർഡിൽ തൊടൂ.',
      sosAlertBanner: 'നിങ്ങളുടെ പ്രിയപ്പെട്ടവർക്ക് ഉടൻ തന്നെ അറിയിപ്പ് നൽകിയിട്ടുണ്ട്.',
      linksFoundTitle: 'ഈ സന്ദേശത്തിൽ കണ്ട ലിങ്കുകൾ:',
      wakeListenerBtn: 'വിളിക്കുന്ന വാക്ക് ശ്രദ്ധിക്കൂ',
      voiceRepliesOn: 'ശബ്ദ മറുപടി: ഓൺ',
      voiceRepliesMuted: 'ശബ്ദ മറുപടി: മ്യൂട്ട്',
      replayAdviceBtn: 'നിർദ്ദേശം വീണ്ടും കേൾക്കൂ'
    }
  };

  const WAKE_PHRASE_PATTERNS = [
    // English
    'hey kiddo',
    'hey kido',
    'hi kiddo',
    'a kiddo',
    'kiddo',
    // Hindi (Devanagari + Romanized)
    'suno baccha',
    'suno bacha',
    'सुनो बच्चा',
    'सुनो बच्चे',
    'सुनो बच्‍चा',
    'बच्चा',
    'हे किड्डो',
    'हे किडो',
    // Kannada (Kannada script + Romanized)
    'nodu putta',
    'ನೋಡು ಪುಟ್ಟ',
    'ನೋಡು ಪುಟ್ಟಾ',
    'ನೋಡು ಪುಟ್ಟಿ',
    'ನೋಡುಪುಟ್ಟ',
    'ಪುಟ್ಟ',
    'ಪುಟ್ಟಾ',
    'ಹೇ ಕಿಡ್ಡೋ',
    'ಹೇ ಕಿಡೋ',
    // Tamil (Tamil script + Romanized)
    'paaru kannu',
    'paru kannu',
    'பாரு கண்ணு',
    'பாரு கண்ணா',
    'கண்ணு',
    'ஹே கிட்டோ',
    'ஹே கிடோ',
    // Telugu (Telugu script + Romanized)
    'choodu bangaram',
    'chudu bangaram',
    'చూడు బంగారం',
    'చూడు బంగారు',
    'బంగారం',
    'హే కిడ్డో',
    'హే కిడో',
    // Malayalam (Malayalam script + Romanized)
    'kelkku ponnu',
    'kelku ponnu',
    'കേൾക്കൂ പൊന്നു',
    'കേൾക്കു പൊന്നു',
    'കേൾക്കൂ പൊന്നൂ',
    'കേൾക്ക് പൊന്നു',
    'കേൾക്കു പൊന്നേ',
    'പൊന്നു',
    'പൊന്നേ',
    'ഹേ കിഡ്ഡോ'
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
    lastAudioUrl: null,
    lastSpokenText: '',
    lastPhoneticSpeech: '',
    lastEnglishFallback: '',
    lastSpokenLang: 'en-IN',
    lastAnalyzedRequest: null,
    lastVerdictSosActive: false,
    lastAnalysisResult: null,
    conversationHistory: [],
    viewMode: window.innerWidth < 900 ? 'elder' : 'split',
    alerts: [],
    feedbackStats: { confirmedScam: 0, markedSafe: 0 },
    lastDashboardSnapshot: '',
    knownUrgentAlertIds: new Set(),
    initialAlertsLoaded: false,
    sseConnected: false,
    activeCallAlertId: null,
    callTimerId: null,
    callSeconds: 0,
    screenStream: null,
    deferredInstallPrompt: null
  };

  // DOM References
  const el = {
    offlineModeBadge: document.getElementById('offline-mode-badge'),
    pairQrBtn: document.getElementById('pair-qr-btn'),
    installPwaBtn: document.getElementById('install-pwa-btn'),
    headerSubtitle: document.getElementById('header-subtitle'),
    dualWorkspace: document.getElementById('dual-workspace'),
    viewSwitcher: document.getElementById('view-switcher'),
    guardianDeviceTitle: document.getElementById('guardian-device-title'),
    protectedBySummary: document.getElementById('protected-by-summary'),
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
    contextTurnsPill: document.getElementById('context-turns-pill'),
    resetContextBtn: document.getElementById('reset-context-btn'),
    liveTranscript: document.getElementById('live-transcript'),
    verdictCard: document.getElementById('verdict-card'),
    verdictConfidenceBadge: document.getElementById('verdict-confidence-badge'),
    verdictBadge: document.getElementById('verdict-badge'),
    verdictCategory: document.getElementById('verdict-category'),
    verdictPrivacyBadge: document.getElementById('verdict-privacy-badge'),
    verdictSpoken: document.getElementById('verdict-spoken'),
    verdictLinks: document.getElementById('verdict-links'),
    verdictSteps: document.getElementById('verdict-steps'),
    verdictUncertainActions: document.getElementById('verdict-uncertain-actions'),
    quietCheckinBtn: document.getElementById('quiet-checkin-btn'),
    quietCheckinStatus: document.getElementById('quiet-checkin-status'),
    goldenHourSection: document.getElementById('golden-hour-section'),
    goldenHourToggle: document.getElementById('golden-hour-toggle'),
    goldenHourDrawer: document.getElementById('golden-hour-drawer'),
    goldenEvidenceText: document.getElementById('golden-evidence-text'),
    copyEvidenceBtn: document.getElementById('copy-evidence-btn'),
    copyEvidenceStatus: document.getElementById('copy-evidence-status'),
    whatsappEvidenceLink: document.getElementById('whatsapp-evidence-link'),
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
    flywheelStatsText: document.getElementById('flywheel-stats-text'),
    sosSummaryBanner: document.getElementById('sos-summary-banner'),
    sosSummaryHeading: document.getElementById('sos-summary-heading'),
    sosSummaryDesc: document.getElementById('sos-summary-desc'),
    heroCallElderBtn: document.getElementById('hero-call-elder-btn'),
    heroWhatsappGuardianLink: document.getElementById('hero-whatsapp-guardian-link'),
    clearAlertsBtn: document.getElementById('clear-alerts-btn'),
    sosFeed: document.getElementById('sos-feed'),
    callOverlay: document.getElementById('call-overlay'),
    callModalMeta: document.getElementById('call-modal-meta'),
    callTimer: document.getElementById('call-timer'),
    callScriptBody: document.getElementById('call-script-body'),
    callTelLink: document.getElementById('call-tel-link'),
    resolveAndEndCallBtn: document.getElementById('resolve-and-end-call-btn'),
    qrModal: document.getElementById('qr-modal'),
    qrSvgContainer: document.getElementById('qr-svg-container'),
    qrLanNote: document.getElementById('qr-lan-note'),
    qrPairingUrl: document.getElementById('qr-pairing-url'),
    closeQrModalBtn: document.getElementById('close-qr-modal-btn')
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

    const guardianName = state.contactName || 'Family Guardian';
    const personaButtons = el.personaSelector.querySelectorAll('.persona-pill');
    personaButtons.forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.persona === state.contactRelation);
    });

    if (el.protectedBySummary) {
      el.protectedBySummary.replaceChildren(
        document.createTextNode('Protected by: '),
        Object.assign(document.createElement('strong'), { textContent: guardianName }),
        document.createTextNode(` (${state.contactRelation})`)
      );
    }

    if (el.guardianDeviceTitle) {
      el.guardianDeviceTitle.textContent = `📲 Guardian's Phone — What ${guardianName} Sees`;
    }

    el.sosContactSummary.textContent =
      `Watching out as ${guardianName} (${state.contactRelation}) at ${state.contactPhone || '+91 98765 43210'}`;
  }

  function applyViewMode(mode) {
    const validMode = mode === 'elder' || mode === 'guardian' ? mode : 'split';
    state.viewMode = validMode;
    if (el.dualWorkspace) {
      el.dualWorkspace.dataset.view = validMode;
    }
    if (el.viewSwitcher) {
      el.viewSwitcher.querySelectorAll('.view-switch-btn').forEach((btn) => {
        const active = btn.dataset.view === validMode;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
    }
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
    el.wakeListenerToggle.textContent = ui.wakeListenerBtn;
    el.voiceMuteToggle.textContent = state.voiceMuted ? ui.voiceRepliesMuted : ui.voiceRepliesOn;
    el.replayVoiceBtn.textContent = ui.replayAdviceBtn;

    if (state.wakeListenerEnabled) {
      stopWakeListener();
      startWakeListener();
    }

    savePreferences();
  }

  // 3-Tier Audio Playback: Bundled Offline MP3 -> Live /api/tts -> Browser SpeechSynthesis
  let cachedVoices = [];
  let activeAudioElement = null;
  let activeAudioObjectUrl = null;
  let activePlaybackToken = 0;

  function setSpeakingVisual(speaking) {
    const ui = LANGUAGE_UI[state.language] || LANGUAGE_UI['en-IN'];
    state.isSpeaking = speaking;
    el.micButton.classList.toggle('is-speaking', speaking);
    if (speaking) {
      el.audioWave.classList.add('is-active');
      el.micButtonLabel.textContent = ui.micSpeaking;
    } else if (!state.isListening) {
      el.audioWave.classList.remove('is-active');
      el.micButtonLabel.textContent = ui.micIdle;
    }
  }

  function stopAllAudio() {
    activePlaybackToken += 1;
    if (activeAudioElement) {
      try {
        activeAudioElement.onended = null;
        activeAudioElement.onerror = null;
        activeAudioElement.pause();
        activeAudioElement.currentTime = 0;
        activeAudioElement.removeAttribute('src');
      } catch (_err) {
        // Ignore audio cleanup errors.
      }
      activeAudioElement = null;
    }
    if (activeAudioObjectUrl) {
      URL.revokeObjectURL(activeAudioObjectUrl);
      activeAudioObjectUrl = null;
    }
    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch (_err) {
        // Ignore speech synthesis cancel errors.
      }
    }
    setSpeakingVisual(false);
  }

  function refreshVoices() {
    if (!('speechSynthesis' in window)) {
      cachedVoices = [];
      return cachedVoices;
    }
    const latest = window.speechSynthesis.getVoices() || [];
    if (latest.length > 0) {
      cachedVoices = latest;
    }
    return cachedVoices;
  }

  if ('speechSynthesis' in window) {
    refreshVoices();
    window.speechSynthesis.addEventListener('voiceschanged', refreshVoices);
  }

  function findNativeVoice(langCode) {
    const voices = refreshVoices();
    if (!voices.length) return null;

    const target = String(langCode || 'en-IN').toLowerCase();
    const prefix = target.slice(0, 2);

    return (
      voices.find((v) => v.lang && v.lang.toLowerCase() === target) ||
      voices.find((v) => v.lang && v.lang.toLowerCase().startsWith(prefix)) ||
      null
    );
  }

  function findEnglishFallbackVoice() {
    const voices = refreshVoices();
    if (!voices.length) return null;

    return (
      voices.find((v) => v.lang && v.lang.toLowerCase() === 'en-in') ||
      voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('en-in')) ||
      voices.find((v) => v.lang && v.lang.toLowerCase() === 'en-gb') ||
      voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('en')) ||
      voices[0] ||
      null
    );
  }

  function playHtmlAudioUrl(srcUrl, token, objectUrlToRevoke = null) {
    return new Promise((resolve, reject) => {
      if (token !== activePlaybackToken) {
        if (objectUrlToRevoke) URL.revokeObjectURL(objectUrlToRevoke);
        reject(new Error('Playback cancelled'));
        return;
      }

      const audio = new Audio(srcUrl);
      activeAudioElement = audio;
      activeAudioObjectUrl = objectUrlToRevoke;
      let started = false;

      const cleanup = () => {
        if (activeAudioElement === audio) {
          activeAudioElement = null;
        }
        if (objectUrlToRevoke && activeAudioObjectUrl === objectUrlToRevoke) {
          URL.revokeObjectURL(objectUrlToRevoke);
          activeAudioObjectUrl = null;
        }
      };

      audio.onplay = () => {
        if (token !== activePlaybackToken) return;
        started = true;
        setSpeakingVisual(true);
      };

      audio.onended = () => {
        cleanup();
        if (token === activePlaybackToken) {
          setSpeakingVisual(false);
        }
        resolve();
      };

      audio.onerror = () => {
        cleanup();
        if (token === activePlaybackToken && started) {
          setSpeakingVisual(false);
        }
        reject(new Error('Audio element playback failed'));
      };

      const playPromise = audio.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch((err) => {
          cleanup();
          reject(err);
        });
      }
    });
  }

  async function tryLiveNeuralTts(text, langCode, token) {
    if (!text || token !== activePlaybackToken) {
      throw new Error('Missing text or cancelled');
    }

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 6500);

    try {
      const response = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, lang: langCode }),
        signal: controller.signal
      });

      if (!response.ok) {
        throw new Error(`TTS endpoint returned ${response.status}`);
      }

      const blob = await response.blob();
      if (!blob || blob.size < 200 || token !== activePlaybackToken) {
        throw new Error('Invalid TTS audio blob');
      }

      const objectUrl = URL.createObjectURL(blob);
      await playHtmlAudioUrl(objectUrl, token, objectUrl);
    } finally {
      clearTimeout(timer);
    }
  }

  function speakWithSpeechSynthesis(text, langCode, phoneticSpeech, englishFallback, token) {
    return new Promise((resolve) => {
      if (token !== activePlaybackToken || !('speechSynthesis' in window)) {
        resolve();
        return;
      }

      const targetLang = langCode || state.language || 'en-IN';
      const isEnglish = targetLang.toLowerCase().startsWith('en');
      const nativeVoice = findNativeVoice(targetLang);

      let speechPayload = '';
      let chosenVoice = null;
      let utteranceLang = targetLang;
      let speechRate = 0.94;

      if (nativeVoice) {
        chosenVoice = nativeVoice;
        utteranceLang = targetLang;
        speechPayload = text;
        speechRate = isEnglish ? 0.94 : 0.93;
      } else if (isEnglish) {
        chosenVoice = findEnglishFallbackVoice();
        utteranceLang = chosenVoice?.lang || 'en-IN';
        speechPayload = text || phoneticSpeech || englishFallback;
        speechRate = 0.94;
      } else {
        chosenVoice = findEnglishFallbackVoice();
        utteranceLang = chosenVoice?.lang || 'en-IN';
        speechPayload = phoneticSpeech || englishFallback;
        speechRate = 0.92;
      }

      if (!speechPayload) {
        resolve();
        return;
      }

      let settled = false;
      const done = () => {
        if (!settled) {
          settled = true;
          clearTimeout(safetyTimer);
          if (token === activePlaybackToken) {
            setSpeakingVisual(false);
          }
          resolve();
        }
      };

      const safetyTimer = setTimeout(done, 15000);

      try {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(speechPayload);
        if (chosenVoice) {
          utterance.voice = chosenVoice;
        }
        utterance.lang = utteranceLang;
        utterance.rate = speechRate;
        utterance.pitch = 1.0;

        utterance.onstart = () => {
          if (token === activePlaybackToken) {
            setSpeakingVisual(true);
          }
        };

        utterance.onend = done;
        utterance.onerror = done;
        window.speechSynthesis.speak(utterance);
      } catch (_err) {
        done();
      }
    });
  }

  async function speakText(
    text,
    langCode,
    phoneticSpeech = '',
    englishFallback = '',
    audioUrl = null
  ) {
    state.lastAudioUrl = audioUrl || null;
    state.lastSpokenText = text || '';
    state.lastPhoneticSpeech = phoneticSpeech || '';
    state.lastEnglishFallback = englishFallback || '';
    state.lastSpokenLang = langCode || state.language || 'en-IN';
    el.replayVoiceBtn.disabled = !(audioUrl || text || phoneticSpeech || englishFallback);

    stopAllAudio();
    if (state.voiceMuted) {
      return;
    }

    const token = activePlaybackToken;

    // Tier 1: Pre-generated offline neural MP3
    if (audioUrl) {
      try {
        await playHtmlAudioUrl(audioUrl, token);
        return;
      } catch (_err) {
        if (token !== activePlaybackToken) return;
      }
    }

    // Tier 2: Live /api/tts neural MP3 for custom or unbundled replies
    try {
      await tryLiveNeuralTts(text, langCode, token);
      return;
    } catch (_err) {
      if (token !== activePlaybackToken) return;
    }

    // Tier 3: Browser SpeechSynthesis with phonetic fallback
    await speakWithSpeechSynthesis(text, langCode, phoneticSpeech, englishFallback, token);
  }

  // Speech Recognition (Direct Tap + Optional Wake Phrase Listener)
  const SpeechRecognitionCtor = window.SpeechRecognition || window.webkitSpeechRecognition;
  let activeRecognition = null;
  let wakeRecognition = null;
  let wakeDebounceTimer = null;
  let directCaptureSilenceTimer = null;
  let directCaptureInitialTimer = null;

  function clearCaptureTimers() {
    clearTimeout(directCaptureSilenceTimer);
    clearTimeout(directCaptureInitialTimer);
    directCaptureSilenceTimer = null;
    directCaptureInitialTimer = null;
  }

  function clearWakeDebounce() {
    clearTimeout(wakeDebounceTimer);
    wakeDebounceTimer = null;
  }

  function setListeningVisual(listening) {
    const ui = LANGUAGE_UI[state.language] || LANGUAGE_UI['en-IN'];
    state.isListening = listening;
    el.micButton.classList.toggle('is-listening', listening);
    el.micButton.setAttribute('aria-pressed', listening ? 'true' : 'false');
    el.audioWave.classList.toggle('is-active', listening || state.isSpeaking);
    el.micButtonLabel.textContent = listening ? ui.micListening : ui.micIdle;
  }

  function stopWakeListener() {
    clearWakeDebounce();
    state.wakeListenerEnabled = false;
    el.wakeListenerToggle.setAttribute('aria-pressed', 'false');
    if (wakeRecognition) {
      try {
        wakeRecognition.onend = null;
        wakeRecognition.onerror = null;
        wakeRecognition.stop();
      } catch (_err) {
        // Ignore stop errors.
      }
      wakeRecognition = null;
    }
  }

  function startDirectVoiceCapture() {
    // Voice barge-in: immediately stop any playing audio the instant the mic is tapped.
    stopAllAudio();

    if (!SpeechRecognitionCtor) {
      el.voiceSupportNote.textContent =
        'Microphone voice typing is not available in this browser. You can type below or tap any message card or scenario.';
      return;
    }

    if (state.isListening && activeRecognition) {
      clearCaptureTimers();
      try {
        activeRecognition.stop();
      } catch (_err) {
        // Ignore.
      }
      return;
    }

    if (wakeRecognition) {
      try {
        wakeRecognition.onend = null;
        wakeRecognition.onerror = null;
        wakeRecognition.stop();
      } catch (_err) {
        // Pause wake listener while actively capturing.
      }
      wakeRecognition = null;
    }

    const recognition = new SpeechRecognitionCtor();
    activeRecognition = recognition;
    recognition.lang = state.language;
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;
    recognition.continuous = true;

    let finalTranscript = '';
    let latestInterim = '';
    let hasSubmitted = false;
    el.voiceSupportNote.textContent = '';
    setListeningVisual(true);

    const stopAndFinalize = () => {
      clearCaptureTimers();
      try {
        recognition.stop();
      } catch (_err) {
        // Ignore stop error if already ended.
      }
    };

    // Allow elders 9 seconds to start speaking, and 3.2 seconds of pause after speaking before auto-submitting.
    directCaptureInitialTimer = setTimeout(() => {
      if (!finalTranscript.trim() && !latestInterim.trim()) {
        stopAndFinalize();
      }
    }, 9000);

    recognition.onspeechstart = () => {
      stopAllAudio();
    };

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
      latestInterim = interim;
      const combined = `${finalTranscript} ${latestInterim}`.trim();
      if (combined) {
        el.liveTranscript.textContent = combined;
        clearTimeout(directCaptureInitialTimer);
        clearTimeout(directCaptureSilenceTimer);
        directCaptureSilenceTimer = setTimeout(stopAndFinalize, 3200);
      }
    };

    recognition.onerror = (event) => {
      if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
        clearCaptureTimers();
        setListeningVisual(false);
        el.voiceSupportNote.textContent =
          'Microphone access was turned off. Allow microphone permission or tap any card below.';
      } else if (event.error === 'no-speech' && !finalTranscript.trim() && !latestInterim.trim()) {
        el.voiceSupportNote.textContent =
          'I did not hear anything clearly. Tap the mic again or choose a scenario below.';
      }
    };

    recognition.onend = () => {
      clearCaptureTimers();
      if (activeRecognition === recognition) {
        activeRecognition = null;
      }
      setListeningVisual(false);
      const spoken = `${finalTranscript} ${latestInterim}`.trim();
      if (spoken && !hasSubmitted) {
        hasSubmitted = true;
        runSafetyCheck({ text: spoken, source: 'voice' });
      }
      if (state.wakeListenerEnabled) {
        setTimeout(() => {
          if (state.wakeListenerEnabled && !state.isListening) {
            startWakeListener();
          }
        }, 300);
      }
    };

    try {
      recognition.start();
    } catch (_err) {
      clearCaptureTimers();
      setListeningVisual(false);
    }
  }

  function findWakeMatchInResult(result) {
    if (!result) return null;
    for (let j = 0; j < result.length; j += 1) {
      const candidate = (result[j]?.transcript || '').trim();
      if (!candidate) continue;
      const lower = candidate.toLowerCase();
      const matchedWake = WAKE_PHRASE_PATTERNS.find((phrase) => lower.includes(phrase));
      if (matchedWake) {
        return { transcript: candidate, lower, matchedWake };
      }
    }
    return null;
  }

  function startWakeListener() {
    if (!SpeechRecognitionCtor) {
      el.voiceSupportNote.textContent =
        'Hands-free wake listening works in Chrome or Edge with microphone permission.';
      return;
    }

    if (wakeRecognition) {
      try {
        wakeRecognition.onend = null;
        wakeRecognition.onerror = null;
        wakeRecognition.stop();
      } catch (_err) {
        // Ignore cleanup errors.
      }
      wakeRecognition = null;
    }

    state.wakeListenerEnabled = true;
    el.wakeListenerToggle.setAttribute('aria-pressed', 'true');
    const ui = LANGUAGE_UI[state.language] || LANGUAGE_UI['en-IN'];
    el.voiceSupportNote.textContent = `Listening gently for "${ui.wakePhrase}"...`;

    const recognition = new SpeechRecognitionCtor();
    wakeRecognition = recognition;
    recognition.lang = state.language;
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.maxAlternatives = 3;

    let wakeTriggered = false;

    const triggerWakeAction = async (match) => {
      if (wakeTriggered || state.isListening || !state.wakeListenerEnabled) return;
      clearWakeDebounce();
      wakeTriggered = true;
      el.liveTranscript.textContent = match.transcript;

      try {
        recognition.onend = null;
        recognition.onerror = null;
        recognition.stop();
      } catch (_err) {
        // Ignore stop errors.
      }
      if (wakeRecognition === recognition) {
        wakeRecognition = null;
      }

      const remainder = match.lower.replace(match.matchedWake, '').trim();
      if (remainder.length > 6) {
        await runSafetyCheck({ text: match.transcript, source: 'wake-voice' });
        if (state.wakeListenerEnabled && !state.isListening) {
          startWakeListener();
        }
      } else {
        await speakText(
          ui.wakeReadyReply,
          state.language,
          ui.wakeReadyPhonetic,
          LANGUAGE_UI['en-IN'].wakeReadyReply
        );
        if (state.wakeListenerEnabled) {
          startDirectVoiceCapture();
        }
      }
    };

    recognition.onspeechstart = () => {
      stopAllAudio();
    };

    recognition.onresult = (event) => {
      if (wakeTriggered || state.isListening) return;

      const latestResult = event.results[event.results.length - 1];
      const match = findWakeMatchInResult(latestResult);
      if (!match) return;

      clearWakeDebounce();
      if (latestResult.isFinal) {
        triggerWakeAction(match);
      } else {
        // Give the speaker 650ms to finish the rest of their sentence before triggering wake reply.
        wakeDebounceTimer = setTimeout(() => {
          triggerWakeAction(match);
        }, 650);
      }
    };

    recognition.onerror = (event) => {
      if (!state.wakeListenerEnabled) return;
      if (event.error === 'not-allowed' || event.error === 'service-not-allowed' || event.error === 'audio-capture') {
        el.voiceSupportNote.textContent =
          'Wake listening paused because the microphone could not stay open. Tap the mic button anytime.';
        stopWakeListener();
      }
      // Transient 'no-speech' or 'aborted' errors will automatically restart via onend.
    };

    recognition.onend = () => {
      clearWakeDebounce();
      if (wakeRecognition === recognition) {
        wakeRecognition = null;
      }
      if (state.wakeListenerEnabled && !state.isListening && !wakeTriggered) {
        setTimeout(() => {
          if (state.wakeListenerEnabled && !state.isListening) {
            startWakeListener();
          }
        }, 250);
      }
    };

    try {
      recognition.start();
    } catch (_err) {
      stopWakeListener();
    }
  }

  // Visible On-Device PII Redaction (runs before network call or Guardian feed)
  function redactPII(text) {
    if (typeof text !== 'string' || !text) {
      return { redactedText: '', piiRedacted: false };
    }
    let updated = text;

    // 16-digit card numbers -> [ACCOUNT REDACTED]
    updated = updated.replace(/\b\d{4}(?:[\s-]\d{4}){3}\b/g, '[ACCOUNT REDACTED]');
    // 12-digit Aadhaar numbers (formatted 4-4-4 or 4 4 4) -> [AADHAAR REDACTED]
    updated = updated.replace(/\b\d{4}[\s-]\d{4}[\s-]\d{4}\b/g, '[AADHAAR REDACTED]');
    // Unformatted 13-18 digit bank account/card numbers -> [ACCOUNT REDACTED]
    updated = updated.replace(/\b\d{13,18}\b/g, '[ACCOUNT REDACTED]');
    // Unformatted 12-digit number: account context -> [ACCOUNT REDACTED], else [AADHAAR REDACTED]
    updated = updated.replace(/\b(\d{12})\b/g, (_match, _digits, offset, fullStr) => {
      const prefix = fullStr.slice(Math.max(0, offset - 32), offset).toLowerCase();
      if (/(?:bank|account|acct|a\/c|card|ifsc|acc)\b/.test(prefix)) {
        return '[ACCOUNT REDACTED]';
      }
      return '[AADHAAR REDACTED]';
    });
    // 10-11 digit bank account numbers -> [ACCOUNT REDACTED]
    updated = updated.replace(/\b\d{10,11}\b/g, '[ACCOUNT REDACTED]');
    // Indian PAN numbers ([A-Z]{5}[0-9]{4}[A-Z]) -> [PAN REDACTED]
    updated = updated.replace(/\b[A-Za-z]{5}[0-9]{4}[A-Za-z]\b/g, '[PAN REDACTED]');
    // 4-6 digit OTPs/codes when adjacent to OTP/code/verification/pin words -> [OTP REDACTED]
    updated = updated.replace(
      /(\b(?:otp|one[\s-]*time[\s-]*password|code|verification(?:\s+code)?|pin|passcode|mpin|cvv)\b(?:\s+(?:is|number|no\.?|code|pin|for))?[\s:=#-]*)\b(\d{4,6})\b/gi,
      '$1[OTP REDACTED]'
    );
    updated = updated.replace(
      /\b(\d{4,6})\b([\s-]*(?:is\s+(?:my|the|your)\s+)?\b(?:otp|code|verification(?:\s+code)?|pin|passcode|mpin)\b)/gi,
      '[OTP REDACTED]$2'
    );

    return {
      redactedText: updated,
      piiRedacted: updated !== text
    };
  }

  // Auto-Language Detection from Unicode scripts and Romanized Hinglish/Kanglish/etc. markers
  function detectLanguageFromText(text) {
    if (typeof text !== 'string' || !text.trim()) return null;

    // 1. Native Unicode script detection
    if (/[\u0900-\u097F]/.test(text)) return 'hi-IN';
    if (/[\u0C80-\u0CFF]/.test(text)) return 'kn-IN';
    if (/[\u0B80-\u0BFF]/.test(text)) return 'ta-IN';
    if (/[\u0C00-\u0C7F]/.test(text)) return 'te-IN';
    if (/[\u0D00-\u0D7F]/.test(text)) return 'ml-IN';

    // 2. Romanized Indian code-switching markers
    const lower = text.toLowerCase();
    const scores = {
      'hi-IN': 0,
      'kn-IN': 0,
      'ta-IN': 0,
      'te-IN': 0,
      'ml-IN': 0
    };

    const markerTable = {
      'hi-IN': /\b(?:bhai|bhaiya|beta|beti|paise|paisa|rupaye|khata|khaata|abhi|bhejo|bhejna|karo|mat|kyun|kya|kaise|mera|meri|bijli|giraftar|nakli|haan|nahi|suno|baccha|madad|bachao)\b/g,
      'kn-IN': /\b(?:anna|akka|duddu|hana|hogi|hogu|maadi|maadu|beku|beda|banni|nodi|heli|kelsa|kalsi|kaluhisi|nimma|nanna|enu|illa|aagide|bandide|putta|nodu|thumba)\b/g,
      'ta-IN': /\b(?:panam|anuppu|sollunga|sollu|pannunga|vendam|venum|enga|epdi|neenga|ponga|vanga|kannu|paaru|nillunga)\b/g,
      'te-IN': /\b(?:dabbu|pampu|cheppandi|cheppu|kavali|vaddu|cheyandi|meeru|ikkada|bangaram|choodu|aagandi)\b/g,
      'ml-IN': /\b(?:ayakkuka|ayachu|parayoo|cheyyoo|venda|venam|ningal|njaan|ponnu|kelkku|nirthoo)\b/g
    };

    for (const [langCode, regex] of Object.entries(markerTable)) {
      const matches = lower.match(regex);
      if (matches) {
        scores[langCode] += matches.length;
      }
    }

    // Include "band" for Hinglish only when used with Hindi/account phrasing (avoid English "band")
    if (
      /\bband\b/.test(lower) &&
      (scores['hi-IN'] > 0 || /\b(?:khata|khaata|account|sim|card|number|ho|kar|hoga|hone|kardiya)\b/.test(lower))
    ) {
      scores['hi-IN'] += 1;
    }

    let bestLang = null;
    let bestScore = 0;
    for (const [langCode, score] of Object.entries(scores)) {
      if (score > bestScore) {
        bestScore = score;
        bestLang = langCode;
      }
    }

    return bestScore > 0 ? bestLang : null;
  }

  function updateContextTurnsDisplay() {
    if (!el.contextTurnsPill) return;
    const count = Math.min(5, state.conversationHistory.length);
    if (count > 0) {
      el.contextTurnsPill.hidden = false;
      el.contextTurnsPill.textContent = `${count}/5 turns`;
    } else {
      el.contextTurnsPill.hidden = true;
    }
  }

  function resetConversationContext() {
    stopAllAudio();
    state.conversationHistory = [];
    state.lastAnalyzedRequest = null;
    state.lastAnalysisResult = null;
    state.lastVerdictSosActive = false;
    updateContextTurnsDisplay();
    el.verdictCard.hidden = true;
    el.voiceSupportNote.textContent = '';
    el.liveTranscript.textContent =
      'Ready whenever you are. Tap the mic, share a message card, or test a common call below.';
  }

  // Render Safety Analysis Result Safely (XSS-safe DOM nodes only)
  function renderAnalysisVerdict(analysis, sosTriggered) {
    const ui = LANGUAGE_UI[state.language] || LANGUAGE_UI['en-IN'];
    state.lastAnalysisResult = analysis;
    el.verdictCard.hidden = false;
    el.verdictCard.classList.remove('is-neutral', 'is-danger', 'is-caution', 'is-uncertain', 'is-safe');

      if (analysis.tone === 'danger' || analysis.riskLevel === 'HIGH' || analysis.riskLevel === 'CRITICAL') {
        el.verdictCard.classList.add('is-danger');
      } else if (analysis.tone === 'uncertain' || analysis.riskLevel === 'UNCERTAIN') {
        el.verdictCard.classList.add('is-uncertain');
      } else if (analysis.tone === 'caution') {
        el.verdictCard.classList.add('is-caution');
      } else {
        el.verdictCard.classList.add('is-safe');
      }

      if (el.verdictConfidenceBadge) {
        const defaultBadge =
          analysis.riskLevel === 'HIGH' || analysis.riskLevel === 'CRITICAL'
            ? 'High-Confidence Scam Alert'
            : analysis.riskLevel === 'UNCERTAIN'
              ? 'Uncertain — Pause & Check With Guardian'
              : 'Verified Safe Pattern';
        el.verdictConfidenceBadge.textContent = analysis.confidenceBadge || defaultBadge;
      }

      el.verdictBadge.textContent = analysis.riskLabel;
      el.verdictCategory.textContent = analysis.categoryLabel;
      if (el.verdictPrivacyBadge) {
        el.verdictPrivacyBadge.hidden = !Boolean(analysis.piiRedacted);
      }
      el.verdictSpoken.textContent = analysis.spokenResponse;

      // Render detected URLs safely using textContent
      el.verdictLinks.replaceChildren();
      if (Array.isArray(analysis.detectedLinks) && analysis.detectedLinks.length > 0) {
        el.verdictLinks.hidden = false;
        const title = document.createElement('strong');
        title.textContent = ui.linksFoundTitle || 'Links found in this message:';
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

      if (el.verdictUncertainActions) {
        if (analysis.riskLevel === 'UNCERTAIN') {
          el.verdictUncertainActions.hidden = false;
          el.quietCheckinBtn.disabled = false;
          el.quietCheckinBtn.textContent = 'Send Quiet Check-In to Guardian';
          el.quietCheckinStatus.hidden = true;
          el.quietCheckinStatus.textContent = '';
        } else {
          el.verdictUncertainActions.hidden = true;
        }
      }

      if (el.goldenHourSection) {
        if (analysis.riskLevel === 'HIGH' || analysis.riskLevel === 'CRITICAL') {
          el.goldenHourSection.hidden = false;
          el.goldenHourDrawer.hidden = true;
          el.goldenHourToggle.setAttribute('aria-expanded', 'false');
          el.copyEvidenceStatus.hidden = true;

          const istTimestamp = new Date(analysis.analyzedAt || Date.now()).toLocaleString('en-IN', {
            timeZone: 'Asia/Kolkata',
            dateStyle: 'medium',
            timeStyle: 'short'
          });
          const packetLines = [
            'HEY KIDDO — RBI GOLDEN-HOUR INCIDENT PACKET',
            `Timestamp (IST): ${istTimestamp} IST`,
            `Scam Category: ${analysis.categoryLabel || 'Suspected Fraud'}`,
            `Risk Level: ${analysis.riskLevel}`,
            `Language: ${analysis.language || state.language}`,
            `Redacted Elder Transcript: "${analysis.inputText || analysis.categoryLabel}"`,
            'Action Reminder: Report to BOTH your Bank and 1930/cybercrime.gov.in within 5 calendar days (eligible for RBI\'s small-value compensation up to ₹25,000 on frauds ≤₹50,000 starting Jan 1, 2027).'
          ];
          const packetText = packetLines.join('\n');
          el.goldenEvidenceText.textContent = packetText;
          el.whatsappEvidenceLink.href = `https://wa.me/?text=${encodeURIComponent(packetText)}`;
        } else {
          el.goldenHourSection.hidden = true;
          el.goldenHourDrawer.hidden = true;
        }
      }

      if (sosTriggered) {
        el.verdictSosNotice.hidden = false;
        el.verdictSosNotice.textContent =
          `${ui.sosAlertBanner} (${state.contactName} — ${state.contactRelation})`;
      } else {
        el.verdictSosNotice.hidden = true;
      }
    }

    let analyzeRequestSeq = 0;

    async function runSafetyCheck({
      text,
      scenarioId = null,
      cardId = null,
      source = 'voice',
    skipSos = false,
      manualLanguageOverride = false
    }) {
      const rawText = String(text || '').trim();
      if (!rawText && !scenarioId) return;

      // Auto-detect language for custom spoken/typed user input unless manually overridden
      if (!manualLanguageOverride && (source === 'voice' || source === 'wake-voice' || source === 'typed')) {
        const detectedLang = detectLanguageFromText(rawText);
        if (detectedLang && detectedLang !== state.language) {
          applyLanguageUI(detectedLang);
        }
      }

      // Visible on-device PII redaction BEFORE sending to /api/analyze or storing in history
      const { redactedText, piiRedacted } = redactPII(rawText);

      if (!skipSos) {
        state.lastAnalyzedRequest = {
          text: redactedText,
          scenarioId,
          cardId,
          source
        };
      }

        if (redactedText) {
          el.liveTranscript.textContent = redactedText;
        }

        const requestSeq = ++analyzeRequestSeq;
        const historyPayload = state.conversationHistory.slice(-5);

        try {
          const response = await fetch('/api/analyze', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              text: redactedText,
              scenarioId,
              cardId,
              language: state.language,
              lang: state.language,
              source,
              history: historyPayload,
              piiRedacted,
              skipSos,
              contactName: state.contactName,
              contactRelation: state.contactRelation,
              contactPhone: state.contactPhone
            })
          });

          const data = await response.json();
          if (requestSeq !== analyzeRequestSeq) return;

          if (!response.ok || !data.ok) {
            el.voiceSupportNote.textContent =
              data.message || 'Please try again—Hey Kiddo could not finish that check.';
            return;
          }

          if (data.statusBadge && el.offlineModeBadge) {
            el.offlineModeBadge.querySelector('span:last-child').textContent = data.statusBadge;
          }

          if (!skipSos) {
            state.lastVerdictSosActive = Boolean(data.sosTriggered);
            if (redactedText) {
              state.conversationHistory.push({ role: 'user', text: redactedText });
            }
            if (data.analysis?.spokenResponse) {
              state.conversationHistory.push({
                role: 'assistant',
                text: data.analysis.spokenResponse
              });
            }
            state.conversationHistory = state.conversationHistory.slice(-5);
            updateContextTurnsDisplay();
          }
          const showSosNotice = skipSos ? state.lastVerdictSosActive : Boolean(data.sosTriggered);

          renderAnalysisVerdict(data.analysis, showSosNotice);
          speakText(
            data.analysis.spokenResponse,
            data.analysis.language,
            data.analysis.phoneticSpeech || data.phoneticSpeech || '',
            data.analysis.englishFallbackSpeech || '',
            data.analysis.audioUrl || null
          );

          if (data.sosTriggered && !skipSos) {
            fetchAlerts();
          }
        } catch (_err) {
          if (requestSeq !== analyzeRequestSeq) return;
          el.voiceSupportNote.textContent =
            'Unable to reach the local shield right now. Please make sure the app server is running.';
        }
      }

      async function sendQuietCheckInToGuardian() {
        const analysis = state.lastAnalysisResult;
        if (!analysis || !el.quietCheckinBtn) return;

        el.quietCheckinBtn.disabled = true;
        el.quietCheckinBtn.textContent = 'Sending Quiet Check-In...';

        try {
          const response = await fetch('/api/sos', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              riskLevel: 'UNCERTAIN',
              riskLabel: 'Quiet Check-In Requested',
              scamCategory: analysis.categoryLabel || 'Unfamiliar Request — Please Review',
              transcript: analysis.inputText || 'Elder requested a calm check-in.',
              language: analysis.language || state.language,
              piiRedacted: Boolean(analysis.piiRedacted),
              contactName: state.contactName,
              contactRelation: state.contactRelation,
              contactPhone: state.contactPhone,
              source: 'quiet-checkin'
            })
          });

          if (response.ok) {
            el.quietCheckinBtn.textContent = 'Quiet Check-In Sent to Guardian';
            el.quietCheckinStatus.hidden = false;
            el.quietCheckinStatus.textContent =
              `Sent calmly to ${state.contactName || 'Family Guardian'} (${state.contactRelation}) without sounding a red alarm.`;
            fetchAlerts();
          } else {
            el.quietCheckinBtn.disabled = false;
            el.quietCheckinBtn.textContent = 'Send Quiet Check-In to Guardian';
          }
        } catch (_err) {
          el.quietCheckinBtn.disabled = false;
          el.quietCheckinBtn.textContent = 'Send Quiet Check-In to Guardian';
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
            'Screen captured. Tap what you see below or tell me aloud what the message says.';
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

      // Gentle Web Audio API chime for brand-new HIGH / CRITICAL alerts on Guardian screen
      function playGuardianChime() {
        try {
          const AudioCtx = window.AudioContext || window.webkitAudioContext;
          if (!AudioCtx) return;
          const ctx = new AudioCtx();
          const now = ctx.currentTime;
          const notes = [587.33, 880]; // D5 -> A5 gentle two-tone chime
          notes.forEach((freq, idx) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, now + idx * 0.16);
            gain.gain.setValueAtTime(0.001, now + idx * 0.16);
            gain.gain.exponentialRampToValueAtTime(0.14, now + idx * 0.16 + 0.03);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.16 + 0.35);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(now + idx * 0.16);
            osc.stop(now + idx * 0.16 + 0.36);
          });
          setTimeout(() => {
            ctx.close().catch(() => {});
          }, 900);
        } catch (_err) {
          // Ignore audio context autoplay restrictions cleanly.
        }
      }

      function deduplicateAlerts(alerts) {
        const seen = new Set();
        const result = [];
        for (const alert of Array.isArray(alerts) ? alerts : []) {
          if (!alert || !alert.id || seen.has(alert.id)) continue;
          seen.add(alert.id);
          result.push(alert);
        }
        return result;
      }

      function updateFlywheelCounter(stats) {
        if (stats && typeof stats === 'object') {
          state.feedbackStats = {
            confirmedScam: Number(stats.confirmedScam) || 0,
            markedSafe: Number(stats.markedSafe) || 0
          };
        }
        if (el.flywheelStatsText) {
          el.flywheelStatsText.textContent =
            `🛡️ Verified Family Patterns: ${state.feedbackStats.confirmedScam} Confirmed • ${state.feedbackStats.markedSafe} False Alarms Caught`;
        }
      }

      function updateGuardianWhatsappLink(latestAlert) {
        if (!el.heroWhatsappGuardianLink) return;
        const phoneDigits = String(state.contactPhone || '').replace(/[^\d]/g, '');
        const text = latestAlert
          ? `Hey Kiddo Alert: ${latestAlert.scamCategory} (${latestAlert.riskLevel}). Shared: "${latestAlert.transcript}". Please call to confirm safety.`
          : `Hey Kiddo Check-in from ${state.contactName || 'Guardian'} (${state.contactRelation}). Checking that everything is safe at home.`;
        const base = phoneDigits ? `https://wa.me/${phoneDigits}` : 'https://wa.me/';
        el.heroWhatsappGuardianLink.href = `${base}?text=${encodeURIComponent(text)}`;
      }

      function renderSosDashboard(alerts, feedbackStats = null) {
        const deduped = deduplicateAlerts(alerts);
        state.alerts = deduped;
        updateFlywheelCounter(feedbackStats);

        const nextSnapshot = JSON.stringify({
          alerts: deduped.map((a) => ({
            id: a.id,
            status: a.status,
            feedback: a.feedback || null,
            riskLevel: a.riskLevel,
            transcript: a.transcript
          })),
          stats: state.feedbackStats
        });

        if (nextSnapshot === state.lastDashboardSnapshot) {
          return;
        }
        state.lastDashboardSnapshot = nextSnapshot;

        const activeAlerts = state.alerts.filter((a) => a.status === 'active');
        const urgentAlerts = activeAlerts.filter((a) => a.riskLevel !== 'UNCERTAIN');
        const uncertainAlerts = activeAlerts.filter((a) => a.riskLevel === 'UNCERTAIN');

        // Trigger gentle chime only for brand-new active HIGH / CRITICAL alerts after initial load
        let hasNewUrgent = false;
        urgentAlerts.forEach((a) => {
          if (!state.knownUrgentAlertIds.has(a.id)) {
            if (state.initialAlertsLoaded) {
              hasNewUrgent = true;
            }
            state.knownUrgentAlertIds.add(a.id);
          }
        });
        state.initialAlertsLoaded = true;
        if (hasNewUrgent && (state.viewMode === 'guardian' || state.viewMode === 'split')) {
          playGuardianChime();
        }

          el.sosSummaryBanner.classList.remove('is-calm', 'is-alerting', 'is-uncertain');
          if (urgentAlerts.length > 0) {
            const latest = urgentAlerts[0];
            el.sosSummaryBanner.classList.add('is-alerting');
            el.sosSummaryHeading.textContent =
            `${urgentAlerts.length} Active Scam Alert${urgentAlerts.length > 1 ? 's' : ''} — Call Elder Now`;
            el.sosSummaryDesc.textContent =
              `Latest warning: ${latest.scamCategory}. Calling right away helps break the scammer's urgency.`;
            el.heroCallElderBtn.dataset.alertId = latest.id;
            updateGuardianWhatsappLink(latest);
          } else if (uncertainAlerts.length > 0) {
            const latest = uncertainAlerts[0];
            el.sosSummaryBanner.classList.add('is-uncertain');
            el.sosSummaryHeading.textContent =
              `${uncertainAlerts.length} Quiet Check-In${uncertainAlerts.length > 1 ? 's' : ''} — Gentle Review`;
            el.sosSummaryDesc.textContent =
              `Elder paused on an unfamiliar request: ${latest.scamCategory}. Give a calm callback when you can.`;
            el.heroCallElderBtn.dataset.alertId = latest.id;
            updateGuardianWhatsappLink(latest);
          } else {
            el.sosSummaryBanner.classList.add('is-calm');
            el.sosSummaryHeading.textContent = 'All Calm — No Active Scam Alerts';
            el.sosSummaryDesc.textContent =
              'Whenever Hey Kiddo detects a High Risk or Critical Alert scam on the left, an emergency alert appears here right away.';
            delete el.heroCallElderBtn.dataset.alertId;
            updateGuardianWhatsappLink(null);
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
            const isUncertain = alert.riskLevel === 'UNCERTAIN';
            const card = document.createElement('article');
            const cardStateClass =
              alert.status === 'resolved'
                ? 'is-resolved'
                : isUncertain
                  ? 'is-uncertain'
                  : '';
            card.className = `sos-alert-card ${cardStateClass}`.trim();

            const topRow = document.createElement('div');
            topRow.className = 'sos-alert-top';

            const severity = document.createElement('span');
            severity.className = 'sos-severity-pill';
            severity.textContent =
              alert.status === 'resolved'
                ? 'Resolved — Elder Safe'
                : alert.riskLevel === 'CRITICAL'
                  ? 'Critical Alert'
            : isUncertain
              ? 'Quiet Check-In — Review'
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

            const hasRedactedMarkers =
              Boolean(alert.piiRedacted) ||
              /\[(?:OTP|AADHAAR|PAN|ACCOUNT) REDACTED\]/.test(String(alert.transcript || ''));

            const meta = document.createElement('p');
            meta.className = 'sos-alert-meta';
            meta.textContent =
              `Notified ${alert.contactName} (${alert.contactRelation}) via ${alert.language}`;

            card.appendChild(topRow);
            card.appendChild(category);
            if (hasRedactedMarkers) {
              const privacyBadge = document.createElement('div');
              privacyBadge.className = 'sos-privacy-badge';
              privacyBadge.textContent = '🔒 OTP & personal numbers masked on device';
              card.appendChild(privacyBadge);
            }
            card.appendChild(transcript);
            card.appendChild(meta);

            const feedbackRow = document.createElement('div');
            feedbackRow.className = 'sos-feedback-row';

            if (alert.feedback === 'confirmed_scam' || alert.feedback === 'marked_safe') {
              const fbPill = document.createElement('span');
              fbPill.className = `sos-feedback-pill ${alert.feedback === 'confirmed_scam' ? 'is-confirmed' : 'is-safe'}`;
              fbPill.textContent = alert.feedback === 'confirmed_scam' ? '✓ Confirmed Scam' : '✕ Marked Safe';
              feedbackRow.appendChild(fbPill);
            } else {
              const confirmScamBtn = document.createElement('button');
              confirmScamBtn.type = 'button';
              confirmScamBtn.className = 'sos-feedback-btn is-confirm';
              confirmScamBtn.dataset.action = 'confirm-scam';
              confirmScamBtn.dataset.alertId = alert.id;
              confirmScamBtn.textContent = '✓ Confirm Scam';

              const markSafeBtn = document.createElement('button');
              markSafeBtn.type = 'button';
              markSafeBtn.className = 'sos-feedback-btn is-safe';
              markSafeBtn.dataset.action = 'mark-safe';
              markSafeBtn.dataset.alertId = alert.id;
              markSafeBtn.textContent = '✕ Mark Safe / False Alarm';

              feedbackRow.appendChild(confirmScamBtn);
              feedbackRow.appendChild(markSafeBtn);
            }
            card.appendChild(feedbackRow);

            if (alert.status === 'active') {
              const actions = document.createElement('div');
              actions.className = 'sos-alert-actions';

              const callBtn = document.createElement('button');
              callBtn.type = 'button';
              callBtn.className = 'sos-card-call-btn';
              callBtn.dataset.action = 'call-elder';
              callBtn.dataset.alertId = alert.id;
              callBtn.textContent = isUncertain ? 'Call Elder Gently' : 'Call Elder Back Now';

              actions.appendChild(callBtn);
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
              renderSosDashboard(data.alerts, data.feedbackStats);
            }
          } catch (_err) {
            // Ignore transient polling failures.
          }
        }

        async function submitAlertFeedback(alertId, verdict) {
          if (!alertId || !verdict) return;
          // Optimistically reflect feedback right away so UI responds without delay
          const target = state.alerts.find((a) => a.id === alertId);
          if (target && target.feedback !== verdict) {
            const nextStats = { ...state.feedbackStats };
            if (target.feedback === 'confirmed_scam') nextStats.confirmedScam = Math.max(0, nextStats.confirmedScam - 1);
            if (target.feedback === 'marked_safe') nextStats.markedSafe = Math.max(0, nextStats.markedSafe - 1);
            if (verdict === 'confirmed_scam') nextStats.confirmedScam += 1;
            if (verdict === 'marked_safe') nextStats.markedSafe += 1;
            target.feedback = verdict;
            if (verdict === 'marked_safe') target.status = 'resolved';
            renderSosDashboard(state.alerts, nextStats);
          }

          try {
            const response = await fetch(`/api/sos/${encodeURIComponent(alertId)}/feedback`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ verdict })
            });
            if (response.ok) {
              const data = await response.json();
              if (data.ok) {
                const updatedAlerts = state.alerts.map((a) => (a.id === alertId ? data.alert : a));
                renderSosDashboard(updatedAlerts, data.feedbackStats);
              }
            }
          } catch (_err) {
            // Ignore transient feedback errors.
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
              `"I saw the Hey Kiddo warning about ${alert.scamCategory}. You did the right thing checking. Please hang up on that caller now—everything is safe."`;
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

        // Real-time SOS Stream via Server-Sent Events + 2.5s serverless polling fallback
        function connectSosStream() {
          // Always keep a lightweight 2.5s fallback poll when SSE is disconnected (e.g., Vercel serverless).
          setInterval(() => {
            if (!state.sseConnected) {
              fetchAlerts();
            }
          }, 2500);

          if (!('EventSource' in window)) {
            return;
          }

          const source = new EventSource('/api/sos/stream');
          const handleEvent = (event) => {
            try {
              const data = JSON.parse(event.data);
              renderSosDashboard(data.alerts, data.feedbackStats);
            } catch (_err) {
              // Ignore malformed SSE payload.
            }
          };

          source.addEventListener('sos_init', handleEvent);
          source.addEventListener('sos_alert', handleEvent);
          source.addEventListener('sos_update', handleEvent);
          source.addEventListener('sos_resolved', handleEvent);
          source.addEventListener('sos_feedback', handleEvent);
          source.addEventListener('sos_cleared', handleEvent);

          source.onopen = () => {
            state.sseConnected = true;
            el.sosConnectionBadge.querySelector('span:last-child').textContent = 'Live Shield Link Active';
          };

          source.onerror = () => {
            state.sseConnected = false;
            el.sosConnectionBadge.querySelector('span:last-child').textContent = 'Live Sync Active (Polling)';
          };
        }

        async function openQrPairingModal() {
          if (!el.qrModal) return;
          el.qrModal.hidden = false;
          el.qrLanNote.textContent = 'Generating pairing QR code...';
          el.qrSvgContainer.replaceChildren();

          try {
            const response = await fetch('/api/qr?view=guardian');
            if (!response.ok) throw new Error('QR generation failed');
            const data = await response.json();
            if (data.dataUrl) {
              const img = document.createElement('img');
              img.src = data.dataUrl;
              img.alt = 'Guardian QR Code';
              img.className = 'qr-image';
              img.width = 220;
              img.height = 220;
              el.qrSvgContainer.replaceChildren(img);
            }
            if (data.url) {
              el.qrPairingUrl.href = data.url;
              el.qrPairingUrl.textContent = data.url;
              el.qrLanNote.textContent = data.isLanRedirect
                ? 'Detected local Wi-Fi IP so your phone can connect directly:'
                : 'Scan or open this live Guardian link:';
            }
          } catch (_err) {
            el.qrLanNote.textContent = 'Could not generate QR right now. Open /?view=guardian directly.';
          }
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
        if (el.viewSwitcher) {
          el.viewSwitcher.addEventListener('click', (event) => {
            const btn = event.target.closest('.view-switch-btn');
            if (!btn) return;
            applyViewMode(btn.dataset.view);
          });
        }

        el.languagePills.addEventListener('click', (event) => {
          const btn = event.target.closest('.lang-pill');
          if (!btn) return;
          const newLang = btn.dataset.lang;
          stopAllAudio();
          applyLanguageUI(newLang);

          if (!el.verdictCard.hidden && state.lastAnalyzedRequest) {
            runSafetyCheck({
              ...state.lastAnalyzedRequest,
        skipSos: true,
              manualLanguageOverride: true
            });
          }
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
          el.editContactToggle.textContent = isHidden ? 'Done' : 'Change';
        });

        el.trustedNameInput.addEventListener('input', () => {
          state.contactName = el.trustedNameInput.value.trim() || 'Family Guardian';
          updateContactDisplay();
          savePreferences();
        });

        el.trustedPhoneInput.addEventListener('input', () => {
          state.contactPhone = el.trustedPhoneInput.value.trim() || '+91 98765 43210';
          updateContactDisplay();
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
          const ui = LANGUAGE_UI[state.language] || LANGUAGE_UI['en-IN'];
          state.voiceMuted = !state.voiceMuted;
          el.voiceMuteToggle.setAttribute('aria-pressed', state.voiceMuted ? 'true' : 'false');
          el.voiceMuteToggle.textContent = state.voiceMuted ? ui.voiceRepliesMuted : ui.voiceRepliesOn;
          if (state.voiceMuted) {
            stopAllAudio();
          }
        });

        el.replayVoiceBtn.addEventListener('click', () => {
          if (
            state.lastAudioUrl ||
            state.lastSpokenText ||
            state.lastPhoneticSpeech ||
            state.lastEnglishFallback
          ) {
            speakText(
              state.lastSpokenText,
              state.lastSpokenLang || state.language,
              state.lastPhoneticSpeech,
              state.lastEnglishFallback,
              state.lastAudioUrl
            );
          }
        });

        if (el.resetContextBtn) {
          el.resetContextBtn.addEventListener('click', resetConversationContext);
        }

        if (el.quietCheckinBtn) {
          el.quietCheckinBtn.addEventListener('click', sendQuietCheckInToGuardian);
        }

        if (el.goldenHourToggle) {
          el.goldenHourToggle.addEventListener('click', () => {
            const willOpen = el.goldenHourDrawer.hidden;
            el.goldenHourDrawer.hidden = !willOpen;
            el.goldenHourToggle.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
          });
        }

        if (el.copyEvidenceBtn) {
          el.copyEvidenceBtn.addEventListener('click', async () => {
            const textToCopy = el.goldenEvidenceText ? el.goldenEvidenceText.textContent : '';
            if (!textToCopy) return;
            try {
              if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
                await navigator.clipboard.writeText(textToCopy);
              } else {
                const ta = document.createElement('textarea');
                ta.value = textToCopy;
                ta.style.position = 'fixed';
                ta.style.opacity = '0';
                document.body.appendChild(ta);
                ta.select();
                document.execCommand('copy');
                document.body.removeChild(ta);
              }
              el.copyEvidenceStatus.hidden = false;
              el.copyEvidenceStatus.textContent = 'Copied!';
            } catch (_err) {
              el.copyEvidenceStatus.hidden = false;
              el.copyEvidenceStatus.textContent = 'Select and copy the summary box above.';
            }
          });
        }

        if (el.sosFeed) {
          el.sosFeed.addEventListener('click', (event) => {
            const btn = event.target.closest('button[data-action]');
            if (!btn) return;
            const action = btn.dataset.action;
            const alertId = btn.dataset.alertId;
            if (!alertId) return;
            if (action === 'confirm-scam') {
              submitAlertFeedback(alertId, 'confirmed_scam');
            } else if (action === 'mark-safe') {
              submitAlertFeedback(alertId, 'marked_safe');
            } else if (action === 'call-elder') {
              const found = state.alerts.find((a) => a.id === alertId) || null;
              openCallOverlay(found);
            }
          });
        }

        if (el.pairQrBtn) {
          el.pairQrBtn.addEventListener('click', openQrPairingModal);
        }

        if (el.closeQrModalBtn) {
          el.closeQrModalBtn.addEventListener('click', () => {
            el.qrModal.hidden = true;
          });
        }

        if (el.qrModal) {
          el.qrModal.addEventListener('click', (event) => {
            if (event.target === el.qrModal) {
              el.qrModal.hidden = true;
            }
          });
        }

        el.quickAskForm.addEventListener('submit', (event) => {
          event.preventDefault();
          stopAllAudio();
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
          stopAllAudio();
          const cards = Array.from(el.messageCardsGrid.querySelectorAll('.sms-card'));
          const cardIndex = cards.indexOf(card);
          runSafetyCheck({
            text: card.dataset.cardText,
            cardId: card.dataset.cardId || (cardIndex >= 0 ? `sms_${cardIndex + 1}` : null),
            source: 'message-card'
          });
        });

        el.scenarioChipsGrid.addEventListener('click', (event) => {
          const chip = event.target.closest('.scenario-chip');
          if (!chip) return;
          stopAllAudio();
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
        const urlView = new URLSearchParams(window.location.search).get('view');
        if (urlView === 'elder' || urlView === 'guardian' || urlView === 'split') {
          state.viewMode = urlView;
        }
        applyViewMode(state.viewMode);
        updateContactDisplay();
        applyLanguageUI(state.language);
        checkBackendHealth();
        fetchAlerts();
        connectSosStream();
      }) ();
