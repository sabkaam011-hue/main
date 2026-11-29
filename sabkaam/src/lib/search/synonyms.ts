/**
 * Synonym groups. Every term in a group expands to every other term in the group.
 * Include English, Hinglish (romanised Hindi) and Devanagari variants.
 * Keep terms lowercase; multi-word entries are matched as phrases.
 */
export const SYNONYM_GROUPS: string[][] = [
  ["loan", "loans", "rin", "karz", "karza", "ऋण", "लोन", "कर्ज", "कर्ज़"],
  ["pan", "pancard", "pen", "पैन"],
  ["aadhaar", "aadhar", "adhar", "adhaar", "uid", "uidai", "आधार"],
  ["voter", "epic", "matdata", "election", "वोटर", "मतदाता"],
  ["scholarship", "scholarships", "chhatravritti", "chatravriti", "vazifa", "wazifa", "छात्रवृत्ति", "स्कॉलरशिप", "वजीफा"],
  ["job", "jobs", "naukri", "naukari", "vacancy", "bharti", "recruitment", "rozgar", "नौकरी", "भर्ती", "रोजगार", "रोज़गार"],
  ["exam", "exams", "pariksha", "test", "परीक्षा"],
  ["scheme", "schemes", "yojana", "yojna", "योजना"],
  ["farmer", "farmers", "kisan", "kisaan", "किसान", "krishi", "कृषि", "agriculture", "agri"],
  ["house", "housing", "home", "ghar", "makan", "awas", "aawas", "घर", "मकान", "आवास"],
  ["health", "swasthya", "hospital", "स्वास्थ्य", "इलाज", "ilaj", "treatment"],
  ["insurance", "bima", "beema", "बीमा"],
  ["certificate", "praman", "pramanpatra", "प्रमाणपत्र", "प्रमाण"],
  ["business", "vyapar", "vyaapar", "dhandha", "व्यवसाय", "व्यापार", "धंधा", "udyog", "उद्योग"],
  ["msme", "udyam", "उद्यम", "एमएसएमई"],
  ["cibil", "sibil", "civil", "सिबिल", "credit score", "क्रेडिट स्कोर"],
  ["status", "track", "स्टेटस", "स्थिति"],
  ["correction", "update", "change", "sudhar", "सुधार", "बदलाव"],
  ["documents", "document", "dastavez", "kagaz", "kagzat", "दस्तावेज़", "दस्तावेज", "कागज़"],
  ["passport", "पासपोर्ट"],
  ["pension", "पेंशन"],
  ["result", "results", "रिज़ल्ट", "रिजल्ट", "परिणाम"],
  ["admit", "hall ticket", "एडमिट", "प्रवेश पत्र"],
  ["licence", "license", "लाइसेंस"],
  ["gas", "lpg", "cylinder", "गैस", "सिलेंडर"],
  ["student", "chhatra", "छात्र"],
  ["women", "woman", "mahila", "महिला"],
  ["help", "sahayata", "madad", "assistance", "सहायता", "मदद"],
  ["apply", "aavedan", "avedan", "आवेदन"],
  ["bank", "बैंक"],
  ["card", "कार्ड"],

  ["itr", "income tax", "tax return", "tax filing", "return filing", "आयकर", "इनकम टैक्स", "itr filing"],
  ["refund", "tax refund", "income tax refund", "रिफंड", "वापसी"],
  ["form 16", "form16", "salary certificate", "फॉर्म 16"],
  ["capital gains", "capital gain tax", "shares tax", "mutual fund tax", "कैपिटल गेन", "पूंजीगत लाभ"],
  ["epfo", "pf", "provident fund", "employee provident fund", "कर्मचारी भविष्य निधि", "ईपीएफओ", "पीएफ"],
  ["uan", "universal account number", "uan number", "यूएएन"],
  ["pf withdrawal", "pf withdraw", "pf nikalna", "provident fund withdrawal", "पीएफ निकालना", "पीएफ निकासी"],
  ["pf transfer", "transfer pf", "pf account transfer", "पीएफ ट्रांसफर"],
  ["consumer complaint", "customer complaint", "grahak shikayat", "उपभोक्ता शिकायत", "ग्राहक शिकायत"],
  ["refund", "money back", "return money", "paise wapas", "पैसे वापस", "रिफंड"],
  ["consumer court", "consumer commission", "nch", "national consumer helpline", "उपभोक्ता आयोग", "कंज्यूमर कोर्ट"],
  ["land record", "bhulekh", "khasra", "khatauni", "jamabandi", "जमीन रिकॉर्ड", "भूमि रिकॉर्ड", "खसरा", "खतौनी", "जमाबंदी"],
  ["mutation", "dakhil kharij", "land mutation", "नामांतरण", "दाखिल खारिज", "म्यूटेशन"],
  ["property registry", "property registration", "sale deed", "registry", "रजिस्ट्री", "बैनामा"],
  ["property tax", "house tax", "municipal tax", "मकान टैक्स", "प्रॉपर्टी टैक्स"],
  ["tds", "tax deducted at source", "tax deduction", "टीडीएस"],
  ["bookkeeping", "accounting", "accounts", "ledger", "hisaab", "बहीखाता", "लेखा", "हिसाब"],
  ["bank reconciliation", "reconciliation", "bank matching", "बैंक मिलान"],
  ["legal notice", "demand notice", "payment notice", "कानूनी नोटिस", "लीगल नोटिस"],
  ["agreement", "contract", "document agreement", "अनुबंध", "एग्रीमेंट", "कॉन्ट्रैक्ट"],
  ["rent agreement", "lease agreement", "rental contract", "किराया एग्रीमेंट", "लीज"],
  ["affidavit", "declaration", "undertaking", "शपथपत्र", "एफिडेविट"],
  ["rti", "right to information", "suchna ka adhikar", "सूचना का अधिकार", "आरटीआई"],
  ["rti application", "information request", "सूचना आवेदन"],
  ["rti appeal", "first appeal", "appeal", "प्रथम अपील", "अपील"],
];

const map = new Map<string, Set<string>>();
for (const group of SYNONYM_GROUPS) {
  for (const term of group) {
    const set = map.get(term) ?? new Set<string>();
    for (const other of group) if (other !== term) set.add(other);
    map.set(term, set);
  }
}

export function synonymsOf(term: string): string[] {
  return Array.from(map.get(term) ?? []);
}

/** Words ignored when scoring (English, Hinglish and Hindi connectors). */
export const STOPWORDS = new Set([
  "for", "the", "a", "an", "of", "to", "how", "what", "is", "in", "on", "my", "me", "i", "and", "with", "online", "kaise", "kare", "karen", "kya", "hai", "ke", "ki", "ka", "ko", "liye", "mein", "me", "se",
  "के", "की", "का", "को", "में", "लिए", "कैसे", "करें", "है", "से", "क्या", "और",
]);
