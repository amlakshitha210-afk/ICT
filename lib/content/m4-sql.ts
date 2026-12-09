import type { Lesson } from "./types";

export const m4: Lesson[] = [
  {
    id: "sql-select",
    mod: "m4",
    minutes: 12,
    title: {
      en: "Databases & SELECT",
      si: "දත්ත ගබඩා සහ SELECT",
      ta: "தரவுத்தளம் மற்றும் SELECT",
    },
    intro: {
      en: "A database stores data in TABLES made of rows and columns. SQL is the language we use to ask questions of it. This lesson covers SELECT, WHERE and ORDER BY — the heart of every SQL question.",
      si: "දත්ත ගබඩාවක දත්ත තැන්පත් වෙන්නේ පේළි සහ තීරු වලින් හැදුණු වගු (tables) තුළ. SQL කියන්නේ ඒ වගුවලින් ප්‍රශ්න අහන භාෂාව. මේ පාඩමේ SELECT, WHERE සහ ORDER BY — SQL ප්‍රශ්නවල හදවත — ඉගෙන ගන්නවා.",
      ta: "ஒரு தரவுத்தளத்தில் தரவு சேமிக்கப்படுவது வரிகள் மற்றும் நெடுவரிசைகளால் ஆன அட்டவணைகளில் (tables). SQL என்பது அந்த அட்டவணைகளிலிருந்து வினா எழுப்பும் மொழி. இந்தப் பாடத்தில் SELECT, WHERE மற்றும் ORDER BY — SQL வினாக்களின் இதயம் — கற்போம்.",
    },
    sections: [
      {
        h: { en: "Tables, rows and columns", si: "වගු, පේළි සහ තීරු", ta: "அட்டவணை, வரிகள் மற்றும் நெடுவரிசைகள்" },
        body: {
          en: "A table holds ONE type of thing — students, books, orders. Each COLUMN is a property (name, marks), each ROW is one record. The PRIMARY KEY column uniquely identifies each row, like an ID card.",
          si: "වගුවක තැන්පත් වෙන්නේ එක වර්ගයේ දෙයක් විතරයි — සිසුන්, පොත්, ඇණවුම්. සෑම තීරුවක් (column) ගුණාංගයක් (name, marks), සෑම පේළියක් (row) වාර්තාවක් (record). PRIMARY KEY තීරුවෙන් සෑම පේළියක් අනන්‍ය විදිහට හඳුනාගන්නවා — අනන්‍යතා කාඩ්පතක් වගේ.",
          ta: "ஒரு அட்டவணையில் சேமிக்கப்படுவது ஒரு வகை பொருள் மட்டுமே — மாணவர்கள், புத்தகங்கள், ஆர்டர்கள். ஒவ்வொரு நெடுவரிசை (column) ஒரு பண்பு (name, marks), ஒவ்வொரு வரி (row) ஒரு பதிவு (record). PRIMARY KEY நெடுவரிசை ஒவ்வொரு வரியையும் தனித்தனியாக அடையாளப்படுத்தும் — அடையாள அட்டை போல.",
        },
        code: `-- Sample table: students\n+----+--------+-------+---------+\n| id | name   | grade | marks   |\n+----+--------+-------+---------+\n| 1  | Kasun  | 13    | 75      |\n| 2  | Sita   | 12    | 82      |\n| 3  | Ruwan  | 13    | 45      |\n+----+--------+-------+---------+\n-- id is the PRIMARY KEY`,
        codeLang: "sql",
        out: `4 columns · 3 rows · 1 primary key`,
      },
      {
        h: { en: "SELECT — reading data", si: "SELECT — දත්ත කියවීම", ta: "SELECT — தரவைப் படித்தல்" },
        body: {
          en: "SELECT * means every column; writing column names picks only those. FROM names the table. Remember the word order: SELECT comes first, FROM second.",
          si: "SELECT * කියන්නේ තීරු සියල්ලම; තීරු නම් ලිව්වොත් ඒවා විතරක් එනවා. FROM එකෙන් වගුවේ නම කියනවා. වචන අනුපිළිවෙල මතක තියාගන්න: SELECT මුලින්, FROM දෙවෙනියට.",
          ta: "SELECT * என்பது எல்லா நெடுவரிசைகளும்; நெடுவரிசைப் பெயர்கள் எழுதினால் அவை மட்டும் வரும். FROM அட்டவணையின் பெயரைக் கூறும். சொல் வரிசை நினைவில் வையுங்கள்: SELECT முதல், FROM இரண்டாவது.",
        },
        code: `SELECT * FROM students;\n\nSELECT name, marks FROM students;`,
        codeLang: "sql",
        out: `First query: all 4 columns for all rows.\nSecond query:\nKasun | 75\nSita  | 82\nRuwan | 45`,
      },
      {
        h: { en: "WHERE and ORDER BY", si: "WHERE සහ ORDER BY", ta: "WHERE மற்றும் ORDER BY" },
        body: {
          en: "WHERE filters rows by a condition; ORDER BY sorts the result — ASC is A→Z or small→big (the default), DESC is the reverse. Text values need single quotes: WHERE name = 'Kasun'. Numbers do NOT take quotes.",
          si: "WHERE එකෙන් කොන්දේසියකට ගැලපෙන පේළි විතරක් තෝරනවා; ORDER BY එකෙන් ප්‍රතිඵලය sort කරනවා — ASC කියන්නේ A→Z හෝ කුඩා→විශාල (default), DESC ඒකට ප්‍රතිවිරුද්ධ. අකුරු අගයන්ට තනි උද්ධෘත චිහ්න ඕනේ: WHERE name = 'Kasun'. ඉලක්කම් වලට උද්ධෘත චිහ්න දාන්නේ නෑ.",
          ta: "WHERE நிபந்தனைக்குப் பொருந்தும் வரிகளை மட்டும் தெரிவு செய்யும்; ORDER BY முடிவை வரிசைப்படுத்தும் — ASC என்பது A→Z அல்லது சிறியது→பெரியது (default), DESC அதற்கு எதிரானது. உரை மதிப்புகளுக்கு ஒற்றை மேற்கோள் குறி தேவை: WHERE name = 'Kasun'. இலக்கங்களுக்கு மேற்கோள் குறி தேவையில்லை.",
        },
        code: `SELECT name, marks FROM students\nWHERE marks >= 50\nORDER BY marks DESC;\n\nSELECT * FROM students\nWHERE grade = 13;`,
        codeLang: "sql",
        out: `Sita  | 82\nKasun | 75\nRuwan | 45   -- wait, Ruwan < 50 is filtered out!\n-- Correct result: Sita 82, Kasun 75\n\n-- Second query: Kasun and Ruwan rows only`,
      },
    ],
    mistakes: [
      {
        bad: "SELECT name FROM students WHERE name = Kasun;",
        good: "SELECT name FROM students WHERE name = 'Kasun';",
        why: {
          en: "Text values need single quotes. Without them SQL thinks Kasun is a column name and throws an error.",
          si: "අකුරු අගයන්ට තනි උද්ධෘත චිහ්න ඕනේ. නැත්නම් SQL හිතන්නේ Kasun කියන්නේ තීරුවක නමක් කියලා — ඒකෙන් වැරැද්දක් එනවා.",
          ta: "உரை மதிப்புகளுக்கு ஒற்றை மேற்கோள் குறி தேவை. இல்லாதபோது SQL, Kasun-ஐ நெடுவரிசைப் பெயர் என்று நினைத்து பிழை தரும்.",
        },
      },
      {
        bad: "SELECT FROM students WHERE marks >= 50;",
        good: "SELECT name, marks FROM students WHERE marks >= 50;",
        why: {
          en: "SELECT must be followed by * or a list of columns — the empty SELECT FROM is a syntax error.",
          si: "SELECT එකට පස්සේ * හෝ තීරු නම් ලැයිස්තුවක් ඕනේ — SELECT FROM කියලා හිස්ව ලිව්වොත් syntax error එකක්.",
          ta: "SELECT-க்குப் பிறகு * அல்லது நெடுவரிசைப் பெயர்கள் தேவை — SELECT FROM என வெறுமையாக எழுதினால் syntax error.",
        },
      },
    ],
    quiz: [
      {
        id: "sql1:q1",
        q: {
          en: "Which clause filters ROWS by a condition?",
          si: "කොන්දේසියකින් පේළි filter කරන්නේ මොන clause එකෙන්ද?",
          ta: "நிபந்தனையால் வரிகளை filter செய்யும் clause எது?",
        },
        options: [
          { en: "ORDER BY", si: "ORDER BY", ta: "ORDER BY" },
          { en: "SELECT", si: "SELECT", ta: "SELECT" },
          { en: "WHERE", si: "WHERE", ta: "WHERE" },
          { en: "FROM", si: "FROM", ta: "FROM" },
        ],
        a: 2,
        why: {
          en: "WHERE is the filter. ORDER BY sorts, SELECT picks columns, FROM names the table.",
          si: "Filter කරන්නේ WHERE. ORDER BY sort කරනවා, SELECT තීරු තෝරනවා, FROM වගුවේ නම කියනවා.",
          ta: "Filter செய்வது WHERE. ORDER BY வரிசைப்படுத்தும், SELECT நெடுவரிசைகளைத் தெரிவு செய்யும், FROM அட்டவணையின் பெயரைக் கூறும்.",
        },
      },
      {
        id: "sql1:q2",
        q: {
          en: "ORDER BY marks DESC sorts marks…",
          si: "ORDER BY marks DESC එකෙන් ලකුණු sort වෙන විදිහ…",
          ta: "ORDER BY marks DESC மூலம் மதிப்பெண்கள் வரிசைப்படும் முறை…",
        },
        options: [
          { en: "Smallest first", si: "කුඩාම එක මුලින්", ta: "சிறியது முதலில்" },
          { en: "Largest first", si: "විශාලම එක මුලින්", ta: "பெரியது முதலில்" },
          { en: "Alphabetically", si: "අකුරු අනුපිළිවෙලට", ta: "அகரவரிசையில்" },
          { en: "In table order", si: "වගුවේ අනුපිළිවෙලට", ta: "அட்டவணை வரிசையில்" },
        ],
        a: 1,
        why: {
          en: "DESC = descending = largest first. ASC (the default) is smallest first.",
          si: "DESC = පහළට = විශාලම එක මුලින්. ASC (default) කියන්නේ කුඩාම එක මුලින්.",
          ta: "DESC = இறங்கு வரிசை = பெரியது முதலில். ASC (default) சிறியது முதலில்.",
        },
      },
      {
        id: "sql1:q3",
        q: {
          en: "SELECT * FROM students means…",
          si: "SELECT * FROM students කියන්නේ…",
          ta: "SELECT * FROM students என்பது…",
        },
        options: [
          { en: "All rows, all columns", si: "සියලු පේළි, සියලු තීරු", ta: "எல்லா வரிகள், எல்லா நெடுவரிசைகள்" },
          { en: "One row only", si: "එක පේළියක් විතරයි", ta: "ஒரு வரி மட்டும்" },
          { en: "Only the id column", si: "id තීරුව විතරයි", ta: "id நெடுவரிசை மட்டும்" },
          { en: "Deletes the table", si: "වගුව delete කරනවා", ta: "அட்டவணையை நீக்கும்" },
        ],
        a: 0,
        why: {
          en: "The star (*) means every column, and with no WHERE clause every row is returned.",
          si: "තරු ලකුණ (*) කියන්නේ තීරු සියල්ලම — WHERE clause එකක් නැති නිසා පේළි සියල්ලම එනවා.",
          ta: "நட்சத்திர குறி (*) என்பது எல்லா நெடுவரிசைகளும் — WHERE இல்லாததால் எல்லா வரிகளும் வரும்.",
        },
      },
    ],
    playground: `# Real SQL running inside Python (sqlite)!\nimport sqlite3\n\nconn = sqlite3.connect(":memory:")\ncur = conn.cursor()\ncur.execute("CREATE TABLE students (id INTEGER, name TEXT, marks INTEGER)")\ncur.execute("INSERT INTO students VALUES (1, 'Kasun', 75)")\ncur.execute("INSERT INTO students VALUES (2, 'Sita', 82)")\ncur.execute("INSERT INTO students VALUES (3, 'Ruwan', 45)")\n\nprint("All students:")\nfor row in cur.execute("SELECT * FROM students"):\n    print(row)\n\nprint("Passed (marks >= 50), highest first:")\nfor row in cur.execute("SELECT name, marks FROM students WHERE marks >= 50 ORDER BY marks DESC"):\n    print(row)`,
  },
  {
    id: "sql-modify",
    mod: "m4",
    minutes: 11,
    title: {
      en: "INSERT, UPDATE & DELETE",
      si: "INSERT, UPDATE සහ DELETE",
      ta: "INSERT, UPDATE மற்றும் DELETE",
    },
    intro: {
      en: "Three commands change data: INSERT adds rows, UPDATE changes values, DELETE removes rows. Powerful — and dangerous when you forget WHERE!",
      si: "දත්ත වෙනස් කරන අණු තුනක්: INSERT පේළි add කරනවා, UPDATE අගයන් වෙනස් කරනවා, DELETE පේළි ඉවත් කරනවා. බලවත් — ඒත් WHERE අමතක වුණොත් භයානක!",
      ta: "தரவை மாற்றும் மூன்று கட்டளைகள்: INSERT வரிகளைச் சேர்க்கும், UPDATE மதிப்புகளை மாற்றும், DELETE வரிகளை நீக்கும். சக்திவாய்ந்தவை — WHERE மறந்தால் ஆபத்தானவை!",
    },
    sections: [
      {
        h: { en: "INSERT — adding rows", si: "INSERT — පේළි එකතු කිරීම", ta: "INSERT — வரிகளைச் சேர்த்தல்" },
        body: {
          en: "INSERT INTO table (columns) VALUES (values). The column list is optional if you give a value for EVERY column in order. Text needs quotes, numbers do not.",
          si: "INSERT INTO වගුව (තීරු) VALUES (අගයන්). සෑම තීරුවකටම අගයක් අනුපිළිවෙලට දෙනවා නම් තීරු ලැයිස්තුව අත්‍යවශ්‍ය නෑ. අකුරු වලට උද්ධෘත චිහ්න ඕනේ, ඉලක්කම් වලට නෑ.",
          ta: "INSERT INTO அட்டவணை (நெடுவரிசைகள்) VALUES (மதிப்புகள்). ஒவ்வொரு நெடுவரிசைக்கும் மதிப்பு வரிசையாக கொடுத்தால் நெடுவரிசைப் பட்டியல் கட்டாயம் அல்ல. உரைக்கு மேற்கோள் குறி தேவை, இலக்கங்களுக்கு இல்லை.",
        },
        code: `INSERT INTO students (id, name, marks)\nVALUES (4, 'Nimal', 68);\n\nINSERT INTO students\nVALUES (5, 'Amara', 71);`,
        codeLang: "sql",
        out: `2 new rows added to the table`,
      },
      {
        h: { en: "UPDATE — changing values", si: "UPDATE — අගයන් වෙනස් කිරීම", ta: "UPDATE — மதிப்புகளை மாற்றுதல்" },
        body: {
          en: "UPDATE table SET column = new_value WHERE condition. The WHERE decides WHICH rows change. One command can update many rows at once — that is exactly why forgetting WHERE is a disaster.",
          si: "UPDATE වගුව SET තීරුව = අලුත් අගය WHERE කොන්දේසිය. WHERE එකෙන් තීරණය වෙනවා මොන පේළි වෙනස් වෙන්නේ කියලා. එක අණකින් පේළි ගොඩක් එකවර update කරන්න පුළුවන් — ඒ නිසාම WHERE අමතක වීම විපත්තියක්.",
          ta: "UPDATE அட்டவணை SET நெடுவரிசை = புது மதிப்பு WHERE நிபந்தனை. WHERE எந்த வரிகள் மாறும் என்பதைத் தீர்மானிக்கும். ஒரே கட்டளையில் பல வரிகள் மாறும் — அதுவே WHERE மறந்தால் அனர்த்தமாக மாறும் காரணம்.",
        },
        code: `UPDATE students\nSET marks = 80\nWHERE id = 3;\n\n-- Give everyone in grade 13 two bonus marks:\nUPDATE students\nSET marks = marks + 2\nWHERE grade = 13;`,
        codeLang: "sql",
        out: `Row id=3 now has marks 80\nAll grade-13 rows gain 2 marks`,
      },
      {
        h: { en: "DELETE — removing rows", si: "DELETE — පේළි ඉවත් කිරීම", ta: "DELETE — வரிகளை நீக்குதல்" },
        body: {
          en: "DELETE FROM table WHERE condition removes matching rows. DELETE FROM students with NO WHERE deletes EVERY row — the table stays but becomes empty. TRUNCATE and DROP TABLE remove even more!",
          si: "DELETE FROM වගුව WHERE කොන්දේසිය කියන එකෙන් ගැලපෙන පේළි ඉවත් වෙනවා. WHERE නැතුව DELETE FROM students කිව්වොත් සියලු පේළි මැකෙනවා — වගුව ඉතුරු වෙනවා, හිස් විතරයි. TRUNCATE සහ DROP TABLE වලින් තව ගොඩක් මැකෙනවා!",
          ta: "DELETE FROM அட்டவணை WHERE நிபந்தனை என்பது பொருந்தும் வரிகளை நீக்கும். WHERE இல்லாத DELETE FROM students என்றால் எல்லா வரிகளும் அழிகின்றன — அட்டவணை இருக்கும், வெறுமையாகும். TRUNCATE மற்றும் DROP TABLE இன்னும் அதிகம் நீக்கும்!",
        },
        code: `DELETE FROM students WHERE marks < 50;\n\nDELETE FROM students;   -- EVERYTHING gone!`,
        codeLang: "sql",
        out: `First command: Ruwan's row is removed.\nSecond command: table becomes empty.`,
      },
    ],
    mistakes: [
      {
        bad: "UPDATE students SET marks = 80;",
        good: "UPDATE students SET marks = 80 WHERE id = 3;",
        why: {
          en: "No WHERE means EVERY row gets marks 80 — a question set to fail the whole class! Always write the WHERE first.",
          si: "WHERE නැති වුණොත් සියලු පේළිවලටම ලකුණු 80 වෙනවා — පන්තියම fail කරන ප්‍රශ්නයක්! WHERE එක හැමවෙලේම මුලින්ම ලියන්න.",
          ta: "WHERE இல்லாதபோது எல்லா வரிகளுக்கும் மதிப்பெண் 80 ஆகும் — முழு வகுப்பையும் fail செய்யும் வினா! WHERE-ஐ எப்போதும் முதலில் எழுதுங்கள்.",
        },
      },
      {
        bad: "DELETE * FROM students WHERE id = 3;",
        good: "DELETE FROM students WHERE id = 3;",
        why: {
          en: "DELETE never uses the star. SELECT uses *, DELETE does not — mixing these two is a classic MCQ.",
          si: "DELETE එකට තරු ලකුණ යෙදෙන්නේ නෑ. SELECT එකට * යෙදෙනවා, DELETE එකට නෑ — මේ දෙක මාරු කරන එක MCQ වල ප්‍රසිද්ධයි.",
          ta: "DELETE-க்கு நட்சத்திர குறி பயன்படாது. SELECT-க்கு * உண்டு, DELETE-க்கு இல்லை — இந்தக் குழப்பம் MCQ-இல் பிரபலம்.",
        },
      },
    ],
    quiz: [
      {
        id: "sql2:q1",
        q: {
          en: "Which command ADDS a new row?",
          si: "අලුත් පේළියක් ADD කරන්නේ මොන අණෙන්ද?",
          ta: "புது வரி சேர்க்கும் கட்டளை எது?",
        },
        options: [
          { en: "UPDATE", si: "UPDATE", ta: "UPDATE" },
          { en: "INSERT", si: "INSERT", ta: "INSERT" },
          { en: "SELECT", si: "SELECT", ta: "SELECT" },
          { en: "ADD", si: "ADD", ta: "ADD" },
        ],
        a: 1,
        why: {
          en: "INSERT adds new rows. UPDATE changes existing ones. ADD is not an SQL command.",
          si: "INSERT එකෙන් අලුත් පේළි එකතු වෙනවා. UPDATE එකෙන් තියෙන ඒවා වෙනස් වෙනවා. ADD කියන්නේ SQL අණක් නෙවෙයි.",
          ta: "INSERT புது வரிகளைச் சேர்க்கும். UPDATE உள்ளவற்றை மாற்றும். ADD என்பது SQL கட்டளை அல்ல.",
        },
      },
      {
        id: "sql2:q2",
        q: {
          en: "DELETE FROM students;  (no WHERE) — what happens?",
          si: "DELETE FROM students; (WHERE නැහැ) — මොකද වෙන්නේ?",
          ta: "DELETE FROM students; (WHERE இல்லை) — என்ன நடக்கும்?",
        },
        options: [
          { en: "Nothing, SQL refuses", si: "කිසිම දෙයක් නෑ, SQL ප්‍රතික්ෂේප කරනවා", ta: "எதுவும் இல்லை, SQL மறுக்கும்" },
          { en: "Only one row is deleted", si: "එක පේළියක් විතරයි මැකෙන්නේ", ta: "ஒரு வரி மட்டும் நீக்கப்படும்" },
          { en: "All rows are deleted", si: "සියලු පේළි මැකෙනවා", ta: "எல்லா வரிகளும் நீக்கப்படும்" },
          { en: "The table itself is deleted", si: "වගුව ම මැකෙනවා", ta: "அட்டவணையே நீக்கப்படும்" },
        ],
        a: 2,
        why: {
          en: "No WHERE = all rows deleted. The table structure remains, only the data is gone. Dropping the TABLE is a separate command (DROP TABLE).",
          si: "WHERE නැත්නම් = සියලු පේළි මැකෙනවා. වගුවේ ව්‍යුහය ඉතුරු වෙනවා, දත්ත විතරක් අහිමි වෙනවා. වගුව ම දැමීම වෙනම අණක් (DROP TABLE).",
          ta: "WHERE இல்லை = எல்லா வரிகளும் நீக்கப்படும். அட்டவணையின் கட்டமைப்பு இருக்கும், தரவு மட்டும் போகும். அட்டவணையை நீக்குவது தனி கட்டளை (DROP TABLE).",
        },
      },
      {
        id: "sql2:q3",
        q: {
          en: "Which clause protects UPDATE from changing every row?",
          si: "UPDATE එක සියලු පේළි වෙනස් වීමෙන් බේරන්නේ මොන clause එකෙන්ද?",
          ta: "UPDATE எல்லா வரிகளையும் மாற்றுவதிலிருந்து காப்பாற்றும் clause எது?",
        },
        options: [
          { en: "ORDER BY", si: "ORDER BY", ta: "ORDER BY" },
          { en: "SET", si: "SET", ta: "SET" },
          { en: "VALUES", si: "VALUES", ta: "VALUES" },
          { en: "WHERE", si: "WHERE", ta: "WHERE" },
        ],
        a: 3,
        why: {
          en: "WHERE limits the change to matching rows only. Always write it as part of UPDATE.",
          si: "WHERE එකෙන් වෙනස වෙන්නේ ගැලපෙන පේළි වලට විතරයි. UPDATE වල කොටසක් විදිහට එයත් හැමවෙලේම ලියන්න.",
          ta: "WHERE மாற்றத்தைப் பொருந்தும் வரிகளுக்கு மட்டும் கட்டுப்படுத்தும். UPDATE-இன் பகுதியாக எப்போதும் எழுதுங்கள்.",
        },
      },
    ],
    playground: `# INSERT / UPDATE / DELETE in action:\nimport sqlite3\n\nconn = sqlite3.connect(":memory:")\ncur = conn.cursor()\ncur.execute("CREATE TABLE students (id INTEGER, name TEXT, marks INTEGER)")\ncur.execute("INSERT INTO students VALUES (1, 'Kasun', 45)")\ncur.execute("INSERT INTO students VALUES (2, 'Sita', 82)")\n\nprint("Before:", list(cur.execute("SELECT * FROM students")))\n\ncur.execute("UPDATE students SET marks = 80 WHERE id = 1")\nprint("After UPDATE:", list(cur.execute("SELECT * FROM students")))\n\ncur.execute("INSERT INTO students VALUES (3, 'Nimal', 68)")\ncur.execute("DELETE FROM students WHERE marks < 50")\nprint("After DELETE:", list(cur.execute("SELECT * FROM students")))`,
  },
  {
    id: "sql-join",
    mod: "m4",
    minutes: 13,
    title: {
      en: "JOIN — combining two tables",
      si: "JOIN — වගු දෙකක් එකට ගැටගැසීම",
      ta: "JOIN — இரு அட்டவணைகளை இணைத்தல்",
    },
    intro: {
      en: "Real databases split data across tables — students in one, marks in another. JOIN stitches them back together through a shared column. This is the peak of the A/L SQL section.",
      si: "ඇත්ත දත්ත ගබඩා දත්ත වගු ගණනාවකට කඩලා තියෙනවා — සිසුන් එක වගුවේ, ලකුණු තව එකක. JOIN එකෙන් ඒ දෙක බලශක්තිමත් ලෙස නැවත එකතු කරනවා — පොදු තීරුවක් හරහා. A/L SQL කොටසේ කඳු මුදුන මේක.",
      ta: "உண்மையான தரவுத்தளங்கள் தரவைப் பல அட்டவணைகளாகப் பிரிக்கின்றன — மாணவர்கள் ஒரு அட்டவணையில், மதிப்பெண்கள் மற்றொன்றில். JOIN ஒரு பொது நெடுவரிசை மூலம் இரண்டையும் மீண்டும் இணைக்கிறது. A/L SQL பகுதியின் உச்சம் இது.",
    },
    sections: [
      {
        h: { en: "Primary key and foreign key", si: "Primary key සහ foreign key", ta: "Primary key மற்றும் foreign key" },
        body: {
          en: "The PRIMARY KEY uniquely identifies rows in its own table (students.id). A FOREIGN KEY is a column in ANOTHER table that points back to it (marks.student_id). The join happens exactly where the foreign key meets the primary key.",
          si: "PRIMARY KEY එකෙන් තමන්ගේ ම වගුවේ පේළි අනන්‍ය විදිහට හඳුනාගන්නවා (students.id). FOREIGN KEY කියන්නේ අනෙක් වගුවේ තියෙන, ඒ ප්‍රධාන යතුරට යොමු වෙන තීරුවක් (marks.student_id). JOIN වෙන්නේ ම foreign key එක primary key එක හමුවෙන තැන.",
          ta: "PRIMARY KEY தனது அட்டவணையில் வரிகளைத் தனித்தனியாக அடையாளப்படுத்தும் (students.id). FOREIGN KEY என்பது மற்றொரு அட்டவணையில் அதைச் சுட்டிக்காட்டும் நெடுவரிசை (marks.student_id). JOIN நடப்பது foreign key, primary key சந்திக்கும் இடத்தில் தான்.",
        },
        code: `Table students            Table marks\n+----+--------+            +------------+-------+\n| id | name   |            | student_id | marks |\n+----+--------+            +------------+-------+\n| 1  | Kasun  |            | 1          | 75    |\n| 2  | Sita   |            | 2          | 82    |\n+----+--------+            | 1          | 68    |\n                           +------------+-------+\n-- students.id is the PRIMARY KEY\n-- marks.student_id is the FOREIGN KEY`,
        codeLang: "sql",
        out: `Note: Kasun (id 1) can have TWO rows in marks`,
      },
      {
        h: { en: "INNER JOIN syntax", si: "INNER JOIN ලිවීමේ ක්‍රමය", ta: "INNER JOIN எழுத்து முறை" },
        body: {
          en: "SELECT ... FROM table1 INNER JOIN table2 ON table1.key = table2.key. Read ON as 'connect these two columns'. Use table.column names when both tables have same-named columns.",
          si: "SELECT ... FROM වගුව1 INNER JOIN වගුව2 ON වගුව1.යතුර = වගුව2.යතුර. ON කියන්නේ 'මේ තීරු දෙක යා කරන්න' කියන එක. දෙවගුවේම එකම නමින් තීරු තියෙනවා නම් වගුව.තීරුව කියලා ලියන්න.",
          ta: "SELECT ... FROM அட்டவணை1 INNER JOIN அட்டவணை2 ON அட்டவணை1.குறி = அட்டவணை2.குறி. ON என்பது 'இந்த இரு நெடுவரிசைகளை இணை' என்பது. இரு அட்டவணையிலும் ஒரே பெயர் நெடுவரிசை இருந்தால் அட்டவணை.நெடுவரிசை என எழுதுங்கள்.",
        },
        code: `SELECT students.name, marks.marks\nFROM students\nINNER JOIN marks\nON students.id = marks.student_id;`,
        codeLang: "sql",
        out: `Kasun | 75\nSita  | 82\nKasun | 68   -- Kasun appears twice, one row per match`,
      },
      {
        h: { en: "Filtering a join", si: "JOIN එකක් filter කිරීම", ta: "JOIN-ஐ filter செய்தல்" },
        body: {
          en: "Everything you learned still applies — WHERE, ORDER BY and even COUNT work on the joined result. This combination is exactly what exam Paper 2 asks: join, filter, sort.",
          si: "ඉගෙනගත්ත ඔක්කොම තාම වැඩ — WHERE, ORDER BY, COUNT වගේ ඔක්කොම join කරපු ප්‍රතිඵලය උඩ වැඩ කරනවා. විභාග Paper 2 එකෙන් අහන්නෙත් මේ combination එකම: join, filter, sort.",
          ta: "கற்றது எல்லாம் இன்னும் வேலை செய்யும் — WHERE, ORDER BY, COUNT எல்லாம் இணைக்கப்பட்ட முடிவின் மேல் இயங்கும். தேர்வு Paper 2 கேட்பதும் இதே சேர்க்கை: join, filter, sort.",
        },
        code: `SELECT students.name, marks.marks\nFROM students\nINNER JOIN marks ON students.id = marks.student_id\nWHERE marks.marks >= 70\nORDER BY marks.marks DESC;`,
        codeLang: "sql",
        out: `Sita  | 82\nKasun | 75`,
      },
    ],
    mistakes: [
      {
        bad: "SELECT * FROM students, marks;",
        good: "SELECT * FROM students INNER JOIN marks ON students.id = marks.student_id;",
        why: {
          en: "Listing two tables without a join rule pairs EVERY row with EVERY other row (a cross join) — nonsense results. Always join ON the keys.",
          si: "Join නීතියක් නැතුව වගු දෙකක් ලිව්වොත් හැම පේළියක්ම හැම අනෙක් පේළියක් එක්ක යා වෙනවා (cross join) — අර්ථ විරහිත ප්‍රතිඵල. යතුරු දෙක ON එකෙන් හැමවෙලේම යා කරන්න.",
          ta: "இணைப்பு விதியின்றி இரு அட்டவணைகளை எழுதினால் ஒவ்வொரு வரியும் ஒவ்வொரு மற்ற வரியுடன் சேரும் (cross join) — அர்த்தமற்ற முடிவுகள். எப்போதும் குறிகளை ON மூலம் இணையுங்கள்.",
        },
      },
      {
        bad: "ON id = student_id",
        good: "ON students.id = marks.student_id",
        why: {
          en: "When the column name exists in BOTH tables you must prefix the table, otherwise SQL is confused about which id you mean.",
          si: "තීරුවේ නම දෙවගුවේම තියෙනවා නම් වගුවේ නම ඉස්සරහට යෙදෙන්න ඕනේ — නැත්නම් SQL ට කොහෙද id එක කියලා පැහැදිලි නෑ.",
          ta: "நெடுவரிசைப் பெயர் இரு அட்டவணையிலும் இருந்தால் அட்டவணைப் பெயரை முன்னிட்டு எழுத வேண்டும் — இல்லையென்றால் எந்த id என்பது SQL-க்குத் தெளிவாகாது.",
        },
      },
    ],
    quiz: [
      {
        id: "sql3:q1",
        q: {
          en: "Which keyword connects two tables on a shared column?",
          si: "පොදු තීරුවක් මත වගු දෙකක් යා කරන්නේ මොන keyword එකෙන්ද?",
          ta: "பொது நெடுவரிசையில் இரு அட்டவணைகளை இணைக்கும் keyword எது?",
        },
        options: [
          { en: "MERGE", si: "MERGE", ta: "MERGE" },
          { en: "JOIN ... ON", si: "JOIN ... ON", ta: "JOIN ... ON" },
          { en: "UNION", si: "UNION", ta: "UNION" },
          { en: "LINK", si: "LINK", ta: "LINK" },
        ],
        a: 1,
        why: {
          en: "INNER JOIN table2 ON key = key is the standard way to connect tables.",
          si: "INNER JOIN වගුව2 ON යතුර = යතුර කියන්නේ වගු යා කරන සම්මත ක්‍රමය.",
          ta: "INNER JOIN அட்டவணை2 ON குறி = குறி என்பது அட்டவணைகளை இணைக்கும் நிலையான முறை.",
        },
      },
      {
        id: "sql3:q2",
        q: {
          en: "marks.student_id points to students.id. What is marks.student_id called?",
          si: "marks.student_id එක students.id එකට යොමු වෙනවා. marks.student_id කියන්නේ මොකටද?",
          ta: "marks.student_id ஆனது students.id-ஐச் சுட்டிக்காட்டுகிறது. marks.student_id என்றழைக்கப்படுவது என்ன?",
        },
        options: [
          { en: "Primary key", si: "Primary key", ta: "Primary key" },
          { en: "Foreign key", si: "Foreign key", ta: "Foreign key" },
          { en: "Unique key", si: "Unique key", ta: "Unique key" },
          { en: "Super key", si: "Super key", ta: "Super key" },
        ],
        a: 1,
        why: {
          en: "A column in one table referencing the primary key of another table is the FOREIGN KEY.",
          si: "එක වගුවේ තීරුවක් අනෙක් වගුවේ primary key එකට යොමු වෙනවා නම් ඒක FOREIGN KEY එක.",
          ta: "ஒரு அட்டவணையின் நெடுவரிசை மற்றொன்றின் primary key-ஐச் சுட்டினால் அது FOREIGN KEY.",
        },
      },
      {
        id: "sql3:q3",
        q: {
          en: "Can a JOIN result be filtered and sorted?",
          si: "JOIN කරපු ප්‍රතිඵලයක් filter කරලා sort කරන්න පුළුවන්ද?",
          ta: "JOIN முடிவை filter செய்து sort செய்யலாமா?",
        },
        options: [
          { en: "No, joins cannot be filtered", si: "බෑ, joins filter කරන්න බෑ", ta: "இல்லை, joins filter செய்ய முடியாது" },
          { en: "Yes, with WHERE and ORDER BY", si: "පුළුවන්, WHERE සහ ORDER BY වලින්", ta: "முடியும், WHERE மற்றும் ORDER BY மூலம்" },
          { en: "Only with a new table", si: "අලුත් වගුවකින් විතරයි", ta: "புது அட்டவணையுடன் மட்டும்" },
          { en: "Only in MySQL", si: "MySQL වල විතරයි", ta: "MySQL-இல் மட்டும்" },
        ],
        a: 1,
        why: {
          en: "A joined result is just another table — WHERE, ORDER BY and aggregates all work on it.",
          si: "Join කරපු ප්‍රතිඵලය වෙනත් වගුවක් වගේමයි — WHERE, ORDER BY සහ එකතු ශ්‍රිත ඔක්කොම ඒක උඩ වැඩ කරනවා.",
          ta: "JOIN முடிவு வேறொரு அட்டவணை போலவே — WHERE, ORDER BY மற்றும் கூட்டு சார்புகள் எல்லாம் அதன் மேல் இயங்கும்.",
        },
      },
    ],
    playground: `# JOIN in action:\nimport sqlite3\n\nconn = sqlite3.connect(":memory:")\ncur = conn.cursor()\ncur.execute("CREATE TABLE students (id INTEGER, name TEXT)")\ncur.execute("CREATE TABLE marks (student_id INTEGER, marks INTEGER)")\ncur.execute("INSERT INTO students VALUES (1, 'Kasun')")\ncur.execute("INSERT INTO students VALUES (2, 'Sita')")\ncur.execute("INSERT INTO marks VALUES (1, 75)")\ncur.execute("INSERT INTO marks VALUES (2, 82)")\ncur.execute("INSERT INTO marks VALUES (1, 68)")\n\nfor row in cur.execute("""\n    SELECT students.name, marks.marks\n    FROM students\n    INNER JOIN marks ON students.id = marks.student_id\n    WHERE marks.marks >= 70\n    ORDER BY marks.marks DESC\n"""):\n    print(row)`,
  },
];
