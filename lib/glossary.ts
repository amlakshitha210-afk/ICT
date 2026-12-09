export type GlossaryEntry = {
  term: string;
  si: string;
  ta: string;
  def: { en: string; si: string; ta: string };
};

export const GLOSSARY: GlossaryEntry[] = [
  {
    term: "variable",
    si: "විචල්‍යය",
    ta: "மாறி",
    def: {
      en: "A named box in memory that stores one value, e.g. age = 17.",
      si: "මතකයේ නම් කළ කූඩයක් — අගයක් තැන්පත් කරයි, උදා: age = 17.",
      ta: "நினைவகத்தில் ஒரு மதிப்பைச் சேமிக்கும் பெயரிடப்பட்ட பெட்டி, உதா: age = 17.",
    },
  },
  {
    term: "data type",
    si: "දත්ත වර්ගය",
    ta: "தரவு வகை",
    def: {
      en: "The kind of a value: int, float, str or bool.",
      si: "අගයක වර්ගය: int, float, str හෝ bool.",
      ta: "ஒரு மதிப்பின் வகை: int, float, str அல்லது bool.",
    },
  },
  {
    term: "integer (int)",
    si: "නිඛිලය (int)",
    ta: "முழு எண் (int)",
    def: {
      en: "A whole number without a decimal point, e.g. 7.",
      si: "දශම ලකුණක් නැති සම්පූර්ණ සංඛ්‍යාවක්, උදා: 7.",
      ta: "தசமப் புள்ளி இல்லாத முழு எண், உதா: 7.",
    },
  },
  {
    term: "float",
    si: "දශම සංඛ්‍යාව (float)",
    ta: "தசம எண் (float)",
    def: {
      en: "A number with a decimal point, e.g. 7.5.",
      si: "දශම ලකුණක් තියෙන සංඛ්‍යාවක්, උදා: 7.5.",
      ta: "தசமப் புள்ளி உள்ள எண், உதா: 7.5.",
    },
  },
  {
    term: "string (str)",
    si: "අකුරු තන්තුව (str)",
    ta: "சரம் (str)",
    def: {
      en: "Text written inside quotes, e.g. \"Kasun\".",
      si: "උද්ධෘත චිහ්න ඇතුළේ ලියන අකුරු, උදා: \"Kasun\".",
      ta: "மேற்கோள் குறிகளுக்குள் எழுதப்படும் உரை, உதா: \"Kasun\".",
    },
  },
  {
    term: "boolean (bool)",
    si: "බූලීය අගය (bool)",
    ta: "பூலியன் (bool)",
    def: {
      en: "A value that is only True or False.",
      si: "True හෝ False විතරක් වන අගයක්.",
      ta: "True அல்லது False மட்டுமையான மதிப்பு.",
    },
  },
  {
    term: "casting",
    si: "වර්ග හැරවීම (casting)",
    ta: "வகை மாற்றம் (casting)",
    def: {
      en: "Converting one data type to another with int(), float(), str().",
      si: "එක දත්ත වර්ගයක් තව එකකට හැරවීම — int(), float(), str().",
      ta: "ஒரு தரவு வகையை மற்றொன்றாக மாற்றுவது — int(), float(), str().",
    },
  },
  {
    term: "operator",
    si: "මෙහෙයුම",
    ta: "செயலி",
    def: {
      en: "A symbol that does work on values: + - * / // % ** == != > <.",
      si: "අගයන් මත වැඩ කරන සංකේතයක්: + - * / // % ** == != > <.",
      ta: "மதிப்புகள் மீது வேலை செய்யும் குறி: + - * / // % ** == != > <.",
    },
  },
  {
    term: "condition",
    si: "කොන්දේසිය",
    ta: "நிபந்தனை",
    def: {
      en: "A True/False question inside if, while or SQL WHERE.",
      si: "if, while හෝ SQL WHERE ඇතුළේ අහන True/False ප්‍රශ්නය.",
      ta: "if, while அல்லது SQL WHERE-க்குள் கேட்கும் True/False கேள்வி.",
    },
  },
  {
    term: "loop",
    si: "පුනරාවර්තනය (loop)",
    ta: "மடக்கு (loop)",
    def: {
      en: "Code that repeats: for counts through a range, while repeats a condition is True.",
      si: "නැවත නැවත ක්‍රියාත්මක වන කේතය: for එකෙන් පරාසයක් ගණන් කරනවා, while එකෙන් කොන්දේසිය True වෙද්දී පුනරාවර්තනය වෙනවා.",
      ta: "மறு-மறு-முறை இயங்கும் குறியீடு: for ஒரு வரிசையை எண்ணும், while நிபந்தனை True இருக்கும் வரை மறுக்கும்.",
    },
  },
  {
    term: "infinite loop",
    si: "අනන්ත loop එක",
    ta: "முடிவற்ற மடக்கு",
    def: {
      en: "A while loop whose condition never becomes False — the program freezes.",
      si: "කොන්දේසිය කවදාවත් False නොවන while loop එකක් — වැඩසටහන කැටි වෙනවා.",
      ta: "நிபந்தனை ஒருபோதும் False ஆகாத while மடக்கு — நிரல் உறைந்து நிற்கும்.",
    },
  },
  {
    term: "list",
    si: "ලැයිස්තුව",
    ta: "பட்டியல்",
    def: {
      en: "A changeable collection of many values in one variable: [65, 80, 90].",
      si: "එක විචල්‍යයක තියෙන, වෙනස් කළ හැකි අගය එකතුවක්: [65, 80, 90].",
      ta: "ஒரு மாறியில் உள்ள, மாற்றக்கூடிய பல மதிப்புத் தொகுப்பு: [65, 80, 90].",
    },
  },
  {
    term: "tuple",
    si: "ටුපල්",
    ta: "டூப்பிள்",
    def: {
      en: "A frozen list in round brackets that can never change: (1, 2).",
      si: "වට බ්‍රැකට් වලින් යන, කවදාවත් වෙනස් නොවන ලැයිස්තුවක්: (1, 2).",
      ta: "வட்ட அடைப்புக் குறியில் உள்ள, ஒருபோதும் மாறாத பட்டியல்: (1, 2).",
    },
  },
  {
    term: "index",
    si: "දර්ශකය (index)",
    ta: "அட்டவணை எண் (index)",
    def: {
      en: "An item's position in a list — counting starts at 0, not 1.",
      si: "ලැයිස්තුවේ අයිතමයක ස්ථානය — ගණන් කරන්නේ 1 එකෙන් නෙවෙයි, 0 එකෙන්.",
      ta: "பட்டியலில் உருப்படியின் இடம் — எண்ணுவது 1-இல் அல்ல, 0-இல் தொடங்கும்.",
    },
  },
  {
    term: "dictionary (dict)",
    si: "ශබ්දකෝෂය (dict)",
    ta: "அகராதி (dict)",
    def: {
      en: "Data stored as key → value pairs, e.g. {\"name\": \"Kasun\"}.",
      si: "දත්ත තැන්පත් වෙන්නේ key → value යුගල විදිහට, උදා: {\"name\": \"Kasun\"}.",
      ta: "தரவு key → value ஜோடிகளாக சேமிக்கப்படும், உதா: {\"name\": \"Kasun\"}.",
    },
  },
  {
    term: "set",
    si: "සෙට්",
    ta: "செட்",
    def: {
      en: "A collection with no duplicates and no order: {1, 2, 3}.",
      si: "අනුපිටපත් නැති, අනුපිළිවෙලක් නැති එකතුවක්: {1, 2, 3}.",
      ta: "நகல்களும் வரிசையும் இல்லாத தொகுப்பு: {1, 2, 3}.",
    },
  },
  {
    term: "function",
    si: "ශ්‍රිතය",
    ta: "சார்பு",
    def: {
      en: "A named, reusable block of code defined with def.",
      si: "def එකෙන් හදන, නමක් තියෙන, නැවත නැවත පාවිච්චි කළ හැකි කේත block එකක්.",
      ta: "def மூலம் வரையறுக்கப்படும், பெயருள்ள, மீண்டும் பயன்படுத்தக்கூடிய குறியீட்டு block.",
    },
  },
  {
    term: "parameter / argument",
    si: "parameter / argument",
    ta: "parameter / argument",
    def: {
      en: "Parameters are names in the definition; arguments are the actual values sent when calling.",
      si: "Parameters කියන්නේ definition එකේ නම්; arguments කියන්නේ call කරද්දී යවන ඇත්ත අගය.",
      ta: "Parameters வரையறையில் உள்ள பெயர்கள்; arguments அழைக்கும்போது அனுப்பும் உண்மை மதிப்புகள்.",
    },
  },
  {
    term: "return",
    si: "return",
    ta: "return",
    def: {
      en: "Sends a value back from a function so it can be reused. No return = None.",
      si: "ශ්‍රිතයකින් අගයක් ආපසු යවනවා — නැවත පාවිච්චි කරන්න. return නැත්නම් None.",
      ta: "சார்பிலிருந்து மதிப்பைத் திருப்பி அனுப்பும் — மீண்டும் பயன்படுத்த. return இல்லை = None.",
    },
  },
  {
    term: "class / object",
    si: "පන්තිය / වස්තුව",
    ta: "வகுப்பு / பொருள்",
    def: {
      en: "A class is the blueprint; an object is a real thing built from it.",
      si: "පන්තිය කියන්නේ බ්ලූප්‍රින්ට් එක; වස්තුව කියන්නේ ඒකෙන් හදපු ඇත්ත දෙයක්.",
      ta: "வகுப்பு என்பது வரைபடம்; பொருள் என்பது அதிலிருந்து உருவாக்கப்பட்ட உண்மையான பொருள்.",
    },
  },
  {
    term: "self",
    si: "self",
    ta: "self",
    def: {
      en: "Inside a method, self means THIS object — the one the method was called on.",
      si: "Method එකක් ඇතුළේ self කියන්නේ මේ object එක ම — method එක call කරපු එක.",
      ta: "Method-க்குள் self என்பது இந்த object — method அழைக்கப்பட்ட பொருள்.",
    },
  },
  {
    term: "algorithm",
    si: "ඇල්ගොරිතමය",
    ta: "அல்கோரிதம்",
    def: {
      en: "A finite, ordered, unambiguous list of steps that solves a problem.",
      si: "ගැටලුවක් විසඳන, අවසාන, අනුපිළිවෙලට යන, අවිවාදාත්මක පියවර ලැයිස්තුවක්.",
      ta: "பிரச்சனையைத் தீர்க்கும், முடிவுற்ற, வரிசையான, தெளிவான படிகளின் பட்டியல்.",
    },
  },
  {
    term: "pseudo code",
    si: "කල්පිත කේතය",
    ta: "போலி குறியீடு",
    def: {
      en: "Structured plain-English steps (START, INPUT, IF, WHILE) written before real code.",
      si: "සැබෑ කේතයට කලින් ලියන, ව්‍යුහගත සරල ඉංග්‍රීසි පියවර (START, INPUT, IF, WHILE).",
      ta: "உண்மையான குறியீட்டுக்கு முன் எழுதும் அமைப்புசட்ட எளிய ஆங்கிலப் படிகள் (START, INPUT, IF, WHILE).",
    },
  },
  {
    term: "flowchart",
    si: "ගලන සටහන",
    ta: "பாய்வு வரைபடம்",
    def: {
      en: "An algorithm drawn as shapes: oval = start/end, parallelogram = input/output, rectangle = process, diamond = decision.",
      si: "හැඩ වලින් අඳින ඇල්ගොරිතමයක්: ඕවල් = start/end, සමාන්තරාස්‍රය = input/output, තරාතුරය = process, දොඟේ = තීරණය.",
      ta: "வடிவங்களால் வரையப்படும் அல்கோரிதம்: ஓவல் = start/end, இணைகரம் = input/output, செவ்வகம் = process, மாயிரம் = முடிவு.",
    },
  },
  {
    term: "trace table",
    si: "trace ටේබල් එක",
    ta: "trace அட்டவணை",
    def: {
      en: "A table with one column per variable, filled row by row, to follow a loop by hand.",
      si: "විචල්‍යයකට තීරුවක් ඇති, පේළියෙන් පේළිය පුරවන, loop එකක් අතින් හඳුනා ගැනීමේ වගුව.",
      ta: "ஒவ்வொரு மாறிக்கும் நெடுவரிசையுள்ள, வரிக்கு வரி நிரப்பி மடக்கை கையால் பின்தொடரும் அட்டவணை.",
    },
  },
  {
    term: "database",
    si: "දත්ත ගබඩාව",
    ta: "தரவுத்தளம்",
    def: {
      en: "An organised store of data kept in related tables.",
      si: "අදාළ වගු වලින් හදපු, සංවිධානාත්මක දත්ත ගබඩාවක්.",
      ta: "தொடர்புடைய அட்டவணைகளில் சேமிக்கப்பட்ட ஒழுங்கமைந்த தரவுக் கிடங்கு.",
    },
  },
  {
    term: "table / row / column",
    si: "වගුව / පේළිය / තීරුව",
    ta: "அட்டவணை / வரி / நெடுவரிசை",
    def: {
      en: "A table holds one type of thing; each row is a record; each column is a property.",
      si: "වගුවක එක වර්ගයේ දෙයක්; සෑම පේළියක් වාර්තාවක්; සෑම තීරුවක් ගුණාංගයක්.",
      ta: "அட்டவணையில் ஒரு வகை பொருள்; ஒவ்வொரு வரி ஒரு பதிவு; ஒவ்வொரு நெடுவரிசை ஒரு பண்பு.",
    },
  },
  {
    term: "primary key",
    si: "ප්‍රාථමික යතුර",
    ta: "முதன்மை விசை",
    def: {
      en: "A column that uniquely identifies each row of its table, e.g. student id.",
      si: "වගුවේ සෑම පේළියක් අනන්‍ය විදිහට හඳුනාගන්නා තීරුව — උදා: සිසු අංකය.",
      ta: "தனது அட்டவணையின் ஒவ்வொரு வரியையும் தனித்தனியாக அடையாளப்படுத்தும் நெடுவரிசை — உதா: மாணவர் எண்.",
    },
  },
  {
    term: "foreign key",
    si: "බාහිර යතුර",
    ta: "வெளி விசை",
    def: {
      en: "A column in one table that points to the primary key of another table.",
      si: "එක වගුවේ තියෙන, අනෙක් වගුවේ ප්‍රාථමික යතුරට යොමු වෙන තීරුව.",
      ta: "ஒரு அட்டவணையில், மற்றொன்றின் முதன்மை விசையைச் சுட்டிக்காட்டும் நெடுவரிசை.",
    },
  },
  {
    term: "query",
    si: "විමසුම (query)",
    ta: "வினவல்",
    def: {
      en: "An SQL command that asks the database a question, e.g. SELECT ... FROM ...",
      si: "දත්ත ගබඩාවෙන් ප්‍රශ්නයක් අහන SQL අණක් — උදා: SELECT ... FROM ...",
      ta: "தரவுத்தளத்திடம் கேள்வி எழுப்பும் SQL கட்டளை — உதா: SELECT ... FROM ...",
    },
  },
];
