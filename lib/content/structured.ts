import type { LText } from "../i18n";

/**
 * Structured question vault — the A/L "structured" paper style.
 * Short scenario + parts (a)(b)(c), one mark each, EASY level.
 * Students type the answer; the site checks it against accepted
 * keywords (English, Sinhala or Tamil variants) and awards XP.
 *
 * Original practice items written in past-paper style, 2016–2026.
 */
export type SQPart = {
  q: LText;
  model: string; // short model answer shown on reveal
  accept: string[]; // OR-patterns; each pattern = space-separated keywords that must all appear
  explain: LText;
};

export type StructuredQ = {
  id: string;
  year: number;
  mod: "m1" | "m2" | "m3" | "m4";
  scenario?: string; // code / SQL shown in a mono panel
  prompt: LText;
  parts: SQPart[];
};

export const SQ_XP_PER_PART = 5;

export const STRUCTURED: StructuredQ[] = [
  // ---------------------------------------------------------- 2016
  {
    id: "sq2016-1",
    year: 2016,
    mod: "m1",
    scenario: 'name = "Kasun"\nage = 16\nprint(name, age)',
    prompt: {
      en: "A Python program stores a student's details as shown. Answer (a) to (c).",
      si: "පහත ආකාරයට Python program එකක සිසුවෙකුගේ තොරතුරු සුරකිනවා. (a) සිට (c) දක්වා උත්තර දෙන්න.",
      ta: "கீழ்க்காணும் படி Python நிரலில் மாணவரின் விவரங்கள் சேமிக்கப்படுகின்றன. (a) முதல் (c) வரை விடையளிக்கவும்.",
    },
    parts: [
      {
        q: {
          en: "Which data type does the variable age have?",
          si: "age විචල්‍යයේ දත්ත වර්ගය කුමක්ද?",
          ta: "age மாறியின் தரவு வகை என்ன?",
        },
        model: "int (integer)",
        accept: ["int", "integer", "නිඛිල", "නිඛිලය", "முழு எண்", "இன்டிஜர்"],
        explain: {
          en: "16 is a whole number, so Python gives it the int type.",
          si: "16 නිඛිලයක් බැවින් Python මගින් එයට int වර්ගය ලැබේ.",
          ta: "16 ஒரு முழு எண் — எனவே Python அதற்கு int வகையைத் தரும்.",
        },
      },
      {
        q: {
          en: "Which built-in function displays values on the screen?",
          si: "අගයන් screen එකේ පෙන්වන්නේ කුමන built-in function එකෙන්ද?",
          ta: "திரையில் மதிப்புகளைக் காட்டும் built-in function எது?",
        },
        model: "print()",
        accept: ["print"],
        explain: {
          en: "print() writes its values to the console output.",
          si: "print() මගින් අගයන් console output එකට ලියවේ.",
          ta: "print() மதிப்புகளை console வெளியீட்டில் எழுதும்.",
        },
      },
      {
        q: {
          en: "What is the output of this program?",
          si: "මෙම program එකේ ප්‍රතිදානය කුමක්ද?",
          ta: "இந்த நிரலின் வெளியீடு என்ன?",
        },
        model: "Kasun 16",
        accept: ["kasun 16", "kasun", "16"],
        explain: {
          en: "print(name, age) prints both values separated by a space — Kasun 16.",
          si: "print(name, age) මගින් අගය දෙක හිස්තැනකින් වෙන් කර මුද්‍රණය වේ — Kasun 16.",
          ta: "print(name, age) இரு மதிப்புகளையும் இடைவெளியுடன் அச்சிடும் — Kasun 16.",
        },
      },
    ],
  },
  {
    id: "sq2016-2",
    year: 2016,
    mod: "m4",
    scenario: "STUDENT (id, name, grade)",
    prompt: {
      en: "A school database contains the STUDENT table above. Answer (a) to (c).",
      si: "පාසලේ database එකේ ඉහත STUDENT වගුව ඇත. (a) සිට (c) දක්වා උත්තර දෙන්න.",
      ta: "பாடசாலைத் தரவுத்தளத்தில் மேற்காணும் STUDENT அட்டவணை உள்ளது. (a) முதல் (c) வரை விடையளிக்கவும்.",
    },
    parts: [
      {
        q: {
          en: "Which SQL keyword starts a query that reads data from a table?",
          si: "වගුවකින් දත්ත කියවන query එකක් ආරම්භ කරන SQL keyword එක කුමක්ද?",
          ta: "அட்டவணையிலிருந்து தரவு வாசிக்கும் query-ஐத் தொடங்கும் SQL keyword எது?",
        },
        model: "SELECT",
        accept: ["select"],
        explain: {
          en: "Every data-reading query begins with SELECT.",
          si: "දත්ත කියවන සෑම query එකක්ම ආරම්භ වන්නේ SELECT වලින්.",
          ta: "தரவு வாசிக்கும் ஒவ்வொரு query-ம் SELECT-இல் தொடங்கும்.",
        },
      },
      {
        q: {
          en: "Which symbol means 'all columns' in a SELECT statement?",
          si: "SELECT ප්‍රකාශයක 'සියලු තීරු' (all columns) නිරූපණය කරන සංකේතය කුමක්ද?",
          ta: "SELECT கூற்றில் 'எல்லா நெடுவரிசைகளையும்' குறிக்கும் குறியீடு எது?",
        },
        model: "* (asterisk)",
        accept: ["*", "asterisk", "all columns", "තරු ලකුණ", "நட்சத்திரக் குறி"],
        explain: {
          en: "The asterisk (*) is a wildcard for every column.",
          si: "තරු ලකුණ (*) මගින් සියලු තීරු නියෝජනය කරයි.",
          ta: "நட்சத்திரக் குறி (*) எல்லா நெடுவரிசைகளையும் குறிக்கும்.",
        },
      },
      {
        q: {
          en: "Which clause of SELECT picks only the rows you want?",
          si: "SELECT එකේ කුමන clause එකෙන් අවශ්‍ය පේළි පමණක් තෝරා ගනීද?",
          ta: "SELECT-இல் விரும்பும் வரிசைகளை மட்டும் தெரிவு செய்யும் clause எது?",
        },
        model: "WHERE",
        accept: ["where"],
        explain: {
          en: "WHERE carries the condition that filters rows.",
          si: "WHERE මගින් පේළි පෙරන condition එක ගෙන යයි.",
          ta: "WHERE வரிசைகளை வடிகட்டும் நிபந்தனையைக் கொண்டுள்ளது.",
        },
      },
    ],
  },

  // ---------------------------------------------------------- 2017
  {
    id: "sq2017-1",
    year: 2017,
    mod: "m1",
    scenario: "x = 7\ny = 2\nprint(x // y)\nprint(x / y)",
    prompt: {
      en: "Study the Python code above. Answer (a) to (c).",
      si: "ඉහත Python කේතය පරීක්ෂා කරන්න. (a) සිට (c) දක්වා උත්තර දෙන්න.",
      ta: "மேற்காணும் Python குறியீட்டைக் கவனிக்கவும். (a) முதல் (c) வரை விடையளிக்கவும்.",
    },
    parts: [
      {
        q: {
          en: "What is printed on the FIRST line?",
          si: "පළමු පේළියේ මුද්‍රණය වන්නේ කුමක්ද?",
          ta: "முதல் வரியில் என்ன அச்சிடப்படும்?",
        },
        model: "3",
        accept: ["3"],
        explain: {
          en: "// is floor division: 7 // 2 = 3 (the .5 is dropped).",
          si: "// යනු floor division ය — 7 // 2 = 3 (දශම .5 අත්හැරේ).",
          ta: "// என்பது floor division — 7 // 2 = 3 (.5 நீக்கப்படும்).",
        },
      },
      {
        q: {
          en: "What is printed on the SECOND line?",
          si: "දෙවන පේළියේ මුද්‍රණය වන්නේ කුමක්ද?",
          ta: "இரண்டாம் வரியில் என்ன அச்சிடப்படும்?",
        },
        model: "3.5",
        accept: ["3.5"],
        explain: {
          en: "/ is true division, so 7 / 2 = 3.5.",
          si: "/ මගින් සැබෑ බෙදීම සිදු වේ — 7 / 2 = 3.5.",
          ta: "/ உண்மையான வகுப்பு — 7 / 2 = 3.5.",
        },
      },
      {
        q: {
          en: "Which data type does x / y return?",
          si: "x / y මගින් ලැබෙන දත්ත වර්ගය කුමක්ද?",
          ta: "x / y திருப்பும் தரவு வகை என்ன?",
        },
        model: "float",
        accept: ["float", "floatය", "ஃப்ளோட்"],
        explain: {
          en: "The / operator always returns a float in Python 3.",
          si: "Python 3 හි / මෙහෙයුම්කරු සැමවිටම float එකක් දෙයි.",
          ta: "Python 3-ல் / செயலி எப்போதும் float தரும்.",
        },
      },
    ],
  },
  {
    id: "sq2017-2",
    year: 2017,
    mod: "m3",
    prompt: {
      en: "Name the flowchart symbol used for each of the following.",
      si: "පහත සෑම එකක් සඳහාම යොදන ගලන සටහන් (flowchart) සංකේතයේ නම ලියන්න.",
      ta: "பின்வருவன ஒவ்வொன்றிற்கும் பாய்வு வரைபட குறியீட்டின் பெயரை எழுதுங்கள்.",
    },
    parts: [
      {
        q: {
          en: "Start and End of the algorithm",
          si: "ඇල්ගොරිතමයේ ආරම්භය සහ අවසානය",
          ta: "அல்கோரிதத்தின் தொடக்கம் மற்றும் முடிவு",
        },
        model: "Oval (terminator)",
        accept: ["oval", "terminator", "ඉණිමක් සහිත රවුම", "ஓவல்"],
        explain: {
          en: "The oval (terminator) marks Start and End.",
          si: "ඉණිමක් සහිත රවුම (oval) ආරම්භය හා අවසානය සලකුණු කරයි.",
          ta: "ஓவல் (terminator) தொடக்கத்தையும் முடிவையும் குறிக்கும்.",
        },
      },
      {
        q: {
          en: "A decision (Yes / No test)",
          si: "තීරණයක් (ඔව් / නැහැ පරීක්ෂාව)",
          ta: "ஒரு முடிவு (ஆம் / இல்லை சோதனை)",
        },
        model: "Diamond (rhombus)",
        accept: ["diamond", "rhombus", "රොම්බස්", "சதுரக்கோடி"],
        explain: {
          en: "The diamond (rhombus) holds the question with two exits.",
          si: "රොම්බස් (diamond) මගින් ප්‍රශ්නය හා පිටවීමේ මාර්ග දෙක නියෝජනය කරයි.",
          ta: "சதுரக்கோடி (diamond) இரு வெளியேற்றங்களுடன் கேள்வியைக் கொண்டுள்ளது.",
        },
      },
      {
        q: {
          en: "Input or Output of data",
          si: "දත්ත Input හෝ Output",
          ta: "தரவின் Input அல்லது Output",
        },
        model: "Parallelogram",
        accept: ["parallelogram", "සමාන්තර ෂධූරාව", "இணைகரம்"],
        explain: {
          en: "The parallelogram shows data entering or leaving the algorithm.",
          si: "සමාන්තර ෂධූරාව මගින් ඇල්ගොරිතමයට ඇතුළු වන හෝ පිටවන දත්ත නිරූපණය වේ.",
          ta: "இணைகரம் அல்கோரிதத்திற்குள் நுழையும் அல்லது வெளியேறும் தரவைக் காட்டும்.",
        },
      },
    ],
  },

  // ---------------------------------------------------------- 2018
  {
    id: "sq2018-1",
    year: 2018,
    mod: "m1",
    scenario: 'marks = 50\nif marks > 50:\n    print("Pass")\nelse:\n    print("Fail")',
    prompt: {
      en: "The code above decides Pass or Fail. Answer (a) to (c).",
      si: "ඉහත කේතය මගින් Pass / Fail තීරණය කරයි. (a) සිට (c) දක්වා උත්තර දෙන්න.",
      ta: "மேற்காணும் குறியீடு Pass / Fail தீர்மானிக்கிறது. (a) முதல் (c) வரை விடையளிக்கவும்.",
    },
    parts: [
      {
        q: {
          en: "What is printed when marks = 50?",
          si: "marks = 50 විට මුද්‍රණය වන්නේ කුමක්ද?",
          ta: "marks = 50 எனும்போது என்ன அச்சிடப்படும்?",
        },
        model: "Fail",
        accept: ["fail"],
        explain: {
          en: "50 > 50 is False, so the else branch prints Fail.",
          si: "50 > 50 අසත්‍ය බැවින් else කොටස මගින් Fail මුද්‍රණය වේ.",
          ta: "50 > 50 பொய் — எனவே else பகுதி Fail அச்சிடும்.",
        },
      },
      {
        q: {
          en: "Which data type is the result of the test marks > 50?",
          si: "marks > 50 පරීක්ෂාවේ ප්‍රතිඵලයේ දත්ත වර්ගය කුමක්ද?",
          ta: "marks > 50 சோதனையின் விளைவின் தரவு வகை என்ன?",
        },
        model: "bool (True / False)",
        accept: ["bool", "boolean", "boolean ප්‍රකාශ", "பூலியன்"],
        explain: {
          en: "Comparisons produce bool values — True or False.",
          si: "සංසන්දනයන් මගින් bool අගය — True හෝ False — ලැබේ.",
          ta: "ஒப்பீடுகள் bool மதிப்புகளைத் தரும் — True அல்லது False.",
        },
      },
      {
        q: {
          en: "If marks is changed to 60, what is printed?",
          si: "marks 60 ලෙස වෙනස් කළොත් මුද්‍රණය වන්නේ කුමක්ද?",
          ta: "marks 60 ஆக மாற்றினால் என்ன அச்சிடப்படும்?",
        },
        model: "Pass",
        accept: ["pass"],
        explain: {
          en: "60 > 50 is True, so the if branch prints Pass.",
          si: "60 > 50 සත්‍ය බැවින් if කොටස මගින් Pass මුද්‍රණය වේ.",
          ta: "60 > 50 உண்மை — எனவே if பகுதி Pass அச்சிடும்.",
        },
      },
    ],
  },
  {
    id: "sq2018-2",
    year: 2018,
    mod: "m4",
    scenario: "SELECT name, grade\nFROM STUDENT\nWHERE marks > 50",
    prompt: {
      en: "Study the SQL statement above. Answer (a) to (c).",
      si: "ඉහත SQL ප්‍රකාශය පරීක්ෂා කරන්න. (a) සිට (c) දක්වා උත්තර දෙන්න.",
      ta: "மேற்காணும் SQL கூற்றைக் கவனிக்கவும். (a) முதல் (c) வரை விடையளிக்கவும்.",
    },
    parts: [
      {
        q: {
          en: "Which clause decides WHICH rows are returned?",
          si: "ලැබෙන පේළි තෝරා ගන්නේ කුමන clause එකෙන්ද?",
          ta: "எந்த வரிசைகள் திரும்புகின்றன என்பதைத் தீர்மானிப்பது எந்த clause?",
        },
        model: "WHERE",
        accept: ["where"],
        explain: {
          en: "WHERE marks > 50 keeps only rows above 50.",
          si: "WHERE marks > 50 මගින් 50 ට වැඩි පේළි පමණක් තබයි.",
          ta: "WHERE marks > 50 — 50-க்கு மேற்பட்ட வரிசைகளை மட்டும் விட்டுவிடும்.",
        },
      },
      {
        q: {
          en: "Which two columns are displayed?",
          si: "පෙන්වන්නේ කුමන තීරු දෙකද?",
          ta: "எந்த இரு நெடுவரிசைகள் காட்டப்படும்?",
        },
        model: "name and grade",
        accept: ["name grade", "grade name"],
        explain: {
          en: "They follow SELECT: name and grade.",
          si: "SELECT ට පසුව එන ඒවා: name සහ grade.",
          ta: "SELECT-க்குப் பின் வருபவை: name மற்றும் grade.",
        },
      },
      {
        q: {
          en: "Which table does this query read from?",
          si: "මෙම query එක කියවන්නේ කුමන වගුවෙන්ද?",
          ta: "இந்த query எந்த அட்டவணையிலிருந்து வாசிக்கிறது?",
        },
        model: "STUDENT",
        accept: ["student"],
        explain: {
          en: "FROM names the source table — STUDENT.",
          si: "FROM මගින් මූලාශ්‍ර වගුවේ නම — STUDENT — දෙයි.",
          ta: "FROM மூல அட்டவணையின் பெயரைத் தரும் — STUDENT.",
        },
      },
    ],
  },

  // ---------------------------------------------------------- 2019
  {
    id: "sq2019-1",
    year: 2019,
    mod: "m1",
    scenario: "for i in range(3):\n    print(i)",
    prompt: {
      en: "Study the loop above. Answer (a) to (c).",
      si: "ඉහත ලූපය (loop) පරීක්ෂා කරන්න. (a) සිට (c) දක්වා උත්තර දෙන්න.",
      ta: "மேற்காணும் மடக்கைக் கவனிக்கவும். (a) முதல் (c) வரை விடையளிக்கவும்.",
    },
    parts: [
      {
        q: {
          en: "How many lines does this loop print?",
          si: "මෙම ලූපය පේළි කීයක් මුද්‍රණය කරයිද?",
          ta: "இந்த மடக்கு எத்தனை வரிகளை அச்சிடும்?",
        },
        model: "3",
        accept: ["3", "three"],
        explain: {
          en: "range(3) repeats the body 3 times.",
          si: "range(3) මගින් කොටස 3 වතාවක් පුනරාවර්තනය වේ.",
          ta: "range(3) — body 3 முறை இயங்கும்.",
        },
      },
      {
        q: {
          en: "What is the LAST value printed?",
          si: "අන්තිමට මුද්‍රණය වන අගය කුමක්ද?",
          ta: "கடைசியாக அச்சிடப்படும் மதிப்பு என்ன?",
        },
        model: "2",
        accept: ["2"],
        explain: {
          en: "i takes 0, 1, 2 — the last printed value is 2.",
          si: "i ට ලැබෙන අගයන් 0, 1, 2 — අන්තිමට මුද්‍රණය වන්නේ 2.",
          ta: "i பெறும் மதிப்புகள் 0, 1, 2 — கடைசியாக 2 அச்சிடப்படும்.",
        },
      },
      {
        q: {
          en: "Which keyword starts this type of loop?",
          si: "මෙම වර්ගයේ ලූපය ආරම්භ කරන keyword එක කුමක්ද?",
          ta: "இந்த வகை மடக்கைத் தொடங்கும் keyword எது?",
        },
        model: "for",
        accept: ["for"],
        explain: {
          en: "for repeats a fixed number of times over a range.",
          si: "for මගින් range එකක් මත නිශ්චිත වාර ගණනක් පුනරාවර්තනය කරයි.",
          ta: "for — range ஒன்றின் மீது நிலையான முறைகள் இயங்கும்.",
        },
      },
    ],
  },
  {
    id: "sq2019-2",
    year: 2019,
    mod: "m4",
    prompt: {
      en: "This question is about keys in a relational database. Answer (a) to (c).",
      si: "මෙය relational database එකක යතුරු (keys) ගැනයි. (a) සිට (c) දක්වා උත්තර දෙන්න.",
      ta: "இது relational database-இன் keys பற்றியது. (a) முதல் (c) வரை விடையளிக்கவும்.",
    },
    parts: [
      {
        q: {
          en: "Which key uniquely identifies each row of a table?",
          si: "වගුවේ සෑම පේළියක්ම අනන්‍ය ලෙස හඳුන්වන යතුර කුමක්ද?",
          ta: "அட்டவணையின் ஒவ்வொரு வரிசையையும் தனித்துவமாக அடையாளப்படுத்தும் சாவி எது?",
        },
        model: "Primary key",
        accept: ["primary", "ප්‍රාථමික", "முதன்மை சாவி", "முதன்மை"],
        explain: {
          en: "The primary key is unique for every row.",
          si: "ප්‍රාථමික යතුර (primary key) සෑම පේළියකටම අනන්‍යයි.",
          ta: "முதன்மை சாவி ஒவ்வொரு வரிசைக்கும் தனித்துவமானது.",
        },
      },
      {
        q: {
          en: "What must a primary key NEVER be (one word)?",
          si: "ප්‍රාථමික යතුර කිසිදා නොවිය යුත්තේ කුමක්ද? (වචනයකින්)",
          ta: "முதன்மை சாவி ஒருபோதும் இருக்கக்கூடாதது என்ன? (ஒரு சொல்லில்)",
        },
        model: "NULL (empty)",
        accept: ["null", "empty", "හිස්", "காலி", "வெறுமை"],
        explain: {
          en: "A primary key cannot be NULL or empty — every row needs it.",
          si: "ප්‍රාථමික යතුර NULL හෝ හිස් විය නොහැක — සෑම පේළියකටම එය අවශ්‍යයි.",
          ta: "முதன்மை சாவி NULL அல்லது காலியாக இருக்கக்கூடாது — ஒவ்வொரு வரிசைக்கும் தேவை.",
        },
      },
      {
        q: {
          en: "Which key in one table points to a primary key of another table?",
          si: "වගුවක ඇති කුමන යතුරෙන් වෙනත් වගුවක ප්‍රාථමික යතුරකට යොමු වේද?",
          ta: "ஒரு அட்டவணையில் எந்தச் சாவி மற்றொன்றின் முதன்மை சாவியைச் சுட்டிக்காட்டும்?",
        },
        model: "Foreign key",
        accept: ["foreign", "බාහිර", "வேற்று சாவி", "வெளிநாட்டு சாவி"],
        explain: {
          en: "The foreign key links a row to a row in another table.",
          si: "බාහිර යතුර (foreign key) මගින් පේළියක් වෙනත් වගුවක පේළියකට සම්බන්ධ වේ.",
          ta: "வேற்று சாவி ஒரு வரிசையை மற்ற அட்டவணையின் வரிசையுடன் இணைக்கும்.",
        },
      },
    ],
  },

  // ---------------------------------------------------------- 2020
  {
    id: "sq2020-1",
    year: 2020,
    mod: "m2",
    scenario: 's = "PYTHON"',
    prompt: {
      en: "The string s is shown above. Answer (a) to (c).",
      si: "ඉහත ආකාරයට s string එක සකසා ඇත. (a) සිට (c) දක්වා උත්තර දෙන්න.",
      ta: "மேற்காணும் படி s சரம் அமைக்கப்பட்டுள்ளது. (a) முதல் (c) வரை விடையளிக்கவும்.",
    },
    parts: [
      {
        q: {
          en: "What is s[0]?",
          si: "s[0] හි අගය කුමක්ද?",
          ta: "s[0] என்றால் என்ன?",
        },
        model: "P",
        accept: ["p"],
        explain: {
          en: "Indexing starts at 0, so s[0] is the first letter, P.",
          si: "index 0 සිට ගණන් කරයි — s[0] පළමු අකුර වන P ය.",
          ta: "index 0-இல் தொடங்கும் — s[0] முதல் எழுத்து P.",
        },
      },
      {
        q: {
          en: "What is s[-1]?",
          si: "s[-1] හි අගය කුමක්ද?",
          ta: "s[-1] என்றால் என்ன?",
        },
        model: "N",
        accept: ["n"],
        explain: {
          en: "A negative index counts from the end, so s[-1] is the last letter, N.",
          si: "ඍණ index අවසානයේ සිට ගණන් කරයි — s[-1] අන්තිම අකුර වන N ය.",
          ta: "எதிர்மறை index கடைசியிலிருந்து எண்ணும் — s[-1] கடைசி எழுத்து N.",
        },
      },
      {
        q: {
          en: "What does len(s) return?",
          si: "len(s) මගින් ලැබෙන්නේ කුමක්ද?",
          ta: "len(s) திருப்புவது என்ன?",
        },
        model: "6",
        accept: ["6", "six"],
        explain: {
          en: "PYTHON has 6 letters, so len(s) is 6.",
          si: "PYTHON සඳහා අකුරු 6 ක් ඇත — len(s) = 6.",
          ta: "PYTHON-இல் 6 எழுத்துகள் — len(s) = 6.",
        },
      },
    ],
  },
  {
    id: "sq2020-2",
    year: 2020,
    mod: "m4",
    scenario: "INSERT INTO STUDENT (id, name)\nVALUES (3, 'Sahan')",
    prompt: {
      en: "Study the SQL statement above. Answer (a) to (c).",
      si: "ඉහත SQL ප්‍රකාශය පරීක්ෂා කරන්න. (a) සිට (c) දක්වා උත්තර දෙන්න.",
      ta: "மேற்காணும் SQL கூற்றைக் கவனிக்கவும். (a) முதல் (c) வரை விடையளிக்கவும்.",
    },
    parts: [
      {
        q: {
          en: "Which keyword adds a new row to the table?",
          si: "වගුවට අලුත් පේළියක් එකතු කරන keyword එක කුමක්ද?",
          ta: "அட்டவணையில் புதிய வரிசை சேர்க்கும் keyword எது?",
        },
        model: "INSERT",
        accept: ["insert"],
        explain: {
          en: "INSERT INTO adds a new row to a table.",
          si: "INSERT INTO මගින් වගුවට අලුත් පේළියක් එකතු වේ.",
          ta: "INSERT INTO புதிய வரிசையைச் சேர்க்கும்.",
        },
      },
      {
        q: {
          en: "Which clause holds the values being inserted?",
          si: "එමින් එකතු කරන අගයන් දරන්නේ කුමන clause එකද?",
          ta: "சேர்க்கப்படும் மதிப்புகள் எந்த clause-இல் இருக்கும்?",
        },
        model: "VALUES",
        accept: ["values"],
        explain: {
          en: "VALUES lists the data for the new row.",
          si: "VALUES මගින් අලුත් පේළියේ දත්ත ලැයිස්තුගත වේ.",
          ta: "VALUES புதிய வரிசையின் தரவுகளைப் பட்டியலிடும்.",
        },
      },
      {
        q: {
          en: "How many columns receive data here?",
          si: "මෙහිදී දත්ත ලැබෙන්නේ තීරු කීයකටද?",
          ta: "இங்கு எத்தனை நெடுவரிசைகளுக்குத் தரவு பெறப்படுகிறது?",
        },
        model: "2 (id and name)",
        accept: ["2", "two"],
        explain: {
          en: "Two columns are named — id and name.",
          si: "තීරු දෙකක් නම් කර ඇත — id සහ name.",
          ta: "இரு நெடுவரிசைகள் பெயரிடப்பட்டுள்ளன — id மற்றும் name.",
        },
      },
    ],
  },

  // ---------------------------------------------------------- 2021
  {
    id: "sq2021-1",
    year: 2021,
    mod: "m2",
    scenario: "nums = [4, 8, 15]\nnums.append(16)\nprint(nums[1])\nprint(len(nums))",
    prompt: {
      en: "Study the list operations above. Answer (a) to (c).",
      si: "ඉහත ලැයිස්තු මෙහෙයුම් පරීක්ෂා කරන්න. (a) සිට (c) දක්වා උත්තර දෙන්න.",
      ta: "மேற்காணும் பட்டியல் செயல்களைக் கவனிக்கவும். (a) முதல் (c) வரை விடையளிக்கவும்.",
    },
    parts: [
      {
        q: {
          en: "What is nums[1]?",
          si: "nums[1] හි අගය කුමක්ද?",
          ta: "nums[1] என்றால் என்ன?",
        },
        model: "8",
        accept: ["8"],
        explain: {
          en: "Index 1 is the second item — 8.",
          si: "index 1 යනු දෙවන අයිතමය — 8.",
          ta: "index 1 இரண்டாவது உறுப்பு — 8.",
        },
      },
      {
        q: {
          en: "What does len(nums) print after the append?",
          si: "append ලෙසින් පසුව len(nums) මුද්‍රණය කරන්නේ කුමක්ද?",
          ta: "append-க்குப் பிறகு len(nums) என்ன அச்சிடும்?",
        },
        model: "4",
        accept: ["4", "four"],
        explain: {
          en: "The list had 3 items; append makes it 4.",
          si: "ලැයිස්තුවේ මුලින් තිබුණේ අයිතම 3 ක්; append න් පසුව 4 යි.",
          ta: "பட்டியலில் 3 உறுப்புகள்; append-க்குப் பின் 4.",
        },
      },
      {
        q: {
          en: "Which method adds an item to the END of a list?",
          si: "ලැයිස්තුවක අන්තිමට අයිතමයක් එකතු කරන method එක කුමක්ද?",
          ta: "பட்டியலின் இறுதியில் உறுப்பைச் சேர்க்கும் method எது?",
        },
        model: "append()",
        accept: ["append"],
        explain: {
          en: "append() places the new item at the end.",
          si: "append() මගින් අලුත් අයිතමය අන්තිමට තබයි.",
          ta: "append() புதிய உறுப்பை இறுதியில் சேர்க்கும்.",
        },
      },
    ],
  },
  {
    id: "sq2021-2",
    year: 2021,
    mod: "m4",
    prompt: {
      en: "This question is about tables and joins. Answer (a) to (c).",
      si: "මෙය වගු සහ joins ගැනයි. (a) සිට (c) දක්වා උත්තර දෙන්න.",
      ta: "இது அட்டவணைகள் மற்றும் joins பற்றியது. (a) முதல் (c) வரை விடையளிக்கவும்.",
    },
    parts: [
      {
        q: {
          en: "Which SQL statement creates a NEW table?",
          si: "අලුත් වගුවක් සාදන SQL ප්‍රකාශය කුමක්ද?",
          ta: "புதிய அட்டவணை உருவாக்கும் SQL கூற்று எது?",
        },
        model: "CREATE TABLE",
        accept: ["create"],
        explain: {
          en: "CREATE TABLE builds a new empty table.",
          si: "CREATE TABLE මගින් අලුත් හිස් වගුවක් සාදයි.",
          ta: "CREATE TABLE புதிய காலி அட்டவணை உருவாக்கும்.",
        },
      },
      {
        q: {
          en: "Which key connects a MARKS row to its STUDENT row?",
          si: "MARKS පේළියක් එහි STUDENT පේළියට සම්බන්ධ කරන යතුර කුමක්ද?",
          ta: "MARKS வரிசையை அதன் STUDENT வரிசையுடன் இணைக்கும் சாவி எது?",
        },
        model: "Foreign key",
        accept: ["foreign", "බාහිර", "வேற்று சாவி", "வெளிநாட்டு சாவி"],
        explain: {
          en: "A foreign key stores the primary key of the related table.",
          si: "බාහිර යතුර මගින් සම්බන්ධ වගුවේ ප්‍රාථමික යතුර සුරකිනවා.",
          ta: "வேற்று சாவி தொடர்புள்ள அட்டவணையின் முதன்மை சாவியைச் சேமிக்கும்.",
        },
      },
      {
        q: {
          en: "Which JOIN also keeps rows that have NO match in the second table (from the first table)?",
          si: "දෙවන වගුවේ ගැළපීමක් නැති පේළිද (පළමු වගුවේ) තබන්නේ කුමන JOIN එකද?",
          ta: "இரண்டாம் அட்டவணையில் பொருந்தாத வரிசைகளையும் (முதல் அட்டவணையில்) விட்டுவிடுவது எந்த JOIN?",
        },
        model: "LEFT JOIN",
        accept: ["left", "left join"],
        explain: {
          en: "LEFT JOIN keeps every row of the left (first) table.",
          si: "LEFT JOIN මගින් වමේ (පළමු) වගුවේ සියලු පේළි තබයි.",
          ta: "LEFT JOIN இடது (முதல்) அட்டவணையின் எல்லா வரிசைகளையும் விட்டுவிடும்.",
        },
      },
    ],
  },

  // ---------------------------------------------------------- 2022
  {
    id: "sq2022-1",
    year: 2022,
    mod: "m1",
    scenario: "n = 1\nwhile n <= 3:\n    print(n)\n    n += 1",
    prompt: {
      en: "Study the while loop above. Answer (a) to (c).",
      si: "ඉහත while ලූපය පරීක්ෂා කරන්න. (a) සිට (c) දක්වා උත්තර දෙන්න.",
      ta: "மேற்காணும் while மடக்கையைக் கவனிக்கவும். (a) முதல் (c) வரை விடையளிக்கவும்.",
    },
    parts: [
      {
        q: {
          en: "How many numbers are printed?",
          si: "අංක කීයක් මුද්‍රණය වේද?",
          ta: "எத்தனை எண்கள் அச்சிடப்படும்?",
        },
        model: "3",
        accept: ["3", "three"],
        explain: {
          en: "n runs 1, 2, 3 — three lines.",
          si: "n 1, 2, 3 ලෙස ධාවනය වේ — පේළි තුනයි.",
          ta: "n 1, 2, 3 — மூன்று வரிகள்.",
        },
      },
      {
        q: {
          en: "What is the last number printed?",
          si: "අන්තිමට මුද්‍රණය වන අංකය කුමක්ද?",
          ta: "கடைசியாக அச்சிடப்படும் எண் என்ன?",
        },
        model: "3",
        accept: ["3"],
        explain: {
          en: "The loop stops after n = 3, so 3 is printed last.",
          si: "ලූපය නවතින්නේ n = 3 ට පසුවයි — අන්තිමට මුද්‍රණය වන්නේ 3.",
          ta: "மடக்கு n = 3-க்குப் பிறகு நிற்கும் — கடைசியாக 3.",
        },
      },
      {
        q: {
          en: "If 'n += 1' is removed, what kind of loop is created (one word)?",
          si: "'n += 1' ඉවත් කළොත් සෑදෙන්නේ කුමන වර්ගයේ ලූපයක්ද? (වචනයකින්)",
          ta: "'n += 1' நீக்கினால் உருவாகும் மடக்கின் வகை என்ன? (ஒரு சொல்லில்)",
        },
        model: "Infinite loop",
        accept: ["infinite", "endless", "අනන්ත", "අනන්තය", "முடிவிலி"],
        explain: {
          en: "n never changes, so the condition stays True forever — an infinite loop.",
          si: "n කිසිදා වෙනස් නොවේ — condition එක සැමවිටම සත්‍ය වන අනන්ත ලූපයක් සෑදේ.",
          ta: "n மாறாது — நிபந்தனை எப்போதும் உண்மையாகும் — முடிவிலா மடக்கு.",
        },
      },
    ],
  },
  {
    id: "sq2022-2",
    year: 2022,
    mod: "m4",
    scenario: "UPDATE STUDENT\nSET marks = 85\nWHERE id = 7",
    prompt: {
      en: "Study the SQL statement above. Answer (a) to (c).",
      si: "ඉහත SQL ප්‍රකාශය පරීක්ෂා කරන්න. (a) සිට (c) දක්වා උත්තර දෙන්න.",
      ta: "மேற்காணும் SQL கூற்றைக் கவனிக்கவும். (a) முதல் (c) வரை விடையளிக்கவும்.",
    },
    parts: [
      {
        q: {
          en: "Which statement type changes EXISTING rows?",
          si: "දැනට ඇති පේළි වෙනස් කරන්නේ කුමන ප්‍රකාශ වර්ගයෙන්ද?",
          ta: "தற்போதைய வரிசைகளை மாற்றுவது எந்தக் கூற்று வகை?",
        },
        model: "UPDATE",
        accept: ["update"],
        explain: {
          en: "UPDATE changes values in rows that already exist.",
          si: "UPDATE මගින් දැනට පවතින පේළිවල අගයන් වෙනස් වේ.",
          ta: "UPDATE ஏற்கனவே உள்ள வரிசைகளின் மதிப்புகளை மாற்றும்.",
        },
      },
      {
        q: {
          en: "Which row is changed here (give the id value)?",
          si: "මෙහිදී වෙනස් වන්නේ කුමන පේළියද? (id අගය දෙන්න)",
          ta: "இங்கு எந்த வரிசை மாறுகிறது? (id மதிப்பைக் கூறுங்கள்)",
        },
        model: "id = 7",
        accept: ["7"],
        explain: {
          en: "WHERE id = 7 selects only that row.",
          si: "WHERE id = 7 මගින් එම පේළිය පමණක් තෝරයි.",
          ta: "WHERE id = 7 — அந்த வரிசையை மட்டும் தெரிவு செய்யும்.",
        },
      },
      {
        q: {
          en: "What new value is stored in marks?",
          si: "marks වෙත සුරකින අලුත් අගය කුමක්ද?",
          ta: "marks-இல் சேமிக்கப்படும் புதிய மதிப்பு என்ன?",
        },
        model: "85",
        accept: ["85"],
        explain: {
          en: "SET marks = 85 assigns the new value.",
          si: "SET marks = 85 මගින් අලුත් අගය ලැබේ.",
          ta: "SET marks = 85 — புதிய மதிப்பு 85.",
        },
      },
    ],
  },

  // ---------------------------------------------------------- 2023
  {
    id: "sq2023-1",
    year: 2023,
    mod: "m2",
    scenario: "def double(x):\n    return x * 2\n\nprint(double(4))",
    prompt: {
      en: "Study the function above. Answer (a) to (c).",
      si: "ඉහත ශ්‍රිතය (function) පරීක්ෂා කරන්න. (a) සිට (c) දක්වා උත්තර දෙන්න.",
      ta: "மேற்காணும் சார்பைக் கவனிக்கவும். (a) முதல் (c) வரை விடையளிக்கவும்.",
    },
    parts: [
      {
        q: {
          en: "Which keyword defines a function in Python?",
          si: "Python හි ශ්‍රිතයක් නිර්වචනය කරන keyword එක කුමක්ද?",
          ta: "Python-இல் சார்பை வரையறுக்கும் keyword எது?",
        },
        model: "def",
        accept: ["def"],
        explain: {
          en: "def starts every function definition.",
          si: "සෑම ශ්‍රිත නිර්වචනයක්ම ආරම්භ වන්නේ def වලින්.",
          ta: "ஒவ்வொரு சார்பு வரையறையும் def-இல் தொடங்கும்.",
        },
      },
      {
        q: {
          en: "What is printed?",
          si: "මුද්‍රණය වන්නේ කුමක්ද?",
          ta: "என்ன அச்சிடப்படும்?",
        },
        model: "8",
        accept: ["8"],
        explain: {
          en: "double(4) returns 4 * 2 = 8.",
          si: "double(4) මගින් 4 * 2 = 8 ලැබේ.",
          ta: "double(4) → 4 * 2 = 8.",
        },
      },
      {
        q: {
          en: "Which keyword sends the result back to the caller?",
          si: "ප්‍රතිඵලය කැඳවූ තැනට නැවත යවන keyword එක කුමක්ද?",
          ta: "விளைவை அழைத்த இடத்திற்குத் திருப்பியனுப்பும் keyword எது?",
        },
        model: "return",
        accept: ["return"],
        explain: {
          en: "return passes the value back out of the function.",
          si: "return මගින් අගය ශ්‍රිතයෙන් පිටතට යවයි.",
          ta: "return — மதிப்பைச் சார்பிற்கு வெளியே திருப்பியனுப்பும்.",
        },
      },
    ],
  },
  {
    id: "sq2023-2",
    year: 2023,
    mod: "m4",
    scenario: "SELECT STUDENT.name, MARKS.score\nFROM STUDENT\nINNER JOIN MARKS ON STUDENT.id = MARKS.id",
    prompt: {
      en: "Study the JOIN above. Answer (a) to (c).",
      si: "ඉහත JOIN එක පරීක්ෂා කරන්න. (a) සිට (c) දක්වා උත්තර දෙන්න.",
      ta: "மேற்காணும் JOIN-ஐக் கவனிக்கவும். (a) முதல் (c) வரை விடையளிக்கவும்.",
    },
    parts: [
      {
        q: {
          en: "Which JOIN type is used here?",
          si: "මෙහි යොදා ඇත්තේ කුමන JOIN වර්ගයද?",
          ta: "இங்கு பயன்படுத்திய JOIN வகை எது?",
        },
        model: "INNER JOIN",
        accept: ["inner"],
        explain: {
          en: "The words INNER JOIN appear in the FROM clause.",
          si: "FROM කොටසේ INNER JOIN යන්න දිස්වේ.",
          ta: "FROM பகுதியில் INNER JOIN எனத் தெரிகிறது.",
        },
      },
      {
        q: {
          en: "Which clause states the matching condition?",
          si: "ගැළපීමේ කණ්ඩායම් කරුණ (condition) දක්වන්නේ කුමන clause එකෙන්ද?",
          ta: "பொருத்தும் நிபந்தனையைக் கூறுவது எந்த clause?",
        },
        model: "ON",
        accept: ["on"],
        explain: {
          en: "ON STUDENT.id = MARKS.id is the match rule.",
          si: "ගැළපීමේ condition එක ON STUDENT.id = MARKS.id මගින් දෙයි.",
          ta: "ON STUDENT.id = MARKS.id — பொருத்தும் விதி.",
        },
      },
      {
        q: {
          en: "How many tables are joined?",
          si: "වගු කීයක් join කර ඇතිද?",
          ta: "எத்தனை அட்டவணைகள் இணைக்கப்படுகின்றன?",
        },
        model: "2 (STUDENT and MARKS)",
        accept: ["2", "two"],
        explain: {
          en: "STUDENT and MARKS — two tables.",
          si: "STUDENT සහ MARKS — වගු දෙකයි.",
          ta: "STUDENT மற்றும் MARKS — இரு அட்டவணைகள்.",
        },
      },
    ],
  },

  // ---------------------------------------------------------- 2024
  {
    id: "sq2024-1",
    year: 2024,
    mod: "m2",
    scenario: 'marks = {"Kasun": 75, "Nimali": 82}\nprint(marks["Nimali"])',
    prompt: {
      en: "Study the dictionary above. Answer (a) to (c).",
      si: "ඉහත ශබ්දකෝෂය (dictionary) පරීක්ෂා කරන්න. (a) සිට (c) දක්වා උත්තර දෙන්න.",
      ta: "மேற்காணும் அகராதியைக் கவனிக்கவும். (a) முதல் (c) வரை விடையளிக்கவும்.",
    },
    parts: [
      {
        q: {
          en: "What is printed?",
          si: "මුද්‍රණය වන්නේ කුමක්ද?",
          ta: "என்ன அச்சிடப்படும்?",
        },
        model: "82",
        accept: ["82"],
        explain: {
          en: "The key \"Nimali\" holds the value 82.",
          si: "\"Nimali\" key එකට ලැබෙන අගය 82 ය.",
          ta: "\"Nimali\" key-இன் மதிப்பு 82.",
        },
      },
      {
        q: {
          en: "What is \"Nimali\" called in a dictionary (one word)?",
          si: "ශබ්දකෝෂයේ \"Nimali\" ලෙස හඳුන්වන්නේ කුමක්ද? (වචනයකින්)",
          ta: "அகராதியில் \"Nimali\" எழுதப்படுவது என்று அழைக்கப்படும்? (ஒரு சொல்லில்)",
        },
        model: "Key",
        accept: ["key"],
        explain: {
          en: "\"Nimali\" is the key; 82 is its value.",
          si: "\"Nimali\" යනු key එකයි; 82 එහි value එකයි.",
          ta: "\"Nimali\" என்பது key; 82 அதன் value.",
        },
      },
      {
        q: {
          en: "And what is 82 called (one word)?",
          si: "එනම් 82 ලෙස හඳුන්වන්නේ කුමක්ද? (වචනයකින්)",
          ta: "82 என்று அழைக்கப்படுவது என்ன? (ஒரு சொல்லில்)",
        },
        model: "Value",
        accept: ["value"],
        explain: {
          en: "Each key stores one value.",
          si: "සෑම key එකක්ම value එකක් සුරකිනවා.",
          ta: "ஒவ்வொரு key-ம் ஒரு value-ஐச் சேமிக்கும்.",
        },
      },
    ],
  },
  {
    id: "sq2024-2",
    year: 2024,
    mod: "m4",
    scenario: "DELETE FROM STUDENT\nWHERE id = 3",
    prompt: {
      en: "Study the SQL statement above. Answer (a) to (c).",
      si: "ඉහත SQL ප්‍රකාශය පරීක්ෂා කරන්න. (a) සිට (c) දක්වා උත්තර දෙන්න.",
      ta: "மேற்காணும் SQL கூற்றைக் கவனிக்கவும். (a) முதல் (c) வரை விடையளிக்கவும்.",
    },
    parts: [
      {
        q: {
          en: "Which statement removes rows from a table?",
          si: "වගුවෙන් පේළි ඉවත් කරන ප්‍රකාශය කුමක්ද?",
          ta: "அட்டவணையிலிருந்து வரிசைகளை நீக்கும் கூற்று எது?",
        },
        model: "DELETE",
        accept: ["delete"],
        explain: {
          en: "DELETE FROM removes the selected rows.",
          si: "DELETE FROM මගින් තෝරාගත් පේළි ඉවත් වේ.",
          ta: "DELETE FROM — தெரிவு செய்த வரிசைகளை நீக்கும்.",
        },
      },
      {
        q: {
          en: "If WHERE is removed, how many rows are deleted?",
          si: "WHERE ඉවත් කළොත් පේළි කීයක් මකනු ලැබේද?",
          ta: "WHERE நீக்கினால் எத்தனை வரிசைகள் நீக்கப்படும்?",
        },
        model: "All rows",
        accept: ["all", "every", "සියලු", "ඔක්කොම", "அனைத்து", "எல்லா"],
        explain: {
          en: "Without WHERE, DELETE removes every row.",
          si: "WHERE නැතුව DELETE මගින් සියලු පේළි මකයි.",
          ta: "WHERE இல்லாதபோது DELETE எல்லா வரிசைகளையும் நீக்கும்.",
        },
      },
      {
        q: {
          en: "Which statement removes the whole table structure?",
          si: "වගුවේ සම්පූර්ණ ව්‍යුහයම ඉවත් කරන ප්‍රකාශය කුමක්ද?",
          ta: "அட்டவணையின் முழு அமைப்பையும் நீக்கும் கூற்று எது?",
        },
        model: "DROP TABLE",
        accept: ["drop"],
        explain: {
          en: "DROP TABLE deletes the table and its structure.",
          si: "DROP TABLE මගින් වගුව සහ එහි ව්‍යුහය මකයි.",
          ta: "DROP TABLE — அட்டவணையையும் அமைப்பையும் நீக்கும்.",
        },
      },
    ],
  },

  // ---------------------------------------------------------- 2025
  {
    id: "sq2025-1",
    year: 2025,
    mod: "m2",
    scenario: 'name = "Sahan"\nmarks = 88\nprint(f"{name}: {marks}")',
    prompt: {
      en: "Study the f-string above. Answer (a) to (c).",
      si: "ඉහත f-string එක පරීක්ෂා කරන්න. (a) සිට (c) දක්වා උත්තර දෙන්න.",
      ta: "மேற்காணும் f-string-ஐக் கவனிக்கவும். (a) முதல் (c) வரை விடையளிக்கவும்.",
    },
    parts: [
      {
        q: {
          en: "What is printed?",
          si: "මුද්‍රණය වන්නේ කුමක්ද?",
          ta: "என்ன அச்சிடப்படும்?",
        },
        model: "Sahan: 88",
        accept: ["sahan 88", "88 sahan", "sahan", "88"],
        explain: {
          en: "The placeholders are replaced — Sahan: 88.",
          si: "placeholders අගයන්ගෙන් ප්‍රතිස්ථාපනය වේ — Sahan: 88.",
          ta: "இடக்காட்டிகள் மதிப்புகளால் மாற்றப்படும் — Sahan: 88.",
        },
      },
      {
        q: {
          en: "Which letter before the quotes makes it an f-string?",
          si: "quotes වලට පෙර තිබී f-string බවට පත් කරන අකුර කුමක්ද?",
          ta: "quotes-க்கு முன் எந்த எழுத்து இதை f-string ஆக்குகிறது?",
        },
        model: "f",
        accept: ["f"],
        explain: {
          en: "The f prefix turns the string into an f-string.",
          si: "f prefix එක string එක f-string එකක් බවට පත් කරයි.",
          ta: "f முன்னொட்டு சரத்தை f-string ஆக்குகிறது.",
        },
      },
      {
        q: {
          en: "What would f\"{marks + 2}\" print?",
          si: "f\"{marks + 2}\" මුද්‍රණය කරන්නේ කුමක්ද?",
          ta: "f\"{marks + 2}\" என்ன அச்சிடும்?",
        },
        model: "90",
        accept: ["90"],
        explain: {
          en: "Expressions inside f-strings are evaluated: 88 + 2 = 90.",
          si: "f-string ඇතුළේ expressions ගණනය වේ: 88 + 2 = 90.",
          ta: "f-string-க்குள் expressions மதிப்பீடு செய்யப்படும்: 88 + 2 = 90.",
        },
      },
    ],
  },
  {
    id: "sq2025-2",
    year: 2025,
    mod: "m4",
    scenario: "SELECT grade, COUNT(*)\nFROM STUDENT\nGROUP BY grade",
    prompt: {
      en: "Study the SQL statement above. Answer (a) to (c).",
      si: "ඉහත SQL ප්‍රකාශය පරීක්ෂා කරන්න. (a) සිට (c) දක්වා උත්තර දෙන්න.",
      ta: "மேற்காணும் SQL கூற்றைக் கவனிக்கவும். (a) முதல் (c) வரை விடையளிக்கவும்.",
    },
    parts: [
      {
        q: {
          en: "Which clause groups the rows?",
          si: "පේළි කණ්ඩායම් කරන්නේ කුමන clause එකෙන්ද?",
          ta: "வரிசைகளைக் குழுவாக்குவது எந்த clause?",
        },
        model: "GROUP BY",
        accept: ["group"],
        explain: {
          en: "GROUP BY grade makes one group per grade.",
          si: "GROUP BY grade මගින් ශ්‍රේණියකට කණ්ඩායමක් බැගින් සෑදේ.",
          ta: "GROUP BY grade — வகுப்பு ஒன்றுக்கு ஒரு குழு.",
        },
      },
      {
        q: {
          en: "Which function counts the rows in each group?",
          si: "සෑම කණ්ඩායමක පේළි ගණන් කරන function එක කුමක්ද?",
          ta: "ஒவ்வொரு குழுவிலும் வரிசைகளை எண்ணும் function எது?",
        },
        model: "COUNT(*)",
        accept: ["count"],
        explain: {
          en: "COUNT(*) counts the rows of each group.",
          si: "COUNT(*) මගින් එක් එක් කණ්ඩායමේ පේළි ගණන් කරයි.",
          ta: "COUNT(*) — ஒவ்வொரு குழுவின் வரிசைகளையும் எண்ணும்.",
        },
      },
      {
        q: {
          en: "Which clause would sort the result by grade?",
          si: "ප්‍රතිඵලය ශ්‍රේණිය අනුව පෙළගස්වන්නේ කුමන clause එකද?",
          ta: "விளைவை வகுப்பு வாரியாக வரிசைப்படுத்துவது எந்த clause?",
        },
        model: "ORDER BY",
        accept: ["order"],
        explain: {
          en: "ORDER BY grade sorts the output rows.",
          si: "ORDER BY grade මගින් ප්‍රතිදාන පේළි පෙළගස්වයි.",
          ta: "ORDER BY grade — வெளியீட்டு வரிசைகளை வரிசைப்படுத்தும்.",
        },
      },
    ],
  },

  // ---------------------------------------------------------- 2026
  {
    id: "sq2026-1",
    year: 2026,
    mod: "m2",
    scenario: 'try:\n    n = int("abc")\nexcept ValueError:\n    print("bad")\nelse:\n    print("ok")',
    prompt: {
      en: "Study the error handling above. Answer (a) to (c).",
      si: "ඉහත වැරදි හැසිරවීම (error handling) පරීක්ෂා කරන්න. (a) සිට (c) දක්වා උත්තර දෙන්න.",
      ta: "மேற்காணும் பிழை கையாளுதலைக் கவனிக்கவும். (a) முதல் (c) வரை விடையளிக்கவும்.",
    },
    parts: [
      {
        q: {
          en: "Which block catches the error?",
          si: "වැරදිය අල්ලන්නේ (catch) කුමන block එකෙන්ද?",
          ta: "பிழையைப் பிடிக்கும் block எது?",
        },
        model: "except",
        accept: ["except"],
        explain: {
          en: "The except block runs when the error happens.",
          si: "වැරදිය සිදු වූ විට ක්‍රියාත්මක වන්නේ except block එකයි.",
          ta: "பிழை ஏற்படும்போது except block இயங்கும்.",
        },
      },
      {
        q: {
          en: "Which error does int(\"abc\") raise?",
          si: "int(\"abc\") මගින් එසවෙන වැරදිය (error) කුමක්ද?",
          ta: "int(\"abc\") எழுப்பும் பிழை என்ன?",
        },
        model: "ValueError",
        accept: ["valueerror", "value error"],
        explain: {
          en: "\"abc\" cannot become a number, so Python raises ValueError.",
          si: "\"abc\" අංකයක් බවට පත් කළ නොහැක — ValueError වර්ගය එසවේ.",
          ta: "\"abc\" எண்ணாக மாற்ற முடியாது — ValueError எழும்.",
        },
      },
      {
        q: {
          en: "What is printed?",
          si: "මුද්‍රණය වන්නේ කුමක්ද?",
          ta: "என்ன அச்சிடப்படும்?",
        },
        model: "bad",
        accept: ["bad"],
        explain: {
          en: "The error happens, so \"bad\" prints and \"ok\" is skipped.",
          si: "වැරදිය සිදු බැවින් \"bad\" මුද්‍රණය වී \"ok\" මඟ හරියි.",
          ta: "பிழை ஏற்படுவதால் \"bad\" அச்சிடப்பட்டு \"ok\" தவிர்க்கப்படும்.",
        },
      },
    ],
  },
  {
    id: "sq2026-2",
    year: 2026,
    mod: "m4",
    scenario: "CREATE VIEW top_marks AS\nSELECT name, marks FROM STUDENT WHERE marks > 75",
    prompt: {
      en: "Study the view above. Answer (a) to (c).",
      si: "ඉහත view එක පරීක්ෂා කරන්න. (a) සිට (c) දක්වා උත්තර දෙන්න.",
      ta: "மேற்காணும் view-ஐக் கவனிக்கவும். (a) முதல் (c) வரை விடையளிக்கவும்.",
    },
    parts: [
      {
        q: {
          en: "A view is a saved ___ that acts like a virtual table.",
          si: "View එකක් යනු විරුව වගුවක් ලෙස ක්‍රියා කරන සුරකින ___ එකකි.",
          ta: "View என்பது மெய்நிகர் அட்டவணை போலச் செயல்படும் சேமித்த ___ ஆகும்.",
        },
        model: "query (SELECT)",
        accept: ["query", "select"],
        explain: {
          en: "A view stores a SELECT query, not the data itself.",
          si: "View එකක් සුරකින්නේ SELECT query එකක් ය — දත්ත නොවේ.",
          ta: "View சேமிப்பது SELECT query — தரவு அல்ல.",
        },
      },
      {
        q: {
          en: "Does the view store a second copy of the data? (yes / no)",
          si: "View එක මගින් දත්තවල දෙවන පිටපතක් සුරකිනවාද? (ඔව් / නැහැ)",
          ta: "View தரவின் இரண்டாம் நகலைச் சேமிக்கிறதா? (ஆம் / இல்லை)",
        },
        model: "No",
        accept: ["no", "නැහැ", "නැත", "නෑ", "இல்லை"],
        explain: {
          en: "No — a view always shows live data from the base table.",
          si: "නැහැ — view එක සැමවිටම මූල වගුවේ දත්ත පෙන්වයි.",
          ta: "இல்லை — view எப்போதும் அடிப்படை அட்டவணையின் நேரடித் தரவைக் காட்டும்.",
        },
      },
      {
        q: {
          en: "Which statement removes a view?",
          si: "View එකක් ඉවත් කරන ප්‍රකාශය කුමක්ද?",
          ta: "View ஒன்றை நீக்கும் கூற்று எது?",
        },
        model: "DROP VIEW",
        accept: ["drop"],
        explain: {
          en: "DROP VIEW view_name removes the saved query.",
          si: "DROP VIEW view_name මගින් සුරකින query එක ඉවත් වේ.",
          ta: "DROP VIEW view_name — சேமித்த query-ஐ நீக்கும்.",
        },
      },
    ],
  },
];

export const SQ_YEARS = [...new Set(STRUCTURED.map((q) => q.year))].sort((a, b) => a - b);

export const TOTAL_SQ_QUESTIONS = STRUCTURED.length;
export const TOTAL_SQ_PARTS = STRUCTURED.reduce((n, q) => n + q.parts.length, 0);

export function structuredOfYear(year: number) {
  return STRUCTURED.filter((q) => q.year === year);
}
