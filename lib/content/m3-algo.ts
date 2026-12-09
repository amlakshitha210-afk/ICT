import type { Lesson } from "./types";

export const m3: Lesson[] = [
  {
    id: "algo-basics",
    mod: "m3",
    minutes: 12,
    title: {
      en: "Algorithms & Pseudo code",
      si: "ඇල්ගොරිතම සහ කල්පිත කේත",
      ta: "அல்கோரிதம் மற்றும் போலி குறியீடு",
    },
    intro: {
      en: "An algorithm is a finite, ordered list of steps that solves a problem. Pseudo code is how we write those steps in plain structured English before touching real code. Almost every Paper 2 question starts here.",
      si: "ඇල්ගොරිතමයක් කියන්නේ ගැටලුවක් විසඳන, අවසාන වූ, අනුපිළිවෙලට යන පියවර ලැයිස්තුවක්. කල්පිත කේත (pseudo code) කියන්නේ ඒ පියවර සැබෑ කේතයට යන්න කලින් සරල ව්‍යුහගත ඉංග්‍රීසියෙන් ලියන විදිහ. Paper 2 ප්‍රශ්න ගොඩක් පටන් ගන්නේ මෙතනින්.",
      ta: "அல்கோரிதம் என்பது ஒரு பிரச்சனையைத் தீர்க்கும், முடிவுற்ற, வரிசையான படிகளின் பட்டியல். போலி குறியீடு (pseudo code) என்பது அந்தப் படிகளை உண்மையான குறியீட்டுக்கு முன் எளிய அமைப்புசட்ட ஆங்கிலத்தில் எழுதுவது. Paper 2 வினாக்கள் பல இங்கிருந்தே தொடங்குகின்றன.",
    },
    sections: [
      {
        h: { en: "What makes a good algorithm?", si: "හොඳ ඇල්ගොරිතමයක ලක්ෂණ", ta: "நல்ல அல்கோரிதத்தின் இலக்கணம்" },
        body: {
          en: "Four exam-ready qualities: it must be FINITE (it ends), DEFINITE (each step is unambiguous), have clear INPUT and OUTPUT, and be EFFECTIVE (doable with pen and paper). In MCQs they often swap one of these words for something like 'infinite' to trap you.",
          si: "විභාගයට සූදානම් ගුණ හතරක්: FINITE (අවසන් වෙනවා), DEFINITE (සෑම පියවරක්ම අවිවාදාත්මක), පැහැදිලි INPUT සහ OUTPUT තියෙනවා, EFFECTIVE (පෑනකින් සිදු කරන්න පුළුවන්). MCQ වල මේ වචනයක් 'infinite' වගේ දෙයකට මාරු කරලා අහුලන එක සුලභයි.",
          ta: "தேர்வுக்குத் தயாரான நான்கு இயல்புகள்: FINITE (முடிவுறும்), DEFINITE (ஒவ்வொரு படியும் தெளிவானது), தெளிவான INPUT மற்றும் OUTPUT உண்டு, EFFECTIVE (பேனாவால் செய்யக்கூடியது). MCQ-இல் இந்தச் சொல்லை 'infinite' போன்றதாக மாற்றி குழப்புவது வழக்கம்.",
        },
        code: `ALGORITHM: Average of 3 numbers\n1. START\n2. INPUT n1, n2, n3\n3. sum = n1 + n2 + n3\n4. avg = sum / 3\n5. OUTPUT avg\n6. END`,
        codeLang: "pseudo",
        out: `Example: 10, 20, 30  →  avg = 20.0`,
      },
      {
        h: { en: "Pseudo code conventions", si: "කල්පිත කේත සම්මුතීන්", ta: "போலி குறியீடு முறைகள்" },
        body: {
          en: "The standard vocabulary: START/END, INPUT or READ, OUTPUT or PRINT, assignment with =, IF...THEN...ELSE...ENDIF, WHILE...ENDWHILE, FOR...NEXT. The words differ slightly between textbooks — match the style YOUR paper uses.",
          si: "සම්මත වචන මාලාව: START/END, INPUT හෝ READ, OUTPUT හෝ PRINT, = එකෙන් අගය දීම, IF...THEN...ELSE...ENDIF, WHILE...ENDWHILE, FOR...NEXT. පොත් අතරේ වචන ටිකක් වෙනස් — ඔබේ ප්‍රශ්න පත්‍රයේ පාවිච්චි කරන විලාසයට ගලපගන්න.",
          ta: "நிலையான சொல் அருஞ்சொற்பொருள்: START/END, INPUT அல்லது READ, OUTPUT அல்லது PRINT, = மூலம் மதிப்பு கொடுத்தல், IF...THEN...ELSE...ENDIF, WHILE...ENDWHILE, FOR...NEXT. புத்தகங்களில் சொற்கள் சற்று வேறுபடும் — உங்கள் வினாத்தாள் பயன்படுத்தும் முறைக்கே கற்றுக்கொள்ளுங்கள்.",
        },
        code: `START\nINPUT n\nIF n >= 50 THEN\n    OUTPUT "PASS"\nELSE\n    OUTPUT "FAIL"\nENDIF\nEND`,
        codeLang: "pseudo",
        out: `Same logic as the Python if/else you already know`,
      },
      {
        h: { en: "Pseudo code → Python", si: "කල්පිත කේත → Python", ta: "போலி குறியீடு → Python" },
        body: {
          en: "The conversion is mechanical once you know the pairs: INPUT becomes input(), OUTPUT becomes print(), = stays =, IF...THEN becomes if...: and ENDWHILE just disappears — indentation replaces it.",
          si: "යුගල දන්නවා නම් හැරවීම පහසුවෙන් වෙනවා: INPUT → input(), OUTPUT → print(), = එක එහෙමම, IF...THEN → if...:, ENDWHILE අතුරුදහන් වෙනවා — ඒ තැනට indentation එක එනවා.",
          ta: "ஜோடிகள் தெரிந்தால் மாற்றுவது எளிது: INPUT → input(), OUTPUT → print(), = அப்படியே, IF...THEN → if...:, ENDWHILE மறைந்துவிடும் — அதன் இடத்திற்கு உள்தள்ளல் வரும்.",
        },
        code: `START\nINPUT n\nsum = 0\nWHILE n > 0 DO\n    sum = sum + n\n    n = n - 1\nENDWHILE\nOUTPUT sum\nEND`,
        codeLang: "pseudo",
        out: `n = int(input("n: "))\nsum_v = 0\nwhile n > 0:\n    sum_v = sum_v + n\n    n = n - 1\nprint(sum_v)`,
      },
    ],
    mistakes: [
      {
        bad: "WHILE n > 0 DO\n    sum = sum + n\nENDWHILE",
        good: "sum = 0\nn = 5\nWHILE n > 0 DO\n    sum = sum + n\n    n = n - 1\nENDWHILE",
        why: {
          en: "Never forget to INITIALIZE the variables (sum = 0, n = ...) before the loop, and to UPDATE n inside it. Missing initialization is the most common mark-losing bug in Paper 2.",
          si: "Loop එකට කලින් විචල්‍ය initialize කිරීම (sum = 0, n = ...) සහ loop එක ඇතුළේ n යාවත්කාලීන කිරීම අමතක කරන්න එපා. initialize නොකිරීම Paper 2 වල ලකුණු අහිමි වන ප්‍රධානම වැරැද්ද.",
          ta: "மடக்குக்கு முன் மாறிகளை INITIALIZE செய்வதும் (sum = 0, n = ...), மடக்குக்குள் n-ஐ புதுப்பிப்பதும் மறக்காதீர்கள். initialize செய்யாமை Paper 2-இல் மதிப்பெண் போகும் முக்கிய பிழை.",
        },
      },
      {
        bad: "1. INPUT n\n3. sum = sum + n\n4. OUTPUT sum",
        good: "1. INPUT n\n2. sum = 0\n3. sum = sum + n\n4. OUTPUT sum",
        why: {
          en: "Steps must be in LOGICAL order and numbered. Jumping around or using steps out of sequence loses marks for 'logic and order'.",
          si: "පියවර තියෙන්නෙත් තර්කානුකූල අනුපිළිවෙලට, අංක දාලා. පිළිවෙල පැන පනින්නේ නම් 'logic සහ අනුපිළිවෙල' වලට ලකුණු නැති වෙනවා.",
          ta: "படிகள் தர்க்கரீதியான வரிசையில், எண்ணிடப்பட்டு இருக்க வேண்டும். வரிசை தாவிச் சென்றால் 'logic மற்றும் வரிசை'-க்கு மதிப்பெண் இழப்பீர்கள்.",
        },
      },
    ],
    quiz: [
      {
        id: "algo:q1",
        q: {
          en: "Which is NOT a required property of an algorithm?",
          si: "මේවායින් ඇල්ගොරිතමයකට අත්‍යවශ්‍ය නොවන ලක්ෂණය කුමක්ද?",
          ta: "இவற்றில் அல்கோரிதத்துக்குத் தேவையான இயல்பு அல்லாதது எது?",
        },
        options: [
          { en: "Finite — it must end", si: "Finite — අවසන් වෙන්න ඕනේ", ta: "Finite — முடிய வேண்டும்" },
          { en: "Definite — clear steps", si: "Definite — පැහැදිලි පියවර", ta: "Definite — தெளிவான படிகள்" },
          { en: "Infinite — runs forever", si: "Infinite — කවදාවත් නවතින්නේ නෑ", ta: "Infinite — ஒருபோதும் நிற்காது" },
          { en: "Effective — doable in practice", si: "Effective — ප්‍රායෝගිකව කරන්න පුළුවන්", ta: "Effective — நடைமுறையில் செய்யக்கூடியது" },
        ],
        a: 2,
        why: {
          en: "Infinite is the OPPOSITE of finite — an algorithm must terminate. This MCQ appears in nearly every past paper.",
          si: "Infinite කියන්නේ finite එකට ප්‍රතිවිරුද්ධ එක — ඇල්ගොරිතමයක් අවසන් වෙන්න ඕනේ. මේ MCQ එක පැරණි ප්‍රශ්න පත්‍ර ගොඩක් වල එනවා.",
          ta: "Infinite என்பது finite-க்கு எதிரானது — அல்கோரிதம் முடிவுற வேண்டும். இந்த MCQ கிட்டத்தட்ட ஒவ்வொரு பழன் வினாத்தாளிலும் வரும்.",
        },
      },
      {
        id: "algo:q2",
        q: {
          en: "In pseudo code, which keyword reads a value from the user?",
          si: "කල්පිත කේතයේ පරිශීලකයාගෙන් අගයක් ලබාගන්නේ මොන keyword එකෙන්ද?",
          ta: "போலி குறியீட்டில் பயனரிடமிருந்து மதிப்பு பெறுவதற்கு எந்த keyword?",
        },
        options: [
          { en: "PRINT", si: "PRINT", ta: "PRINT" },
          { en: "INPUT / READ", si: "INPUT / READ", ta: "INPUT / READ" },
          { en: "SET", si: "SET", ta: "SET" },
          { en: "GET", si: "GET", ta: "GET" },
        ],
        a: 1,
        why: {
          en: "INPUT (or READ) takes data from the user; OUTPUT (or PRINT) sends results to the screen.",
          si: "INPUT (හෝ READ) එකෙන් පරිශීලකයාගෙන් දත්ත ලබාගන්නවා; OUTPUT (හෝ PRINT) එකෙන් ප්‍රතිඵල screen එකට යවනවා.",
          ta: "INPUT (அல்லது READ) பயனரிடமிருந்து தரவு பெறும்; OUTPUT (அல்லது PRINT) முடிவுகளைத் திரைக்கு அனுப்பும்.",
        },
      },
      {
        id: "algo:q3",
        q: {
          en: "Which pseudo code block matches  Python's  while ... :  loop?",
          si: "Python වල while ...: loop එකට ගැලපෙන කල්පිත කේත block එක කුමක්ද?",
          ta: "Python-இன் while ...: மடக்குக்கு எந்தப் போலி குறியீட்டு block பொருந்தும்?",
        },
        options: [
          { en: "REPEAT...UNTIL", si: "REPEAT...UNTIL", ta: "REPEAT...UNTIL" },
          { en: "WHILE...DO...ENDWHILE", si: "WHILE...DO...ENDWHILE", ta: "WHILE...DO...ENDWHILE" },
          { en: "LOOP...STOP", si: "LOOP...STOP", ta: "LOOP...STOP" },
          { en: "DO...DONE", si: "DO...DONE", ta: "DO...DONE" },
        ],
        a: 1,
        why: {
          en: "WHILE condition DO ... ENDWHILE is the standard pseudo code while loop — ENDWHILE is replaced by indentation in Python.",
          si: "WHILE කොන්දේසිය DO ... ENDWHILE කියන්නේ සම්මත කල්පිත while loop එක — Python වලදී ENDWHILE වෙනුවට indentation එක යෙදෙනවා.",
          ta: "WHILE நிபந்தனை DO ... ENDWHILE என்பது நிலையான போலி குறியீட்டு மடக்கு — Python-இல் ENDWHILE-க்கு பதிலாக உள்தள்ளல் வரும்.",
        },
      },
    ],
    playground: `# Pseudo code from the lesson, converted to Python:\n# INPUT n, sum = 0, WHILE n > 0 ... ENDWHILE, OUTPUT sum\n\nn = int(input("Enter n: "))\ntotal = 0\n\nwhile n > 0:\n    total = total + n\n    n = n - 1\n\nprint("Sum from n down to 1 =", total)`,
  },
  {
    id: "flowcharts",
    mod: "m3",
    minutes: 11,
    title: {
      en: "Flowcharts — symbols to Python",
      si: "ගලන සටහන් — සංකේතවලින් Python දක්වා",
      ta: "பாய்வு வரைபடங்கள் — குறியீட்டிலிருந்து Python வரை",
    },
    intro: {
      en: "A flowchart draws an algorithm as shapes connected by arrows. You must recognise 5 symbols instantly and convert a flowchart to Python — a guaranteed Paper 2 question.",
      si: "ඇල්ගොරිතමයක් හැඩ තුළින් ඊතලවලින් සම්බන්ධ කරලා අඳින සටහන ගලන සටහනක් (flowchart). සංකේත 5ක් ක්ෂණයෙන් හඳුනාගෙන, ගලන සටහනක් Python කේතයට හැරවීම — Paper 2 වල එන එක ප්‍රශ්නයක්.",
      ta: "அல்கோரிதத்தை வடிவங்களாலும் அம்புகளாலும் இணைத்து வரைவது பாய்வு வரைபடம். 5 குறியீடுகளை உடனே அறிந்து, பாய்வு வரைபடத்தை Python குறியீடாக மாற்றுவது — Paper 2-இல் உறுதியாக வரும் வினா.",
    },
    sections: [
      {
        h: { en: "The 5 symbols you must know", si: "දැනගත යුතු සංකේත 5", ta: "அறிந்திருக்க வேண்டிய 5 குறியீடுகள்" },
        body: {
          en: "OVAL = start/end (terminator). PARALLELOGRAM = input or output. RECTANGLE = process (a calculation). DIAMOND = decision (asks a yes/no question, two labelled arrows leave it). ARROW = flow direction. In the exam the diamond MUST have Yes/No on its two outgoing arrows — writing it without labels loses marks.",
          si: "ඕවල් = start/end (terminator). සමාන්තරාස්‍රය = input හෝ output. තුරුණු තුරුණු තරාතුරය (rectangle) = process (ගණනය කිරීමක්). දොඟේ (diamond) = තීරණය (ඔව්/නැත්නම් ප්‍රශ්නයක් අහනවා, පිටවෙන ඊතල දෙකක් තියෙනවා). ඊතලය = ගලා යන දිශාව. විභාගෙදි දොඟේ එකේ පිටවෙන ඊතල දෙකටම Yes/No ලියලා තියෙන්න ඕනේ — labels නැතුව ලිව්වොත් ලකුණු නැති වෙනවා.",
          ta: "ஓவல் = start/end (terminator). இணைகரம் = input அல்லது output. செவ்வகம் = process (ஒரு கணக்கீடு). மாயிரம் (diamond) = முடிவு (ஆம்/இல்லை கேள்வி, வெளியேறும் இரண்டு அம்புகள்). அம்பு = பாய்வுத் திசை. தேர்வில் மாயிரத்திலிருந்து வெளியேறும் இரு அம்புகளிலும் Yes/No எழுத வேண்டும் — labels இல்லாதபோது மதிப்பெண் இழப்பீர்கள்.",
        },
        code: `Symbols cheat sheet:\n( O )   →  START / END\n/  _/  →  INPUT / OUTPUT  (parallelogram)\n[   ]   →  PROCESS  (rectangle)\n<  >    →  DECISION  (diamond, Yes/No)\n  ↓     →  FLOW  (arrow)`,
        codeLang: "pseudo",
        out: `Rectangle = calculation only. Parallelogram = talking to the user (in OR out).`,
      },
      {
        h: { en: "A full worked example", si: "සම්පූර්ණ උදාහරණයක්", ta: "முழுமையான எடுத்துக்காட்டு" },
        body: {
          en: "Pass/fail flowchart: START → INPUT marks → decision marks >= 50? → Yes: OUTPUT 'PASS' → END; No: OUTPUT 'FAIL' → END. Read the shapes top to bottom and the Python writes itself.",
          si: "Pass/fail ගලන සටහන: START → INPUT marks → දොඟේ marks >= 50? → Yes: OUTPUT 'PASS' → END; No: OUTPUT 'FAIL' → END. හැඩ ඉහළේ සිට පහළට කියවද්දී Python කේතය ඔබ වෙතටම ලිවී එනවා.",
          ta: "Pass/fail பாய்வு வரைபடம்: START → INPUT marks → மாயிரம் marks >= 50? → Yes: OUTPUT 'PASS' → END; No: OUTPUT 'FAIL' → END. வடிவங்களை மேலிருந்து கீழ் வாசித்தால் Python குறியீடு தானாகவே எழுதி முடியும்.",
        },
        code: `START\n   ↓\nINPUT marks          (parallelogram)\n   ↓\nmarks >= 50 ?        (diamond)\n   Yes ↓            No ↓\nOUTPUT "PASS"   OUTPUT "FAIL"\n   ↓                 ↓\n  END               END`,
        codeLang: "pseudo",
        out: `marks = int(input("Marks: "))\nif marks >= 50:\n    print("PASS")\nelse:\n    print("FAIL")`,
      },
      {
        h: { en: "Loops in flowcharts", si: "ගලන සටහන් වල loop", ta: "பாய்வு வரைபடத்தில் மடக்குகள்" },
        body: {
          en: "A loop is drawn as an arrow that goes BACKWARDS to an earlier diamond. Spot the arrow pointing up and you know it is a while loop — the diamond's No branch loops back, the Yes branch escapes forward.",
          si: "Loop එකක් අඳින්නේ කලින් දොඟේ එකකට ආපසු යන ඊතලයකින්. ඉහළට යන ඊතලයක් දැක්කම ඒක while loop එකක් කියලා තේරෙනවා — දොඟේ එකේ No branch එකෙන් ආපහු යනවා, Yes branch එකෙන් ඉස්සරහට එළියට යනවා.",
          ta: "ஒரு மடக்கு முந்தைய மாயிரத்துக்கு பின்னோக்கிச் செல்லும் அம்பாக வரையப்படும். மேல்நோக்கிச் செல்லும் அம்பைக் கண்டால் அது while மடக்கு — மாயிரத்தின் No branch பின்செல்லும், Yes branch முன்செல்லும்.",
        },
        code: `count = 1          (rectangle)\n   ↓\n← count <= 5 ?     (diamond)\n   Yes ↓            No ↓\nOUTPUT count    [end]\n   ↓\ncount = count + 1  (process)\n   → (arrow back up to the diamond)`,
        codeLang: "pseudo",
        out: `count = 1\nwhile count <= 5:\n    print(count)\n    count = count + 1`,
      },
    ],
    mistakes: [
      {
        bad: "INPUT → [RECTANGLE: print result] → END",
        good: "INPUT → [PROCESS] → /OUTPUT parallelogram/ → END",
        why: {
          en: "Printing a result is OUTPUT — it belongs in the parallelogram, not the rectangle. The rectangle is only for calculations and assignments.",
          si: "ප්‍රතිඵලයක් ප්‍රින්ට් කිරීම OUTPUT එකක් — ඒක යන්නේ සමාන්තරාස්‍රයට, rectangle එකට නෙවෙයි. Rectangle එක යන්නේ ගණනය කිරීම් සහ අගය දීම් වලට විතරයි.",
          ta: "முடிவை அச்சிடுவது OUTPUT — அது இணைகரத்திற்கே சொந்தம், செவ்வகத்திற்கு அல்ல. செவ்வகம் கணக்கீடுகளுக்கும் மதிப்பு கொடுத்தலுக்கும் மட்டுமே.",
        },
      },
      {
        bad: "Diamond with two arrows, no labels",
        good: "Diamond with arrows labelled Yes and No",
        why: {
          en: "Unlabelled decision branches are marked wrong. Always write Yes/No (or True/False) on both outgoing arrows.",
          si: "Labels නැති තීරණ branches වැරදියි කියලා mark වෙනවා. පිටවෙන ඊතල දෙකටම Yes/No (හෝ True/False) හැමවෙලේම ලියන්න.",
          ta: "Labels இல்லாத முடிவு branches தவறாகக் குறிக்கப்படும். வெளியேறும் இரு அம்புகளிலும் Yes/No (அல்லது True/False) எழுதுங்கள்.",
        },
      },
    ],
    quiz: [
      {
        id: "flow:q1",
        q: {
          en: "Which shape represents a DECISION?",
          si: "තීරණය (DECISION) නිරූපණය කරන්නේ මොන හැඩේද?",
          ta: "முடிவை (DECISION) குறிக்கும் வடிவம் எது?",
        },
        options: [
          { en: "Oval", si: "ඕවල්", ta: "ஓவல்" },
          { en: "Rectangle", si: "තරාතුරය", ta: "செவ்வகம்" },
          { en: "Diamond", si: "දොඟේ", ta: "மாயிரம்" },
          { en: "Parallelogram", si: "සමාන්තරාස්‍රය", ta: "இணைகரம்" },
        ],
        a: 2,
        why: {
          en: "The diamond asks a question with two labelled branches (Yes/No). Oval = start/end, parallelogram = input/output, rectangle = process.",
          si: "දොඟේ එකෙන් ප්‍රශ්නයක් අහනවා, branch දෙකක් තියෙනවා (Yes/No). ඕවල් = start/end, සමාන්තරාස්‍රය = input/output, තරාතුරය = process.",
          ta: "மாயிரம் கேள்வி கேட்கும், இரு branches (Yes/No). ஓவல் = start/end, இணைகரம் = input/output, செவ்வகம் = process.",
        },
      },
      {
        id: "flow:q2",
        q: {
          en: "Which symbol handles BOTH input and output?",
          si: "input සහ output දෙකම හැසිරවෙන්නේ මොන සංකේතයෙන්ද?",
          ta: "input மற்றும் output இரண்டும் கையாளும் குறியீடு எது?",
        },
        options: [
          { en: "Rectangle", si: "තරාතුරය", ta: "செவ்வகம்" },
          { en: "Parallelogram", si: "සමාන්තරාස්‍රය", ta: "இணைகரம்" },
          { en: "Oval", si: "ඕවල්", ta: "ஓவல்" },
          { en: "Diamond", si: "දොඟේ", ta: "மாயிரம்" },
        ],
        a: 1,
        why: {
          en: "The parallelogram is the user-interaction shape — data coming in AND results going out.",
          si: "සමාන්තරාස්‍රය කියන්නේ පරිශීලක අන්තර්ක්‍රියා හැඩේ — එන දත්තයි, යන ප්‍රතිඵලයි දෙකම ඒකෙන්.",
          ta: "இணைகரம் என்பது பயனர் தொடர்பு வடிவம் — உள்ளே வரும் தரவும், வெளியே செல்லும் முடிவும் இரண்டும் அது.",
        },
      },
      {
        id: "flow:q3",
        q: {
          en: "In a flowchart, a loop is shown by…",
          si: "ගලන සටහනක loop එකක් පෙන්වන්නේ…",
          ta: "பாய்வு வரைபடத்தில் மடக்கு காட்டப்படுவது…",
        },
        options: [
          { en: "A double diamond", si: "දොඟේ දෙකකින්", ta: "இரட்டை மாயிரம்" },
          { en: "An arrow going back to an earlier shape", si: "කලින් හැඩයකට ආපහු යන ඊතලයකින්", ta: "முந்தைய வடிவத்துக்குத் திரும்பும் அம்பு" },
          { en: "A bigger rectangle", si: "ලොකු තරාතුරයකින්", ta: "பெரிய செவ்வகம்" },
          { en: "A dashed oval", si: "කඩරෙදි ඕවල් එකකින්", ta: "கோடு ஓவல்" },
        ],
        a: 1,
        why: {
          en: "A backwards arrow from a decision diamond to an earlier step creates the repetition — that is the loop.",
          si: "දොඟේ එකකින් කලින් පියවරකට ආපහු යන ඊතලය පුනරාවර්තනය හදනවා — ඒක loop එක.",
          ta: "மாயிரத்திலிருந்து முந்தைய படிக்குத் திரும்பும் அம்பு மறுக்கத்தை உருவாக்கும் — அதுவே மடக்கு.",
        },
      },
    ],
    playground: `# The pass/fail flowchart, as real Python:\n\nmarks = int(input("Marks: "))\n\nif marks >= 50:\n    print("PASS")\nelse:\n    print("FAIL")\n\n# And the counting flowchart:\n\ncount = 1\nwhile count <= 5:\n    print(count)\n    count = count + 1`,
  },
  {
    id: "algo-exam",
    mod: "m3",
    minutes: 15,
    title: {
      en: "Exam Workshop: tracing & writing",
      si: "විභාග වර්ක්ෂොප්: trace කිරීම සහ ලිවීම",
      ta: "தேர்வு பட்டறை: trace செய்தல் மற்றும் எழுதுதல்",
    },
    intro: {
      en: "Two skills decide your Paper 2 mark: TRACING a loop by hand (the trace table) and WRITING pseudo code or Python for a given task. This workshop drills both with real patterns.",
      si: "Paper 2 ලකුණු තීරණය වෙන්නේ දක්ෂතා දෙකකින්: loop එකක් අතින් trace කිරීම (trace table එක) සහ දීලා තියෙන කාර්යයකට කල්පිත කේත හෝ Python ලිවීම. මේ වර්ක්ෂොප් එකෙන් ඒ දෙකම ඇත්ත රටා වලින් පුහුණු කරනවා.",
      ta: "Paper 2 மதிப்பெண்ணைத் தீர்மானிப்பது இரு திறன்கள்: மடக்கை கையால் trace செய்தல் (trace table) மற்றும் கொடுக்கப்பட்ட பணிக்கு போலி குறியீடு அல்லது Python எழுதுதல். இந்தப் பட்டறை இரண்டையும் உண்மை முறைகளால் பயிற்சி செய்கிறது.",
    },
    sections: [
      {
        h: { en: "Skill 1: the trace table", si: "දක්ෂතාව 1: trace table එක", ta: "திறன் 1: trace table" },
        body: {
          en: "Draw one column per variable, one row per loop turn. Fill it line by line — never guess. This finds the final total and shows exactly how many times the loop ran. Examiners award method marks for a correct table even if the final answer is wrong!",
          si: "විචල්‍යයකට තීරුවක්, loop වටයකට පේළියක් අඳින්න. පේළියෙන් පේළිය පුරවන්න — අනාවැකි කතා කරන්න එපා. මේකෙන් අවසාන එකතුව සහ loop එක රවුම් කීයක් ගියාද කියලා පැහැදිලිව පේනවා. trace table එක හරි නම්, අවසාන උත්තරය වැරදි වුණත් විභාග අපි ක්‍රම ලකුණු දෙනවා!",
          ta: "ஒவ்வொரு மாறிக்கும் ஒரு நெடுவரிசை, ஒவ்வொரு மடக்கு சுற்றுக்கும் ஒரு வரிசை. வரிசைக்கு வரிசை நிரப்புங்கள் — ஊகிக்காதீர்கள். இதனால் இறுதி மொத்தமும் மடக்கு எத்தனை முறை ஓடியதும் தெளிவாகும். trace table சரியாக இருந்தால், இறுதி பதில் தவறாக இருந்தாலும் கூட முறை மதிப்பெண் கிடைக்கும்!",
        },
        code: `total = 0\nfor n in range(1, 5):\n    total = total + n\nprint(total)\n\nTRACE:\nn     | total\n1     | 1\n2     | 3\n3     | 6\n4     | 10  → prints 10`,
        codeLang: "python",
        out: `10`,
      },
      {
        h: { en: "Skill 2: the counting pattern", si: "දක්ෂතාව 2: ගණන් කිරීමේ රටාව", ta: "திறன் 2: எண்ணும் முறை" },
        body: {
          en: "Count how many numbers meet a condition: set counter = 0, check each number inside the loop, counter = counter + 1 when True. This one pattern answers 'count the passing students', 'count the even numbers' and a dozen other paper questions.",
          si: "කොන්දේසියකට ගැලපෙන ඉලක්කම් කීයද කියලා ගණන් කරන්නේ: counter = 0 දාලා, loop එක ඇතුළේ හැම ඉලක්කමක්ම පරීක්ෂා කරලා, True නම් counter = counter + 1. මේ රටාවෙන් 'pass වුණු සිසුන් ගණන', 'even ඉලක්කම් ගණන' වගේ ප්‍රශ්න ගොඩකට උත්තර දෙන්න පුළුවන්.",
          ta: "நிபந்தனைக்குப் பொருந்தும் இலக்கங்கள் எத்தனை என எண்ண: counter = 0, மடக்குக்குள் ஒவ்வொரு இலக்கத்தையும் சோதித்து, True என்றால் counter = counter + 1. இந்த ஒரு முறையே 'pass ஆன மாணவர் எண்ணிக்கை', 'even இலக்கங்கள்' போன்ற பல வினாக்களுக்கு பதில் தரும்.",
        },
        code: `marks = [65, 80, 45, 90, 58]\ncount = 0\n\nfor m in marks:\n    if m >= 50:\n        count = count + 1\n\nprint(count, "students passed")`,
        out: `4 students passed`,
      },
      {
        h: { en: "Skill 3: the largest pattern", si: "දක්ෂතාව 3: විශාලතම රටාව", ta: "திறன் 3: மிகப்பெரியது முறை" },
        body: {
          en: "To find the biggest value: start with the FIRST item as the largest, then compare every other item and replace when bigger. Same trick with < finds the smallest. Watch the init value — starting largest at 0 breaks when all values are negative!",
          si: "විශාලතම අගය හොයන විදිහ: පළමු අයිතමය විශාලතම එක විදිහට ගන්න, ඊට පස්සේ අනෙක් හැම අයිතමයක් සමඟ compare කරලා, වැඩි නම් replace කරන්න. < දාලා කළොත් කුඩාම එක හොයනවා. init අගය ගැන පරිස්සම් වෙන්න — largest = 0 දාලා හැම අගයක්ම ඍණ නම් වැඩ කරන්නේ නෑ!",
          ta: "மிகப்பெரிய மதிப்பைக் கண்டறிய: முதல் உருப்படியை மிகப்பெரியதாக எடுத்து, மற்ற ஒவ்வொன்றையும் ஒப்பிட்டு, பெரிதாக இருந்தால் மாற்றுங்கள். < மூலம் செய்தால் மிகச்சிறியது. init மதிப்பில் கவனம் — largest = 0 என ஆரம்பித்தால் எல்லா மதிப்புகளும் எதிர்மறையாக இருக்கும்போது தவறு!",
        },
        code: `marks = [65, 80, 45, 90, 58]\n\nlargest = marks[0]\nfor m in marks:\n    if m > largest:\n        largest = m\n\nprint("Highest mark:", largest)`,
        out: `Highest mark: 90`,
      },
    ],
    mistakes: [
      {
        bad: "for n in range(1, 5):\n    count = 0\n    count = count + 1",
        good: "count = 0\nfor n in range(1, 5):\n    count = count + 1",
        why: {
          en: "Initializing the counter INSIDE the loop resets it every turn — the answer is always 1. Init goes before the loop.",
          si: "Counter එක loop එක ඇතුළේ initialize කළොත් හැම වටයකදීම ඒක reset වෙනවා — උත්තරය හැමවෙලේම 1 එකයි. Init යන්නේ loop එකට කලින්.",
          ta: "Counter-ஐ மடக்குக்குள் initialize செய்தால் ஒவ்வொரு சுற்றிலும் reset ஆகும் — பதில் எப்போதும் 1. Init மடக்குக்கு முன் வரும்.",
        },
      },
      {
        bad: "largest = 0\nfor m in [-5, -2, -9]:\n    if m > largest: largest = m",
        good: "marks = [-5, -2, -9]\nlargest = marks[0]\nfor m in marks:\n    if m > largest: largest = m",
        why: {
          en: "With all-negative data, largest = 0 never gets replaced and wrongly prints 0. Starting from the first item works for ANY data.",
          si: "හැම අගයක්ම ඍණ නම් largest = 0 එක කවදාවත් replace වෙන්නේ නෑ, වැරදියි 0 ප්‍රින්ට් වෙනවා. පළමු අයිතමයෙන් පටන් ගත්තොත් ඕනෑම දත්ත කට්ටලයකට වැඩ කරනවා.",
          ta: "எல்லா மதிப்புகளும் எதிர்மறையாக இருந்தால் largest = 0 ஒருபோதும் மாறாது, தவறாக 0 அச்சிடும். முதல் உருப்படியிலிருந்து தொடங்கினால் எந்தத் தரவுக்கும் வேலை செய்யும்.",
        },
      },
    ],
    quiz: [
      {
        id: "exam:q1",
        q: {
          en: "total = 0; for n in range(1, 5): total = total + n. Final total?",
          si: "total = 0; for n in range(1, 5): total = total + n. අවසාන total?",
          ta: "total = 0; for n in range(1, 5): total = total + n. இறுதி total?",
        },
        options: [
          { en: "5", si: "5", ta: "5" },
          { en: "10", si: "10", ta: "10" },
          { en: "15", si: "15", ta: "15" },
          { en: "4", si: "4", ta: "4" },
        ],
        a: 1,
        why: {
          en: "1 + 2 + 3 + 4 = 10 (5 excluded by range).",
          si: "1 + 2 + 3 + 4 = 10 (5 එක range එකෙන් අයිති නෑ).",
          ta: "1 + 2 + 3 + 4 = 10 (5 range-இல் சேராது).",
        },
      },
      {
        id: "exam:q2",
        q: {
          en: "Which condition finds EVEN numbers?",
          si: "Even ඉලක්කම් හොයන්නේ මොන කොන්දේසියෙන්ද?",
          ta: "Even இலக்கங்களைக் கண்டறியும் நிபந்தனை எது?",
        },
        options: [
          { en: "n % 2 == 0", si: "n % 2 == 0", ta: "n % 2 == 0" },
          { en: "n % 2 == 1", si: "n % 2 == 1", ta: "n % 2 == 1" },
          { en: "n / 2 == 0", si: "n / 2 == 0", ta: "n / 2 == 0" },
          { en: "n // 2 == 0", si: "n // 2 == 0", ta: "n // 2 == 0" },
        ],
        a: 0,
        why: {
          en: "A number is even when dividing by 2 leaves remainder 0 — that is n % 2 == 0.",
          si: "2න් බෙදූ විට ශේෂය 0 නම් ඒක even එකක් — ඒ කියන්නේ n % 2 == 0.",
          ta: "2 ஆல் வகுத்தபோது எச்சம் 0 என்றால் அது even — அதுவே n % 2 == 0.",
        },
      },
      {
        id: "exam:q3",
        q: {
          en: "Why start largest = marks[0] instead of largest = 0?",
          si: "largest = 0 නෙවෙයි කියලා largest = marks[0] පටන් ගන්නේ ඇයි?",
          ta: "largest = 0 அல்ல, largest = marks[0] என ஆரம்பிப்பது ஏன்?",
        },
        options: [
          { en: "It is faster", si: "ඒක වේගවත්", ta: "அது வேகமானது" },
          { en: "It works even when all values are negative", si: "හැම අගයක්ම ඍණ වුණත් වැඩ කරනවා", ta: "எல்லா மதிப்புகளும் எதிர்மறையாக இருந்தாலும் வேலை செய்யும்" },
          { en: "Python requires it", si: "Python එක ඒක අවශ්‍ය කරනවා", ta: "Python அதைக் கோரும்" },
          { en: "It saves memory", si: "මතකය ඉතුරු කරනවා", ta: "நினைவகம் சேமிக்கும்" },
        ],
        a: 1,
        why: {
          en: "Starting from the first element handles negative numbers correctly — largest = 0 would stay 0 forever.",
          si: "පළමු අයිතමයෙන් පටන් ගත්තොත් ඍණ ඉලක්කම් ද නිවැරදිව හැසිරෙනවා — largest = 0 එක කවදාවත් 0 එකෙන් ම ඉබ්බගෙන යනවා.",
          ta: "முதல் உருப்படியிலிருந்து தொடங்கினால் எதிர்மறை இலக்கங்களும் சரியாக கையாளப்படும் — largest = 0 என்றால் என்றென்றும் 0 ஆகவே இருக்கும்.",
        },
      },
    ],
    playground: `# Exam patterns to practise — change the data!\n\nmarks = [65, 80, 45, 90, 58]\n\n# 1. Count the passes\ncount = 0\nfor m in marks:\n    if m >= 50:\n        count = count + 1\nprint("Passed:", count)\n\n# 2. Find the largest\nlargest = marks[0]\nfor m in marks:\n    if m > largest:\n        largest = m\nprint("Highest:", largest)\n\n# 3. Total with a trace table\ntotal = 0\nfor m in marks:\n    total = total + m\nprint("Total:", total)`,
  },
];
