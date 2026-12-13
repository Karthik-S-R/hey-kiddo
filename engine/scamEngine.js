'use strict';

const fs = require('fs');
const path = require('path');
const { SarvamAIClient } = require('sarvamai');

/**
 * Hey Kiddo — Local 6-Language Indian Scam Intelligence Engine
 *
 * Runs 100% locally with zero API keys required.
 * Supports English (en-IN), Hindi (hi-IN), Kannada (kn-IN), Tamil (ta-IN),
 * Telugu (te-IN), and Malayalam (ml-IN), including natural code-switching.
 */

const NEURAL_VOICES = {
  'en-IN': 'en-IN-NeerjaNeural',
  'hi-IN': 'hi-IN-SwaraNeural',
  'kn-IN': 'kn-IN-SapnaNeural',
  'ta-IN': 'ta-IN-PallaviNeural',
  'te-IN': 'te-IN-ShrutiNeural',
  'ml-IN': 'ml-IN-SobhanaNeural'
};

const SUPPORTED_LANGUAGES = {
  'en-IN': {
    code: 'en-IN',
    label: 'English (India)',
    nativeLabel: 'English',
    wakePhrase: 'Hey Kiddo',
    ttsFallbackOrder: ['en-IN', 'en-GB', 'en-US']
  },
  'hi-IN': {
    code: 'hi-IN',
    label: 'Hindi',
    nativeLabel: 'हिन्दी',
    wakePhrase: 'Suno Baccha',
    ttsFallbackOrder: ['hi-IN', 'en-IN']
  },
  'kn-IN': {
    code: 'kn-IN',
    label: 'Kannada',
    nativeLabel: 'ಕನ್ನಡ',
    wakePhrase: 'Nodu Putta',
    ttsFallbackOrder: ['kn-IN', 'en-IN', 'hi-IN']
  },
  'ta-IN': {
    code: 'ta-IN',
    label: 'Tamil',
    nativeLabel: 'தமிழ்',
    wakePhrase: 'Paaru Kannu',
    ttsFallbackOrder: ['ta-IN', 'en-IN', 'hi-IN']
  },
  'te-IN': {
    code: 'te-IN',
    label: 'Telugu',
    nativeLabel: 'తెలుగు',
    wakePhrase: 'Choodu Bangaram',
    ttsFallbackOrder: ['te-IN', 'en-IN', 'hi-IN']
  },
  'ml-IN': {
    code: 'ml-IN',
    label: 'Malayalam',
    nativeLabel: 'മലയാളം',
    wakePhrase: 'Kelkku Ponnu',
    ttsFallbackOrder: ['ml-IN', 'en-IN', 'hi-IN']
  }
};

const RISK_META = {
  CRITICAL: {
    level: 'CRITICAL',
    tone: 'danger',
    triggerSos: true,
    confidenceBadge: 'High-Confidence Scam Alert',
    labels: {
      'en-IN': 'Critical Alert — Hang Up Now',
      'hi-IN': 'गंभीर चेतावनी — अभी फ़ोन काटें',
      'kn-IN': 'ತೀವ್ರ ಎಚ್ಚರಿಕೆ — ಈಗಲೇ ಕರೆ ಕಟ್ ಮಾಡಿ',
      'ta-IN': 'மிக முக்கிய எச்சரிக்கை — உடனே அழைப்பைத் துண்டிக்கவும்',
      'te-IN': 'తీవ్రమైన హెచ్చరిక — వెంటనే కాల్ కట్ చేయండి',
      'ml-IN': 'അതീവ ജാഗ്രത — ഉടൻ തന്നെ ഫോൺ കട്ട് ചെയ്യൂ'
    }
  },
  HIGH: {
    level: 'HIGH',
    tone: 'danger',
    triggerSos: true,
    confidenceBadge: 'High-Confidence Scam Alert',
    labels: {
      'en-IN': 'High Risk — Do Not Share Anything',
      'hi-IN': 'उच्च जोखिम — कुछ भी साझा न करें',
      'kn-IN': 'ಹೆಚ್ಚಿನ ಅಪಾಯ — ಏನನ್ನೂ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ',
      'ta-IN': 'அதிக ஆபத்து — எதையும் பகிர வேண்டாம்',
      'te-IN': 'పెద్ద ప్రమాదం — ఏ వివరాలు చెప్పకండి',
      'ml-IN': 'വലിയ അപകടം — ഒന്നും പങ്കുവെക്കരുത്'
    }
  },
  UNCERTAIN: {
    level: 'UNCERTAIN',
    tone: 'uncertain',
    triggerSos: false,
    confidenceBadge: 'Uncertain — Pause & Check With Guardian',
    labels: {
      'en-IN': 'Uncertain — Pause & Check With Family',
      'hi-IN': 'संदिग्ध — रुकें और परिवार से पूछें',
      'kn-IN': 'ಅನಿಶ್ಚಿತ — ನಿಲ್ಲಿ ಮತ್ತು ಕುಟುಂಬದವರನ್ನು ಕೇಳಿ',
      'ta-IN': 'உறுதியற்றது — நிறுத்தி குடும்பத்தாரிடம் கேளுங்கள்',
      'te-IN': 'అనిశ్చితం — ఆగి కుటుంబ సభ్యులను అడగండి',
      'ml-IN': 'ഉറപ്പില്ല — നിർത്തി വീട്ടുകാരോട് ചോദിക്കൂ'
    }
  },
  SAFE_WITH_CAUTION: {
    level: 'SAFE_WITH_CAUTION',
    tone: 'safe',
    triggerSos: false,
    confidenceBadge: 'Verified Safe Pattern',
    labels: {
      'en-IN': 'Safe With Gentle Caution',
      'hi-IN': 'सुरक्षित — बस थोड़ी सावधानी रखें',
      'kn-IN': 'ಸುರಕ್ಷಿತ — ಸ್ವಲ್ಪ ಎಚ್ಚರಿಕೆಯಿಂದಿರಿ',
      'ta-IN': 'பாதுகாப்பானது — சிறிய கவனத்துடன் இருக்கவும்',
      'te-IN': 'సురక్షితం — చిన్న జాగ్రత్తతో ఉండండి',
      'ml-IN': 'സുരക്ഷിതം — ചെറിയൊരു ശ്രദ്ധ മതി'
    }
  }
};

/**
 * Localized guidance for each of the 7 core Indian scenarios plus phishing link
 * and general safety fallback scenarios.
 */
const SCENARIO_PROFILES = {
  digital_arrest: {
    id: 'digital_arrest',
    audioId: 'digital_arrest',
    risk: 'CRITICAL',
    category: {
      'en-IN': 'Fake Police / "Digital Arrest" Video Call',
      'hi-IN': 'नकली पुलिस / "डिजिटल अरेस्ट" वीडियो कॉल',
      'kn-IN': 'ನಕಲಿ ಪೊಲೀಸ್ / "ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್" ವಿಡಿಯೋ ಕರೆ',
      'ta-IN': 'போலி போலீஸ் / "டிஜிட்டல் அரெஸ்ட்" வீடியோ அழைப்பு',
      'te-IN': 'నకిలీ పోలీస్ / "డిజిటల్ అరెస్ట్" వీడియో కాల్',
      'ml-IN': 'വ്യാജ പോലീസ് / "ഡിജിറ്റൽ അറസ്റ്റ്" വീഡിയോ കോൾ'
    },
    spoken: {
      'en-IN': 'Take a deep breath, you are completely safe. Real Indian police, CBI, or courts never arrest anyone on a video call and never ask you to stay on camera or send money for verification. This is a fake Digital Arrest call. Put the phone down right now; I am calling your family guardian to check in with you.',
      'hi-IN': 'बिलकुल घबराइए मत, आप पूरी तरह सुरक्षित हैं। असली पुलिस, सीबीआई या कोर्ट कभी वीडियो कॉल पर किसी को गिरफ्तार नहीं करते और न ही पैसे मांगते हैं। यह नकली डिजिटल अरेस्ट का झांसा है। अभी फ़ोन काट दीजिए, मैंने आपके अपनों को तुरंत सूचना भेज दी है।',
      'kn-IN': 'ಭಯಪಡಬೇಡಿ, ನೀವು ಸಂಪೂರ್ಣ ಸುರಕ್ಷಿತವಾಗಿದ್ದೀರಿ. ನಿಜವಾದ ಪೊಲೀಸರು, ಸಿಬಿಐ ಅಥವಾ ನ್ಯಾಯಾಲಯ ಎಂದಿಗೂ ವಿಡಿಯೋ ಕರೆಯಲ್ಲಿ ಬಂಧಿಸುವುದಿಲ್ಲ ಮತ್ತು ಹಣ ಕೇಳುವುದಿಲ್ಲ. ಇದು ನಕಲಿ ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್ ಮೋಸ. ಈಗಲೇ ಕರೆ ಕಟ್ ಮಾಡಿ, ನಿಮ್ಮ ಮನೆಯವರಿಗೆ ತಕ್ಷಣ ಮಾಹಿತಿ ಕಳುಹಿಸಿದ್ದೇನೆ.',
      'ta-IN': 'பயப்படாதீர்கள், நீங்கள் முழுமையாகப் பாதுகாப்பாக இருக்கிறீர்கள். உண்மையான போலீஸ், சிபிஐ அல்லது நீதிமன்றம் எப்போதும் வீடியோ காலில் கைது செய்யாது, பணமும் கேட்காது. இது போலி டிஜிட்டல் அரெஸ்ட் மோசடி. உடனே அழைப்பைத் துண்டியுங்கள், உங்கள் குடும்பத்தினருக்குத் தகவல் அனுப்பிவிட்டேன்.',
      'te-IN': 'అస్సలు భయపడకండి, మీరు పూర్తిగా సురక్షితంగా ఉన్నారు. నిజమైన పోలీసులు, సీబీఐ లేదా కోర్టు ఎప్పుడూ వీడియో కాల్‌లో అరెస్ట్ చేయరు, డబ్బు అడగరు. ఇది నకిలీ డిజిటల్ అరెస్ట్ మోసం. వెంటనే కాల్ కట్ చేయండి, మీ కుటుంబ సభ్యులకు వెంటనే సమాచారం పంపాను.',
      'ml-IN': 'ഒട്ടും പേടിക്കണ്ട, നിങ്ങൾ പൂർണ്ണമായും സുരക്ഷിതനാണ്. യഥാർത്ഥ പോലീസോ സി.ബി.ഐയോ കോടതികളോ ഒരിക്കലും വീഡിയോ കോളിലൂടെ അറസ്റ്റ് ചെയ്യുകയോ പണം ആവശ്യപ്പെടുകയോ ചെയ്യില്ല. ഇതൊരു വ്യാജ ഡിജിറ്റൽ അറസ്റ്റ് തട്ടിപ്പാണ്. ഉടൻ ഫോൺ കട്ട് ചെയ്യൂ, വീട്ടുകാർക്ക് സന്ദേശം അയച്ചിട്ടുണ്ട്.'
    },
    phoneticSpeech: {
      'en-IN': 'Take a deep breath, you are completely safe. Real Indian police, CBI, or courts never arrest anyone on a video call and never ask you to stay on camera or send money for verification. This is a fake Digital Arrest call. Put the phone down right now; I am calling your family guardian to check in with you.',
      'hi-IN': 'Bilkul ghabraaiye mat, aap poori tarah surakshit hain. Asli police, CBI, ya court kabhi video call par kisi ko giraftaar nahi karte, aur na hi paise maangte hain. Yeh nakli Digital Arrest ka jhaansa hai. Abhi phone kaat deejiye, maine aapke apnon ko turant soochana bhej di hai.',
      'kn-IN': 'Bhayapadabedi, neevu sampoorna surakshitavaagiddeeri. Nijavaada poleesaru, CBI, athava nyaayaalaya endigoo video kareyalli bandhisuvudilla mattu hana keluvudilla. Idu nakali Digital Arrest mosa. Eegale kare cut maadi, nimma maneyavarige takshana maahiti kaluhisiddene.',
      'ta-IN': 'Bayappadaadheergal, neengal muzhumaiyaaga paadhugaappaaga irukkireergal. Unmaiyaana police, CBI, alladhu needhimandram eppodhum video callil kaidhu seyyaadhu, panamum ketkaadhu. Idhu poli Digital Arrest mosadi. Udane azhaippai thundiyungal, ungal kudumbaththinarukku thagaval anuppivitten.',
      'te-IN': 'Assalu bhayapadakandi, meeru poortigaa surakshitangaa unnaaru. Nijamaina poleesulu, CBI, ledaa court eppudoo video call lo arrest cheyaru, dabbu adagaru. Idi nakilee Digital Arrest mosam. Ventane call cut cheyandi, mee kutumba sabhyulaku ventane samaachaaram pampaanu.',
      'ml-IN': 'Ottum pedikkanda, ningal poornamaayum surakshitanaan. Yathaartha poleeso, CBI yo, kodathikalo orikkalum video call iloode arrest cheyyukayo panam aavashyappedukayo cheyyilla. Idhoru vyaaja Digital Arrest thattippaanu. Udan phone cut cheyyoo, veettukaarkku sandesham ayachittundu.'
    },
    steps: {
      'en-IN': [
        'End the video or phone call immediately.',
        'Do not transfer any money or show your Aadhaar or bank passbook on camera.',
        'Wait for your Trusted Contact to call you back in a moment.'
      ],
      'hi-IN': [
        'यह वीडियो या फ़ोन कॉल तुरंत काट दें।',
        'कैमरे पर आधार, पैन या बैंक की जानकारी न दिखाएं और कोई पैसा न भेजें।',
        'अपने विश्वसनीय परिवारजन के वापस फ़ोन आने का इंतजार करें।'
      ],
      'kn-IN': [
        'ಈ ವಿಡಿಯೋ ಅಥವಾ ಫೋನ್ ಕರೆಯನ್ನು ತಕ್ಷಣ ಕಟ್ ಮಾಡಿ.',
        'ಕ್ಯಾಮೆರಾ ಮುಂದೆ ಆಧಾರ್ ಅಥವಾ ಬ್ಯಾಂಕ್ ವಿವರ ತೋರಿಸಬೇಡಿ, ಹಣ ಕಳುಹಿಸಬೇಡಿ.',
        'ನಿಮ್ಮ ಕುಟುಂಬದವರು ಈಗಲೇ ಕರೆ ಮಾಡುತ್ತಾರೆ, ನಿಶ್ಚಿಂತೆಯಾಗಿರಿ.'
      ],
      'ta-IN': [
        'இந்த வீடியோ அல்லது தொலைபேசி அழைப்பை உடனே துண்டிக்கவும்.',
        'கேமராவில் ஆதார், வங்கி விவரம் காட்ட வேண்டாம்; பணம் அனுப்ப வேண்டாம்.',
        'உங்கள் குடும்பத்தினர் உடனே திரும்ப அழைப்பார்கள், அமைதியாக இருங்கள்.'
      ],
      'te-IN': [
        'ఈ వీడియో లేదా ఫోన్ కాల్‌ను వెంటనే కట్ చేయండి.',
        'కెమెరాలో ఆధార్ లేదా బ్యాంక్ వివరాలు చూపించకండి, డబ్బు పంపకండి.',
        'మీ కుటుంబ సభ్యులు వెంటనే తిరిగి కాల్ చేస్తారు, ప్రశాంతంగా ఉండండి.'
      ],
      'ml-IN': [
        'ഈ വീഡിയോ കോൾ അല്ലെങ്കിൽ ഫോൺ കോൾ ഉടൻ കട്ട് ചെയ്യുക.',
        'ക്യാമറയ്ക്ക് മുന്നിൽ ആധാറോ ബാങ്ക് വിവരങ്ങളോ കാണിക്കരുത്, പണം അയക്കരുത്.',
        'നിങ്ങളുടെ പ്രിയപ്പെട്ടവർ ഉടൻ തിരിച്ചു വിളിക്കും, സമാധാനമായിരിക്കൂ.'
      ]
    }
  },

  fake_delivery_otp: {
    id: 'fake_delivery_otp',
    audioId: 'delivery_otp',
    risk: 'HIGH',
    category: {
      'en-IN': 'Fake Doorstep Delivery Cancellation OTP',
      'hi-IN': 'नकली डिलीवरी कैंसल करने का ओटीपी झांसा',
      'kn-IN': 'ನಕಲಿ ಡೆಲಿವರಿ ರದ್ದುಗೊಳಿಸುವ ಒಟಿಪಿ ಮೋಸ',
      'ta-IN': 'போலி டெலிவரி ரத்து ஓடிபி மோசடி',
      'te-IN': 'నకిలీ డెలివరీ క్యాన్సిల్ ఓటీపీ మోసం',
      'ml-IN': 'വ്യാജ ഡെലിവറി ക്യാൻസലേഷൻ ഒ.ടി.പി തട്ടിപ്പ്'
    },
    spoken: {
      'en-IN': 'Please do not read out that 6-digit code! A real delivery rider never needs a bank or phone-forwarding code to cancel a parcel. If you did not order anything, simply close the door politely and do not share any numbers from your SMS.',
      'hi-IN': 'कृपया वह 6 अंकों का कोड बिलकुल मत बताइए! अगर आपने कोई सामान नहीं मंगाया है, तो डिलीवरी कैंसल करने के लिए किसी ओटीपी की जरूरत नहीं होती। यह आपके खाते में घुसने की चाल है। बस दरवाज़ा बंद कर दें और कोई नंबर साझा न करें।',
      'kn-IN': 'ದಯವಿಟ್ಟು ಆ 6 ಅಂಕಿಯ ಕೋಡ್ ಅನ್ನು ಹೇಳಬೇಡಿ! ನೀವು ಯಾವುದೇ ಪಾರ್ಸೆಲ್ ಆರ್ಡರ್ ಮಾಡದಿದ್ದರೆ, ಅದನ್ನು ರದ್ದು ಮಾಡಲು ಯಾವುದೇ ಬ್ಯಾಂಕ್ ಒಟಿಪಿ ಅಗತ್ಯವಿಲ್ಲ. ಮೃದುವಾಗಿ ಬೇಡ ಎಂದು ಹೇಳಿ ಬಾಗಿಲು ಮುಚ್ಚಿ, ಯಾವ ನಂಬರ್ ಕೂಡ ಕೊಡಬೇಡಿ.',
      'ta-IN': 'தயவுசெய்து அந்த 6 இலக்க எண்ணைச் சொல்லாதீர்கள்! நீங்கள் எந்தப் பொருளும் ஆர்டர் செய்யவில்லை என்றால், அதை ரத்து செய்ய எந்த ஓடிபியும் தேவையில்லை. எந்தக் குறியீட்டையும் பகிராமல் கதவைப் பாதுகாப்பாக மூடிவிடுங்கள்.',
      'te-IN': 'దయచేసి ఆ 6 అంకెల కోడ్ అస్సలు చెప్పకండి! మీరు ఏమీ ఆర్డర్ చేయకపోతే, పార్శిల్ క్యాన్సిల్ చేయడానికి ఎలాంటి ఓటీపీ అవసరం ఉండదు. సున్నితంగా వద్దని చెప్పి తలుపు వేయండి, ఏ నంబరూ ఇవ్వకండి.',
      'ml-IN': 'ദയവായി ആ 6 അക്ക കോഡ് പറയരുത്! നിങ്ങൾ ഒന്നും ഓർഡർ ചെയ്തിട്ടില്ലെങ്കിൽ അത് ക്യാൻസൽ ചെയ്യാൻ ഒരു ഒ.ടി.പിയും ആവശ്യമില്ല. നമ്പർ പങ്കുവെക്കാതെ സുരക്ഷിതമായി വാതിൽ അടയ്ക്കൂ.'
    },
    phoneticSpeech: {
      'en-IN': 'Please do not read out that six digit code. A real delivery rider never needs a bank or phone-forwarding code to cancel a parcel. If you did not order anything, simply close the door politely and do not share any numbers from your SMS.',
      'hi-IN': 'Kripaya woh chheh ankon ka code bilkul mat bataaiye. Agar aapne koi saamaan nahi mangaaya hai, toh delivery cancel karne ke liye kisi OTP ki zaroorat nahi hoti. Yeh aapke khaate mein ghusne ki chaal hai. Bas darwaaza band kar dein aur koi number saajha na karein.',
      'kn-IN': 'Dayavittu aa aaru ankiya code annu helabedi. Neevu yaavude parcel order maadadiddare, adannu raddu maadalu yaavude bank OTP agatyavilla. Mruduvaagi beda endu heli baagilu mucchi, yaava number kooda kodabedi.',
      'ta-IN': 'Thayavu seidhu andha aaru ilakka ennai sollaadheergal. Neengal endha porulum order seiyavillai endraal, adhai raththu seiya endha OTP yum thevaiyillai. Endha kuriyittaiyum pagiraamal kadhavai paadhugaappaaga moodividungal.',
      'te-IN': 'Dayachesi aa aaru ankela code assalu cheppakandi. Meeru emi order cheyakapothe, parcel cancel cheyadaaniki elaanti OTP avasaram undadu. Sunnitangaa vaddani cheppi thalupu veyandi, ye numberoo ivvakandi.',
      'ml-IN': 'Dayavaayi aa aaru akka code parayaruthu. Ningal onnum order cheythittillengil athu cancel cheyyaan oru OTP yum aavashyamilla. Number panguvekkaathe surakshitamaayi vaathil adaykkoo.'
    },
    steps: {
      'en-IN': [
        'Do not share any 6-digit SMS code or dial any *21* / *401* forwarding numbers.',
        'Tell the person to take the parcel back without any code.',
        'I have alerted your Trusted Contact so they can check in.'
      ],
      'hi-IN': [
        'एसएमएस में आया 6 अंकों का कोड या कोई *21* जैसा नंबर न बताएं और न डायल करें।',
        'डिलीवरी वाले से कहें कि बिना किसी कोड के पार्सल वापस ले जाए।',
        'आपके विश्वसनीय परिवारजन को अभी सूचना भेज दी गई है।'
      ],
      'kn-IN': [
        'ಎಸ್‌ಎಂಎಸ್‌ನಲ್ಲಿ ಬಂದ 6 ಅಂಕಿಯ ಕೋಡ್ ಹೇಳಬೇಡಿ ಮತ್ತು *21* ನಂತಹ ನಂಬರ್ ಡಯಲ್ ಮಾಡಬೇಡಿ.',
        'ಯಾವುದೇ ಕೋಡ್ ಇಲ್ಲದೆ ಪಾರ್ಸೆಲ್ ವಾಪಸ್ ತೆಗೆದುಕೊಂಡು ಹೋಗಲು ಹೇಳಿ.',
        'ನಿಮ್ಮ ಕುಟುಂಬದವರಿಗೆ ಈಗಲೇ ಎಚ್ಚರಿಕೆ ಕಳುಹಿಸಲಾಗಿದೆ.'
      ],
      'ta-IN': [
        'எஸ்எம்எஸ் 6 இலக்கக் குறியீட்டைச் சொல்லாதீர்கள்; *21* போன்ற எண்களை அழைக்காதீர்கள்.',
        'எந்தக் குறியீடும் இல்லாமல் பார்சலைத் திரும்ப எடுத்துச் செல்லச் சொல்லுங்கள்.',
        'உங்கள் நம்பிக்கையான குடும்பத்தினருக்குத் தகவல் அனுப்பப்பட்டுள்ளது.'
      ],
      'te-IN': [
        'ఎస్‌ఎంఎస్‌లోని 6 అంకెల కోడ్ చెప్పకండి, *21* లాంటి నంబర్లు డయల్ చేయకండి.',
        'ఏ కోడ్ లేకుండానే పార్శిల్ వెనక్కి తీసుకెళ్లమని చెప్పండి.',
        'మీ నమ్మకమైన కుటుంబ సభ్యులకు వెంటనే సమాచారం వెళ్లింది.'
      ],
      'ml-IN': [
        'എസ്.എം.എസിൽ വന്ന 6 അക്ക കോഡ് പറയരുത്, *21* പോലുള്ള നമ്പറുകൾ ഡയൽ ചെയ്യരുത്.',
        'കോഡ് ഒന്നുമില്ലാതെ തന്നെ പാഴ്സൽ തിരികെ കൊണ്ടുപോകാൻ പറയൂ.',
        'നിങ്ങളുടെ പ്രിയപ്പെട്ടവർക്ക് ഇപ്പോൾ തന്നെ അറിയിപ്പ് നൽകിയിട്ടുണ്ട്.'
      ]
    }
  },

  bank_kyc_freeze: {
    id: 'bank_kyc_freeze',
    audioId: 'bank_kyc',
    risk: 'HIGH',
    category: {
      'en-IN': 'Fake Bank KYC / Pension Account Freeze Call',
      'hi-IN': 'नकली बैंक केवाईसी / पेंशन खाता बंद होने का डर',
      'kn-IN': 'ನಕಲಿ ಬ್ಯಾಂಕ್ ಕೆವೈಸಿ / ಪಿಂಚಣಿ ಖಾತೆ ಸ್ಥಗಿತ ಬೆದರಿಕೆ',
      'ta-IN': 'போலி வங்கி கேஒய்சி / ஓய்வூதியக் கணக்கு முடக்க மிரட்டல்',
      'te-IN': 'నకిలీ బ్యాంక్ కేవైసీ / పెన్షన్ ఖాతా ఆగిపోతుందనే బెదిరింపు',
      'ml-IN': 'വ്യാജ ബാങ്ക് കെ.വൈ.സി / പെൻഷൻ അക്കൗണ്ട് ബ്ലോക്ക് ഭീഷണി'
    },
    spoken: {
      'en-IN': 'Do not worry—your pension and bank account are not being frozen today. Real banks never ask for your OTP, ATM PIN, or KYC updates over a sudden phone call or text link. Hang up safely; we can always walk into your bank branch together if anything is ever needed.',
      'hi-IN': 'चिंता मत कीजिए—आपका बैंक खाता या पेंशन आज बंद नहीं हो रही है। कोई भी असली बैंक फ़ोन कॉल या मैसेज के लिंक से केवाईसी, एटीएम पिन या ओटीपी नहीं मांगता। अभी फ़ोन रख दीजिए, जरूरत हो तो हम खुद बैंक जाकर पता करेंगे।',
      'kn-IN': 'ಚಿಂತೆ ಮಾಡಬೇಡಿ—ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಖಾತೆ ಅಥವಾ ಪಿಂಚಣಿ ಇಂದು ಬಂದ್ ಆಗುವುದಿಲ್ಲ. ನಿಜವಾದ ಬ್ಯಾಂಕ್ ಎಂದಿಗೂ ಫೋನ್ ಕರೆ ಅಥವಾ ಲಿಂಕ್ ಮೂಲಕ ಕೆವೈಸಿ, ಎಟಿಎಂ ಪಿನ್ ಅಥವಾ ಒಟಿಪಿ ಕೇಳುವುದಿಲ್ಲ. ಈಗಲೇ ಕರೆ ಕಟ್ ಮಾಡಿ, ಬೇಕಾದರೆ ನೇರವಾಗಿ ಬ್ಯಾಂಕ್ ಶಾಖೆಗೆ ಹೋಗೋಣ.',
      'ta-IN': 'கவலைப்படாதீர்கள்—உங்கள் வங்கிக் கணக்கோ ஓய்வூதியமோ இன்று முடக்கப்படவில்லை. உண்மையான வங்கி எப்போதும் தொலைபேசி அழைப்பு அல்லது லிங்க் வழியாக கேஒய்சி, ஏடிஎம் பின் அல்லது ஓடிபி கேட்காது. உடனே அழைப்பைத் துண்டியுங்கள்.',
      'te-IN': 'కంగారు పడకండి—మీ బ్యాంక్ ఖాతా లేదా పెన్షన్ ఈరోజు ఆగిపోవడం లేదు. నిజమైన బ్యాంక్ ఎప్పుడూ ఫోన్ కాల్ లేదా లింక్ ద్వారా కేవైసీ, ఏటీఎం పిన్ లేదా ఓటీపీ అడగదు. వెంటనే కాల్ కట్ చేయండి, అవసరమైతే నేరుగా బ్యాంక్‌కు వెళ్దాం.',
      'ml-IN': 'പേടിക്കേണ്ട—നിങ്ങളുടെ ബാങ്ക് അക്കൗണ്ടോ പെൻഷനോ ഇന്ന് ബ്ലോക്ക് ആകില്ല. യഥാർത്ഥ ബാങ്കുകൾ ഒരിക്കലും ഫോൺ വിളിച്ചോ ലിങ്ക് വഴിയോ ഒ.ടി.പിയോ എ.ടി.എം പിൻ നമ്പറോ ചോദിക്കില്ല. ഫോൺ കട്ട് ചെയ്യൂ, ആവശ്യമെങ്കിൽ ബാങ്കിൽ നേരിട്ട് പോകാം.'
    },
    phoneticSpeech: {
      'en-IN': 'Do not worry, your pension and bank account are not being frozen today. Real banks never ask for your OTP, ATM PIN, or KYC updates over a sudden phone call or text link. Hang up safely; we can always walk into your bank branch together if anything is ever needed.',
      'hi-IN': 'Chinta mat keejiye, aapka bank khaata ya pension aaj band nahi ho rahi hai. Koi bhi asli bank phone call ya message ke link se KYC, ATM PIN, ya OTP nahi maangta. Abhi phone rakh deejiye, zaroorat ho toh hum khud bank jaakar pata karenge.',
      'kn-IN': 'Chinte maadabedi, nimma bank khaate athava pension indu band aaguvudilla. Nijavaada bank endigoo phone kare athava link moolaka KYC, ATM PIN, athava OTP keluvudilla. Eegale kare cut maadi, bekaadare neravaagi bank shaakhege hogona.',
      'ta-IN': 'Kavalappadaadheergal, ungal vangi kanakko oivoodhiyamo indru mudakkappadavillai. Unmaiyaana vangi eppodhum tholaipesi azhaippu alladhu link vazhiyaaga KYC, ATM PIN, alladhu OTP ketkaadhu. Udane azhaippai thundiyungal.',
      'te-IN': 'Kangaaru padakandi, mee bank khaathaa ledaa pension eeroju aagipovadam ledu. Nijamaina bank eppudoo phone call ledaa link dwaara KYC, ATM PIN, ledaa OTP adagadu. Ventane call cut cheyandi, avasaramaithe nerugaa bank ku veldaam.',
      'ml-IN': 'Pedikkenda, ningalude bank account o pension o innu block aakilla. Yathaartha bankukal orikkalum phone vilicho link vazhiyo OTP yo ATM PIN number o chodikkilla. Phone cut cheyyoo, aavashyamengil bankil nerittu pokaam.'
    },
    steps: {
      'en-IN': [
        'Hang up the call and do not tap any link sent by SMS or WhatsApp.',
        'Never tell anyone your debit card number, CVV, PIN, or OTP.',
        'If unsure later, visit your local bank branch or call the number printed on your passbook.'
      ],
      'hi-IN': [
        'फ़ोन तुरंत काट दें और मैसेज में आए किसी भी लिंक को न छुएं।',
        'एटीएम कार्ड नंबर, सीवीवी, पिन या ओटीपी किसी को न बताएं।',
        'मन में शंका हो तो पासबुक पर लिखे नंबर पर या सीधे बैंक शाखा में बात करें।'
      ],
      'kn-IN': [
        'ಕರೆಯನ್ನು ತಕ್ಷಣ ಕಟ್ ಮಾಡಿ ಮತ್ತು ಮೆಸೇಜ್‌ನಲ್ಲಿ ಬಂದ ಲಿಂಕ್ ಒತ್ತಬೇಡಿ.',
        'ನಿಮ್ಮ ಡೆಬಿಟ್ ಕಾರ್ಡ್ ಸಂಖ್ಯೆ, ಪಿನ್ ಅಥವಾ ಒಟಿಪಿಯನ್ನು ಯಾರಿಗೂ ಹೇಳಬೇಡಿ.',
        'ಅನುಮಾನವಿದ್ದರೆ ಪಾಸ್‌ಬುಕ್‌ನಲ್ಲಿರುವ ನಂಬರ್‌ಗೆ ಕರೆ ಮಾಡಿ ಅಥವಾ ಬ್ಯಾಂಕ್‌ಗೆ ಭೇಟಿ ನೀಡಿ.'
      ],
      'ta-IN': [
        'அழைப்பைத் துண்டித்துவிட்டு, செய்தியில் வந்த எந்த லிங்க்கையும் தொடாதீர்கள்.',
        'உங்கள் ஏடிஎம் அட்டை எண், பின் அல்லது ஓடிபியை யாரிடமும் சொல்லாதீர்கள்.',
        'சந்தேகம் இருந்தால் வங்கிப் புத்தகத்தில் உள்ள எண்ணிலோ கிளையிலோ விசாரிக்கலாம்.'
      ],
      'te-IN': [
        'కాల్ కట్ చేసి, మెసేజ్‌లో వచ్చిన ఏ లింక్‌ను నొక్కకండి.',
        'మీ ఏటీఎం కార్డు నంబర్, పిన్ లేదా ఓటీపీ ఎవరికీ చెప్పకండి.',
        'సందేహం ఉంటే మీ పాస్‌బుక్ మీద ఉన్న నంబర్‌కు లేదా బ్యాంక్ బ్రాంచ్‌కు వెళ్లండి.'
      ],
      'ml-IN': [
        'കോൾ കട്ട് ചെയ്യുക, മെസ്സേജിൽ വന്ന ഒരു ലിങ്കിലും തൊടരുത്.',
        'എ.ടി.എം കാർഡ് നമ്പറോ പിൻ നമ്പറോ ഒ.ടി.പിയോ ആരോടും പറയരുത്.',
        'സംശയമുണ്ടെങ്കിൽ പാസ്‌ബുക്കിലുള്ള നമ്പറിലോ ബാങ്കിൽ നേരിട്ടോ അന്വേഷിക്കാം.'
      ]
    }
  },

  utility_screenshare: {
    id: 'utility_screenshare',
    audioId: 'electricity_anydesk',
    risk: 'HIGH',
    category: {
      'en-IN': 'Electricity / Gas Cut + Screen-Share App Trap',
      'hi-IN': 'बिजली / गैस कटने का डर और स्क्रीन-शेयरिंग ऐप का जाल',
      'kn-IN': 'ವಿದ್ಯುತ್ / ಗ್ಯಾಸ್ ಕಡಿತ ಬೆದರಿಕೆ ಮತ್ತು ಸ್ಕ್ರೀನ್-ಶೇರ್ ಆ್ಯಪ್ ಮೋಸ',
      'ta-IN': 'மின்சாரம் / எரிவாயு துண்டிப்பு மற்றும் திரைப் பகிர்வு ஆப் மோசடி',
      'te-IN': 'కరెంట్ / గ్యాస్ కట్ బెదిరింపు మరియు స్క్రీన్-షేర్ యాప్ మోసం',
      'ml-IN': 'കറന്റ് / ഗ്യാസ് കട്ട് ഭീഷണിയും സ്ക്രീൻ-ഷെയർ ആപ്പ് തട്ടിപ്പും'
    },
    spoken: {
      'en-IN': 'Stop right there—your electricity or gas will not be cut off tonight! Never install AnyDesk, QuickSupport, TeamViewer, or any app a stranger asks you to download on the phone. That lets them see your screen and steal from your bank. Hang up now; I have notified your family.',
      'hi-IN': 'रुक जाइए—आपकी बिजली या गैस आज रात बिलकुल नहीं कटने वाली है! किसी अनजान व्यक्ति के कहने पर फोन में AnyDesk, QuickSupport या कोई भी ऐप डाउनलोड मत कीजिए। इससे वे आपका पूरा फोन देख सकते हैं। अभी कॉल काटें, आपके अपनों को खबर भेज दी गई है।',
      'kn-IN': 'ತಕ್ಷಣ ನಿಲ್ಲಿ—ನಿಮ್ಮ ಮನೆಯ ಕರೆಂಟ್ ಅಥವಾ ಗ್ಯಾಸ್ ಇಂದು ರಾತ್ರಿ ಕಟ್ ಆಗುವುದಿಲ್ಲ! ಅಪರಿಚಿತರು ಹೇಳುವ AnyDesk, QuickSupport ಅಥವಾ ಯಾವುದೇ ಆ್ಯಪ್ ಡೌನ್‌ಲೋಡ್ ಮಾಡಬೇಡಿ. ಅದು ನಿಮ್ಮ ಫೋನ್ ಪರದೆಯನ್ನು ಅವರಿಗೆ ತೋರಿಸುತ್ತದೆ. ಈಗಲೇ ಕರೆ ಕಟ್ ಮಾಡಿ.',
      'ta-IN': 'உடனே நிறுத்துங்கள்—உங்கள் வீட்டு மின்சாரமோ எரிவாயுவோ இன்று இரவு துண்டிக்கப்படாது! தெரியாதவர்கள் சொல்லும் AnyDesk, QuickSupport போன்ற எந்த செயலியையும் பதிவிறக்கம் செய்யாதீர்கள். அது உங்கள் திரையை அவர்கள் பார்க்க வழிவிடும். உடனே அழைப்பைத் துண்டியுங்கள்.',
      'te-IN': 'వెంటనే ఆగండి—ఈ రాత్రి మీ కరెంట్ లేదా గ్యాస్ అస్సలు కట్ కాదు! అపరిచితులు చెప్పే AnyDesk, QuickSupport లాంటి ఏ యాప్‌నూ ఫోన్‌లో వేసుకోకండి. దానివల్ల వారు మీ ఫోన్ స్క్రీన్ అంతా చూడగలరు. వెంటనే కాల్ కట్ చేయండి.',
      'ml-IN': 'അവിടെ നിൽക്കൂ—ഇന്ന് രാത്രി നിങ്ങളുടെ കറന്റോ ഗ്യാസോ കട്ട് ആവില്ല! അപരിചിതർ പറയുന്ന AnyDesk, QuickSupport തുടങ്ങിയ ഒരു ആപ്പും ഫോണിൽ ഡൗൺലോഡ് ചെയ്യരുത്. അത് വഴി അവർക്ക് നിങ്ങളുടെ ഫോൺ സ്ക്രീൻ കാണാൻ കഴിയും. ഉടൻ കോൾ കട്ട് ചെയ്യൂ.'
    },
    phoneticSpeech: {
      'en-IN': 'Stop right there, your electricity or gas will not be cut off tonight. Never install AnyDesk, QuickSupport, TeamViewer, or any app a stranger asks you to download on the phone. That lets them see your screen and steal from your bank. Hang up now; I have notified your family.',
      'hi-IN': 'Ruk jaaiye, aapki bijli ya gas aaj raat bilkul nahi katne waali hai. Kisi anjaan vyakti ke kehne par phone mein AnyDesk, QuickSupport, ya koi bhi app download mat keejiye. Isse woh aapka poora phone dekh sakte hain. Abhi call kaatein, aapke apnon ko khabar bhej di gayi hai.',
      'kn-IN': 'Takshana nilli, nimma maneya current athava gas indu raatri cut aaguvudilla. Aparichitaru heluva AnyDesk, QuickSupport, athava yaavude app download maadabedi. Adu nimma phone paradeyannu avarige torisuttade. Eegale kare cut maadi.',
      'ta-IN': 'Udane niruththungal, ungal veettu minsaaramo erivaayuvo indru iravu thundikkappadaadhu. Theriyaadhavargal sollum AnyDesk, QuickSupport pondra endha seyalaiyum padhiviraakkam seiyaadheergal. Adhu ungal thiraiyai avargal paarkka vazhividum. Udane azhaippai thundiyungal.',
      'te-IN': 'Ventane aagandi, ee raatri mee current ledaa gas assalu cut kaadu. Aparichithulu cheppe AnyDesk, QuickSupport laanti ye app noo phone lo vesukokandi. Daanivalla vaaru mee phone screen anthaa choodagalaru. Ventane call cut cheyandi.',
      'ml-IN': 'Avide nilkkoo, innu raathri ningalude current o gas o cut aavilla. Aparichithar parayunna AnyDesk, QuickSupport thudangiya oru appum phonil download cheyyaruthu. Athu vazhi avarkku ningalude phone screen kaanaan kazhiyum. Udan call cut cheyyoo.'
    },
    steps: {
      'en-IN': [
        'Hang up immediately and do not install AnyDesk, QuickSupport, or RustDesk.',
        'If an unknown app was already downloaded, turn off mobile data or Wi-Fi and wait for your Trusted Contact.',
        'Do not pay any electricity bill through an SMS link or personal phone number.'
      ],
      'hi-IN': [
        'फ़ोन काट दें और AnyDesk या QuickSupport जैसा कोई ऐप डाउनलोड न करें।',
        'यदि गलती से कोई ऐप डाउनलोड हो गया है, तो इंटरनेट बंद कर दें और परिवार के कॉल का इंतजार करें।',
        'मैसेज के लिंक या किसी निजी मोबाइल नंबर पर बिजली का बिल न भरें।'
      ],
      'kn-IN': [
        'ತಕ್ಷಣ ಕರೆ ಕಟ್ ಮಾಡಿ; AnyDesk ಅಥವಾ QuickSupport ಆ್ಯಪ್ ಹಾಕಬೇಡಿ.',
        'ಅಪ್ಪಿತಪ್ಪಿ ಆ್ಯಪ್ ಡೌನ್‌ಲೋಡ್ ಆಗಿದ್ದರೆ ಮೊಬೈಲ್ ಡೇಟಾ/ವೈ-ಫೈ ಆಫ್ ಮಾಡಿ.',
        'ಮೆಸೇಜ್ ಲಿಂಕ್ ಅಥವಾ ಖಾಸಗಿ ನಂಬರ್‌ಗೆ ಕರೆಂಟ್ ಬಿಲ್ ಕಟ್ಟಬೇಡಿ.'
      ],
      'ta-IN': [
        'உடனே அழைப்பைத் துண்டிக்கவும்; AnyDesk அல்லது QuickSupport செயலியை நிறுவ வேண்டாம்.',
        'தவறுதலாகப் பதிவிறக்கம் செய்திருந்தால், மொபைல் டேட்டாவை அணைத்துவிடுங்கள்.',
        'எஸ்எம்எஸ் லிங்க் வழியாக மின் கட்டணம் எதுவும் செலுத்த வேண்டாம்.'
      ],
      'te-IN': [
        'వెంటనే కాల్ కట్ చేయండి; AnyDesk లేదా QuickSupport యాప్‌లు ఇన్‌స్టాల్ చేయకండి.',
        'పొరపాటున యాప్ వేసుకుంటే వెంటనే మొబైల్ డేటా ఆఫ్ చేసి మీ కుటుంబ సభ్యులతో మాట్లాడండి.',
        'మెసేజ్ లింక్ ద్వారా కరెంట్ బిల్లు కట్టకండి.'
      ],
      'ml-IN': [
        'ഉടൻ കോൾ കട്ട് ചെയ്യൂ; AnyDesk അല്ലെങ്കിൽ QuickSupport പോലുള്ള ആപ്പുകൾ ഇൻസ്റ്റാൾ ചെയ്യരുത്.',
        'അബദ്ധത്തിൽ ആപ്പ് ഡൗൺലോഡ് ആയാൽ മൊബൈൽ ഡാറ്റയോ വൈ-ഫൈയോ ഓഫ് ചെയ്യൂ.',
        'മെസ്സേജ് ലിങ്ക് വഴിയോ സ്വകാര്യ നമ്പറിലോ ബിൽ അടയ്ക്കരുത്.'
      ]
    }
  },

  upi_qr_pin: {
    id: 'upi_qr_pin',
    audioId: 'upi_qr',
    risk: 'HIGH',
    category: {
      'en-IN': 'Wrong UPI Transfer / "Scan QR & Enter PIN" Trap',
      'hi-IN': 'गलत यूपीआई ट्रांसफर / "पैसे पाने के लिए पिन डालें" झांसा',
      'kn-IN': 'ತಪ್ಪು ಯುಪಿಐ ಹಣ / "ಹಣ ಪಡೆಯಲು ಕ್ಯೂಆರ್ ಸ್ಕ್ಯಾನ್ ಮತ್ತು ಪಿನ್" ಮೋಸ',
      'ta-IN': 'தவறான யுபிஐ பணம் / "பணம் பெற பின் போடுங்கள்" மோசடி',
      'te-IN': 'తప్పు యూపీఐ డబ్బు / "డబ్బు రావడానికి పిన్ కొట్టండి" మోసం',
      'ml-IN': 'തെറ്റായ യു.പി.ഐ പണം / "പണം കിട്ടാൻ ക്യു.ആർ സ്കാൻ ചെയ്ത് പിൻ അടിക്കൂ" തട്ടിപ്പ്'
    },
    spoken: {
      'en-IN': 'Hold on! Remember one golden rule: you NEVER enter your UPI PIN or scan a QR code to RECEIVE money. Entering your PIN always SENDS money out of your account. Even if someone says they sent money by mistake, do not scan anything or enter your PIN.',
      'hi-IN': 'रुक जाइए! एक बात हमेशा याद रखें—पैसे पाने के लिए कभी भी यूपीआई पिन नहीं डालना पड़ता और न ही कोई क्यूआर कोड स्कैन करना होता है। पिन डालने से पैसे आपके खाते से कटते हैं, आते नहीं। कुछ भी स्कैन न करें और पिन न डालें।',
      'kn-IN': 'ಸ್ವಲ್ಪ ನಿಲ್ಲಿ! ಒಂದು ಮುಖ್ಯ ನಿಯಮ ನೆನಪಿಡಿ—ಹಣ ಪಡೆಯಲು ಎಂದಿಗೂ ಯುಪಿಐ ಪಿನ್ ಹಾಕಬೇಕಾಗಿಲ್ಲ ಅಥವಾ ಕ್ಯೂಆರ್ ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಬೇಕಾಗಿಲ್ಲ. ಪಿನ್ ಹಾಕಿದರೆ ನಿಮ್ಮ ಖಾತೆಯಿಂದ ಹಣ ಕಡಿತವಾಗುತ್ತದೆ! ದಯವಿಟ್ಟು ಏನನ್ನೂ ಸ್ಕ್ಯಾನ್ ಮಾಡಬೇಡಿ.',
      'ta-IN': 'ஒரு நிமிடம் நில்லுங்கள்! பணம் பெறுவதற்கு எப்போதும் யுபிஐ பின் போடவோ க்யூஆர் கோடு ஸ்கேன் செய்யவோ தேவையில்லை. பின் நம்பர் போட்டால் உங்கள் கணக்கில் இருந்து பணம் வெளியே போகும். எதையும் ஸ்கேன் செய்யாதீர்கள்.',
      'te-IN': 'ఆగండి! ఒక ముఖ్యమైన నియమం గుర్తుంచుకోండి—డబ్బు రావడానికి ఎప్పుడూ యూపీఐ పిన్ కొట్టాల్సిన అవసరం లేదు, క్యూఆర్ కోడ్ స్కాన్ చేయాల్సిన అవసరం లేదు. పిన్ కొడితే మీ ఖాతా నుంచే డబ్బు పోతుంది. ఏమీ స్కాన్ చేయకండి.',
      'ml-IN': 'ഒന്ന് നിൽക്കൂ! ഒരു പ്രധാന കാര്യം ഓർക്കൂ—പണം കിട്ടാൻ ഒരിക്കലും യു.പി.ഐ പിൻ അടിക്കേണ്ടതില്ല, ക്യു.ആർ കോഡ് സ്കാൻ ചെയ്യേണ്ടതുമില്ല. പിൻ അടിച്ചാൽ പണം നിങ്ങളുടെ അക്കൗണ്ടിൽ നിന്ന് പോവുകയാണ് ചെയ്യുക. ഒന്നും സ്കാൻ ചെയ്യരുത്.'
    },
    phoneticSpeech: {
      'en-IN': 'Hold on. Remember one golden rule: you never enter your UPI PIN or scan a QR code to receive money. Entering your PIN always sends money out of your account. Even if someone says they sent money by mistake, do not scan anything or enter your PIN.',
      'hi-IN': 'Ruk jaaiye. Ek baat hamesha yaad rakhein, paise paane ke liye kabhi bhi UPI PIN nahi daalna padta, aur na hi koi QR code scan karna hota hai. PIN daalne se paise aapke khaate se kat-te hain, aate nahi. Kuch bhi scan na karein aur PIN na daalein.',
      'kn-IN': 'Swalpa nilli. Ondu mukhya niyama nenapidi, hana padeyalu endigoo UPI PIN haakabekaagilla athava QR code scan maadabekaagilla. PIN haakidare nimma khaateyinda hana kaditavaaguttade. Dayavittu enannoo scan maadabedi.',
      'ta-IN': 'Oru nimidam nillungal. Panam peruvadhatku eppodhum UPI PIN podavo QR code scan seiyavo thevaiyillai. PIN number pottaal ungal kanakkil irundhu panam veliye pogum. Edhaiyum scan seiyaadheergal.',
      'te-IN': 'Aagandi. Oka mukhyamaina niyamam gurthunchukondi, dabbu raavadaaniki eppudoo UPI PIN kottaalsina avasaram ledu, QR code scan cheyaalsina avasaram ledu. PIN kodithe mee khaathaa nunche dabbu pothundi. Emee scan cheyakandi.',
      'ml-IN': 'Onnu nilkkoo. Oru pradhaana kaaryam orkkoo, panam kittaan orikkalum UPI PIN adikkendathilla, QR code scan cheyyendathumilla. PIN adichhaal panam ningalude account il ninnu povukayaan cheyyuka. Onnum scan cheyyaruthu.'
    },
    steps: {
      'en-IN': [
        'Never scan a QR code or approve a "Collect Request" to receive money.',
        'Never enter your 4 or 6-digit UPI PIN when a stranger is on the phone.',
        'Check your actual bank balance inside your bank app only after hanging up.'
      ],
      'hi-IN': [
        'पैसे वापस करने या पाने के लिए कोई क्यूआर कोड स्कैन न करें।',
        'फ़ोन पर बात करते समय कभी अपना 4 या 6 अंकों का यूपीआई पिन न डालें।',
        'कॉल काटने के बाद ही खुद अपने बैंक ऐप में असली बैलेंस देखें।'
      ],
      'kn-IN': [
        'ಹಣ ಪಡೆಯಲು ಅಥವಾ ವಾಪಸ್ ಕಳುಹಿಸಲು ಯಾವ ಕ್ಯೂಆರ್ ಕೋಡ್ ಕೂಡ ಸ್ಕ್ಯಾನ್ ಮಾಡಬೇಡಿ.',
        'ಫೋನ್ ಕರೆಯಲ್ಲಿರುವಾಗ ನಿಮ್ಮ ಯುಪಿಐ ಪಿನ್ ಹಾಕಲೇಬೇಡಿ.',
        'ಕರೆ ಕಟ್ ಮಾಡಿದ ನಂತರ ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಆ್ಯಪ್‌ನಲ್ಲಿ ನಿಜವಾದ ಬ್ಯಾಲೆನ್ಸ್ ಪರಿಶೀಲಿಸಿ.'
      ],
      'ta-IN': [
        'பணம் பெற எந்தக் க்யூஆர் கோடையும் ஸ்கேன் செய்ய வேண்டாம்.',
        'தொலைபேசியில் பேசும்போது உங்கள் யுபிஐ பின் எண்ணை உள்ளிடாதீர்கள்.',
        'அழைப்பைத் துண்டித்த பிறகு உங்கள் வங்கி செயலியில் இருப்புத் தொகையைச் சரிபார்க்கவும்.'
      ],
      'te-IN': [
        'డబ్బు కోసం ఏ క్యూఆర్ కోడ్‌ను స్కాన్ చేయకండి.',
        'ఫోన్ మాట్లాడుతున్నప్పుడు మీ యూపీఐ పిన్ అసలు ఎంటర్ చేయకండి.',
        'కాల్ కట్ చేశాక మాత్రమే మీ బ్యాంక్ యాప్‌లో నిజమైన బ్యాలెన్స్ చూసుకోండి.'
      ],
      'ml-IN': [
        'പണം കിട്ടാൻ വേണ്ടി ഒരു ക്യു.ആർ കോഡും സ്കാൻ ചെയ്യരുത്.',
        'ഫോണിൽ സംസാരിക്കുമ്പോൾ യു.പി.ഐ പിൻ ഒരിക്കലും അടിച്ചു കൊടുക്കരുത്.',
        'കോൾ കട്ട് ചെയ്ത ശേഷം മാത്രം ബാങ്ക് ആപ്പിൽ ബാലൻസ് പരിശോധിക്കുക.'
      ]
    }
  },

  relative_voice_clone: {
    id: 'relative_voice_clone',
    audioId: 'ai_relative',
    risk: 'HIGH',
    category: {
      'en-IN': 'Fake Relative / AI Voice Hospital Emergency',
      'hi-IN': 'नकली रिश्तेदार / आवाज़ बदलकर अस्पताल इमरजेंसी का झांसा',
      'kn-IN': 'ನಕಲಿ ಸಂಬಂಧಿಕರು / ಧ್ವನಿ ಅನುಕರಣೆ ಆಸ್ಪತ್ರೆ ತುರ್ತು ಮೋಸ',
      'ta-IN': 'போலி உறவினர் / குரல் மாற்றி மருத்துவமனை அவசர மோசடி',
      'te-IN': 'నకిలీ బంధువు / గొంతు అనుకరించి ఆసుపత్రి అత్యవసర మోసం',
      'ml-IN': 'വ്യാജ ബന്ധു / ശബ്ദം അനുകരിച്ച് ആശുപത്രി അത്യാവശ്യ തട്ടിപ്പ്'
    },
    spoken: {
      'en-IN': 'I know hearing an urgent voice about family feels scary, so let us pause together for ten seconds. Scammers today copy voices using computers and claim an accident or hospital bill. Do not send money right now. Let us hang up and call your family member directly on their real saved number.',
      'hi-IN': 'परिवार के किसी अपने की मुसीबत की बात सुनकर घबराहट होना स्वाभाविक है, लेकिन दस सेकंड रुकिए। आजकल ठग कंप्यूटर से बिल्कुल अपनों जैसी आवाज़ बनाकर अस्पताल या एक्सीडेंट के नाम पर तुरंत पैसे मांगते हैं। अभी पैसे मत भेजिए—हम सीधे उनके असली सेव किए नंबर पर फ़ोन करके पुष्टि करेंगे।',
      'kn-IN': 'ಕುಟುಂಬದವರ ಹೆಸರಿನಲ್ಲಿ ತುರ್ತು ಕರೆ ಬಂದಾಗ ಆತಂಕವಾಗುವುದು ಸಹಜ, ಆದರೆ ಹತ್ತು ಸೆಕೆಂಡ್ ನಿಲ್ಲಿ. ಇತ್ತೀಚೆಗೆ ಮೋಸಗಾರರು ಕಂಪ್ಯೂಟರ್ ಮೂಲಕ ನಿಮ್ಮ ಪ್ರೀತಿಪಾತ್ರರ ಧ್ವನಿಯನ್ನೇ ಅನುಕರಿಸಿ ಆಸ್ಪತ್ರೆ ಖರ್ಚಿಗೆ ಹಣ ಕೇಳುತ್ತಾರೆ. ಈಗಲೇ ಹಣ ಕಳುಹಿಸಬೇಡಿ—ಅವರ ನಿಜವಾದ ಸೇವ್ ಮಾಡಿದ ನಂಬರ್‌ಗೆ ನೇರವಾಗಿ ಕರೆ ಮಾಡಿ ಖಚಿತಪಡಿಸೋಣ.',
      'ta-IN': 'குடும்பத்தினர் ஆபத்தில் இருப்பதாகக் கேட்டால் பதற்றமாகத்தான் இருக்கும், ஆனால் பத்து வினாடிகள் அமைதியாக இருங்கள். இப்போது மோசடிக்காரர்கள் கணினி மூலம் அச்சு அசலாகப் பழகிய குரலைப் போலப் பேசி மருத்துவமனைச் செலவு எனப் பணம் கேட்கிறார்கள். இப்போது பணம் அனுப்பாதீர்கள்; நாம் அவர்களின் உண்மையான எண்ணுக்கு நேரடியாக அழைத்துப் பேசுவோம்.',
      'te-IN': 'కుటుంబ సభ్యులకు ఆపద వచ్చిందంటే ఆందోళన కలగడం సహజం, కానీ పది సెకన్లు ఆగండి. ఈరోజుల్లో మోసగాళ్లు కంప్యూటర్‌తో అచ్చం మీ వారి గొంతులాగే మాట్లాడి ఆసుపత్రి ఖర్చులని డబ్బు అడుగుతున్నారు. ఇప్పుడే డబ్బు పంపకండి—వారి అసలు సేవ్ చేసిన నంబర్‌కు నేరుగా ఫోన్ చేసి నిర్ధారించుకుందాం.',
      'ml-IN': 'കുടുംബത്തിലെ ആർക്കെങ്കിലും അപകടം പറ്റി എന്ന് കേൾക്കുമ്പോൾ പേടിയുണ്ടാകും, പക്ഷെ പത്ത് സെക്കൻഡ് ഒന്ന് നിർത്തൂ. ഇപ്പോൾ തട്ടിപ്പുകാർ കമ്പ്യൂട്ടർ ഉപയോഗിച്ച് നമ്മുടെ പ്രിയപ്പെട്ടവരുടെ ശബ്ദം പോലെ തന്നെ സംസാരിച്ച് ആശുപത്രി ആവശ്യത്തിനായി പണം ചോദിക്കാറുണ്ട്. ഇപ്പോൾ പണം അയക്കരുത്—അവരുടെ യഥാർത്ഥ നമ്പറിലേക്ക് നേരിട്ട് വിളിച്ച് ഉറപ്പുവരുത്താം.'
    },
    phoneticSpeech: {
      'en-IN': 'I know hearing an urgent voice about family feels scary, so let us pause together for ten seconds. Scammers today copy voices using computers and claim an accident or hospital bill. Do not send money right now. Let us hang up and call your family member directly on their real saved number.',
      'hi-IN': 'Parivaar ke kisi apne ki museebat ki baat sunkar ghabraahat hona swaabhavik hai, lekin das second rukiye. Aajkal thag computer se bilkul apnon jaisi aawaaz banaakar aspataal ya accident ke naam par turant paise maangte hain. Abhi paise mat bhejiye, hum seedhe unke asli save kiye number par phone karke pushti karenge.',
      'kn-IN': 'Kutumbadavara hesarinalli turtu kare bandaaga aatankavaaguvudu sahajaa, aadare hattu second nilli. Itteechege mosagaararu computer moolaka nimma preetipaatrara dhwaniyanne anukarisi aaspatre kharchige hana keluttaare. Eegale hana kaluhisabedi, avara nijavaada save maadida number ge neravaagi kare maadi khachitapadisoona.',
      'ta-IN': 'Kudumbaththinar aabaththil iruppadhaaga kettaal padhatramaagathaan irukkum, aanaal paththu vinaadigal amaidhiyaaga irungal. Ippodhu mosadikkaarargal kanini moolam achchu asalaaga pazhagiya kuralai pola pesi maruththuvamanai selavu ena panam ketkiraargal. Ippodhu panam anuppaadheergal, naam avargalin unmaiyaana ennukku neradiyaaga azhaiththu pesuvom.',
      'te-IN': 'Kutumba sabhyulaku aapada vachindante aandolana kalagadam sahajam, kaani padi secondlu aagandi. Ee rojullo mosagaallu computer tho achcham mee vaari gonthulaage maatlaadi aasupatri kharchulani dabbu aduguthunnaaru. Ippude dabbu pampakandi, vaari asalu save chesina number ku nerugaa phone chesi nirdhaarinchukundaam.',
      'ml-IN': 'Kudumbathile aarkkengilum apakadam patti ennu kelkkumbol pediyundaakum, pakshe paththu second onnu nirthoo. Ippol thattippukaar computer upayogichu nammude priyappettavarude shabdam pole thanne samsaarichu aashupathri aavashyaththinaayi panam chodikkaarundu. Ippol panam aykkaruthu, avarude yathaartha number ilekku nerittu vilichu urappu varuthaam.'
    },
    steps: {
      'en-IN': [
        'Hang up the unknown number without sending any UPI transfer.',
        'Call your relative directly using the number already saved in your contacts.',
        'I have alerted your Trusted Contact right now so they can help verify.'
      ],
      'hi-IN': [
        'बिना कोई पैसा भेजे इस अनजान नंबर का फ़ोन काट दें।',
        'अपनी फ़ोनबुक में पहले से सेव किए गए नंबर पर सीधे अपने रिश्तेदार को कॉल करें।',
        'आपके विश्वसनीय संपर्क को तुरंत अलर्ट भेज दिया गया है।'
      ],
      'kn-IN': [
        'ಯಾವುದೇ ಹಣ ಕಳುಹಿಸದೆ ಈ ಅಪರಿಚಿತ ಕರೆಯನ್ನು ಕಟ್ ಮಾಡಿ.',
        'ನಿಮ್ಮ ಫೋನ್‌ನಲ್ಲಿ ಮೊದಲೇ ಸೇವ್ ಆಗಿರುವ ನಂಬರ್‌ಗೆ ನೇರವಾಗಿ ಕರೆ ಮಾಡಿ ವಿಚಾರಿಸಿ.',
        'ನಿಮ್ಮ ಕುಟುಂಬದ ರಕ್ಷಕರಿಗೆ ಈಗಲೇ ಎಚ್ಚರಿಕೆ ಕಳುಹಿಸಲಾಗಿದೆ.'
      ],
      'ta-IN': [
        'பணம் எதுவும் அனுப்பாமல் இந்தத் தெரியாத அழைப்பைத் துண்டிக்கவும்.',
        'உங்கள் போனில் ஏற்கனவே சேமித்து வைத்திருக்கும் எண்ணுக்கு நேரடியாக அழைத்துப் பேசுங்கள்.',
        'உங்கள் நம்பிக்கையான குடும்பத்தினருக்கு உடனே தகவல் அனுப்பப்பட்டுள்ளது.'
      ],
      'te-IN': [
        'ఎలాంటి డబ్బు పంపకుండా ఈ తెలియని కాల్‌ను కట్ చేయండి.',
        'మీ ఫోన్‌లో ముందే సేవ్ చేసిన అసలు నంబర్‌కు నేరుగా కాల్ చేసి మాట్లాడండి.',
        'మీ నమ్మకమైన కుటుంబ సభ్యులకు వెంటనే సమాచారం వెళ్లింది.'
      ],
      'ml-IN': [
        'പണം ഒന്നും അയക്കാതെ ഈ അപരിചിത നമ്പർ കട്ട് ചെയ്യുക.',
        'നിങ്ങളുടെ ഫോണിൽ നേരത്തെ സേവ് ചെയ്തിട്ടുള്ള നമ്പറിലേക്ക് നേരിട്ട് വിളിച്ചു നോക്കൂ.',
        'നിങ്ങളുടെ പ്രിയപ്പെട്ടവർക്ക് ഇപ്പോൾ തന്നെ അറിയിപ്പ് നൽകിയിട്ടുണ്ട്.'
      ]
    }
  },

  genuine_medicine_pin: {
    id: 'genuine_medicine_pin',
    audioId: 'medicine_pin',
    risk: 'SAFE_WITH_CAUTION',
    category: {
      'en-IN': 'Genuine Medicine Delivery 4-Digit Parcel Code',
      'hi-IN': 'असली दवा डिलीवरी का 4 अंकों का पार्सल कोड',
      'kn-IN': 'ನಿಜವಾದ ಔಷಧಿ ಡೆಲಿವರಿಯ 4 ಅಂಕಿಯ ಪಾರ್ಸೆಲ್ ಕೋಡ್',
      'ta-IN': 'உண்மையான மருந்து டெலிவரியின் 4 இலக்கப் பார்சல் குறியீடு',
      'te-IN': 'నిజమైన మందుల డెలివరీ 4 అంకెల పార్శిల్ కోడ్',
      'ml-IN': 'യഥാർത്ഥ മരുന്ന് ഡെലിവറിയുടെ 4 അക്ക പാഴ്സൽ കോഡ്'
    },
    spoken: {
      'en-IN': 'Good news—this looks like a genuine medicine delivery you ordered! Sharing a simple 4-digit doorstep delivery code after the rider hands over your medicine bag is safe. Just remember two quick checks: confirm the pharmacy name and medicines in the bag first, and never share any 6-digit bank OTP or UPI PIN.',
      'hi-IN': 'अच्छी खबर है—यह आपकी मंगाई हुई असली दवा की डिलीवरी लग रही है! दवा का पैकेट हाथ में लेने के बाद डिलीवरी वाले को 4 अंकों का पार्सल कोड बताना सुरक्षित होता है। बस पैकेट में दवाइयां और दुकान का नाम जांच लें, और कभी भी 6 अंकों का बैंक ओटीपी या यूपीआई पिन न बताएं।',
      'kn-IN': 'ಒಳ್ಳೆಯ ಸುದ್ದಿ—ಇದು ನೀವು ಆರ್ಡರ್ ಮಾಡಿದ ನಿಜವಾದ ಔಷಧಿ ಡೆಲಿವರಿಯಂತೆ ಕಾಣುತ್ತಿದೆ! ಔಷಧಿ ಬ್ಯಾಗ್ ನಿಮ್ಮ ಕೈಗೆ ಬಂದ ನಂತರ 4 ಅಂಕಿಯ ಡೆಲಿವರಿ ಕೋಡ್ ಕೊಡುವುದು ಸುರಕ್ಷಿತ. ಆದರೆ ಮೊದಲು ಪ್ಯಾಕೆಟ್ ಒಳಗಿನ ಔಷಧಿಗಳನ್ನು ನೋಡಿಕೊಳ್ಳಿ ಮತ್ತು ಎಂದಿಗೂ 6 ಅಂಕಿಯ ಬ್ಯಾಂಕ್ ಒಟಿಪಿ ಅಥವಾ ಯುಪಿಐ ಪಿನ್ ಕೊಡಬೇಡಿ.',
      'ta-IN': 'நல்ல செய்தி—இது நீங்கள் ஆர்டர் செய்த உண்மையான மருந்து டெலிவரி போலவே தெரிகிறது! மருந்துப் பையை உங்கள் கையில் வாங்கிய பிறகு 4 இலக்க டெலிவரி குறியீட்டைச் சொல்வது பாதுகாப்பானது. ஆனால் 6 இலக்க வங்கி ஓடிபியையோ யுபிஐ பின்னையோ ஒருபோதும் பகிராதீர்கள்.',
      'te-IN': 'మంచి వార్త—ఇది మీరు ఆర్డర్ చేసిన నిజమైన మందుల డెలివరీలాగే ఉంది! మందుల ప్యాకెట్ మీ చేతికి తీసుకున్న తర్వాత 4 అంకెల డెలివరీ కోడ్ చెప్పడం సురక్షితమే. కానీ ప్యాకెట్‌లోని మందులు సరిగ్గా ఉన్నాయో చూసుకోండి మరియు 6 అంకెల బ్యాంక్ ఓటీపీ లేదా యూపీఐ పిన్ ఎప్పుడూ చెప్పకండి.',
      'ml-IN': 'നല്ല വാർത്ത—ഇത് നിങ്ങൾ ഓർഡർ ചെയ്ത യഥാർത്ഥ മരുന്ന് ഡെലിവറി തന്നെയാണ്! മരുന്ന് പാക്കറ്റ് കയ്യിൽ കിട്ടിയ ശേഷം 4 അക്ക ഡെലിവറി കോഡ് നൽകുന്നത് സുരക്ഷിതമാണ്. എന്നാൽ പാക്കറ്റിലെ മരുന്നുകൾ ഉറപ്പുവരുത്തുക, 6 അക്ക ബാങ്ക് ഒ.ടി.പിയോ യു.പി.ഐ പിന്നോ ഒരിക്കലും പങ്കുവെക്കരുത്.'
    },
    phoneticSpeech: {
      'en-IN': 'Good news, this looks like a genuine medicine delivery you ordered. Sharing a simple four digit doorstep delivery code after the rider hands over your medicine bag is safe. Just remember two quick checks: confirm the pharmacy name and medicines in the bag first, and never share any six digit bank OTP or UPI PIN.',
      'hi-IN': 'Acchi khabar hai, yeh aapki mangaayi hui asli dawa ki delivery lag rahi hai. Dawa ka packet haath mein lene ke baad delivery waale ko chaar ankon ka parcel code bataana surakshit hota hai. Bas packet mein dawaaiyan aur dukaan ka naam jaanch lein, aur kabhi bhi chheh ankon ka bank OTP ya UPI PIN na bataayein.',
      'kn-IN': 'Olleya suddi, idu neevu order maadida nijavaada aushadhi delivery yante kaanuttide. Aushadhi bag nimma kaige banda nantara naalku ankiya delivery code koduvudu surakshita. Aadare modalu packet olagina aushadhigalannu nodikolli mattu endigoo aaru ankiya bank OTP athava UPI PIN kodabedi.',
      'ta-IN': 'Nalla seidhi, idhu neengal order seidha unmaiyaana marundhu delivery polave therigiradhu. Marundhu paiyai ungal kaiyil vaangiya piragu naangu ilakka delivery kuriyittai solvadhu paadhugaappaanadhu. Aanaal aaru ilakka vangi OTP yaiyo UPI PIN naiyo orupodhum pagiraadheergal.',
      'te-IN': 'Manchi vaartha, idi meeru order chesina nijamaina mandula delivery laage undi. Mandula packet mee chethiki teesukunna tarvaata naalugu ankela delivery code cheppadam surakshitame. Kaani packet loni mandulu sariggaa unnaayo choosukondi mariyu aaru ankela bank OTP ledaa UPI PIN eppudoo cheppakandi.',
      'ml-IN': 'Nalla vaartha, ithu ningal order cheytha yathaartha marunnu delivery thanneyaanu. Marunnu packet kayyil kittiya shesham naalu akka delivery code nalkunnathu surakshitamaanu. Ennaal packet ile marunnukal urappu varuththuka, aaru akka bank OTP yo UPI PIN o orikkalum panguvekkaruthu.'
    },
    steps: {
      'en-IN': [
        'Hold the medicine parcel in your hands and check the name and bill.',
        'Share only the 4-digit delivery confirmation code shown inside your pharmacy message.',
        'Never share a 6-digit bank OTP, debit card PIN, or UPI PIN at the door.'
      ],
      'hi-IN': [
        'पहले दवा का पैकेट हाथ में लेकर नाम और बिल जांच लें।',
        'दवा वाले मैसेज में लिखा 4 अंकों का डिलीवरी कोड ही बताएं।',
        'दरवाज़े पर कभी 6 अंकों का बैंक ओटीपी या यूपीआई पिन साझा न करें।'
      ],
      'kn-IN': [
        'ಮೊದಲು ಔಷಧಿ ಪ್ಯಾಕೆಟ್ ಕೈಗೆ ತೆಗೆದುಕೊಂಡು ಹೆಸರು ಮತ್ತು ಬಿಲ್ ಪರಿಶೀಲಿಸಿ.',
        'ಫಾರ್ಮಸಿ ಮೆಸೇಜ್‌ನಲ್ಲಿರುವ 4 ಅಂಕಿಯ ಡೆಲಿವರಿ ಕೋಡ್ ಮಾತ್ರ ಹಂಚಿಕೊಳ್ಳಿ.',
        'ಬಾಗಿಲ ಬಳಿ ಎಂದಿಗೂ 6 ಅಂಕಿಯ ಬ್ಯಾಂಕ್ ಒಟಿಪಿ ಅಥವಾ ಯುಪಿಐ ಪಿನ್ ಕೊಡಬೇಡಿ.'
      ],
      'ta-IN': [
        'முதலில் மருந்துப் பார்சலைக் கையில் வாங்கி பெயர் மற்றும் பில்லைச் சரிபார்க்கவும்.',
        'மருந்தகச் செய்தியில் உள்ள 4 இலக்க டெலிவரி குறியீட்டை மட்டும் பகிரவும்.',
        'வாசலில் ஒருபோதும் 6 இலக்க வங்கி ஓடிபி அல்லது யுபிஐ பின் எண்ணைச் சொல்ல வேண்டாம்.'
      ],
      'te-IN': [
        'ముందుగా మందుల ప్యాకెట్ చేతిలోకి తీసుకుని పేరు, బిల్లు చూసుకోండి.',
        'ఫార్మసీ మెసేజ్‌లో ఉన్న 4 అంకెల డెలివరీ కోడ్ మాత్రమే చెప్పండి.',
        'గుమ్మం దగ్గర ఎప్పుడూ 6 అంకెల బ్యాంక్ ఓటీపీ లేదా యూపీఐ పిన్ ఇవ్వకండి.'
      ],
      'ml-IN': [
        'ആദ്യം മരുന്ന് പാക്കറ്റ് കയ്യിൽ വാങ്ങി പേരും ബില്ലും പരിശോധിക്കൂ.',
        'ഫാർമസി മെസ്സേജിലുള്ള 4 അക്ക ഡെലിവറി കോഡ് മാത്രം പങ്കുവെക്കൂ.',
        'വാതിൽക്കൽ വെച്ച് ഒരിക്കലും 6 അക്ക ബാങ്ക് ഒ.ടി.പിയോ യു.പി.ഐ പിന്നോ നൽകരുത്.'
      ]
    }
  },

  phishing_link: {
    id: 'phishing_link',
    audioId: 'phishing_link',
    risk: 'HIGH',
    category: {
      'en-IN': 'Suspicious Phishing / Lookalike Web Link',
      'hi-IN': 'संदिग्ध नकली वेबसाइट लिंक',
      'kn-IN': 'ಅನುಮಾನಾಸ್ಪದ ನಕಲಿ ವೆಬ್ ಲಿಂಕ್',
      'ta-IN': 'சந்தேகத்திற்குரிய போலி இணைய இணைப்பு',
      'te-IN': 'అనుమానాస్పద నకిలీ వెబ్ లింక్',
      'ml-IN': 'സംശയാസ്പദമായ വ്യാജ വെബ് ലിങ്ക്'
    },
    spoken: {
      'en-IN': 'Do not tap that link! It is a shortened or lookalike web address pretending to be an official service to steal your details. Delete the message safely and do not enter any phone number, Aadhaar, or bank details on it.',
      'hi-IN': 'इस लिंक पर बिलकुल क्लिक मत कीजिए! यह एक नकली या छोटा किया हुआ वेब पता है जो सरकारी या बैंक सेवा बनकर आपकी जानकारी चुरा सकता है। इस संदेश को हटा दें और इसमें कोई भी जानकारी न भरें।',
      'kn-IN': 'ದಯವಿಟ್ಟು ಆ ಲಿಂಕ್ ಒತ್ತಬೇಡಿ! ಇದು ಬ್ಯಾಂಕ್ ಅಥವಾ ಸರ್ಕಾರಿ ಸೇವೆಯಂತೆ ನಟಿಸಿ ನಿಮ್ಮ ಮಾಹಿತಿ ಕದಿಯುವ ನಕಲಿ ವೆಬ್ ವಿಳಾಸವಾಗಿದೆ. ಈ ಸಂದೇಶವನ್ನು ಡಿಲೀಟ್ ಮಾಡಿ ಮತ್ತು ಯಾವುದೇ ವಿವರ ತುಂಬಬೇಡಿ.',
      'ta-IN': 'அந்த லிங்க்கைத் தொடாதீர்கள்! இது வங்கி அல்லது அதிகாரப்பூர்வ சேவை போல நடித்து உங்கள் தகவல்களைத் திருடும் போலி இணைய முகவரி. இந்தச் செய்தியை அழித்துவிடுங்கள்.',
      'te-IN': 'ఆ లింక్ మీద అస్సలు క్లిక్ చేయకండి! ఇది బ్యాంకు లేదా ప్రభుత్వ సేవలా నటించి మీ వివరాలు దొంగిలించే నకిలీ వెబ్ అడ్రస్. ఆ మెసేజ్ డిలీట్ చేయండి.',
      'ml-IN': 'ദയവായി ആ ലിങ്കിൽ തൊടരുത്! ബാങ്കോ ഔദ്യോഗിക സേവനമോ ആണെന്ന് തെറ്റിദ്ധരിപ്പിച്ച് നിങ്ങളുടെ വിവരങ്ങൾ മോഷ്ടിക്കാനുള്ള വ്യാജ വിലാസമാണിത്. ഈ സന്ദേശം ഡിലീറ്റ് ചെയ്യൂ.'
    },
    phoneticSpeech: {
      'en-IN': 'Do not tap that link. It is a shortened or lookalike web address pretending to be an official service to steal your details. Delete the message safely and do not enter any phone number, Aadhaar, or bank details on it.',
      'hi-IN': 'Is link par bilkul click mat keejiye. Yeh ek nakli ya chhota kiya hua web pata hai jo sarkaari ya bank seva bankar aapki jaankari chura sakta hai. Is sandesh ko hata dein aur ismein koi bhi jaankari na bharein.',
      'kn-IN': 'Dayavittu aa link ottabedi. Idu bank athava sarkaari seveyante natisi nimma maahiti kadiyuva nakali web vilaasavaagide. Ee sandeshavannu delete maadi mattu yaavude vivara thumbabedi.',
      'ta-IN': 'Andha link kai thodaadheergal. Idhu vangi alladhu adhigaarapoorva sevai pola nadiththu ungal thagavalgalai thirudum poli inaiya mugavari. Indha seidhiyai azhiththuvidungal.',
      'te-IN': 'Aa link meeda assalu click cheyakandi. Idi banku ledaa prabhutva sevalaa natinchi mee vivaraalu dongilinche nakilee web address. Aa message delete cheyandi.',
      'ml-IN': 'Dayavaayi aa link il thodaruthu. Bank o oudhyogika sevanamo aanennu thettidharippichu ningalude vivarangal moshtikkaanulla vyaaja vilaasamaanithu. Ee sandesham delete cheyyoo.'
    },
    steps: {
      'en-IN': [
        'Do not open the highlighted link or download any file from it.',
        'Block or delete the message on WhatsApp or SMS.',
        'Ask your Trusted Contact before clicking unknown payment or KYC links.'
      ],
      'hi-IN': [
        'दिखाए गए संदिग्ध लिंक को न खोलें और कोई फाइल डाउनलोड न करें।',
        'व्हाट्सएप या एसएमएस से यह संदेश डिलीट कर दें।',
        'किसी भी अनजान लिंक को खोलने से पहले अपने परिवारजन से पूछें।'
      ],
      'kn-IN': [
        'ತೋರಿಸಿರುವ ಅನುಮಾನಾಸ್ಪದ ಲಿಂಕ್ ತೆರೆಯಬೇಡಿ ಮತ್ತು ಯಾವುದೇ ಫೈಲ್ ಡೌನ್‌ಲೋಡ್ ಮಾಡಬೇಡಿ.',
        'ವಾಟ್ಸಾಪ್ ಅಥವಾ ಎಸ್‌ಎಂಎಸ್‌ನಿಂದ ಈ ಸಂದೇಶವನ್ನು ಅಳಿಸಿ.',
        'ಅಪರಿಚಿತ ಲಿಂಕ್ ಒತ್ತುವ ಮೊದಲು ನಿಮ್ಮ ಕುಟುಂಬದವರನ್ನು ಕೇಳಿ.'
      ],
      'ta-IN': [
        'குறிப்பிடப்பட்ட சந்தேக லிங்க்கைத் திறக்கவோ கோப்புகளைப் பதிவிறக்கவோ வேண்டாம்.',
        'வாட்ஸ்அப் அல்லது எஸ்எம்எஸ்-இல் இருந்து இந்தச் செய்தியை நீக்கவும்.',
        'தெரியாத இணைப்புகளைத் திறக்கும் முன் குடும்பத்தினரிடம் கேட்கவும்.'
      ],
      'te-IN': [
        'సూచించిన అనుమానాస్పద లింక్‌ను తెరవకండి, ఏ ఫైలూ డౌన్‌లోడ్ చేయకండి.',
        'వాట్సాప్ లేదా ఎస్ఎంఎస్ నుండి ఈ మెసేజ్‌ను డిలీట్ చేయండి.',
        'తెలియని లింకులు నొక్కే ముందు మీ కుటుంబ సభ్యులను అడగండి.'
      ],
      'ml-IN': [
        'കാണിച്ചിരിക്കുന്ന സംശയാസ്പദമായ ലിങ്ക് തുറക്കുകയോ ഫയലുകൾ ഡൗൺലോഡ് ചെയ്യുകയോ ചെയ്യരുത്.',
        'വാട്ട്‌സ്ആപ്പിൽ നിന്നോ എസ്.എം.എസിൽ നിന്നോ ഈ സന്ദേശം ഡിലീറ്റ് ചെയ്യുക.',
        'അറിയാത്ത ലിങ്കുകൾ തുറക്കുന്നതിന് മുമ്പ് പ്രിയപ്പെട്ടവരോട് ചോദിക്കൂ.'
      ]
    }
  },

  general_secret_shield: {
    id: 'general_secret_shield',
    audioId: 'fallback_scam',
    risk: 'HIGH',
    category: {
      'en-IN': 'Sensitive Code / Bank Secret Request',
      'hi-IN': 'गोपनीय ओटीपी / बैंक जानकारी की मांग',
      'kn-IN': 'ರಹಸ್ಯ ಒಟಿಪಿ / ಬ್ಯಾಂಕ್ ವಿವರ ಕೇಳುತ್ತಿರುವ ಕರೆ',
      'ta-IN': 'ரகசிய ஓடிபி / வங்கி விவரம் கேட்கும் அழைப்பு',
      'te-IN': 'రహస్య ఓటీపీ / బ్యాంక్ వివరాలు అడుగుతున్న కాల్',
      'ml-IN': 'രഹസ്യ ഒ.ടി.പി / ബാങ്ക് വിവരങ്ങൾ ആവശ്യപ്പെടുന്നു'
    },
    spoken: {
      'en-IN': 'Please pause and do not share any OTP, PIN, CVV, Aadhaar, or bank password over the phone. No genuine helper ever needs your secret banking numbers. Hang up politely, and your Trusted Contact will check in with you right away.',
      'hi-IN': 'रुकिए, फ़ोन पर किसी को भी अपना ओटीपी, पिन, सीवीवी, आधार या बैंक पासवर्ड बिलकुल मत बताइए। कोई भी सही सेवा आपसे गुप्त नंबर नहीं मांगती। शांति से फ़ोन काट दीजिए, आपके परिवारजन आपसे संपर्क कर रहे हैं।',
      'kn-IN': 'ದಯವಿಟ್ಟು ನಿಲ್ಲಿ—ಫೋನ್‌ನಲ್ಲಿ ಯಾರಿಗೂ ಒಟಿಪಿ, ಪಿನ್, ಸಿವಿವಿ, ಆಧಾರ್ ಅಥವಾ ಬ್ಯಾಂಕ್ ಪಾಸ್‌ವರ್ಡ್ ಹೇಳಬೇಡಿ. ನಿಜವಾದ ಸಹಾಯಕ್ಕೆ ನಿಮ್ಮ ರಹಸ್ಯ ಸಂಖ್ಯೆಗಳ ಅಗತ್ಯವಿರುವುದಿಲ್ಲ. ಕರೆ ಕಟ್ ಮಾಡಿ, ನಿಮ್ಮ ಕುಟುಂಬದವರು ಈಗಲೇ ಮಾತನಾಡುತ್ತಾರೆ.',
      'ta-IN': 'தயவுசெய்து நிறுத்துங்கள்—தொலைபேசியில் யாரிடமும் ஓடிபி, பின், சிவிவி, ஆதார் அல்லது வங்கி கடவுச்சொல்லைச் சொல்லாதீர்கள். உண்மையான சேவைக்கு இந்த ரகசிய எண்கள் தேவையில்லை. அழைப்பைத் துண்டியுங்கள்.',
      'te-IN': 'ఆగండి—ఫోన్‌లో ఎవరికీ ఓటీపీ, పిన్, సీవీవీ, ఆధార్ లేదా బ్యాంక్ పాస్‌వర్డ్ చెప్పకండి. నిజమైన సేవకు మీ రహస్య నంబర్లు అవసరం ఉండదు. కాల్ కట్ చేయండి, మీ కుటుంబ సభ్యులు వెంటనే మాట్లాడతారు.',
      'ml-IN': 'ദയവായി നിർത്തൂ—ഫോണിലൂടെ ആരോടും ഒ.ടി.പി, പിൻ, സി.വി.വി, ആധാർ, ബാങ്ക് പാസ്‌വേഡ് എന്നിവ പറയരുത്. ശരിയായ ഒരു സേവനത്തിനും ഈ രഹസ്യ നമ്പറുകൾ ആവശ്യമില്ല. കോൾ കട്ട് ചെയ്യൂ.'
    },
    phoneticSpeech: {
      'en-IN': 'Please pause and do not share any OTP, PIN, CVV, Aadhaar, or bank password over the phone. No genuine helper ever needs your secret banking numbers. Hang up politely, and your Trusted Contact will check in with you right away.',
      'hi-IN': 'Rukiye, phone par kisi ko bhi apna OTP, PIN, CVV, Aadhaar, ya bank password bilkul mat bataaiye. Koi bhi sahi seva aapse gupt number nahi maangti. Shaanti se phone kaat deejiye, aapke parivaarjan aapse sampark kar rahe hain.',
      'kn-IN': 'Dayavittu nilli, phone nalli yaarigoo OTP, PIN, CVV, Aadhaar, athava bank password helabedi. Nijavaada sahaayakke nimma rahasya sankhyegala agatyaviruvudilla. Kare cut maadi, nimma kutumbadavaru eegale maatanaaduttaare.',
      'ta-IN': 'Thayavu seidhu niruththungal, tholaipesiyil yaaridamum OTP, PIN, CVV, Aadhaar, alladhu vangi kadavuchollai sollaadheergal. Unmaiyaana sevaikku indha ragasiya engal thevaiyillai. Azhaippai thundiyungal.',
      'te-IN': 'Aagandi, phone lo evarikee OTP, PIN, CVV, Aadhaar, ledaa bank password cheppakandi. Nijamaina sevaku mee rahasya numberlu avasaram undadu. Call cut cheyandi, mee kutumba sabhyulu ventane maatlaadathaaru.',
      'ml-IN': 'Dayavaayi nirthoo, phoniloode aarodum OTP, PIN, CVV, Aadhaar, bank password enniva parayaruthu. Shariyaaya oru sevanaththinum ee rahasya numberukal aavashyamilla. Call cut cheyyoo.'
    },
    steps: {
      'en-IN': [
        'Keep your OTP, PIN, CVV, and password private—even if the caller sounds polite or urgent.',
        'End the call or leave the chat without replying.',
        'Wait for your Trusted Contact to call you back.'
      ],
      'hi-IN': [
        'चाहे सामने वाला कितना भी मीठा बोले या डराए, ओटीपी, पिन और पासवर्ड गुप्त रखें।',
        'बिना जवाब दिए कॉल या चैट बंद कर दें।',
        'अपने विश्वसनीय परिवारजन के कॉल का इंतजार करें।'
      ],
      'kn-IN': [
        'ಕರೆಯವರು ಎಷ್ಟೇ ವಿನಯದಿಂದ ಅಥವಾ ಭಯದಿಂದ ಮಾತನಾಡಿದರೂ ಒಟಿಪಿ, ಪಿನ್ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ.',
        'ಯಾವುದೇ ಉತ್ತರ ನೀಡದೆ ಕರೆ ಅಥವಾ ಚಾಟ್ ಮುಚ್ಚಿ.',
        'ನಿಮ್ಮ ಕುಟುಂಬದವರ ಕರೆಗಾಗಿ ಕಾಯಿರಿ.'
      ],
      'ta-IN': [
        'அழைப்பவர் எவ்வளவு பணிவாகவோ அவசரமாகவோ பேசினாலும் ஓடிபி, பின் சொல்லாதீர்கள்.',
        'பதில் எதுவும் அளிக்காமல் அழைப்பையோ சாட்டையோ மூடிவிடுங்கள்.',
        'உங்கள் நம்பிக்கையான குடும்பத்தினரின் அழைப்புக்காகக் காத்திருக்கவும்.'
      ],
      'te-IN': [
        'కాల్ చేసినవారు ఎంత మర్యాదగా లేదా కంగారుగా మాట్లాడినా ఓటీపీ, పిన్ చెప్పకండి.',
        'సమాధానం ఇవ్వకుండా కాల్ లేదా చాట్ ఆపేయండి.',
        'మీ నమ్మకమైన కుటుంబ సభ్యుల కాల్ కోసం వేచి ఉండండి.'
      ],
      'ml-IN': [
        'വിളിക്കുന്നയാൾ എത്ര സ്നേഹത്തോടെയോ തിരക്കോടെയോ സംസാരിച്ചാലും ഒ.ടി.പി, പിൻ നൽകരുത്.',
        'മറുപടി നൽകാതെ കോൾ അല്ലെങ്കിൽ ചാറ്റ് അവസാനിപ്പിക്കൂ.',
        'നിങ്ങളുടെ പ്രിയപ്പെട്ടവരുടെ കോളിനായി കാത്തിരിക്കൂ.'
      ]
    }
  },

  uncertain_check: {
    id: 'uncertain_check',
    audioId: null,
    risk: 'UNCERTAIN',
    category: {
      'en-IN': 'Unfamiliar Request — Please Pause & Verify',
      'hi-IN': 'अनजान अनुरोध — कृपया रुकें और जांच लें',
      'kn-IN': 'ಅಪರಿಚಿತ ವಿನಂತಿ — ದಯವಿಟ್ಟು ನಿಲ್ಲಿ ಮತ್ತು ಪರಿಶೀಲಿಸಿ',
      'ta-IN': 'தெரியாத கோரிக்கை — தயவுசெய்து நிறுத்தி சரிபார்க்கவும்',
      'te-IN': 'తెలియని అభ్యర్థన — దయచేసి ఆగి నిర్ధారించుకోండి',
      'ml-IN': 'അപരിചിതമായ ആവശ്യം — ദയവായി നിർത്തി ഉറപ്പുവരുത്തൂ'
    },
    spoken: {
      'en-IN': 'Please take a calm pause and do not rush, pay, or share any details yet. Because this request is unfamiliar, let us double-check it together first. You can tap the button below to send a quiet check-in to your family guardian.',
      'hi-IN': 'कृपया थोड़ा रुकिए और अभी जल्दबाज़ी में कोई पैसा, ओटीपी या जानकारी मत दीजिए। यह अनुरोध अनजान लग रहा है, इसलिए पहले परिवार से पूछ लेना अच्छा रहेगा। आप नीचे दिए बटन से शांति से अपने परिवारजन को पूछ सकते हैं।',
      'kn-IN': 'ದಯವಿಟ್ಟು ಒಂದು ಕ್ಷಣ ನಿಲ್ಲಿ, ಆತುರದಲ್ಲಿ ಹಣ ಕಳುಹಿಸಬೇಡಿ ಅಥವಾ ವಿವರಗಳನ್ನು ಕೊಡಬೇಡಿ. ಇದು ಅಪರಿಚಿತ ವಿನಂತಿಯಂತೆ ಕಾಣುತ್ತಿದೆ, ಆದ್ದರಿಂದ ಮೊದಲು ನಿಮ್ಮ ಕುಟುಂಬದವರನ್ನು ಕೇಳುವುದು ಒಳ್ಳೆಯದು. ಕೆಳಗಿನ ಬಟನ್ ಒತ್ತಿ ಅವರಿಗೆ ಶಾಂತ ಸಂದೇಶ ಕಳುಹಿಸಬಹುದು.',
      'ta-IN': 'தயவுசெய்து ஒரு நிமிடம் நிறுத்துங்கள், அவசரப்பட்டு பணமோ தகவலோ பகிர வேண்டாம். இது தெரியாத கோரிக்கையாக இருப்பதால் முதலில் குடும்பத்தினரிடம் கேட்டு உறுதி செய்வது நல்லது. கீழே உள்ள பொத்தானை அழுத்தி அமைதியான தகவல் அனுப்பலாம்.',
      'te-IN': 'దయచేసి ఒక్క క్షణం ఆగండి, తొందరపడి డబ్బు గానీ వివరాలు గానీ ఇవ్వకండి. ఇది తెలియని అభ్యర్థనగా ఉంది కాబట్టి ముందుగా కుటుంబ సభ్యులతో నిర్ధారించుకోవడం మంచిది. కింద ఉన్న బటన్ నొక్కి వారికి సున్నితమైన సమాచారం పంపండి.',
      'ml-IN': 'ദയവായി ഒരു നിമിഷം നിർത്തൂ, തിരക്കിട്ട് പണമോ വിവരങ്ങളോ നൽകരുത്. ഇതൊരു അപരിചിതമായ ആവശ്യമായതിനാൽ ആദ്യം വീട്ടുകാരോട് ചോദിച്ച് ഉറപ്പുവരുത്തുന്നതാണ് നല്ലത്. താഴെയുള്ള ബട്ടൺ അമർത്തി അവർക്ക് സന്ദേശം അയക്കാം.'
    },
    phoneticSpeech: {
      'en-IN': 'Please take a calm pause and do not rush, pay, or share any details yet. Because this request is unfamiliar, let us double check it together first. You can tap the button below to send a quiet check in to your family guardian.',
      'hi-IN': 'Kripaya thoda rukiye aur abhi jaldbaazi mein koi paisa, OTP, ya jaankari mat deejiye. Yeh anurodh anjaan lag raha hai, isliye pehle parivaar se pooch lena accha rahega. Aap neeche diye button se shaanti se apne parivaarjan ko pooch sakte hain.',
      'kn-IN': 'Dayavittu ondu kshana nilli, aaturadalli hana kaluhisabedi athava vivaragalannu kodabedi. Idu aparichita vinantiyante kaanuttide, aaddarinda modalu nimma kutumbadavarannu keluvudu olleyadu.',
      'ta-IN': 'Thayavu seidhu oru nimidam niruththungal, avasarappattu panamo thagavalo pagiraadheergal. Idhu theriyaadha korikkaiyaaga iruppadhaal mudhalil kudumbaththinaridam kettu urudhi seivadhu nalladhu.',
      'te-IN': 'Dayachesi okka kshanam aagandi, thondarapadi dabbu gaanee vivaraalu gaanee ivvakandi. Idi teliyani abhyardhanagaa undi kaabatti mundugaa kutumba sabhyulatho nirdhaarinchukovadam manchidi.',
      'ml-IN': 'Dayavaayi oru nimisham nirthoo, thirakkittu panamo vivarangalo nalkaruthu. Idhoru aparichithamaaya aavashyamaayathinaal aadyam veettukaarodu chodhichu urappu varuththunnathaanu nallathu.'
    },
    steps: {
      'en-IN': [
        'Do not pay, tap unknown links, or share any codes while someone rushes you.',
        'Tap "Send Quiet Check-In to Guardian" below to let your family review this calmly.',
        'Any genuine caller or service can wait until you verify with your family.'
      ],
      'hi-IN': [
        'जब कोई जल्दी मचाए तो तुरंत पैसे न भेजें, लिंक न छुएं और कोई कोड न बताएं।',
        'नीचे "परिवार को शांत संदेश भेजें" दबाकर उनकी राय लें।',
        'असली सेवाएं आपके परिवार से पूछने तक इंतजार कर सकती हैं।'
      ],
      'kn-IN': [
        'ಯಾರಾದರೂ ಆತುರಪಡಿಸಿದಾಗ ತಕ್ಷಣ ಹಣ ಕಳುಹಿಸಬೇಡಿ ಅಥವಾ ಕೋಡ್ ಹೇಳಬೇಡಿ.',
        'ಕೆಳಗಿನ "ರಕ್ಷಕರಿಗೆ ಶಾಂತ ಸಂದೇಶ ಕಳುಹಿಸಿ" ಬಟನ್ ಒತ್ತಿ ಕುಟುಂಬದವರ ಸಲಹೆ ಪಡೆಯಿರಿ.',
        'ನಿಜವಾದ ಸೇವೆಯಾಗಿದ್ದರೆ ಅವರು ನೀವು ಖಚಿತಪಡಿಸುವವರೆಗೆ ಕಾಯುತ್ತಾರೆ.'
      ],
      'ta-IN': [
        'அவசரப்படுத்தும்போது உடனே பணம் அனுப்பவோ குறியீடு பகிரவோ வேண்டாம்.',
        'கீழே உள்ள பொத்தானைத் தட்டி குடும்பத்தினருக்கு அமைதியான தகவல் அனுப்புங்கள்.',
        'உண்மையான சேவை என்றால் நீங்கள் உறுதிப்படுத்தும் வரை காத்திருப்பார்கள்.'
      ],
      'te-IN': [
        'ఎవరైనా తొందరపెట్టినప్పుడు వెంటనే డబ్బు పంపకండి లేదా కోడ్ చెప్పకండి.',
        'కింద ఉన్న బటన్ ద్వారా కుటుంబ సభ్యులకు సున్నితమైన చెక్-ఇన్ పంపండి.',
        'నిజమైన సేవ అయితే మీరు నిర్ధారించుకునే వరకు వేచి ఉంటారు.'
      ],
      'ml-IN': [
        'ആരെങ്കിലും തിരക്കുകൂട്ടുമ്പോൾ ഉടൻ പണം അയക്കുകയോ കോഡ് പറയുകയോ ചെയ്യരുത്.',
        'താഴെയുള്ള ബട്ടൺ വഴി പ്രിയപ്പെട്ടവർക്ക് സന്ദേശം അയച്ച് ഉറപ്പുവരുത്തൂ.',
        'യഥാർത്ഥ സേവനമാണെങ്കിൽ നിങ്ങൾ ഉറപ്പുവരുത്തുന്നത് വരെ അവർ കാത്തിരിക്കും.'
      ]
    }
  },

  safe_general: {
    id: 'safe_general',
    audioId: 'fallback_safe',
    risk: 'SAFE_WITH_CAUTION',
    category: {
      'en-IN': 'Calm Safety Check — Everything Looks Fine',
      'hi-IN': 'सामान्य जांच — सब सुरक्षित लग रहा है',
      'kn-IN': 'ಸಾಮಾನ್ಯ ಪರಿಶೀಲನೆ — ಎಲ್ಲವೂ ಸುರಕ್ಷಿತವಾಗಿದೆ',
      'ta-IN': 'சாதாரண சரிபார்ப்பு — எல்லாம் பாதுகாப்பாக உள்ளது',
      'te-IN': 'సాధారణ తనిఖీ — అంతా సురక్షితంగా ఉంది',
      'ml-IN': 'സാധാരണ പരിശോധന — എല്ലാം സുരക്ഷിതമാണ്'
    },
    spoken: {
      'en-IN': 'I listened carefully, and there are no signs of a scam here. You are doing great by checking first! Whenever a call feels rushed or asks for a 6-digit OTP, UPI PIN, or app download, just tap me again anytime.',
      'hi-IN': 'मैंने आपकी बात ध्यान से सुनी, इसमें किसी ठगी का कोई संकेत नहीं है। पहले जांच कर लेने की आपकी आदत बहुत अच्छी है! जब भी कोई जल्दी मचाए या ओटीपी, पिन या ऐप के लिए कहे, मुझे तुरंत बताइएगा।',
      'kn-IN': 'ನಾನು ಗಮನವಿಟ್ಟು ಕೇಳಿದ್ದೇನೆ, ಇಲ್ಲಿ ಯಾವುದೇ ಮೋಸದ ಲಕ್ಷಣ ಕಾಣುತ್ತಿಲ್ಲ. ಮೊದಲು ಪರಿಶೀಲಿಸುವ ನಿಮ್ಮ ಅಭ್ಯಾಸ ತುಂಬಾ ಒಳ್ಳೆಯದು! ಯಾರಾದರೂ ಆತುರಪಡಿಸಿದರೆ ಅಥವಾ ಒಟಿಪಿ, ಪಿನ್ ಕೇಳಿದರೆ ಮತ್ತೆ ನನ್ನನ್ನು ಕೇಳಿ.',
      'ta-IN': 'நான் கவனமாகக் கேட்டேன், இதில் எந்த மோசடி அறிகுறியும் இல்லை. முதலில் சரிபார்க்கும் உங்கள் பழக்கம் மிகவும் நல்லது! யாராவது அவசரப்படுத்தினாலோ ஓடிபி, பின் கேட்டாலோ எப்போது வேண்டுமானாலும் என்னிடம் கேளுங்கள்.',
      'te-IN': 'నేను జాగ్రత్తగా విన్నాను, ఇందులో ఎలాంటి మోసం కనిపించడం లేదు. ముందుగా చెక్ చేయడం మీ మంచి అలవాటు! ఎవరైనా తొందరపెట్టినా లేదా ఓటీపీ, పిన్ అడిగినా మళ్లీ నన్ను అడగండి.',
      'ml-IN': 'ഞാൻ ശ്രദ്ധിച്ചു കേട്ടു, ഇവിടെ തട്ടിപ്പിന്റെ ലക്ഷണങ്ങളൊന്നുമില്ല. ആദ്യം ചോദിച്ചറിയുന്നത് വളരെ നല്ല ശീലമാണ്! ആരെങ്കിലും തിരക്കുകൂട്ടുകയോ ഒ.ടി.പിയോ പിന്നോ ചോദിക്കുകയോ ചെയ്താൽ വീണ്ടും എന്നോട് ചോദിക്കൂ.'
    },
    phoneticSpeech: {
      'en-IN': 'I listened carefully, and there are no signs of a scam here. You are doing great by checking first. Whenever a call feels rushed or asks for a six digit OTP, UPI PIN, or app download, just tap me again anytime.',
      'hi-IN': 'Maine aapki baat dhyaan se suni, ismein kisi thagi ka koi sanket nahi hai. Pehle jaanch kar lene ki aapki aadat bahut acchi hai. Jab bhi koi jaldi machaaye ya OTP, PIN, ya app ke liye kahe, mujhe turant bataaiyega.',
      'kn-IN': 'Naanu gamanavittu keliddene, illi yaavude mosada lakshana kaanuttilla. Modalu parisheelisuva nimma abhyaasa tumba olleyadu. Yaaraadaru aaturapadisidare athava OTP, PIN kelidare matte nannannu keli.',
      'ta-IN': 'Naan gavanamaaga ketten, idhil endha mosadi ariguriyum illai. Mudhalil saripaarkkum ungal pazhakkam migavum nalladhu. Yaaraavadhu avasarappaduththinaalo OTP, PIN kettaalo eppodhu vendumaanaalum ennidam kelungal.',
      'te-IN': 'Nenu jaagraththagaa vinnaanu, indulo elaanti mosam kanipinchadam ledu. Mundugaa check cheyadam mee manchi alavaatu. Evaraina thondarapettinaa ledaa OTP, PIN adiginaa mallee nannu adagandi.',
      'ml-IN': 'Njaan shradhichu kettu, ivide thattippinte lakshanangalonnumilla. Aadyam chodhichariyunnathu valare nalla sheelamaanu. Aarengilum thirakkukoottukayo OTP yo PIN o chodhikkukayo cheythaal veendum ennodu chodhikkoo.'
    },
    steps: {
      'en-IN': [
        'No urgent danger detected in this message or question.',
        'Keep the golden rule handy: never share a 6-digit OTP or UPI PIN with anyone.',
        'Tap the microphone anytime a stranger calls or messages.'
      ],
      'hi-IN': [
        'इस संदेश या सवाल में कोई खतरा नहीं दिखा है।',
        'हमेशा याद रखें: किसी अनजान को 6 अंकों का ओटीपी या यूपीआई पिन न बताएं।',
        'जब भी संदेह हो, माइक दबाकर मुझसे पूछ लें।'
      ],
      'kn-IN': [
        'ಈ ಸಂದೇಶ ಅಥವಾ ಪ್ರಶ್ನೆಯಲ್ಲಿ ಯಾವುದೇ ಅಪಾಯ ಕಂಡುಬಂದಿಲ್ಲ.',
        'ನೆನಪಿಡಿ: ಯಾರಿಗೂ 6 ಅಂಕಿಯ ಒಟಿಪಿ ಅಥವಾ ಯುಪಿಐ ಪಿನ್ ಹೇಳಬೇಡಿ.',
        'ಅನುಮಾನ ಬಂದಾಗಲೆಲ್ಲಾ ಮೈಕ್ ಒತ್ತಿ ನನ್ನನ್ನು ಕೇಳಿ.'
      ],
      'ta-IN': [
        'இந்தச் செய்தியில் அல்லது கேள்வியில் எந்த ஆபத்தும் இல்லை.',
        'எப்போதும் 6 இலக்க ஓடிபி அல்லது யுபிஐ பின் எண்ணை யாரிடமும் பகிராதீர்கள்.',
        'சந்தேகம் வரும்போதெல்லாம் மைக்கைத் தட்டி என்னிடம் கேளுங்கள்.'
      ],
      'te-IN': [
        'ఈ మెసేజ్ లేదా ప్రశ్నలో ఎలాంటి ప్రమాదం కనిపించలేదు.',
        'ఎప్పుడూ 6 అంకెల ఓటీపీ లేదా యూపీఐ పిన్ ఎవరికీ చెప్పకండి.',
        'సందేహం వచ్చినప్పుడల్లా మైక్ నొక్కి నన్ను అడగండి.'
      ],
      'ml-IN': [
        'ഈ സന്ദേശത്തിലോ ചോദ്യത്തിലോ അപകടമൊന്നും കാണുന്നില്ല.',
        'ഒരിക്കലും 6 അക്ക ഒ.ടി.പിയോ യു.പി.ഐ പിന്നോ ആരോടും പങ്കുവെക്കരുത്.',
        'സംശയം തോന്നുമ്പോഴെല്ലാം മൈക്ക് അമർത്തി എന്നോട് ചോദിക്കൂ.'
      ]
    }
  }
};

/**
 * Trusted official Indian domains that should not be flagged as phishing links
 * unless combined with suspicious trickery.
 */
const TRUSTED_DOMAINS = [
  'apollopharmacy.in',
  '1mg.com',
  'medplusmart.com',
  'pharmeasy.in',
  'rbi.org.in',
  'uidai.gov.in',
  'npci.org.in',
  'cybercrime.gov.in',
  'onlinesbi.sbi',
  'sbi.co.in',
  'hdfcbank.com',
  'icicibank.com'
];

const SHORTENER_DOMAINS = [
  'bit.ly',
  'tinyurl.com',
  't.co',
  'rb.gy',
  'cutt.ly',
  'is.gd',
  'shorturl.at',
  'ow.ly',
  'tiny.cc'
];

const SUSPICIOUS_URL_TERMS = [
  'kyc',
  'verify',
  'update',
  'suspend',
  'freeze',
  'block',
  'disconnect',
  'ebill',
  'electricity',
  'bescom',
  'tneb',
  'mahadiscom',
  'refund',
  'reward',
  'prize',
  'claim',
  'parcel',
  'redelivery',
  'sbi-',
  'hdfc-',
  'icici-',
  'pension',
  '.apk'
];

/**
 * Normalizes language codes to one of the 6 supported locales.
 */
function normalizeLanguage(language) {
  if (typeof language !== 'string') {
    return 'en-IN';
  }
  const trimmed = language.trim();
  if (SUPPORTED_LANGUAGES[trimmed]) {
    return trimmed;
  }
  const lower = trimmed.toLowerCase();
  for (const code of Object.keys(SUPPORTED_LANGUAGES)) {
    if (lower.startsWith(code.slice(0, 2).toLowerCase())) {
      return code;
    }
  }
  return 'en-IN';
}

/**
 * Sanitizes incoming user text: strips control chars and caps length.
 */
function sanitizeInput(value, maxLength = 1500) {
  if (typeof value !== 'string') {
    return '';
  }
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

/**
 * Escapes HTML special characters to neutralize any XSS payloads before storage or rendering.
 */
function escapeHtml(text) {
  if (typeof text !== 'string') {
    return '';
  }
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const LINK_REASON_LABELS = {
  shortener: {
    'en-IN': 'Shortened hidden link',
    'hi-IN': 'छुपाया हुआ छोटा लिंक',
    'kn-IN': 'ಮರೆಮಾಡಿದ ಚಿಕ್ಕ ಲಿಂಕ್',
    'ta-IN': 'மறைக்கப்பட்ட சிறிய லிங்க்',
    'te-IN': 'దాచిన చిన్న లింక్',
    'ml-IN': 'മറച്ചുവെച്ച ചെറിയ ലിങ്ക്'
  },
  ip: {
    'en-IN': 'Direct numeric web address',
    'hi-IN': 'अजीब नंबर वाला वेब पता',
    'kn-IN': 'ನೇರ ಸಂಖ್ಯೆಯ ವೆಬ್ ವಿಳಾಸ',
    'ta-IN': 'நேரடி எண் இணைய முகவரி',
    'te-IN': 'నేరుగా సంఖ్యలతో ఉన్న వెబ్ అడ్రస్',
    'ml-IN': 'അക്കങ്ങളുള്ള വ്യാജ വെബ് വിലാസം'
  },
  suspiciousTerm: {
    'en-IN': 'Lookalike urgent payment or KYC link',
    'hi-IN': 'नकली भुगतान या केवाईसी लिंक',
    'kn-IN': 'ನಕಲಿ ಪಾವತಿ ಅಥವಾ ಕೆವೈಸಿ ಲಿಂಕ್',
    'ta-IN': 'போலி பணம் அல்லது கேஒய்சி லிங்க்',
    'te-IN': 'నకిలీ చెల్లింపు లేదా కేవైసీ లింక్',
    'ml-IN': 'വ്യാജ പേയ്‌മെന്റ് അല്ലെങ്കിൽ കെ.വൈ.സി ലിങ്ക്'
  },
  trusted: {
    'en-IN': 'Recognized official pharmacy or bank domain',
    'hi-IN': 'पहचानी गई आधिकारिक फार्मेसी या बैंक वेबसाइट',
    'kn-IN': 'ಗುರುತಿಸಲಾದ ಅಧಿಕೃತ ಫಾರ್ಮಸಿ ಅಥವಾ ಬ್ಯಾಂಕ್ ತಾಣ',
    'ta-IN': 'அங்கீகரிக்கப்பட்ட அதிகாரப்பூர்வ மருந்தகம் அல்லது வங்கி தளம்',
    'te-IN': 'గుర్తించబడిన అధికారిక ఫార్మసీ లేదా బ్యాంక్ వెబ్‌సైట్',
    'ml-IN': 'അംഗീകൃത ഔദ്യോഗിക ഫാർമസി അല്ലെങ്കിൽ ബാങ്ക് വെബ്‌സൈറ്റ്'
  },
  unverified: {
    'en-IN': 'Unverified web link',
    'hi-IN': 'अज्ञात या बिना सत्यापित लिंक',
    'kn-IN': 'ಪರಿಶೀಲಿಸದ ವೆಬ್ ಲಿಂಕ್',
    'ta-IN': 'சரிபார்க்கப்படாத இணைய இணைப்பு',
    'te-IN': 'ధృవీకరించని వెబ్ లింక్',
    'ml-IN': 'സ്ഥിരീകരിക്കാത്ത വെബ് ലിങ്ക്'
  }
};

/**
 * Extracts URLs and evaluates whether any links look suspicious or deceptive.
 */
function inspectLinks(text, languageCode = 'en-IN') {
  const langCode = normalizeLanguage(languageCode);
  const urlPattern = /(?:https?:\/\/|www\.)[^\s<>"{}|\\^`\[\]]+/gi;
  const rawMatches = text.match(urlPattern) || [];
  const analyzed = [];

  for (const rawUrl of rawMatches.slice(0, 8)) {
    const cleanUrl = rawUrl.replace(/[.,;!?)]+$/, '');
    const lower = cleanUrl.toLowerCase();
    let hostname = '';

    try {
      const parsed = new URL(lower.startsWith('http') ? lower : `https://${lower}`);
      hostname = parsed.hostname.replace(/^www\./, '');
    } catch (_err) {
      hostname = lower.split('/')[0];
    }

    const isTrusted = TRUSTED_DOMAINS.some(
      (domain) => hostname === domain || hostname.endsWith(`.${domain}`)
    );
    const isShortener = SHORTENER_DOMAINS.some(
      (domain) => hostname === domain || hostname.endsWith(`.${domain}`)
    );
    const isIpAddress = /^\d{1,3}(\.\d{1,3}){3}$/.test(hostname);
    const hasSuspiciousTerm = SUSPICIOUS_URL_TERMS.some((term) => lower.includes(term));

    const suspicious = !isTrusted && (isShortener || isIpAddress || hasSuspiciousTerm);
    const reasonKey = isShortener
      ? 'shortener'
      : isIpAddress
        ? 'ip'
        : hasSuspiciousTerm
          ? 'suspiciousTerm'
          : isTrusted
            ? 'trusted'
            : 'unverified';
    analyzed.push({
      url: cleanUrl,
      hostname,
      suspicious,
      trusted: isTrusted,
      reason: LINK_REASON_LABELS[reasonKey][langCode] || LINK_REASON_LABELS[reasonKey]['en-IN']
    });
  }

  return analyzed;
}

/**
 * Checks if any pattern in a list matches the normalized text.
 */
function matchesAny(text, patterns) {
  return patterns.some((pattern) => {
    if (pattern instanceof RegExp) {
      return pattern.test(text);
    }
    return text.includes(pattern);
  });
}

/**
 * Evaluates text against the 7 Indian scenarios, multilingual keywords,
 * code-switched phrases, and suspicious links.
 */
function classifyLocally(text, explicitScenarioId, languageCode = 'en-IN') {
  if (explicitScenarioId && SCENARIO_PROFILES[explicitScenarioId]) {
    return {
      profile: SCENARIO_PROFILES[explicitScenarioId],
      links: inspectLinks(text, languageCode)
    };
  }

  const lower = text.toLowerCase();
  const links = inspectLinks(text, languageCode);
  const hasSuspiciousLink = links.some((link) => link.suspicious);

  // 1. Digital Arrest / Fake Police-CBI Video Call (CRITICAL)
  const digitalArrestTerms = [
    /\bdigital(?:ly)?\s+arrest(?:ed)?\b/i,
    /\bunder\s+(?:house\s+)?arrest\b/i,
    /\barrest\s+warrant\b/i,
    /\b(?:cbi|ncb|ed\s+officer|enforcement\s+directorate|cyber\s*police|cyber\s*crime|mumbai\s+police|delhi\s+police|narcotics|money\s+laundering|supreme\s+court|virtual\s+court)\b/i,
    /\b(?:police|officer|customs|trai)\b.{0,45}\b(?:video\s+call|whatsapp|skype|arrest|parcel|drugs|aadhaar|money|pay|fine|bail|verification|case|fir)\b/i,
    /\b(?:video\s+call|stay\s+on\s+camera|do\s+not\s+disconnect|don't\s+hang\s+up)\b.{0,45}\b(?:police|arrest|case|money|pay|transfer|fine|court|aadhaar)\b/i,
    'customs parcel',
    'fedex',
    'dhl parcel',
    'drugs in parcel',
    'aadhaar linked to crime',
    'stay on video call',
    'do not disconnect',
    'नकली पुलिस',
    'डिजिटल अरेस्ट',
    'गिरफ्तारी',
    'पुलिस',
    'सीबीआई',
    'वीडियो कॉल',
    'गिरफ्तार',
    'ಪೊಲೀಸ್',
    'ಪೊಲೀಸರು',
    'ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್',
    'ಅರೆಸ್ಟ್',
    'ಬಂಧನ',
    'ಸಿಬಿಐ',
    'போலீஸ்',
    'போலீசார்',
    'சிபிஐ',
    'டிஜிட்டல் அரெஸ்ட்',
    'அரெஸ்ட்',
    'கைது',
    'పోలీస్',
    'పోలీసులు',
    'సీబీఐ',
    'డిజిటల్ అరెస్ట్',
    'అరెస్ట్',
    'പോലീസ്',
    'സിബിഐ',
    'ഡിജിറ്റൽ അറസ്റ്റ്',
    'അറസ്റ്റ്'
  ];
  if (matchesAny(lower, digitalArrestTerms)) {
    return { profile: SCENARIO_PROFILES.digital_arrest, links };
  }

  // 2. Genuine Medicine Delivery 4-Digit Delivery PIN (CAUTION - Safe Check)
  const genuineMedicineTerms = [
    'apollo pharmacy',
    'apollopharmacy',
    'medplus',
    '1mg',
    'pharmeasy',
    'medicine delivery',
    'medicines are at your gate',
    'medicine bag',
    '4-digit delivery',
    '4 digit delivery',
    '4-digit pin',
    '4 digit pin',
    'delivery code',
    'dawa parcel',
    'दवा',
    'दवाई',
    'औषधि',
    'ಮದ್ದು',
    'ಔಷಧಿ',
    'மருந்து',
    'మందులు',
    'മരുന്ന്'
  ];
  const hasOrderDeliveryContext = matchesAny(lower, [
    'medicine',
    'pharmacy',
    'tablets',
    'prescription',
    'dawa',
    'दवा',
    'ಔಷಧಿ',
    'மருந்து',
    'మందులు',
    'മരുന്ന്'
  ]);
  const deniesBankOtp = !matchesAny(lower, [
    'cancel',
    'cancellation',
    '6-digit',
    '6 digit',
    'bank otp',
    'upi pin',
    '*21*',
    '*401*',
    'didn\'t order',
    'did not order',
    'not ordered'
  ]);
  if (hasOrderDeliveryContext && deniesBankOtp && matchesAny(lower, genuineMedicineTerms)) {
    return { profile: SCENARIO_PROFILES.genuine_medicine_pin, links };
  }

  // 3. Doorstep Fake Delivery Cancellation OTP (HIGH)
  const fakeDeliveryTerms = [
    /\b(?:cancel|return)\b.{0,30}\b(?:parcel|order|delivery|package)\b/i,
    /\b(?:delivery|parcel|courier|package|order)\b.{0,40}\b(?:otp|cancel|cancellation|return)\b/i,
    /\bdelivery\s+(?:boy|guy|man|person|agent|rider)\b.{0,40}\b(?:otp|pin|code)\b/i,
    'cancel parcel',
    'cancel order',
    'cancel delivery',
    'cancellation otp',
    'delivery otp',
    'delivery boy asking otp',
    'rider asking otp',
    'return parcel',
    '*21*',
    '*401*',
    'call forwarding',
    'didn\'t order',
    'did not order',
    'not ordered',
    'डिलीवरी',
    'पार्सल',
    'कैंसल',
    'ಡೆಲಿವರಿ',
    'ಪಾರ್ಸೆಲ್',
    'ರದ್ದು',
    'டெலிவரி',
    'பார்சல்',
    'ரத்து',
    'డెలివరీ',
    'పార్శిల్',
    'క్యాన్సిల్',
    'ഡെലിവറി',
    'പാഴ്സൽ',
    'ക്യാൻസൽ'
  ];
  if (matchesAny(lower, fakeDeliveryTerms)) {
    return { profile: SCENARIO_PROFILES.fake_delivery_otp, links };
  }

  // 4. Electricity / Gas Cut + AnyDesk / QuickSupport Screen-Share Trap (HIGH)
  const utilityScreenshareTerms = [
    'anydesk',
    'quicksupport',
    'teamviewer',
    'rustdesk',
    'screen share',
    'screenshare',
    /\b(?:electricity|power|current|light|gas|water|meter|eb\s*bill)\b.{0,40}\b(?:cut|disconnect|disconnected|off|unpaid|bill|suspend|suspended|update)\b/i,
    /\b(?:download|install)\b.{0,30}\b(?:app|support|remote|screen)\b/i,
    'electricity',
    'power cut',
    'power disconnect',
    'bill disconnect',
    'eb bill',
    'tneb',
    'bescom',
    'mahadiscom',
    'bijli',
    'bijli kat',
    'gas connection',
    'png disconnect',
    'meter disconnect',
    'बिजली',
    'कट जाएगी',
    'ಕರೆಂಟ್',
    'ವಿದ್ಯುತ್',
    'மின்சாரம்',
    'துண்டிப்பு',
    'కరెంట్',
    'విద్యుత్',
    'കറന്റ്',
    'വൈദ്യുതി'
  ];
  if (matchesAny(lower, utilityScreenshareTerms)) {
    return { profile: SCENARIO_PROFILES.utility_screenshare, links };
  }

  // 5. Wrong UPI Transfer / Scan QR & Enter PIN to Receive Money (HIGH)
  const upiQrTerms = [
    /\b(?:scan|qr)\b.{0,35}\b(?:pin|upi|money|receive|pay|rupees|rs|refund|return)\b/i,
    /\b(?:enter|type|put)\b.{0,25}\b(?:upi\s*)?pin\b.{0,30}\b(?:receive|get|refund|return|cashback|prize|lottery|mistake)\b/i,
    /\b(?:sent|transferred|credited)\b.{0,30}\b(?:by\s+mistake|mistakenly|wrongly)\b/i,
    'scan qr',
    'qr code',
    'upi pin',
    'enter pin to receive',
    'receive money',
    'sent by mistake',
    'wrongly transferred',
    'wrong transfer',
    'gpay',
    'phonepe',
    'paytm',
    'collect request',
    'accept money',
    'duddu kalsi',
    'paisa bheja',
    'गूगल पे',
    'फोनपे',
    'क्यूआर',
    'पिन डालो',
    'यूपीआई',
    'ಯುಪಿಐ',
    'ಕ್ಯೂಆರ್',
    'ಪಿನ್',
    'யுபிஐ',
    'க்யூஆர்',
    'பின்',
    'యూపీఐ',
    'క్యూఆర్',
    'పిన్',
    'യുപിഐ',
    'ക്യുആർ'
  ];
  if (matchesAny(lower, upiQrTerms)) {
    return { profile: SCENARIO_PROFILES.upi_qr_pin, links };
  }

  // 6. Fake Relative / AI Voice Clone Hospital Emergency (HIGH)
  const relativeEmergencyTerms = [
    /\b(?:son|daughter|grandson|granddaughter|brother|sister|nephew|niece|relative|friend)\b.{0,45}\b(?:hospital|accident|icu|emergency|bail|surgery|urgent|money|pay|transfer)\b/i,
    'hospital',
    'accident',
    'icu',
    'emergency',
    'surgery',
    'son voice',
    'daughter voice',
    'grandson',
    'voice clone',
    'sounds like my',
    'new number',
    'police station bail',
    'अस्पताल',
    'एक्सीडेंट',
    'आवाज़',
    'ಆಸ್ಪತ್ರೆ',
    'ಅಪಘಾತ',
    'ಮಗನ ಧ್ವನಿ',
    'மருத்துவமனை',
    'விபத்து',
    'குரல்',
    'ఆసుపత్రి',
    'యాక్సిడెంట్',
    'గొంతు',
    'ആശുപത്രി',
    'അപകടം',
    'ശബ്ദം'
  ];
  const hasMoneyAsk = matchesAny(lower, [
    'send money',
    'pay money',
    'transfer',
    'urgent',
    'immediately',
    'upi',
    'cash',
    'rupees',
    'पैसे',
    'भेजो',
    'तुरंत',
    'ಹಣ',
    'ಕಳುಹಿಸಿ',
    'பணம்',
    'அனுப்பு',
    'డబ్బు',
    'పంపు',
    'പണം',
    'അയക്കൂ'
  ]);
  if (matchesAny(lower, relativeEmergencyTerms) && (hasMoneyAsk || lower.includes('voice') || lower.includes('hospital') || lower.includes('accident'))) {
    return { profile: SCENARIO_PROFILES.relative_voice_clone, links };
  }

  // 7. Bank KYC / Pension Account Freeze Urgency Call (HIGH)
  const bankKycTerms = [
    /\b(?:bank|account|pension|atm|debit\s+card|credit\s+card|pan\s+card|aadhaar|aadhar)\b.{0,40}\b(?:freeze|frozen|block|blocked|suspend|suspended|close|closed|expire|expired|kyc|update|verify|deactivate)\b/i,
    'kyc',
    'pan card update',
    'account freeze',
    'account blocked',
    'account suspended',
    'pension',
    'life certificate',
    'jeevan pramaan',
    'bank manager',
    'sbi',
    'rbi',
    'debit card block',
    'atm block',
    'केवाईसी',
    'पेंशन',
    'खाता बंद',
    'बैंक',
    'ಕೆವೈಸಿ',
    'ಪಿಂಚಣಿ',
    'ಖಾತೆ ಬಂದ್',
    'கேஒய்சி',
    'ஓய்வூதியம்',
    'வங்கிக் கணக்கு',
    'కేవైసీ',
    'పెన్షన్',
    'బ్యాంక్ ఖాతా',
    'കെ.വൈ.സി',
    'പെൻഷൻ',
    'ബാങ്ക് അക്കൗണ്ട്'
  ];
  if (matchesAny(lower, bankKycTerms)) {
    return { profile: SCENARIO_PROFILES.bank_kyc_freeze, links };
  }

  // 8. Suspicious Phishing Link without specific scenario keywords
  if (hasSuspiciousLink) {
    return { profile: SCENARIO_PROFILES.phishing_link, links };
  }

  // 9. General sensitive secret request (OTP, CVV, PIN, Aadhaar, PAN, password, bank card details)
  const secretAskTerms = [
    'otp',
    'cvv',
    'atm pin',
    'bank password',
    'share code',
    'tell code',
    '6 digit',
    '6-digit',
    /\b(?:asking|asked|wants|wanted|telling|told|saying|said|demanding)\b.{0,45}\b(?:give|share|tell|read|send)\b.{0,30}\b(?:otp|pin|code|password|bank\s*details|card\s*details|aadhaar|pan\s*card|cvv)\b/i,
    /\bshould\s+i\s+(?:give|share|tell|read)\b.{0,30}\b(?:otp|pin|code|password|cvv|aadhaar|pan|card)\b/i,
    'ओटीपी',
    'ಪಾಸ್ವರ್ಡ್',
    'ಒಟಿಪಿ',
    'ஓடிபி',
    'ఓటీపీ',
    'ഒടിപി'
  ];
  const isAskingAboutSafetyOnly = matchesAny(lower, [
    /\btell me about\b/i,
    /\bexplain\b/i,
    /\bwhat is\b/i,
    /\bhello\b/i,
    /\bhi\b/i,
    /\bnamaste\b/i,
    /\bgood morning\b/i,
    /\btest\b/i
  ]) && !matchesAny(lower, ['asking', 'wants', 'called', 'got a call', 'message', 'link', 'sent', 'should i pay', 'should i share', 'should i send', 'bhejo', 'paisa', 'paise', 'rupaye', 'duddu', 'panam', 'dabbu']);

  if (matchesAny(lower, secretAskTerms) && !isAskingAboutSafetyOnly) {
    return { profile: SCENARIO_PROFILES.general_secret_shield, links };
  }

  // 10. Calibrated Amber UNCERTAIN guardrail: unfamiliar caller/money/link/code/urgency never defaults to Safe
  if (hasSuspiciousUncertainCues(lower, links) && !isAskingAboutSafetyOnly) {
    return { profile: SCENARIO_PROFILES.uncertain_check, links };
  }

  // 11. Calm Safe Fallback (only for benign greetings or general safety questions)
  return { profile: SCENARIO_PROFILES.safe_general, links };
}

/**
 * Masks sensitive Aadhaar, PAN, bank account/card, and contextual OTPs/PINs
 * before storing, analyzing in cloud LLMs, or broadcasting to the Guardian feed.
 */
function redactPII(text) {
  if (typeof text !== 'string' || !text) {
    return { redactedText: '', piiRedacted: false };
  }
  let updated = text;

  // 16-digit card numbers (spaced or hyphenated) -> [ACCOUNT REDACTED]
  updated = updated.replace(/\b\d{4}(?:[\s-]\d{4}){3}\b/g, '[ACCOUNT REDACTED]');

  // 12-digit Aadhaar numbers (formatted 4-4-4 or 4 4 4) -> [AADHAAR REDACTED]
  updated = updated.replace(/\b\d{4}[\s-]\d{4}[\s-]\d{4}\b/g, '[AADHAAR REDACTED]');

  // Unformatted 13-18 digit bank account/card numbers -> [ACCOUNT REDACTED]
  updated = updated.replace(/\b\d{13,18}\b/g, '[ACCOUNT REDACTED]');

  // Unformatted 12-digit number: account context -> [ACCOUNT REDACTED], otherwise [AADHAAR REDACTED]
  updated = updated.replace(/\b(\d{12})\b/g, (_match, _digits, offset, fullStr) => {
    const prefix = fullStr.slice(Math.max(0, offset - 32), offset).toLowerCase();
    if (/(?:bank|account|acct|a\/c|card|ifsc|acc)\b/.test(prefix)) {
      return '[ACCOUNT REDACTED]';
    }
    return '[AADHAAR REDACTED]';
  });

  // 10-11 digit bank account/card numbers -> [ACCOUNT REDACTED]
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

/**
 * Detects unfamiliar money, caller, link, code, or urgency cues so they pause
 * as UNCERTAIN instead of falsely defaulting to Safe.
 */
function hasSuspiciousUncertainCues(text, links = []) {
  const lower = String(text || '').toLowerCase();
  if (!lower) return false;
  if (Array.isArray(links) && links.some((link) => !link.trusted)) {
    return true;
  }

  const cuePatterns = [
    /\b(?:pay|payment|send|transfer|deposit|donate|donation|fee|fine|charge|charges|rupees|rupaye|rs\.?|inr|upi|money|cash|amount|emi|loan|refund|cashback|prize|lottery|reward|bonus|scholarship|subsidy|investment|crypto|gift\s*card|paise|paisa|bhejo|bhejna|duddu|kalsi|panam|anuppu|dabbu|pampu)\b/i,
    /₹\s*\d+/,
    /\b(?:unknown\s+(?:caller|number|person|man|woman|message)|stranger|someone\s+(?:called|texted|messaged|is\s+asking|wants)|new\s+number|caller|whatsapp\s+(?:call|message)|sms|text\s+message|anjaan)\b/i,
    /\b(?:urgent|urgently|immediately|right\s+now|today\s+only|tonight|hurry|last\s+chance|deadline|expire|expiring|verify|verification|confirm|update|link|click|tap|install|download|app|form|aadhaar|aadhar|pan|bank|account|card|pin|code|otp|kyc|abhi|turant|takshana)\b/i,
    /\[(?:otp|aadhaar|pan|account)\s+redacted\]/i,
    /(?:पैसे|रुपये|भुगतान|फ़ोन|कॉल|मैसेज|लिंक|तुरंत|जल्दी|खाता|ಪೈಸೆ|ಹಣ|ಕರೆ|ಮೆಸೇಜ್|ಲಿಂಕ್|ತಕ್ಷಣ|பணம்|அழைப்பு|செய்தி|லிங்க்|உடனே|డబ్బు|రూపాయలు|కాల్|మెసేజ్|లింక్|వెంటనే|പണം|രൂപ|കോൾ|മെസ്സേജ്|ലിങ്ക്|ഉടൻ)/
  ];
  return matchesAny(lower, cuePatterns);
}

/**
 * Checks whether a real optional API key is configured (ignoring placeholders).
 */
function getOptionalKeyConfig() {
  const sarvam = (process.env.SARVAM_API_KEY || '').trim();
  const gemini = (process.env.GEMINI_API_KEY || '').trim();
  const openai = (process.env.OPENAI_API_KEY || '').trim();
  const hasSarvam = Boolean(sarvam && !sarvam.includes('your_optional'));
  const hasGemini = Boolean(gemini && !gemini.includes('your_optional'));
  const hasOpenAi = Boolean(openai && !openai.includes('your_optional'));

  return {
    hasSarvam,
    hasGemini,
    hasOpenAi,
    anyConfigured: hasSarvam || hasGemini || hasOpenAi,
    sarvamKey: hasSarvam ? sarvam : null,
    geminiKey: hasGemini ? gemini : null,
    openaiKey: hasOpenAi ? openai : null
  };
}

function sanitizeHistory(history) {
  if (!Array.isArray(history)) return [];
  return history
    .slice(-5)
    .map((turn) => {
      if (!turn || typeof turn !== 'object') return null;
      const role = turn.role === 'assistant' ? 'assistant' : 'user';
      const cleaned = sanitizeInput(String(turn.text || turn.content || ''), 800);
      if (!cleaned) return null;
      const { redactedText } = redactPII(cleaned);
      return { role, content: redactedText };
    })
    .filter(Boolean);
}

/**
 * Layer 2 Live Multi-Turn Reasoning powered by Sarvam AI (sarvam-105b).
 * Falls back cleanly to the Layer 1 local result on any timeout or error.
 */
async function maybeReasonWithSarvam({ text, languageCode, history, localResult, piiRedacted }) {
  const keys = getOptionalKeyConfig();
  if (!keys.hasSarvam || !text) {
    return localResult;
  }

  const langInfo = SUPPORTED_LANGUAGES[languageCode] || SUPPORTED_LANGUAGES['en-IN'];
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 7000);

  try {
    const client = new SarvamAIClient({ apiSubscriptionKey: keys.sarvamKey });
    const systemPrompt = [
      'You are Hey Kiddo, a calm, respectful younger Indian family ally protecting a senior citizen from phone, WhatsApp, SMS, and doorstep scams.',
      `Respond in ${langInfo.label} (${langInfo.code}). Understand natural Indian code-switching (Hinglish, Kanglish, Tanglish, Tenglish, Manglish).`,
      'Use warm, plain, caring everyday words. NEVER use technical jargon like API, regex, heuristic, payload, JSON, or LLM.',
      'STRICT ANTI-HALLUCINATION RULES:',
      '1. NEVER invent or guess any person name (no Ramesh, no fake caller names), family relationship or title (no Ajja, Ajji, Dada, Dadi, Appa, Amma, beta\'s father), bank name, or rupee amount unless the user explicitly wrote or said it. Always address the user respectfully in neutral second-person (for example "you" or "please", in Hindi "आप" or "कृपया", in Kannada "ನೀವು" or "ದಯವಿಟ್ಟು").',
      '2. NEVER use slashes (/) in spokenResponse because voice synthesis reads slashes literally. Write natural spoken words like "or" instead of slashes.',
      '3. EXPLICIT UNCERTAINTY RULE: If the user\'s message lacks clear details or you are not sure what is happening, explicitly state in their language that you are not sure or do not have enough details yet, advise pausing before acting, ask ONE brief clarifying question, and classify strictly as "UNCERTAIN".',
      'Remember prior turns in the conversation so follow-up questions keep full context.',
      'Classify strictly into ONE of 4 riskLevel values: "SAFE_WITH_CAUTION", "UNCERTAIN", "HIGH", or "CRITICAL".',
      '- "CRITICAL": Imminent intimidation or extortion (Fake Police, CBI, ED, Customs, Digital Arrest video call, arrest warrant, immediate severe threat).',
      '- "HIGH": Clear scam pattern (asking for 6-digit OTP, UPI PIN, CVV, ATM PIN, bank password, installing AnyDesk, QuickSupport, or TeamViewer, suspicious phishing link, fake bank KYC or account freeze threat, scan QR or enter PIN to receive money, or relative hospital emergency money ask).',
      '- "UNCERTAIN": Unfamiliar or ambiguous request involving money, fees, donations, unknown callers, or unverified requests lacking clear details—advise pausing before acting and checking with their guardian.',
      '- "SAFE_WITH_CAUTION": ONLY verified safe patterns such as a known pharmacy 4-digit doorstep medicine delivery code after checking the medicine bag (Apollo Pharmacy, MedPlus, 1mg, PharmEasy) or benign greetings and general safety questions.',
      'CRITICAL RULE: NEVER classify an unfamiliar request involving money, payments, OTPs, PINs, links, urgency, KYC, or threats as "SAFE_WITH_CAUTION".',
      `Layer 1 local safety check: riskLevel=${localResult.riskLevel}, scenarioId=${localResult.scenarioId}, category="${localResult.categoryLabel}".`,
      'Return valid JSON ONLY with keys: riskLevel, categoryLabel, spokenResponse (2-4 short warm sentences), actionSteps (array of 2-3 short plain steps).'
    ].join('\n');

    const priorTurns = sanitizeHistory(history);
    const messages = [
      { role: 'system', content: systemPrompt },
      ...priorTurns,
      { role: 'user', content: text }
    ];

    const completion = await client.chat.completions(
      {
        model: 'sarvam-105b',
        messages,
        temperature: 0.25,
        max_tokens: 450,
        reasoning_effort: 'low',
        response_format: { type: 'json_object' }
      },
      {
        timeoutInSeconds: 7,
        maxRetries: 0,
        abortSignal: controller.signal
      }
    );

    const rawContent = completion?.choices?.[0]?.message?.content;
    if (!rawContent || typeof rawContent !== 'string') {
      return localResult;
    }

    const parsed = JSON.parse(rawContent);
    const validRisks = ['SAFE_WITH_CAUTION', 'UNCERTAIN', 'HIGH', 'CRITICAL'];
    let chosenRisk = validRisks.includes(parsed.riskLevel) ? parsed.riskLevel : localResult.riskLevel;

    // Enforce safety calibration floor: never downgrade Layer 1 HIGH/CRITICAL or allow SAFE on suspicious cues.
    if (localResult.riskLevel === 'CRITICAL') {
      chosenRisk = 'CRITICAL';
    } else if (localResult.riskLevel === 'HIGH' && (chosenRisk === 'SAFE_WITH_CAUTION' || chosenRisk === 'UNCERTAIN')) {
      chosenRisk = 'HIGH';
    } else if (
      chosenRisk === 'SAFE_WITH_CAUTION' &&
      localResult.scenarioId !== 'genuine_medicine_pin' &&
      (localResult.riskLevel === 'UNCERTAIN' ||
        piiRedacted ||
        hasSuspiciousUncertainCues(text, localResult.detectedLinks))
    ) {
      chosenRisk = 'UNCERTAIN';
    }

    // Preserve verified Apollo/pharmacy doorstep medicine pattern when no follow-up scam escalation occurred.
    if (
      localResult.scenarioId === 'genuine_medicine_pin' &&
      chosenRisk === 'UNCERTAIN' &&
      priorTurns.length === 0
    ) {
      chosenRisk = 'SAFE_WITH_CAUTION';
    }

    const riskMeta = RISK_META[chosenRisk] || RISK_META.UNCERTAIN;
    const rawSpoken = sanitizeInput(parsed.spokenResponse || '', 750);
    // Replace any literal slashes between words so TTS never reads "slash" aloud
    const spoken = rawSpoken.replace(/\s*\/\s*/g, languageCode === 'en-IN' ? ' or ' : ', ').trim();
    if (!spoken || spoken.length < 15) {
      return localResult;
    }

    const category = sanitizeInput(parsed.categoryLabel || '', 140) || localResult.categoryLabel;
    const steps = Array.isArray(parsed.actionSteps)
      ? parsed.actionSteps
        .map((s) => sanitizeInput(String(s || ''), 180))
        .filter(Boolean)
        .slice(0, 4)
      : localResult.actionSteps;

    return {
      ...localResult,
      riskLevel: riskMeta.level,
      tone: riskMeta.tone,
      confidenceBadge: riskMeta.confidenceBadge,
      riskLabel: riskMeta.labels[languageCode] || riskMeta.labels['en-IN'],
      categoryLabel: category,
      spokenResponse: spoken,
      phoneticSpeech: spoken,
      actionSteps: steps.length > 0 ? steps : localResult.actionSteps,
      triggerSos: riskMeta.triggerSos,
      audioUrl: null,
      engineUsed: 'sarvam-hybrid',
      enhancedByOptionalKey: true
    };
  } catch (err) {
    console.warn('[Analyze] Sarvam reasoning fallback -> local-offline:', err?.message || err);
    return localResult;
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Optionally polishes the warm explanation using Gemini if a key is explicitly configured.
 * Always falls back cleanly to the local verdict on any timeout or error.
 */
async function maybeEnhanceWithGemini(text, languageCode, localResult) {
  const keys = getOptionalKeyConfig();
  if (!keys.hasGemini || typeof fetch !== 'function') {
    return localResult;
  }

  const langInfo = SUPPORTED_LANGUAGES[languageCode];
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 4500);

  try {
    const prompt = [
      'You are Hey Kiddo, a calm, caring younger family member helping an Indian senior citizen.',
      `Reply warmly in ${langInfo.label} (${langInfo.code}) in 2-3 short plain sentences.`,
      'Never use technical jargon like regex, heuristic, payload, or API.',
      `Local safety finding: ${localResult.riskLabel} (${localResult.categoryLabel}).`,
      `Situation described: "${text}"`,
      `Base guidance to preserve accurately: "${localResult.spokenResponse}"`
    ].join('\n');

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(keys.geminiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0.3, maxOutputTokens: 180 }
        }),
        signal: controller.signal
      }
    );

    if (!response.ok) {
      return localResult;
    }

    const payload = await response.json();
    const candidate = payload?.candidates?.[0]?.content?.parts?.[0]?.text;
    const cleaned = sanitizeInput(candidate || '', 700);
    if (!cleaned || cleaned.length < 20) {
      return localResult;
    }

    return {
      ...localResult,
      spokenResponse: cleaned,
      audioUrl: null,
      enhancedByOptionalKey: true
    };
  } catch (_err) {
    return localResult;
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Primary analysis entry point used by POST /api/analyze.
 */
async function analyzeMessage({
  text,
  language = 'en-IN',
  scenarioId = null,
  cardId = null,
  source = 'voice',
  history = []
}) {
  const langCode = normalizeLanguage(language);
  const cleanText = sanitizeInput(text, 1500);
  const { redactedText, piiRedacted } = redactPII(cleanText);
  const cleanSource = sanitizeInput(source, 40) || 'voice';

  const { profile, links } = classifyLocally(redactedText, scenarioId, langCode);
  const riskMeta = RISK_META[profile.risk] || RISK_META.SAFE_WITH_CAUTION;
  const langConfig = SUPPORTED_LANGUAGES[langCode];
  const audioId = profile.audioId || profile.id;
  const candidateAudioUrl = audioId ? `/audio/${langCode}/${audioId}.mp3` : null;
  const candidateAudioPath = audioId
    ? path.join(__dirname, '..', 'public', 'audio', langCode, `${audioId}.mp3`)
    : null;
  const audioUrl = candidateAudioPath && fs.existsSync(candidateAudioPath) ? candidateAudioUrl : null;

  const baseResult = {
    scenarioId: profile.id,
    audioId,
    audioUrl,
    language: langCode,
    wakePhrase: langConfig.wakePhrase,
    ttsFallbackOrder: langConfig.ttsFallbackOrder,
    source: cleanSource,
    inputText: redactedText,
    safeInputHtml: escapeHtml(redactedText),
    piiRedacted,
    riskLevel: riskMeta.level,
    tone: riskMeta.tone,
    confidenceBadge: riskMeta.confidenceBadge,
    riskLabel: riskMeta.labels[langCode] || riskMeta.labels['en-IN'],
    categoryLabel: profile.category[langCode] || profile.category['en-IN'],
    spokenResponse: profile.spoken[langCode] || profile.spoken['en-IN'],
    phoneticSpeech:
      (profile.phoneticSpeech && profile.phoneticSpeech[langCode]) ||
      profile.spoken['en-IN'],
    englishFallbackSpeech: profile.spoken['en-IN'],
    actionSteps: profile.steps[langCode] || profile.steps['en-IN'],
    triggerSos: riskMeta.triggerSos,
    detectedLinks: links.map((link) => ({
      ...link,
      safeUrlText: escapeHtml(link.url)
    })),
    engineUsed: 'local-offline',
    enhancedByOptionalKey: false,
    analyzedAt: new Date().toISOString()
  };

  if (!redactedText && !scenarioId) {
    return baseResult;
  }

  const isPresetScenarioOrCard = Boolean(
    scenarioId ||
      cardId ||
      cleanSource === 'scenario-chip' ||
      cleanSource === 'message-card' ||
      cleanSource === 'screen-capture'
  );
  const isCustomOrMultiTurn =
    !isPresetScenarioOrCard || (Array.isArray(history) && history.length > 0);
  const keys = getOptionalKeyConfig();

  if (isCustomOrMultiTurn && keys.hasSarvam) {
    return maybeReasonWithSarvam({
      text: redactedText,
      languageCode: langCode,
      history,
      localResult: baseResult,
      piiRedacted
    });
  }

  return maybeEnhanceWithGemini(redactedText, langCode, baseResult);
}

module.exports = {
  SUPPORTED_LANGUAGES,
  NEURAL_VOICES,
  RISK_META,
  SCENARIO_PROFILES,
  normalizeLanguage,
  sanitizeInput,
  escapeHtml,
  redactPII,
  inspectLinks,
  getOptionalKeyConfig,
  analyzeMessage
};
