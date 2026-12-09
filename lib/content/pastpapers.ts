import type { Q } from "./types";

/**
 * Past-paper style question vault — 2016 to 2026.
 * Two exam-style questions per year covering Python, algorithms and SQL,
 * modelled on the themes each year's A/L ICT paper emphasised. Questions
 * are original practice items written in past-paper style, not verbatim
 * reproduction of actual papers (exam papers are copyrighted).
 */
export type PastPaper = {
  year: number;
  focus: { en: string; si: string; ta: string };
  questions: Q[];
};

const y = (qs: Q[]): Q[] => qs;

export const PASTPAPERS: PastPaper[] = [
  {
    year: 2016,
    focus: { en: "Variables · SQL basics", si: "විචල්‍ය · SQL මූලිකාංග", ta: "மாறிகள் · SQL அடிப்படை" },
    questions: y([
      {
        id: "pp2016-1",
        q: {
          en: "Which of the following is a VALID Python variable name?",
          si: "පහත සඳහන් ඒවායින් Python variable name එකක් ලෙස වලංගු (valid) වන්නේ කුමක්ද?",
          ta: "பின்வருவனவற்றுள் Python மாறிப் பெயராக செல்லுபடியாவது எது?",
        },
        options: [
          { en: "2marks", si: "2marks", ta: "2marks" },
          { en: "final mark", si: "final mark", ta: "final mark" },
          { en: "final_mark", si: "final_mark", ta: "final_mark" },
          { en: "final-mark", si: "final-mark", ta: "final-mark" },
        ],
        a: 2,
        why: {
          en: "Names may use letters, digits and _ but cannot start with a digit or contain spaces/hyphens.",
          si: "නම් සඳහා අකුරු, අංක සහ _ යොදා ගත හැක — නමුත් අංකයකින් ආරම්භ කළ නොහැක හෝ හිස්තැන්/hyphen තිබිය නොහැක.",
          ta: "பெயர்களில் எழுத்து, எண் மற்றும் _ ஆகியவை இருக்கலாம் — எண்ணில் தொடங்கக் கூடாது; இடைவெளி/hyphen இருக்கக் கூடாது.",
        },
      },
      {
        id: "pp2016-2",
        q: {
          en: "Which SQL statement retrieves every column from the table STUDENT?",
          si: "STUDENT වගුවෙන් සියලු තීරුවල දත්ත ලබා ගන්නේ කුමන SQL ප්‍රකාශයෙන්ද?",
          ta: "STUDENT அட்டவணையிலிருந்து எல்லா நெடுவரிசைகளையும் பெறுவது எந்த SQL கூற்றினால்?",
        },
        options: [
          { en: "GET * FROM STUDENT", si: "GET * FROM STUDENT", ta: "GET * FROM STUDENT" },
          { en: "SELECT * FROM STUDENT", si: "SELECT * FROM STUDENT", ta: "SELECT * FROM STUDENT" },
          { en: "SHOW STUDENT", si: "SHOW STUDENT", ta: "SHOW STUDENT" },
          { en: "SELECT ALL STUDENT", si: "SELECT ALL STUDENT", ta: "SELECT ALL STUDENT" },
        ],
        a: 1,
        why: {
          en: "SELECT … FROM is the retrieval statement; * means all columns.",
          si: "දත්ත ලබා ගැනීමට SELECT … FROM භාවිත වේ; * මගින් සියලු තීරු නියෝජනය කරයි.",
          ta: "தரவை மீட்டெடுக்க SELECT … FROM பயன்படும்; * என்பது எல்லா நெடுவரிசைகளையும் குறிக்கும்.",
        },
      },
    ]),
  },
  {
    year: 2017,
    focus: { en: "Data types · Flowcharts", si: "දත්ත වර්ග · ගලන සටහන්", ta: "தரவு வகைகள் · பாய்வு வரைபடம்" },
    questions: y([
      {
        id: "pp2017-1",
        q: {
          en: 'What is printed by print(10 / 2) in Python 3?',
          si: "Python 3 හි print(10 / 2) මගින් මුද්‍රණය වන්නේ කුමක්ද?",
          ta: "Python 3-ல் print(10 / 2) என்பது என்ன அச்சிடும்?",
        },
        options: [
          { en: "5", si: "5", ta: "5" },
          { en: "5.0", si: "5.0", ta: "5.0" },
          { en: "10/2", si: "10/2", ta: "10/2" },
          { en: "Error", si: "Error", ta: "பிழை" },
        ],
        a: 1,
        why: {
          en: "The / operator always produces a float in Python 3, so the result is 5.0.",
          si: "Python 3 හි / මෙහෙයුම්කරු සැමවිටම float අගයක් දෙයි — එබැවින් ප්‍රතිඵලය 5.0.",
          ta: "Python 3-ல் / செயலியானது எப்போதும் float தரும் — எனவே விடை 5.0.",
        },
      },
      {
        id: "pp2017-2",
        q: {
          en: "In a flowchart, which symbol represents a decision?",
          si: "ගලන සටහනක (flowchart) තීරණයක් (decision) නිරූපණය කරන්නේ කුමන සංකේතයෙන්ද?",
          ta: "பாய்வு வரைபடத்தில் முடிவைக் குறிக்கும் குறியீடு எது?",
        },
        options: [
          { en: "Rectangle", si: "ෂධූරාව", ta: "செவ்வகம்" },
          { en: "Diamond", si: "රොම්බස්", ta: "சதுரக்கோடி" },
          { en: "Oval", si: "ඉණිමක් සහිත රවුම", ta: "ஓவல்" },
          { en: "Parallelogram", si: "සමාන්තර ෂධූරාව", ta: "இணைகரம்" },
        ],
        a: 1,
        why: {
          en: "A diamond (rhombus) marks a Yes/No decision; ovals mark start/end, rectangles process, parallelograms input/output.",
          si: "ඔහු/නැහැ තීරණ සඳහා රොම්බස් යොදා ගනී; ඉණිමක් සහිත රවුම = ආරම්භය/අවසානය, ෂධූරාව = ක්‍රියාවලිය, සමාන්තර ෂධූරාව = input/output.",
          ta: "ஆம்/இல்லை முடிவுகளுக்கு சதுரக்கோடி (diamond); ஓவல் = தொடக்கம்/முடிவு, செவ்வகம் = செயலாக்கம், இணைகரம் = input/output.",
        },
      },
    ]),
  },
  {
    year: 2018,
    focus: { en: "Selection · SQL WHERE", si: "තේරීම · SQL WHERE", ta: "தேர்வு · SQL WHERE" },
    questions: y([
      {
        id: "pp2018-1",
        q: {
          en: 'What does this code print?\n\nmarks = 45\nif marks >= 50:\n    print("Pass")\nelse:\n    print("Fail")',
          si: 'මෙම කේතය මුද්‍රණය කරන්නේ කුමක්ද?\n\nmarks = 45\nif marks >= 50:\n    print("Pass")\nelse:\n    print("Fail")',
          ta: 'இந்தக் குறியீடு என்ன அச்சிடும்?\n\nmarks = 45\nif marks >= 50:\n    print("Pass")\nelse:\n    print("Fail")',
        },
        options: [
          { en: "Pass", si: "Pass", ta: "Pass" },
          { en: "Fail", si: "Fail", ta: "Fail" },
          { en: "45", si: "45", ta: "45" },
          { en: "Error", si: "Error", ta: "பிழை" },
        ],
        a: 1,
        why: {
          en: "45 >= 50 is False, so the else branch runs.",
          si: "45 >= 50 අසත්‍ය බැවින් else කොටස ක්‍රියාත්මක වේ.",
          ta: "45 >= 50 பொய் என்பதால் else பகுதி இயங்கும்.",
        },
      },
      {
        id: "pp2018-2",
        q: {
          en: "Which clause filters the rows returned by a SELECT statement?",
          si: "SELECT ප්‍රකාශයකින් ලැබෙන පේළි පෙරීමට (filter) යොදන්නේ කුමන clause එකද?",
          ta: "SELECT கூற்றின் வரிசைகளை வடிகட்டுவது எந்த clause?",
        },
        options: [
          { en: "ORDER BY", si: "ORDER BY", ta: "ORDER BY" },
          { en: "WHERE", si: "WHERE", ta: "WHERE" },
          { en: "GROUP BY", si: "GROUP BY", ta: "GROUP BY" },
          { en: "FROM", si: "FROM", ta: "FROM" },
        ],
        a: 1,
        why: {
          en: "WHERE applies the condition; ORDER BY sorts, GROUP BY aggregates, FROM names the table.",
          si: "කණ්ඩායම් කිරීමට WHERE යොදා ගනී; ORDER BY පෙළගසයි, GROUP BY එකතු කරයි, FROM වගුවේ නම දෙයි.",
          ta: "நிபந்தனைக்கு WHERE; ORDER BY வரிசைப்படுத்தும், GROUP BY ஒன்று சேர்க்கும், FROM அட்டவணையின் பெயரைத் தரும்.",
        },
      },
    ]),
  },
  {
    year: 2019,
    focus: { en: "Loops · Primary keys", si: "ලූප · Primary key", ta: "வளையங்கள் · Primary key" },
    questions: y([
      {
        id: "pp2019-1",
        q: {
          en: "How many times does the body of this loop run?\n\nfor i in range(1, 6):\n    print(i)",
          si: "මෙම loop එකේ කොටස ක්‍රියාත්මක වන්නේ වතාවන් කීයක්ද?\n\nfor i in range(1, 6):\n    print(i)",
          ta: "இந்த loop-இன் body எத்தனை முறை இயங்கும்?\n\nfor i in range(1, 6):\n    print(i)",
        },
        options: [
          { en: "4 times", si: "වතාවන් 4", ta: "4 முறை" },
          { en: "5 times", si: "වතාවන් 5", ta: "5 முறை" },
          { en: "6 times", si: "වතාවන් 6", ta: "6 முறை" },
          { en: "Infinite", si: "අනන්ත", ta: "முடிவிலி" },
        ],
        a: 1,
        why: {
          en: "range(1, 6) generates 1, 2, 3, 4, 5 — the end value 6 is excluded.",
          si: "range(1, 6) මගින් 1, 2, 3, 4, 5 ලැබේ — අවසාන අගය 6 ඇතුළත් නොවේ.",
          ta: "range(1, 6) ஆனது 1, 2, 3, 4, 5 தரும் — இறுதி எண் 6 சேராது.",
        },
      },
      {
        id: "pp2019-2",
        q: {
          en: "Which property must a primary key have?",
          si: "Primary key එකකට තිබිය යුත්තේ කුමන ගුණාංගයද?",
          ta: "Primary key-க்கு இருக்க வேண்டிய பண்பு எது?",
        },
        options: [
          { en: "It may repeat", si: "නැවත නැවත එන්න පුළුවන්", ta: "மறுக்கலாம்" },
          { en: "It is unique for each row", si: "සෑම පේළියකටම අනන්‍ය විය යුතුය", ta: "ஒவ்வொரு வரிசைக்கும் தனித்துவமாக இருக்க வேண்டும்" },
          { en: "It must be text", si: "එය අනිවාර්යයෙන් අකුරු විය යුතුය", ta: "எழுத்தாக இருக்க வேண்டும்" },
          { en: "It can be empty", si: "හිස් විය හැක", ta: "காலியாக இருக்கலாம்" },
        ],
        a: 1,
        why: {
          en: "A primary key uniquely identifies each row and cannot be NULL.",
          si: "Primary key මගින් සෑම පේළියක්ම අනන්‍ය ලෙස හඳුනා ගැනේ — NULL විය නොහැක.",
          ta: "Primary key ஒவ்வொரு வரிசையையும் தனித்துவமாக அடையாளப்படுத்தும் — NULL ஆக இருக்கக் கூடாது.",
        },
      },
    ]),
  },
  {
    year: 2020,
    focus: { en: "Strings · SQL INSERT", si: "අකුරු · SQL INSERT", ta: "சரங்கள் · SQL INSERT" },
    questions: y([
      {
        id: "pp2020-1",
        q: {
          en: 'What is the value of s after:\n\ns = "PYTHON"\nprint(s[1:4])',
          si: 'පහත කේතය දුවූ පසු s හි අගය කුමක්ද?\n\ns = "PYTHON"\nprint(s[1:4])',
          ta: 'பின்வரும் குறியீட்டில் s-இன் மதிப்பு என்ன?\n\ns = "PYTHON"\nprint(s[1:4])',
        },
        options: [
          { en: "PYT", si: "PYT", ta: "PYT" },
          { en: "YTH", si: "YTH", ta: "YTH" },
          { en: "YTHO", si: "YTHO", ta: "YTHO" },
          { en: "THON", si: "THON", ta: "THON" },
        ],
        a: 1,
        why: {
          en: "Slicing [1:4] takes index 1, 2, 3 — Y, T, H — and excludes index 4.",
          si: "[1:4] slicing මගින් index 1, 2, 3 — Y, T, H — ලැබේ; index 4 ඇතුළත් නොවේ.",
          ta: "[1:4] slicing — index 1, 2, 3 ஆகிய Y, T, H — index 4 சேராது.",
        },
      },
      {
        id: "pp2020-2",
        q: {
          en: "Which SQL statement adds a new row to STUDENT?",
          si: "STUDENT වගුවට අලුත් පේළියක් එකතු කරන්නේ කුමන SQL ප්‍රකාශයෙන්ද?",
          ta: "STUDENT அட்டவணையில் புதிய வரிசையைச் சேர்ப்பது எந்த SQL?",
        },
        options: [
          { en: "ADD INTO STUDENT …", si: "ADD INTO STUDENT …", ta: "ADD INTO STUDENT …" },
          { en: "INSERT INTO STUDENT …", si: "INSERT INTO STUDENT …", ta: "INSERT INTO STUDENT …" },
          { en: "APPEND STUDENT …", si: "APPEND STUDENT …", ta: "APPEND STUDENT …" },
          { en: "UPDATE STUDENT …", si: "UPDATE STUDENT …", ta: "UPDATE STUDENT …" },
        ],
        a: 1,
        why: {
          en: "INSERT INTO table VALUES (…) adds a row; UPDATE changes existing rows.",
          si: "INSERT INTO table VALUES (…) මගින් පේළියක් එකතු වේ; UPDATE මගින් දැනට ඇති පේළි වෙනස් වේ.",
          ta: "INSERT INTO table VALUES (…) வரிசை சேர்க்கும்; UPDATE தற்போதைய வரிசைகளை மாற்றும்.",
        },
      },
    ]),
  },
  {
    year: 2021,
    focus: { en: "Lists · Foreign keys", si: "ලැයිස්තු · Foreign key", ta: "பட்டியல் · Foreign key" },
    questions: y([
      {
        id: "pp2021-1",
        q: {
          en: "What does this print?\n\nnums = [4, 8, 15, 16]\nprint(nums[-1])",
          si: "මේක print කරන්නේ මොකක්ද?\n\nnums = [4, 8, 15, 16]\nprint(nums[-1])",
          ta: "இது என்ன அச்சிடும்?\n\nnums = [4, 8, 15, 16]\nprint(nums[-1])",
        },
        options: [
          { en: "4", si: "4", ta: "4" },
          { en: "8", si: "8", ta: "8" },
          { en: "15", si: "15", ta: "15" },
          { en: "16", si: "16", ta: "16" },
        ],
        a: 3,
        why: {
          en: "A negative index counts from the end, so [-1] is the last item — 16.",
          si: "ඍණ index මගින් අවසානයේ සිට ගණන් කරයි — [-1] අනුපිළිවෙලින් අන්තිම අයිතමය වන 16 දෙයි.",
          ta: "எதிர்மறை index கடைசியிலிருந்து எண்ணும் — [-1] என்பது கடைசி உறுப்பான 16.",
        },
      },
      {
        id: "pp2021-2",
        q: {
          en: "A foreign key in one table references…",
          si: "වගුවක foreign key එකක් යොමු කරන්නේ…",
          ta: "ஒரு அட்டவணையின் foreign key சுட்டிக்காட்டுவது…",
        },
        options: [
          { en: "any column in any table", si: "ඕනෑම වගුවක ඕනෑම තීරුවක", ta: "எந்த அட்டவணையின் எந்த நெடுவரிசையையும்" },
          { en: "the primary key of another table", si: "වෙනත් වගුවක primary key", ta: "மற்றொரு அட்டவணையின் primary key" },
          { en: "the first row of the same table", si: "එම වගුවේ පළමු පේළිය", ta: "அதே அட்டவணையின் முதல் வரிசை" },
          { en: "the database name", si: "database නම", ta: "database பெயர்" },
        ],
        a: 1,
        why: {
          en: "Foreign keys link rows across tables by referencing another table's primary key.",
          si: "Foreign key මගින් වෙනත් වගුවක primary key වෙත යොමු කරමින් වගු සම්බන්ධ කරයි.",
          ta: "Foreign key மற்றொரு அட்டவணையின் primary key-ஐச் சுட்டி அட்டவணைகளை இணைக்கும்.",
        },
      },
    ]),
  },
  {
    year: 2022,
    focus: { en: "While loops · SQL UPDATE", si: "While ලූප · SQL UPDATE", ta: "While வளையங்கள் · SQL UPDATE" },
    questions: y([
      {
        id: "pp2022-1",
        q: {
          en: "What does this print?\n\ntotal = 0\nn = 4\nwhile n > 0:\n    total += n\n    n -= 1\nprint(total)",
          si: "මේක print කරන්නේ මොකක්ද?\n\ntotal = 0\nn = 4\nwhile n > 0:\n    total += n\n    n -= 1\nprint(total)",
          ta: "இது என்ன அச்சிடும்?\n\ntotal = 0\nn = 4\nwhile n > 0:\n    total += n\n    n -= 1\nprint(total)",
        },
        options: [
          { en: "4", si: "4", ta: "4" },
          { en: "6", si: "6", ta: "6" },
          { en: "10", si: "10", ta: "10" },
          { en: "24", si: "24", ta: "24" },
        ],
        a: 2,
        why: {
          en: "It adds 4 + 3 + 2 + 1 = 10 before n reaches 0.",
          si: "n 0 වන තුරු 4 + 3 + 2 + 1 = 10 එකතු වේ.",
          ta: "n 0 ஆகும் வரை 4 + 3 + 2 + 1 = 10 கூடும்.",
        },
      },
      {
        id: "pp2022-2",
        q: {
          en: "Which statement changes the marks column of student 7 to 85?",
          si: "7 වන සිසුවාගේ marks අගය 85 ලෙස වෙනස් කරන්නේ කුමන ප්‍රකාශයෙන්ද?",
          ta: "7 ஆம் மாணவரின் marks நெடுவரிசையை 85 ஆக மாற்றுவது எந்தக் கூற்று?",
        },
        options: [
          { en: "UPDATE STUDENT SET marks = 85 WHERE id = 7", si: "UPDATE STUDENT SET marks = 85 WHERE id = 7", ta: "UPDATE STUDENT SET marks = 85 WHERE id = 7" },
          { en: "MODIFY STUDENT marks = 85", si: "MODIFY STUDENT marks = 85", ta: "MODIFY STUDENT marks = 85" },
          { en: "CHANGE STUDENT WHERE id = 7", si: "CHANGE STUDENT WHERE id = 7", ta: "CHANGE STUDENT WHERE id = 7" },
          { en: "INSERT marks = 85 INTO STUDENT", si: "INSERT marks = 85 INTO STUDENT", ta: "INSERT marks = 85 INTO STUDENT" },
        ],
        a: 0,
        why: {
          en: "UPDATE … SET … WHERE is the standard pattern for changing existing rows.",
          si: "දැනට ඇති පේළි වෙනස් කිරීමට UPDATE … SET … WHERE ප්‍රමිත රටාවයි.",
          ta: "தற்போதைய வரிசைகளை மாற்ற UPDATE … SET … WHERE என்பது நிலையான முறை.",
        },
      },
    ]),
  },
  {
    year: 2023,
    focus: { en: "Functions · SQL JOIN", si: "ශ්‍රිත · SQL JOIN", ta: "செயலிகள் · SQL JOIN" },
    questions: y([
      {
        id: "pp2023-1",
        q: {
          en: "What does this program print?\n\ndef twice(x):\n    return x * 2\n\nprint(twice(5) + 1)",
          si: "මේ program එක print කරන්නේ මොකක්ද?\n\ndef twice(x):\n    return x * 2\n\nprint(twice(5) + 1)",
          ta: "இந்த நிரல் என்ன அச்சிடும்?\n\ndef twice(x):\n    return x * 2\n\nprint(twice(5) + 1)",
        },
        options: [
          { en: "6", si: "6", ta: "6" },
          { en: "10", si: "10", ta: "10" },
          { en: "11", si: "11", ta: "11" },
          { en: "25", si: "25", ta: "25" },
        ],
        a: 2,
        why: {
          en: "twice(5) returns 10, then 10 + 1 = 11 is printed.",
          si: "twice(5) මගින් 10 ලැබේ — ඉන් 10 + 1 = 11 මුද්‍රණය වේ.",
          ta: "twice(5) → 10; பிறகு 10 + 1 = 11 அச்சிடப்படும்.",
        },
      },
      {
        id: "pp2023-2",
        q: {
          en: "Which JOIN returns only rows that match in BOTH tables?",
          si: "වගු දෙකෙන්ම ගැළපෙන පේළි පමණක් ලබා දෙන්නේ කුමන JOIN එකද?",
          ta: "இரு அட்டவணைகளிலும் பொருந்தும் வரிசைகளை மட்டும் தருவது எந்த JOIN?",
        },
        options: [
          { en: "LEFT JOIN", si: "LEFT JOIN", ta: "LEFT JOIN" },
          { en: "INNER JOIN", si: "INNER JOIN", ta: "INNER JOIN" },
          { en: "FULL OUTER JOIN", si: "FULL OUTER JOIN", ta: "FULL OUTER JOIN" },
          { en: "CROSS JOIN", si: "CROSS JOIN", ta: "CROSS JOIN" },
        ],
        a: 1,
        why: {
          en: "INNER JOIN keeps only matching pairs; outer joins keep unmatched rows too.",
          si: "INNER JOIN මගින් ගැළපෙන යුගල පමණක් තබයි; outer JOIN මගින් නොගැළපෙන පේළිද තබයි.",
          ta: "INNER JOIN பொருந்தும் இணைகளை மட்டும் விட்டுவிடும்; outer JOIN பொருந்தாத வரிசைகளையும் தரும்.",
        },
      },
    ]),
  },
  {
    year: 2024,
    focus: { en: "Dictionaries · SQL DELETE", si: "ශබ්දකෝෂ · SQL DELETE", ta: "அகராதி · SQL DELETE" },
    questions: y([
      {
        id: "pp2024-1",
        q: {
          en: "What does this print?\n\nmarks = {\"Kasun\": 75, \"Nimali\": 82}\nprint(marks.get(\"Amara\", 0))",
          si: "මේක print කරන්නේ මොකක්ද?\n\nmarks = {\"Kasun\": 75, \"Nimali\": 82}\nprint(marks.get(\"Amara\", 0))",
          ta: "இது என்ன அச்சிடும்?\n\nmarks = {\"Kasun\": 75, \"Nimali\": 82}\nprint(marks.get(\"Amara\", 0))",
        },
        options: [
          { en: "75", si: "75", ta: "75" },
          { en: "82", si: "82", ta: "82" },
          { en: "0", si: "0", ta: "0" },
          { en: "KeyError", si: "KeyError", ta: "KeyError" },
        ],
        a: 2,
        why: {
          en: 'get() returns the default value (0) when the key does not exist, instead of raising an error.',
          si: 'key එක නැති විට get() මගින් default අගය (0) ලැබේ — වැරදියක් එසවෙන්නේ නැත.',
          ta: 'key இல்லாதபோது get() இயல்புநிலை மதிப்பை (0) தரும் — பிழை வராது.',
        },
      },
      {
        id: "pp2024-2",
        q: {
          en: "Which statement removes rows from a table?",
          si: "වගුවෙන් පේළි ඉවත් කරන්නේ කුමන ප්‍රකාශයෙන්ද?",
          ta: "அட்டவணையிலிருந்து வரிசைகளை நீக்குவது எந்தக் கூற்று?",
        },
        options: [
          { en: "REMOVE FROM STUDENT WHERE …", si: "REMOVE FROM STUDENT WHERE …", ta: "REMOVE FROM STUDENT WHERE …" },
          { en: "DELETE FROM STUDENT WHERE …", si: "DELETE FROM STUDENT WHERE …", ta: "DELETE FROM STUDENT WHERE …" },
          { en: "DROP ROW STUDENT …", si: "DROP ROW STUDENT …", ta: "DROP ROW STUDENT …" },
          { en: "CLEAR STUDENT …", si: "CLEAR STUDENT …", ta: "CLEAR STUDENT …" },
        ],
        a: 1,
        why: {
          en: "DELETE FROM … WHERE removes rows; without WHERE it removes every row.",
          si: "DELETE FROM … WHERE මගින් පේළි ඉවත් වේ; WHERE නැතුව ලියා හොත් සියලු පේළි ඉවත් වේ.",
          ta: "DELETE FROM … WHERE வரிசைகளை நீக்கும்; WHERE இல்லாதபோது எல்லா வரிசைகளும் நீக்கப்படும்.",
        },
      },
    ]),
  },
  {
    year: 2025,
    focus: { en: "f-strings · SQL GROUP BY", si: "f-string · SQL GROUP BY", ta: "f-strings · SQL GROUP BY" },
    questions: y([
      {
        id: "pp2025-1",
        q: {
          en: 'What does this print?\n\nname = "Nimali"\nmarks = 82\nprint(f"{name}: {marks + 8}")',
          si: 'මේක print කරන්නේ මොකක්ද?\n\nname = "Nimali"\nmarks = 82\nprint(f"{name}: {marks + 8}")',
          ta: 'இது என்ன அச்சிடும்?\n\nname = "Nimali"\nmarks = 82\nprint(f"{name}: {marks + 8}")',
        },
        options: [
          { en: "name: marks + 8", si: "name: marks + 8", ta: "name: marks + 8" },
          { en: "Nimali: 82 + 8", si: "Nimali: 82 + 8", ta: "Nimali: 82 + 8" },
          { en: "Nimali: 90", si: "Nimali: 90", ta: "Nimali: 90" },
          { en: "Error", si: "Error", ta: "பிழை" },
        ],
        a: 2,
        why: {
          en: "Inside an f-string, expressions are evaluated — so marks + 8 becomes 90.",
          si: "f-string ඇතුළේ ප්‍රකාශන (expressions) ගණනය වේ — එබැවින් marks + 8 මගින් 90 ලැබේ.",
          ta: "f-string-க்குள் expressions மதிப்பீடு செய்யப்படும் — எனவே marks + 8 = 90.",
        },
      },
      {
        id: "pp2025-2",
        q: {
          en: "Which query counts students per grade?",
          si: "ශ්‍රේණිය අනුව සිසුන් ගණන් කරන්නේ කුමන query එකද?",
          ta: "வகுப்பு வாரியாக மாணவர் எண்ணிக்கை தருவது எந்த query?",
        },
        options: [
          { en: "SELECT grade, COUNT(*) FROM STUDENT GROUP BY grade", si: "SELECT grade, COUNT(*) FROM STUDENT GROUP BY grade", ta: "SELECT grade, COUNT(*) FROM STUDENT GROUP BY grade" },
          { en: "SELECT grade, COUNT(*) FROM STUDENT ORDER BY grade", si: "SELECT grade, COUNT(*) FROM STUDENT ORDER BY grade", ta: "SELECT grade, COUNT(*) FROM STUDENT ORDER BY grade" },
          { en: "COUNT grade FROM STUDENT", si: "COUNT grade FROM STUDENT", ta: "COUNT grade FROM STUDENT" },
          { en: "SELECT * FROM STUDENT GROUP COUNT", si: "SELECT * FROM STUDENT GROUP COUNT", ta: "SELECT * FROM STUDENT GROUP COUNT" },
        ],
        a: 0,
        why: {
          en: "GROUP BY grade groups rows by grade so COUNT(*) counts each group.",
          si: "GROUP BY grade මගින් පේළි ශ්‍රේණි අනුව කණ්ඩායම් වේ — COUNT(*) මගින් එක් එක් කණ්ඩායම ගණන් කරයි.",
          ta: "GROUP BY grade வரிசைகளை வகுப்பு வாரியாகக் குழுவாக்கும் — COUNT(*) ஒவ்வொரு குழுவையும் எண்ணும்.",
        },
      },
    ]),
  },
  {
    year: 2026,
    focus: { en: "Error handling · SQL views", si: "වැරදි හැසිරවීම · SQL", ta: "பிழை கையாளுதல் · SQL" },
    questions: y([
      {
        id: "pp2026-1",
        q: {
          en: "What does this print?\n\ntry:\n    x = int(\"abc\")\nexcept ValueError:\n    print(\"bad\")\nelse:\n    print(\"ok\")",
          si: "මේක print කරන්නේ මොකක්ද?\n\ntry:\n    x = int(\"abc\")\nexcept ValueError:\n    print(\"bad\")\nelse:\n    print(\"ok\")",
          ta: "இது என்ன அச்சிடும்?\n\ntry:\n    x = int(\"abc\")\nexcept ValueError:\n    print(\"bad\")\nelse:\n    print(\"ok\")",
        },
        options: [
          { en: "ok", si: "ok", ta: "ok" },
          { en: "bad", si: "bad", ta: "bad" },
          { en: "bad ok", si: "bad ok", ta: "bad ok" },
          { en: "Nothing", si: "කිසිවක් නෑ", ta: "எதுவும் இல்லை" },
        ],
        a: 1,
        why: {
          en: 'int("abc") raises ValueError, so the except branch prints "bad" and else is skipped.',
          si: 'int("abc") මගින් ValueError එසවේ — එබැවින් except කොටස "bad" මුද්‍රණය කරයි; else මඟ හරිනවා.',
          ta: 'int("abc") ValueError எழுப்பும் — எனவே except பகுதி "bad" அச்சிடும்; else தவிர்க்கப்படும்.',
        },
      },
      {
        id: "pp2026-2",
        q: {
          en: "Which statement is TRUE about a database view (CREATE VIEW)?",
          si: "database view එකක් (CREATE VIEW) ගැන සත්‍ය ප්‍රකාශය කුමක්ද?",
          ta: "database view (CREATE VIEW) பற்றி உண்மையான கூற்று எது?",
        },
        options: [
          { en: "It stores a copy of all data", si: "සියලු දත්තවල පිටපතක් සුරකියයි", ta: "எல்லா தரவின் நகலையும் சேமிக்கும்" },
          { en: "It is a saved query that looks like a virtual table", si: "එය විරුව වගුවක් ලෙස පෙනෙන සුරකින query එකකි", ta: "இது மெய்நிகர் அட்டவணை போலத் தெரியும் சேமித்த query" },
          { en: "It can only be read by admins", si: "එය කියවිය හැක්කේ admin වලට පමණි", ta: "அதை admin மட்டுமே படிக்க முடியும்" },
          { en: "It deletes the original table", si: "එය මුල් වගුව මකනවා", ta: "அது மூல அட்டவணையை நீக்கும்" },
        ],
        a: 1,
        why: {
          en: "A view is a stored SELECT that behaves like a virtual table without duplicating data.",
          si: "View එකක් යනු සුරකින SELECT එකක් වන අතර එය දත්ත අනුපිටපත් නොකර විරුව වගුවක් ලෙස ක්‍රියා කරයි.",
          ta: "View என்பது சேமித்த SELECT — தரவை நகலெடுக்காமல் மெய்நிகர் அட்டவணை போல செயல்படும்.",
        },
      },
    ]),
  },
];

export const PP_YEARS = PASTPAPERS.map((p) => p.year);
export const TOTAL_PP_QUESTIONS = PASTPAPERS.reduce((n, p) => n + p.questions.length, 0);

export function paperOf(year: number) {
  return PASTPAPERS.find((p) => p.year === year);
}
