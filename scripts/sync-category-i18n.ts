/**
 * Syncs the "categories" i18n namespace in all language files with
 * the full category set. Run once after adding new categories.
 */
import fs from "fs"
import path from "path"

const MESSAGES_DIR = path.join(__dirname, "../messages")

// All categories: { slug -> { hi, te, ta, kn, bn, pa } }
const TRANSLATIONS: Record<string, Record<string, string>> = {
  "delivery":          { hi: "डिलीवरी",                   te: "డెలివరీ",                    ta: "டெலிவரி",                      kn: "ಡೆಲಿವರಿ",                   bn: "ডেলিভারি",               pa: "ਡਿਲੀਵਰੀ" },
  "driver":            { hi: "ड्राइवर",                   te: "డ్రైవర్",                    ta: "ஓட்டுனர்",                     kn: "ಚಾಲಕ",                      bn: "ড্রাইভার",               pa: "ਡਰਾਈਵਰ" },
  "sales":             { hi: "सेल्स",                     te: "సేల్స్",                     ta: "விற்பனை",                       kn: "ಮಾರಾಟ",                     bn: "বিক্রয়",                pa: "ਸੇਲਜ਼" },
  "security":          { hi: "सुरक्षा गार्ड",             te: "సెక్యూరిటీ గార్డ్",          ta: "பாதுகாப்பு காவலர்",             kn: "ಭದ್ರತಾ ಸಿಬ್ಬಂದಿ",           bn: "নিরাপত্তা প্রহরী",       pa: "ਸੁਰੱਖਿਆ ਗਾਰਡ" },
  "housekeeping":      { hi: "हाउसकीपिंग",                te: "హౌస్‌కీపింగ్",               ta: "வீட்டு பராமரிப்பு",             kn: "ಗೃಹ ನಿರ್ವಹಣೆ",             bn: "গৃহকর্মী",               pa: "ਘਰੇਲੂ ਸਾਂਭ-ਸੰਭਾਲ" },
  "cook":              { hi: "रसोइया / शेफ",              te: "వంటవాడు / చెఫ్",             ta: "சமையல்காரர்",                   kn: "ಅಡುಗೆಯವರು",                bn: "রাঁধুনি",                pa: "ਰਸੋਈਆ" },
  "construction":      { hi: "निर्माण",                   te: "నిర్మాణం",                   ta: "கட்டுமானம்",                    kn: "ನಿರ್ಮಾಣ",                   bn: "নির্মাণ",                pa: "ਨਿਰਮਾਣ" },
  "factory":           { hi: "फैक्ट्री कर्मचारी",         te: "ఫ్యాక్టరీ కార్మికుడు",       ta: "தொழிற்சாலை தொழிலாளர்",         kn: "ಕಾರ್ಖಾನೆ ಕಾರ್ಮಿಕ",          bn: "কারখানা শ্রমিক",         pa: "ਫੈਕਟਰੀ ਕਾਮਾ" },
  "retail":            { hi: "रिटेल",                     te: "రిటెయిల్",                   ta: "சில்லறை",                      kn: "ಚಿಲ್ಲರೆ",                   bn: "খুচরা",                  pa: "ਰਿਟੇਲ" },
  "fieldWork":         { hi: "फील्ड वर्क",                te: "ఫీల్డ్ వర్క్",               ta: "களப்பணி",                       kn: "ಕ್ಷೇತ್ರ ಕೆಲಸ",               bn: "মাঠকর্মী",               pa: "ਫੀਲਡ ਵਰਕ" },
  "it":                { hi: "IT / कंप्यूटर",             te: "IT / కంప్యూటర్",             ta: "IT / கணினி",                   kn: "IT / ಕಂಪ್ಯೂಟರ್",            bn: "IT / কম্পিউটার",         pa: "IT / ਕੰਪਿਊਟਰ" },
  "healthcare":        { hi: "स्वास्थ्य सेवा",            te: "ఆరోగ్య సేవలు",               ta: "சுகாதாரம்",                     kn: "ಆರೋಗ್ಯ ಸೇವೆ",               bn: "স্বাস্থ্যসেবা",          pa: "ਸਿਹਤ ਸੇਵਾ" },
  "telecaller":        { hi: "टेलीकॉलर / BPO",            te: "టెలీకాలర్ / BPO",            ta: "தொலைபேசி நிபுணர்",             kn: "ಟೆಲಿಕಾಲರ್ / BPO",           bn: "টেলিকলার / BPO",         pa: "ਟੈਲੀਕਾਲਰ / BPO" },
  "data-entry":        { hi: "डेटा एंट्री",               te: "డేటా ఎంట్రీ",                ta: "தரவு உள்ளீடு",                 kn: "ಡೇಟಾ ಎಂಟ್ರಿ",               bn: "ডেটা এন্ট্রি",           pa: "ਡੇਟਾ ਐਂਟਰੀ" },
  "electrician":       { hi: "इलेक्ट्रीशियन",             te: "ఎలక్ట్రీషియన్",              ta: "மின்சாரவாதி",                   kn: "ವಿದ್ಯುತ್ ತಂತ್ರಜ್ಞ",          bn: "ইলেকট্রিশিয়ান",         pa: "ਇਲੈਕਟ੍ਰੀਸ਼ੀਅਨ" },
  "plumber":           { hi: "प्लंबर",                    te: "ప్లంబర్",                    ta: "குழாய் பணியாளர்",               kn: "ಪ್ಲಂಬರ್",                   bn: "প্লাম্বার",              pa: "ਪਲੰਬਰ" },
  "mechanic":          { hi: "मैकेनिक / टेक्नीशियन",     te: "మెకానిక్ / టెక్నీషియన్",    ta: "இயந்திர நிபுணர்",              kn: "ಮೆಕ್ಯಾನಿಕ್ / ತಂತ್ರಜ್ಞ",      bn: "মেকানিক / টেকনিশিয়ান", pa: "ਮਕੈਨਿਕ / ਟੈਕਨੀਸ਼ੀਅਨ" },
  "painter":           { hi: "पेंटर",                     te: "పెయింటర్",                   ta: "சித்திரக்காரர்",                kn: "ಚಿತ್ರಕಾರ",                  bn: "পেইন্টার",               pa: "ਪੇਂਟਰ" },
  "tailor":            { hi: "दर्जी / सिलाई",             te: "దర్జీ / కుట్టు",             ta: "தையல்காரர்",                   kn: "ದರ್ಜಿ / ಹೊಲಿಗೆ",             bn: "দর্জি / সেলাই",          pa: "ਦਰਜ਼ੀ / ਸਿਲਾਈ" },
  "beautician":        { hi: "ब्यूटीशियन / सैलून",        te: "బ్యూటీషియన్ / సెలూన్",       ta: "அழகுநர் / சலூன்",              kn: "ಬ್ಯೂಟಿಷಿಯನ್ / ಸಲೂನ್",        bn: "বিউটিশিয়ান / সেলুন",    pa: "ਬਿਊਟੀਸ਼ੀਅਨ / ਸੈਲੂਨ" },
  "peon":              { hi: "चपरासी / ऑफिस बॉय",         te: "పియోన్ / ఆఫీస్ బాయ్",       ta: "அலுவலக உதவியாளர்",             kn: "ಪ್ಯಾದೆ / ಆಫೀಸ್ ಬಾಯ್",        bn: "পিয়ন / অফিস বয়",       pa: "ਚਪੜਾਸੀ / ਆਫਿਸ ਬੁਆਏ" },
  "accounting":        { hi: "अकाउंटिंग / फाइनेंस",       te: "అకౌంటింగ్ / ఫైనాన్స్",       ta: "கணக்கியல் / நிதி",             kn: "ಅಕೌಂಟಿಂಗ್ / ಫೈನಾನ್ಸ್",        bn: "অ্যাকাউন্টিং / ফাইন্যান্স", pa: "ਅਕਾਊਂਟਿੰਗ / ਫਾਈਨੈਂਸ" },
  "teaching":          { hi: "शिक्षक / ट्यूटर",           te: "టీచర్ / ట్యూటర్",           ta: "ஆசிரியர் / பயிற்சியாளர்",      kn: "ಶಿಕ್ಷಕ / ಟ್ಯೂಟರ್",            bn: "শিক্ষক / টিউটর",        pa: "ਅਧਿਆਪਕ / ਟਿਊਟਰ" },
  "warehouse":         { hi: "वेयरहाउस / लॉजिस्टिक्स",   te: "వేర్‌హౌస్ / లాజిస్టిక్స్",  ta: "கிடங்கு / தளவாடம்",            kn: "ವೇರ್‌ಹೌಸ್ / ಲಾಜಿಸ್ಟಿಕ್ಸ್",   bn: "গুদাম / লজিস্টিক্স",    pa: "ਵੇਅਰਹਾਊਸ / ਲੌਜਿਸਟਿਕਸ" },
  "hospitality":       { hi: "हॉस्पिटैलिटी / होटल",       te: "హాస్పిటాలిటీ / హోటల్",       ta: "விருந்தோம்பல் / ஹோட்டல்",      kn: "ಆತಿಥ್ಯ / ಹೋಟೆಲ್",            bn: "আতিথেয়তা / হোটেল",      pa: "ਪ੍ਰਾਹੁਣਚਾਰੀ / ਹੋਟਲ" },
  "banking":           { hi: "बैंकिंग / बीमा",             te: "బ్యాంకింగ్ / ఇన్సూరెన్స్",  ta: "வங்கியியல் / காப்பீடு",        kn: "ಬ್ಯಾಂಕಿಂಗ್ / ವಿಮೆ",           bn: "ব্যাংকিং / বীমা",        pa: "ਬੈਂਕਿੰਗ / ਬੀਮਾ" },
  "hr-admin":          { hi: "HR / एडमिन",                te: "HR / అడ్మిన్",               ta: "HR / நிர்வாகம்",               kn: "HR / ಆಡಳಿತ",                 bn: "HR / অ্যাডমিন",          pa: "HR / ਪ੍ਰਸ਼ਾਸਨ" },
  "marketing":         { hi: "मार्केटिंग / डिजिटल",       te: "మార్కెటింగ్ / డిజిటల్",      ta: "சந்தைப்படுத்தல் / டிஜிட்டல்", kn: "ಮಾರ್ಕೆಟಿಂಗ್ / ಡಿಜಿಟಲ್",       bn: "মার্কেটিং / ডিজিটাল",   pa: "ਮਾਰਕੀਟਿੰਗ / ਡਿਜੀਟਲ" },
  "waiter":            { hi: "वेटर / स्टीवर्ड",           te: "వెయిటర్ / స్టీవర్డ్",        ta: "பணியாளர் / ஸ்டீவர்ட்",        kn: "ವೇಟರ್ / ಸ್ಟೀವರ್ಡ್",           bn: "ওয়েটার / স্টুয়ার্ড",   pa: "ਵੇਟਰ / ਸਟੀਵਰਡ" },
  "cashier":           { hi: "कैशियर / बिलिंग",           te: "క్యాషియర్ / బిల్లింగ్",      ta: "காசாளர் / பில்லிங்",           kn: "ಕ್ಯಾಷಿಯರ್ / ಬಿಲ್ಲಿಂಗ್",       bn: "ক্যাশিয়ার / বিলিং",     pa: "ਕੈਸ਼ੀਅਰ / ਬਿਲਿੰਗ" },
  "shop-assistant":    { hi: "शॉप असिस्टेंट",             te: "షాప్ అసిస్టెంట్",             ta: "கடை உதவியாளர்",                kn: "ಅಂಗಡಿ ಸಹಾಯಕ",               bn: "দোকান সহকারী",           pa: "ਦੁਕਾਨ ਸਹਾਇਕ" },
  "office-admin":      { hi: "ऑफिस स्टाफ / एडमिन",        te: "ఆఫీస్ స్టాఫ్ / అడ్మిన్",    ta: "அலுவலக ஊழியர்கள்",            kn: "ಆಫೀಸ್ ಸಿಬ್ಬಂದಿ",             bn: "অফিস স্টাফ / অ্যাডমিন", pa: "ਆਫਿਸ ਸਟਾਫ / ਐਡਮਿਨ" },
  "social-media":      { hi: "सोशल मीडिया / कंटेंट",      te: "సోషల్ మీడియా / కంటెంట్",    ta: "சமூக ஊடகம் / உள்ளடக்கம்",     kn: "ಸೋಶಲ್ ಮೀಡಿಯಾ / ಕಂಟೆಂಟ್",     bn: "সোশ্যাল মিডিয়া / কন্টেন্ট", pa: "ਸੋਸ਼ਲ ਮੀਡੀਆ / ਕੰਟੈਂਟ" },
  "graphic-design":    { hi: "ग्राफिक डिज़ाइनर",          te: "గ్రాఫిక్ డిజైనర్",           ta: "கிராஃபிக் வடிவமைப்பாளர்",     kn: "ಗ್ರಾಫಿಕ್ ಡಿಸೈನರ್",            bn: "গ্রাফিক ডিজাইনার",       pa: "ਗ੍ਰਾਫਿਕ ਡਿਜ਼ਾਈਨਰ" },
  "media-creative":    { hi: "मीडिया / क्रिएटिव",         te: "మీడియా / క్రియేటివ్",        ta: "ஊடகம் / படைப்பு",              kn: "ಮೀಡಿಯಾ / ಕ್ರಿಯೇಟಿವ್",         bn: "মিডিয়া / ক্রিয়েটিভ",   pa: "ਮੀਡੀਆ / ਕ੍ਰਿਏਟਿਵ" },
  "restaurant-captain":{ hi: "रेस्टोरेंट कैप्टन",         te: "రెస్టారెంట్ కెప్టెన్",       ta: "உணவக கேப்டன்",                 kn: "ರೆಸ್ಟೋರೆಂಟ್ ಕ್ಯಾಪ್ಟನ್",      bn: "রেস্তোরাঁ ক্যাপ্টেন",   pa: "ਰੈਸਟੋਰੈਂਟ ਕੈਪਟਨ" },
  "fb-executive":      { hi: "F&B एग्जीक्यूटिव / मैनेजर",te: "F&B ఎగ్జిక్యూటివ్ / మేనేజర్",ta: "F&B நிர்வாகி / மேலாளர்",       kn: "F&B ಕಾರ್ಯನಿರ್ವಾಹಕ / ಮ್ಯಾನೇಜರ್",bn: "F&B এক্সিকিউটিভ / ম্যানেজার",pa: "F&B ਐਗਜ਼ੀਕਿਊਟਿਵ / ਮੈਨੇਜਰ" },
  "bartender":         { hi: "बारटेंडर / बार स्टाफ",      te: "బార్టెండర్ / బార్ స్టాఫ్",   ta: "பார்டென்டர் / பார் ஊழியர்",   kn: "ಬಾರ್ಟೆಂಡರ್ / ಬಾರ್ ಸಿಬ್ಬಂದಿ",  bn: "বারটেন্ডার / বার স্টাফ",pa: "ਬਾਰਟੈਂਡਰ / ਬਾਰ ਸਟਾਫ" },
  "kitchen-helper":    { hi: "किचन हेल्पर / यूटिलिटी",   te: "కిచెన్ హెల్పర్ / యుటిలిటీ", ta: "சமையலறை உதவியாளர்",           kn: "ಅಡುಗೆಮನೆ ಸಹಾಯಕ",             bn: "কিচেন হেল্পার",           pa: "ਰਸੋਈ ਸਹਾਇਕ" },
  "barista":           { hi: "बरिस्ता / कैफे स्टाफ",      te: "బరిస్టా / కేఫే స్టాఫ్",     ta: "பரிஸ்டா / கஃபே ஊழியர்",       kn: "ಬರಿಸ್ಟಾ / ಕೆಫೆ ಸಿಬ್ಬಂದಿ",     bn: "বারিস্তা / ক্যাফে স্টাফ",pa: "ਬੈਰਿਸਟਾ / ਕੈਫੇ ਸਟਾਫ" },
  "baker":             { hi: "बेकर / पेस्ट्री शेफ",       te: "బేకర్ / పేస్ట్రీ చెఫ్",     ta: "பேக்கர் / பேஸ்ட்ரி செஃப்",    kn: "ಬೇಕರ್ / ಪೇಸ್ಟ್ರಿ ಚೆಫ್",       bn: "বেকার / পেস্ট্রি শেফ",  pa: "ਬੇਕਰ / ਪੇਸਟਰੀ ਸ਼ੈੱਫ" },
  "receptionist":      { hi: "रिसेप्शनिस्ट / फ्रंट डेस्क",te: "రిసెప్షనిస్ట్ / ఫ్రంట్ డెస్క్",ta: "வரவேற்பாளர் / முன்னணி மேசை",  kn: "ರಿಸೆಪ್ಷನಿಸ್ಟ್ / ಫ್ರಂಟ್ ಡೆಸ್ಕ್",bn: "রিসেপশনিস্ট / ফ্রন্ট ডেস্ক",pa: "ਰਿਸੈਪਸ਼ਨਿਸਟ / ਫਰੰਟ ਡੈਸਕ" },
  "domestic-help":     { hi: "घरेलू सहायक / मेड",         te: "గృహ సహాయకుడు / మెయిడ్",     ta: "வீட்டு உதவியாளர் / வேலைக்காரர்",kn: "ಗೃಹ ಸಹಾಯಕ / ಮೇಡ್",           bn: "গৃহকর্মী / মেইড",        pa: "ਘਰੇਲੂ ਸਹਾਇਕ / ਮੇਡ" },
  "welder":            { hi: "वेल्डर / फैब्रिकेटर",       te: "వెల్డర్ / ఫ్యాబ్రికేటర్",   ta: "வெல்டர் / தயாரிப்பாளர்",      kn: "ವೆಲ್ಡರ್ / ಫ್ಯಾಬ್ರಿಕೇಟರ್",     bn: "ওয়েল্ডার / ফ্যাব্রিকেটর",pa: "ਵੈਲਡਰ / ਫੈਬਰੀਕੇਟਰ" },
  "gym-trainer":       { hi: "जिम ट्रेनर / फिटनेस",      te: "జిమ్ ట్రైనర్ / ఫిట్‌నెస్",  ta: "உடற்பயிற்சி பயிற்றுனர்",      kn: "ಜಿಮ್ ಟ್ರೇನರ್ / ಫಿಟ್ನೆಸ್",    bn: "জিম ট্রেইনার / ফিটনেস",  pa: "ਜਿਮ ਟ੍ਰੇਨਰ / ਫਿਟਨੈੱਸ" },
  "event-staff":       { hi: "इवेंट स्टाफ / प्रमोटर",    te: "ఈవెంట్ స్టాఫ్ / ప్రమోటర్",  ta: "நிகழ்வு ஊழியர் / விளம்பரவாளர்",kn: "ಈವೆಂಟ್ ಸ್ಟಾಫ್ / ಪ್ರಮೋಟರ್",   bn: "ইভেন্ট স্টাফ / প্রমোটার",pa: "ਇਵੈਂਟ ਸਟਾਫ / ਪ੍ਰਮੋਟਰ" },
  "nanny":             { hi: "नैनी / बच्चों की देखभाल",   te: "నాన్నీ / శిశు సంరక్షణ",     ta: "செவிலியர் / குழந்தை பராமரிப்பு",kn: "ನ್ಯಾನಿ / ಮಕ್ಕಳ ಆರೈಕೆ",       bn: "ন্যানি / শিশু পরিচর্যা", pa: "ਨੈਨੀ / ਬੱਚਿਆਂ ਦੀ ਦੇਖਭਾਲ" },
  "ac-technician":     { hi: "AC टेक्नीशियन / HVAC",      te: "AC టెక్నీషియన్ / HVAC",      ta: "AC தொழில்நுட்பவியலாளர்",      kn: "AC ತಂತ್ರಜ್ಞ / HVAC",          bn: "AC টেকনিশিয়ান / HVAC",   pa: "AC ਟੈਕਨੀਸ਼ੀਅਨ / HVAC" },
  "carpenter":         { hi: "बढ़ई / कारपेंटर",           te: "వడ్రంగి",                    ta: "தச்சர்",                        kn: "ಮರಗೆಲಸಗಾರ",                 bn: "কাঠমিস্ত্রি",            pa: "ਤਰਖਾਣ" },
  "insurance-agent":   { hi: "बीमा एजेंट",                te: "ఇన్సూరెన్స్ ఏజెంట్",         ta: "காப்பீட்டு முகவர்",             kn: "ವಿಮೆ ಏಜೆಂಟ್",               bn: "বীমা এজেন্ট",            pa: "ਬੀਮਾ ਏਜੰਟ" },
  "broker":            { hi: "रियल एस्टेट ब्रोकर",        te: "రియల్ ఎస్టేట్ బ్రోకర్",     ta: "ரியல் எஸ்டேட் தரகர்",          kn: "ರಿಯಲ್ ಎಸ್ಟೇಟ್ ದಲ್ಲಾಳಿ",      bn: "রিয়েল এস্টেট ব্রোকার",  pa: "ਰੀਅਲ ਅਸਟੇਟ ਬ੍ਰੋਕਰ" },
}

// Map locale code → translation key in TRANSLATIONS
const LANG_KEY: Record<string, string> = {
  "hi": "hi", "te": "te", "ta": "ta", "kn": "kn", "bn": "bn", "pa": "pa", "hl": "hi",
}

// English labels (used when a locale key is "en" or for hl fallback)
const EN_LABELS: Record<string, string> = {
  "delivery": "Delivery", "driver": "Driver", "sales": "Sales", "security": "Security Guard",
  "housekeeping": "Housekeeping", "cook": "Cook / Chef", "construction": "Construction",
  "factory": "Factory Worker", "retail": "Retail / Shop", "fieldWork": "Field Work",
  "it": "IT / Computer", "healthcare": "Healthcare", "telecaller": "Telecaller / BPO",
  "data-entry": "Data Entry", "electrician": "Electrician", "plumber": "Plumber",
  "mechanic": "Mechanic / Technician", "painter": "Painter", "tailor": "Tailor / Stitching",
  "beautician": "Beautician / Salon", "peon": "Peon / Office Boy", "accounting": "Accounting / Finance",
  "teaching": "Teaching / Tutor", "warehouse": "Warehouse / Logistics", "hospitality": "Hospitality / Hotel",
  "banking": "Banking / Insurance", "hr-admin": "HR / Admin", "marketing": "Marketing / Digital",
  "waiter": "Waiter / Steward", "cashier": "Cashier / Billing", "shop-assistant": "Shop Assistant",
  "office-admin": "Office & Admin Staff", "social-media": "Social Media / Content",
  "graphic-design": "Graphic Designer", "media-creative": "Media / Creative",
  "restaurant-captain": "Restaurant Captain", "fb-executive": "F&B Executive / Manager",
  "bartender": "Bartender / Bar Staff", "kitchen-helper": "Kitchen Helper",
  "barista": "Barista / Café Staff", "baker": "Baker / Pastry Chef",
  "receptionist": "Receptionist / Front Desk", "domestic-help": "Domestic Help / Maid",
  "welder": "Welder / Fabricator", "gym-trainer": "Gym Trainer / Fitness",
  "event-staff": "Event Staff / Promoter", "nanny": "Nanny / Childcare",
  "ac-technician": "AC Technician / HVAC", "carpenter": "Carpenter / Woodwork",
  "insurance-agent": "Insurance Agent", "broker": "Real Estate Broker",
}

function buildCategoriesBlock(locale: string): Record<string, string> {
  const langKey = LANG_KEY[locale]
  const result: Record<string, string> = {}
  for (const [slug, t] of Object.entries(TRANSLATIONS)) {
    result[slug] = (langKey && t[langKey]) ?? EN_LABELS[slug] ?? slug
  }
  // Add any EN_LABELS entries not in TRANSLATIONS
  for (const [slug, label] of Object.entries(EN_LABELS)) {
    if (!(slug in result)) {
      result[slug] = (langKey && TRANSLATIONS[slug]?.[langKey]) ?? label
    }
  }
  return result
}

const LOCALES = ["hi", "te", "ta", "kn", "bn", "pa", "hl"]

for (const locale of LOCALES) {
  const filePath = path.join(MESSAGES_DIR, `${locale}.json`)
  if (!fs.existsSync(filePath)) {
    console.log(`⏭  Skipping ${locale}.json — file not found`)
    continue
  }
  const raw = fs.readFileSync(filePath, "utf-8")
  const json = JSON.parse(raw)
  json["categories"] = buildCategoriesBlock(locale)
  fs.writeFileSync(filePath, JSON.stringify(json, null, 2) + "\n", "utf-8")
  console.log(`✅ Updated ${locale}.json (${Object.keys(json["categories"]).length} category keys)`)
}
console.log("Done.")
