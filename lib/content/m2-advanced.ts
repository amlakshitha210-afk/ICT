import type { Lesson } from "./types";

export const m2: Lesson[] = [
  {
    id: "lists",
    mod: "m2",
    minutes: 12,
    title: {
      en: "Lists & Tuples",
      si: "ලැයිස්තු සහ ටුපල්",
      ta: "பட்டியல்கள் மற்றும் டூப்பிள்கள்",
    },
    intro: {
      en: "A list stores many values in ONE variable — perfect for marks, names and prices. This lesson covers indexing, slicing and the methods you need for the exam.",
      si: "ලැයිස්තුවකින් අගයන් ගොඩක් එකම විචල්‍යයක තියාගන්න පුළුවන් — ලකුණු, නම්, මිල ගණන් වගේ දේවලට සුපිරියි. මේ පාඩමේ indexing, slicing සහ විභාගයට ඕන ක්‍රම (methods) ඉගෙන ගන්නවා.",
      ta: "ஒரு பட்டியலில் பல மதிப்புகளை ஒரே மாறியில் சேமிக்கலாம் — மதிப்பெண்கள், பெயர்கள், விலைகளுக்கு ஏற்றது. இந்தப் பாடத்தில் indexing, slicing மற்றும் தேர்வுக்குத் தேவையான முறைகளைக் கற்போம்.",
    },
    sections: [
      {
        h: { en: "Indexing — counting from 0", si: "Indexing — 0 එකෙන් ගණන් කිරීම", ta: "Indexing — 0-இலிருந்து எண்ணுதல்" },
        body: {
          en: "List positions start at 0, not 1! marks[0] is the first item and marks[-1] is the last. A slice marks[1:4] gives items 1, 2, 3 — again, the end index is excluded.",
          si: "ලැයිස්තුවක ස්ථාන ගණන් කරන්නේ 1 එකෙන් නෙවෙයි, 0 එකෙන්! marks[0] කියන්නේ පළමු අයිතමය, marks[-1] කියන්නේ අන්තිම අයිතමය. marks[1:4] slice එකෙන් එන්නේ 1, 2, 3 ස්ථාන — මෙතනත් අගට යන index එක අයිති නෑ.",
          ta: "பட்டியலின் இடங்கள் 1-இல் அல்ல, 0-இலிருந்து எண்ணப்படும்! marks[0] முதல் உருப்படி, marks[-1] கடைசி உருப்படி. marks[1:4] slice தருவது 1, 2, 3 இடங்கள் — இங்கும் இறுதி index சேராது.",
        },
        code: `marks = [65, 80, 45, 90, 58]\n\nprint(marks[0])\nprint(marks[2])\nprint(marks[-1])\nprint(marks[1:4])\nprint(len(marks))`,
        out: `65\n45\n90\n[80, 45, 90]\n5`,
      },
      {
        h: { en: "List methods", si: "ලැයිස්තු ක්‍රම", ta: "பட்டியல் முறைகள்" },
        body: {
          en: "append() adds to the end, insert() adds at a position, remove() deletes a value, and len() counts items. sum() and max()/min() do the maths exam questions always ask about.",
          si: "append() එකෙන් අගයක් අගට add වෙනවා, insert() එකෙන් ස්ථානයකට දානවා, remove() එකෙන් අගයක් අයින් වෙනවා, len() එකෙන් අයිතම ගණන කියනවා. sum(), max(), min() එකෙන් විභාග ප්‍රශ්නවල හැමවෙලේම අහන ගණිත වැඩ වෙනවා.",
          ta: "append() இறுதியில் சேர்க்கும், insert() ஒரு இடத்தில் சேர்க்கும், remove() மதிப்பை நீக்கும், len() உருப்படிகளை எண்ணும். sum(), max(), min() — தேர்வு வினாக்களில் எப்போதும் கேட்கும் கணிதத்தைச் செய்கின்றன.",
        },
        code: `marks = [65, 80]\n\nmarks.append(90)\nprint(marks)\n\nmarks.insert(1, 70)\nprint(marks)\n\nmarks.remove(65)\nprint(marks)\n\nprint(sum(marks), max(marks), min(marks))`,
        out: `[65, 80, 90]\n[65, 70, 80, 90]\n[70, 80, 90]\n240 90 70`,
      },
      {
        h: { en: "Tuples — read-only lists", si: "ටුපල් — කියවීමට පමණක් හැකි ලැයිස්තු", ta: "டூப்பிள் — வாசிக்க மட்டும் கூடிய பட்டியல்" },
        body: {
          en: "A tuple uses round brackets and can NEVER be changed after creation — no append, no remove, no item assignment. Exam MCQs love asking the difference: square brackets = changeable list, round brackets = frozen tuple.",
          si: "ටුපල් එකක් යාන්ත්‍රණය වෙන්නේ වට බ්‍රැකට් වලින්, හදලා ඉවර වුණාට පස්සේ කවදාවත් වෙනස් කරන්න බෑ — append බෑ, remove බෑ, අගය වෙනස් කිරීම බෑ. MCQ වල අහන්නේ මේ වෙනසම: square brackets = වෙනස් කළ හැකි ලැයිස්තුවක්, round brackets = කිසිදා වෙනස් නොවන ටුපල් එකක්.",
          ta: "டூப்பிள் வட்ட அடைப்புக் குறிகளால் எழுதப்படும், உருவாக்கிய பிறகு ஒருபோதும் மாற்ற முடியாது — append இல்லை, remove இல்லை, மதிப்பு மாற்றம் இல்லை. MCQ கேட்பது இந்த வேறுபாட்டையே: square brackets = மாற்றக்கூடிய பட்டியல், round brackets = உறைந்த டூப்பிள்.",
        },
        code: `point = (3, 5)\nprint(point[0])\n\npoint[0] = 9   # this line crashes!`,
        out: `3\nTypeError: 'tuple' object does not support item assignment`,
      },
    ],
    mistakes: [
      {
        bad: "marks = [65, 80, 90]\nprint(marks[3])",
        good: "marks = [65, 80, 90]\nprint(marks[2])",
        why: {
          en: "With 3 items the valid indexes are 0, 1 and 2. marks[3] crashes with IndexError.",
          si: "අයිතම 3ක් තියෙනවා නම් වලංගු index 0, 1, 2. marks[3] කිව්වොත් IndexError එකෙන් නවතිනවා.",
          ta: "3 உருப்படிகள் இருந்தால் செல்லுபடியான index 0, 1, 2. marks[3] என்றால் IndexError-இல் நிற்கும்.",
        },
      },
      {
        bad: "names = [\"Kasun\", \"Nimal\"]\nnames.append(\"Sita\", \"Ruwan\")",
        good: 'names = ["Kasun", "Nimal"]\nnames.append("Sita")\nnames.append("Ruwan")',
        why: {
          en: "append() takes exactly ONE argument. To add many, call it once per item or use extend([...]).",
          si: "append() එකට argument එකක් විතරයි යන්නේ. ගොඩක් add කරන්න ඕනේ නම් අයිතමයට එක වරක් බැගින් කෝල් කරන්න නැත්නම් extend([...]) පාවිච්චි කරන්න.",
          ta: "append()-க்கு சரியாக ஒரு argument மட்டுமே. பலவற்றைச் சேர்க்க ஒவ்வொன்றாக அழைக்கவும் அல்லது extend([...]) பயன்படுத்துங்கள்.",
        },
      },
    ],
    quiz: [
      {
        id: "lists:q1",
        q: {
          en: "nums = [10, 20, 30]. What is len(nums)?",
          si: "nums = [10, 20, 30]. len(nums) කියන්නේ මොකක්ද?",
          ta: "nums = [10, 20, 30]. len(nums) என்ன?",
        },
        options: [
          { en: "2", si: "2", ta: "2" },
          { en: "3", si: "3", ta: "3" },
          { en: "30", si: "30", ta: "30" },
          { en: "60", si: "60", ta: "60" },
        ],
        a: 1,
        why: {
          en: "len() counts the items — there are 3 items, not their sum.",
          si: "len() එකෙන් ගණන් කරන්නේ අයිතම ගණන — අයිතම 3යි, එකතුව නෙවෙයි.",
          ta: "len() உருப்படிகளை எண்ணும் — 3 உருப்படிகள், கூட்டுத்தொகை அல்ல.",
        },
      },
      {
        id: "lists:q2",
        q: {
          en: "marks = [65, 80, 45, 90]. What is marks[-1]?",
          si: "marks = [65, 80, 45, 90]. marks[-1] කියන්නේ මොකක්ද?",
          ta: "marks = [65, 80, 45, 90]. marks[-1] என்ன?",
        },
        options: [
          { en: "65", si: "65", ta: "65" },
          { en: "45", si: "45", ta: "45" },
          { en: "90", si: "90", ta: "90" },
          { en: "IndexError", si: "IndexError", ta: "IndexError" },
        ],
        a: 2,
        why: {
          en: "A negative index counts from the end, so marks[-1] is the last item: 90.",
          si: "ඍණ index එකෙන් ගණන් කරන්නේ අග පැත්තෙන් — marks[-1] කියන්නේ අන්තිම අයිතමය: 90.",
          ta: "எதிர்மறை index கடைசியிலிருந்து எண்ணும் — marks[-1] கடைசி உருப்படி: 90.",
        },
      },
      {
        id: "lists:q3",
        q: {
          en: "Which one CANNOT be changed after creation?",
          si: "මේ අතරින් හදලා ඉවර වුණාට පස්සේ වෙනස් කරන්න බැරි එක කුමක්ද?",
          ta: "உருவாக்கிய பிறகு மாற்ற முடியாதது எது?",
        },
        options: [
          { en: "x = [1, 2]", si: "x = [1, 2]", ta: "x = [1, 2]" },
          { en: "y = (1, 2)", si: "y = (1, 2)", ta: "y = (1, 2)" },
          { en: "z = {1, 2}", si: "z = {1, 2}", ta: "z = {1, 2}" },
          { en: "w = \"12\"", si: "w = \"12\"", ta: "w = \"12\"" },
        ],
        a: 1,
        why: {
          en: "Tuples are immutable. Lists and sets can change; hmm, strings cannot be changed either — but the classic exam answer here is the tuple in round brackets.",
          si: "ටුපල් immutable. ලැයිස්තුවලට සහ සෙට් වලට වෙනස් වෙන්න පුළුවන්. (අකුරු තන්තුවකටත් ඇත්තටම අකුරු වෙනස් කරන්න බෑ, ඒත් විභාගේදී ප්‍රසිද්ධ උත්තරය වට බ්‍රැකට් වලින් යන ටුපල් එක.)",
          ta: "டூப்பிள் immutable. பட்டியல்களும் செட்களும் மாறக்கூடியவை. (சரங்களையும் உண்மையில் மாற்ற முடியாது, ஆனால் தேர்வுக்கான பிரபல பதில் வட்ட அடைப்புக் குறியில் உள்ள டூப்பிள்.)",
        },
      },
    ],
    playground: `marks = [65, 80, 45, 90, 58]\n\nprint("All:", marks)\nprint("First:", marks[0])\nprint("Last:", marks[-1])\nprint("Average:", sum(marks) / len(marks))\n\n# Add your own mark:\nmarks.append(100)\nprint("After append:", marks)\n\n# Loop through a list:\nfor m in marks:\n    print("Mark:", m)`,
  },
  {
    id: "dictionaries",
    mod: "m2",
    minutes: 11,
    title: {
      en: "Dictionaries & Sets",
      si: "ශබ්දකෝෂ සහ සෙට්",
      ta: "அகராதிகள் மற்றும் செட்கள்",
    },
    intro: {
      en: "A dictionary stores data as key → value pairs, like a real dictionary maps a word to its meaning. A set is a bag of unique values with no duplicates.",
      si: "ශබ්දකෝෂයකින් දත්ත තැන්පත් වෙන්නේ key → value යුගල විදිහට — ඇත්ත ශබ්දකෝෂයක වචනයකට තේරුම යා කරනවා වගේ. සෙට් එකක් කියන්නේ අනුපිටපත් නැති, අනන්‍ය අගයන් පමණක් තියෙන මළුවක්.",
      ta: "ஒரு அகராதி தரவை key → value ஜோடிகளாகச் சேமிக்கும் — நிஜ அகராதியில் சொல்லுக்குப் பொருள் இணைக்கப்படுவது போல. செட் என்பது நகல்கள் இல்லாத, தனித்தனி மதிப்புகள் மட்டும் உள்ள பை.",
    },
    sections: [
      {
        h: { en: "Keys and values", si: "Keys සහ values", ta: "Keys மற்றும் values" },
        body: {
          en: "Each entry has a key and a value: student[\"name\"]. Adding a new pair is just an assignment; deleting uses del. Use .keys(), .values() and .items() to walk through the data in a loop.",
          si: "සෑම ඇතුළත් කිරීමකටම key එකක් සහ value එකක් තියෙනවා: student[\"name\"]. අලුත් යුගලයක් add කරන්නේ assignment එකකින්; අයින් කරන්න del පාවිච්චි කරනවා. දත්ත පුරා loop කරන්න .keys(), .values(), .items() පාවිච්චි කරන්න.",
          ta: "ஒவ்வொரு பதிவுக்கும் key மற்றும் value உண்டு: student[\"name\"]. புது ஜோடி சேர்ப்பது வெறும் assignment; நீக்க del. தரவின் வழியாக மடக்கில் செல்ல .keys(), .values(), .items() பயன்படுத்துங்கள்.",
        },
        code: `student = {\n    "name": "Kasun",\n    "grade": 13,\n    "marks": 75\n}\n\nprint(student["name"])\n\nstudent["marks"] = 80\nstudent["school"] = "Colombo"\n\nfor key, value in student.items():\n    print(key, "→", value)`,
        out: `Kasun\nname → Kasun\ngrade → 13\nmarks → 80\nschool → Colombo`,
      },
      {
        h: { en: "Safe access with .get()", si: ".get() වලින් ආරක්ෂිතව ලබාගැනීම", ta: ".get() மூலம் பாதுகாப்பாக பெறுதல்" },
        body: {
          en: "Square brackets crash with KeyError if the key does not exist. .get() returns a default value instead — usually None, or whatever you provide. This is a classic paper-2 question.",
          si: "square brackets වලින් අරගෙන යද්දී key එක නැත්නම් KeyError එකෙන් වැඩසටහන නවතිනවා. .get() එකෙන් ඒ වෙනුවට default අගයක් return කරනවා — සාමාන්‍යයෙන් None, නැත්නම් ඔබ දුන්නු අගය. මේක paper-2 වල එන ප්‍රසිද්ධ ප්‍රශ්නයක්.",
          ta: "square brackets மூலம் எடுக்கும்போது key இல்லாதபோது KeyError-இல் நிரல் நிற்கும். .get() அதற்கு பதிலாக default மதிப்பு தரும் — வழக்கமாக None, அல்லது நீங்கள் கொடுத்த மதிப்பு. இது paper-2-இல் வரும் பிரபல வினா.",
        },
        code: `student = {"name": "Kasun"}\n\n# print(student["age"])  # KeyError!\nprint(student.get("age"))\nprint(student.get("age", 0))`,
        out: `None\n0`,
      },
      {
        h: { en: "Sets — no duplicates", si: "සෙට් — අනුපිටපත් නෑ", ta: "செட் — நகல்கள் இல்லை" },
        body: {
          en: "A set written with curly braces keeps only UNIQUE values — duplicates silently disappear. Sets have no order and no indexes; you use them for membership tests like x in my_set.",
          si: "curly braces වලින් ලියන සෙට් එකක තියෙන්නේ අනන්‍ය (unique) අගය විතරයි — අනුපිටපත් නිහඬව අතුරුදහන් වෙනවා. සෙට් වල අනුපිළිවෙලක් නෑ, index නෑ; ඒවා පාවිච්චි කරන්නේ x in my_set වගේ ඇතුළත්කම් පරීක්ෂා වලට.",
          ta: "curly braces மூலம் எழுதும் செட்-இல் இருப்பது தனித்தனி (unique) மதிப்புகள் மட்டுமே — நகல்கள் மௌனமாக மறைகின்றன. செட்டுக்கு வரிசை இல்லை, index இல்லை; அவற்றை x in my_set போன்ற உறுப்புத் தேர்வுகளுக்குப் பயன்படுத்துகிறோம்.",
        },
        code: `nums = {1, 2, 2, 3, 3, 3}\nprint(nums)\n\nprint(2 in nums)\nprint(5 in nums)`,
        out: `{1, 2, 3}\nTrue\nFalse`,
      },
    ],
    mistakes: [
      {
        bad: "d = {\"name\": \"Kasun\"}\nprint(d[\"age\"])",
        good: 'd = {"name": "Kasun"}\nprint(d.get("age", "N/A"))',
        why: {
          en: "Direct bracket access crashes with KeyError when the key is missing. .get() survives with a default value.",
          si: "brackets වලින් කෙලින්ම අරගත්තොත් key එක නැති වුණාම KeyError එකෙන් නවතිනවා. .get() එකෙන් default අගයක් අරගෙන ඉන්න පුළුවන්.",
          ta: "brackets மூலம் நேரடியாக எடுத்தால் key இல்லாதபோது KeyError-இல் நிற்கும். .get() default மதிப்புடன் உயிர் பிழைக்கும்.",
        },
      },
      {
        bad: "d = {[1, 2]: \"list key\"}",
        good: 'd = {(1, 2): "tuple key"}',
        why: {
          en: "Dictionary keys must be unchangeable — a list cannot be a key, a tuple can. This comes up in Paper 1!",
          si: "ශබ්දකෝෂයක key වෙනස් කරන්න බැරි (unchangeable) දෙයක් වෙන්න ඕනේ — ලැයිස්තුවක් key එකක් වෙන්න බෑ, ටුපල් එකක් පුළුවන්. මේක Paper 1 වල එනවා!",
          ta: "அகராதியின் key மாற்ற முடியாததாக இருக்க வேண்டும் — பட்டியலால் key ஆக முடியாது, டூப்பிளால் முடியும். இது Paper 1-இல் வரும்!",
        },
      },
    ],
    quiz: [
      {
        id: "dict:q1",
        q: {
          en: 'd = {"a": 1, "b": 2}. What is d["b"]?',
          si: 'd = {"a": 1, "b": 2}. d["b"] කියන්නේ මොකක්ද?',
          ta: 'd = {"a": 1, "b": 2}. d["b"] என்ன?',
        },
        options: [
          { en: "1", si: "1", ta: "1" },
          { en: "2", si: "2", ta: "2" },
          { en: '"b"', si: '"b"', ta: '"b"' },
          { en: "KeyError", si: "KeyError", ta: "KeyError" },
        ],
        a: 1,
        why: {
          en: "Square brackets look up by KEY, so d[\"b\"] gives the value 2.",
          si: 'square brackets වලින් හොයන්නේ KEY එකෙන් — d["b"] එකෙන් එන්නේ value එක 2.',
          ta: 'square brackets key மூலம் தேடும் — d["b"] தருவது value 2.',
        },
      },
      {
        id: "dict:q2",
        q: {
          en: 'd = {"a": 1}. What does d.get("z", 0) return?',
          si: 'd = {"a": 1}. d.get("z", 0) කියන්නේ return කරන්නේ මොකක්ද?',
          ta: 'd = {"a": 1}. d.get("z", 0) என்ன திருப்பியனுப்பும்?',
        },
        options: [
          { en: "KeyError", si: "KeyError", ta: "KeyError" },
          { en: "None", si: "None", ta: "None" },
          { en: "0", si: "0", ta: "0" },
          { en: '"z"', si: '"z"', ta: '"z"' },
        ],
        a: 2,
        why: {
          en: "The second argument of .get() is the default used when the key is missing — here 0.",
          si: ".get() එකේ දෙවන argument එක කියන්නේ key එක නැති වුණාම දෙන default එක — මෙතන 0.",
          ta: ".get()-இன் இரண்டாவது argument என்பது key இல்லாதபோது தரப்படும் default — இங்கே 0.",
        },
      },
      {
        id: "dict:q3",
        q: {
          en: "s = {1, 2, 2, 3}. What is len(s)?",
          si: "s = {1, 2, 2, 3}. len(s) කියන්නේ මොකක්ද?",
          ta: "s = {1, 2, 2, 3}. len(s) என்ன?",
        },
        options: [
          { en: "1", si: "1", ta: "1" },
          { en: "3", si: "3", ta: "3" },
          { en: "4", si: "4", ta: "4" },
          { en: "8", si: "8", ta: "8" },
        ],
        a: 1,
        why: {
          en: "Sets drop duplicates: {1, 2, 2, 3} becomes {1, 2, 3} — 3 unique values.",
          si: "සෙට් එකෙන් අනුපිටපත් අයින් වෙනවා: {1, 2, 2, 3} → {1, 2, 3} — අනන්‍ය අගය 3ක්.",
          ta: "செட் நகல்களை நீக்கும்: {1, 2, 2, 3} → {1, 2, 3} — 3 தனித்தனி மதிப்புகள்.",
        },
      },
    ],
    playground: `student = {\n    "name": "Kasun",\n    "marks": 75,\n    "grade": 13\n}\n\n# Change and add:\nstudent["marks"] = 82\nstudent["city"] = "Kandy"\n\nfor key, value in student.items():\n    print(key, ":", value)\n\n# Safe access:\nprint("Email:", student.get("email", "not given"))`,
  },
  {
    id: "functions",
    mod: "m2",
    minutes: 12,
    title: {
      en: "Functions — def & return",
      si: "ශ්‍රිත — def සහ return",
      ta: "சார்புகள் — def மற்றும் return",
    },
    intro: {
      en: "A function is a named block of code you can call again and again. Functions keep programs tidy and are heavily tested in Paper 2 — you will often be asked to WRITE one.",
      si: "ශ්‍රිතයක් (function) කියන්නේ නමක් දීලා ආයෙත් ආයෙත් call කරන්න පුළුවන් කේත block එකක්. ශ්‍රිත වැඩසටහන් පිළිවෙලට තියාගන්න උදව් වෙනවා, Paper 2 වලිනුත් ගොඩක් අහනවා — බොහෝ වෙලාවට ඉල්ලන්නේ ඔබ එකක් ලියන්න.",
      ta: "சார்பு (function) என்பது பெயரிடப்பட்ட, மீண்டும் மீண்டும் அழைக்கக்கூடிய குறியீட்டு block. சார்புகள் நிரல்களை ஒழுங்காக வைக்கும், Paper 2-இல் வலுவாகக் கேட்கப்படும் — பெரும்பாலும் நீங்களே ஒன்றை எழுதக் கேட்பார்கள்.",
    },
    sections: [
      {
        h: { en: "Defining and calling", si: "නිර්වචනය කිරීම සහ පිටත් කිරීම", ta: "வரையறுத்தல் மற்றும் அழைத்தல்" },
        body: {
          en: "def creates the function; the call runs it. The values you pass in the call are arguments; the names inside the brackets are parameters. Defining a function does NOT run it — you must call it by name.",
          si: "def එකෙන් ශ්‍රිතය හදනවා; call කළාම ඒක දුවනවා. call කරද්දී යවන අගය arguments; ශ්‍රිතයේ brackets ඇතුළේ තියෙන නම් parameters. ශ්‍රිතයක් හදලා ඉවර වුණාට ඒක දුවන්නේ නෑ — නමින් call කරන්න ඕනේ.",
          ta: "def சார்பை உருவாக்கும்; அழைத்தால் அது இயங்கும். அழைக்கும்போது அனுப்பும் மதிப்புகள் arguments; சார்பின் அடைப்புக் குறிகளுக்குள் உள்ள பெயர்கள் parameters. சார்பை வரையறுத்தது அதை இயக்காது — பெயரால் அழைக்க வேண்டும்.",
        },
        code: `def greet(name):\n    print("Hello", name)\n\ngreet("Kasun")\ngreet("Sita")\n\ndef add(a, b):\n    return a + b\n\nresult = add(3, 4)\nprint(result)\nprint(add(10, 20))`,
        out: `Hello Kasun\nHello Sita\n7\n30`,
      },
      {
        h: { en: "return — sending a value back", si: "return — අගයක් ආපසු යැවීම", ta: "return — மதிப்பைத் திருப்பி அனுப்புதல்" },
        body: {
          en: "print() just SHOWS a value; return HANDS the value back to whoever called the function, so it can be stored and reused. A function with no return gives back None — another classic MCQ.",
          si: "print() කරන්නේ අගය පෙන්නන එක විතරයි; return එකෙන් අගය ශ්‍රිතය call කරපු තැනට ආපසු යවනවා — ඒ අගය store කරලා ආයෙත් පාවිච්චි කරන්න පුළුවන්. return නැති ශ්‍රිතයක් return කරන්නේ None — MCQ වල තවත් ප්‍රසිද්ධ ප්‍රශ්නයක්.",
          ta: "print() மதிப்பைக் காட்டுவது மட்டுமே; return மதிப்பை சார்பை அழைத்த இடத்திற்குத் திருப்பி அனுப்பும் — அதைச் சேமித்து மீண்டும் பயன்படுத்தலாம். return இல்லாத சார்பு None திருப்பியனுப்பும் — MCQ-இல் இன்னொரு பிரபல வினா.",
        },
        code: `def double_print(n):\n    print(n * 2)      # only shows\n\ndef double_return(n):\n    return n * 2      # hands back\n\nx = double_return(5)\nprint(x * 10)         # can reuse x!\n\nprint(double_print(5) * 10)  # None * 10 crashes`,
        out: `10\n100\n10\nTypeError: unsupported operand type(s) for *: 'NoneType' and 'int'`,
      },
      {
        h: { en: "Default parameters", si: "Default parameters", ta: "Default parameters" },
        body: {
          en: "Give a parameter a default value and the caller can skip it. Handy defaults keep your exam code short.",
          si: "parameter එකකට default අගයක් දුන්නොත් call කරන කෙනාට ඒක යවන්න අවශ්‍ය නෑ. විභාගේදී කේතය කෙටි කරගන්න මේක ප්‍රයෝජනවත්.",
          ta: "parameter ஒன்றுக்கு default மதிப்பு கொடுத்தால் அழைப்பவர் அதைத் தவிர்க்கலாம். தேர்வில் குறியீட்டைக் குறைக்க இது பயனுள்ளது.",
        },
        code: `def power(base, exp=2):\n    return base ** exp\n\nprint(power(5))\nprint(power(5, 3))`,
        out: `25\n125`,
      },
    ],
    mistakes: [
      {
        bad: "print(greet)\ngreet = def name():",
        good: "def greet(name):\n    print(\"Hello\", name)\n\ngreet(\"Kasun\")",
        why: {
          en: "The syntax is def name(parameters): — def comes first, then the name, then brackets, then a colon. Calling before defining also crashes with NameError.",
          si: "හරි විදිහ: def නම(parameters): — def මුලින්, පස්සේ නම, brackets, අගට colon. හදන්න කලින් call කළොත්ත් NameError එකෙන් නවතිනවා.",
          ta: "சரியான முறை: def பெயர்(parameters): — def முதல், பிறகு பெயர், அடைப்புக் குறிகள், இறுதியில் colon. வரையறுப்பதற்கு முன் அழைத்தால் NameError வரும்.",
        },
      },
      {
        bad: "def total(nums):\n    for n in nums:\n        print(n)\n\nresult = total([1, 2, 3])\nprint(result + 1)",
        good: "def total(nums):\n    t = 0\n    for n in nums:\n        t = t + n\n    return t\n\nresult = total([1, 2, 3])\nprint(result + 1)",
        why: {
          en: "The first version prints inside the loop but returns None, so result + 1 crashes. To use the value outside, the function must RETURN it.",
          si: "පළමු ක්‍රමයේ loop එක ඇතුළේ print වුණත් return වෙන්නේ None — ඒ නිසා result + 1 නවතිනවා. අගය පිටත පාවිච්චි කරන්න නම් ශ්‍රිතය ඒක return කරන්න ඕනේ.",
          ta: "முதல் முறையில் மடக்குக்குள் print ஆனால் return ஆவது None — எனவே result + 1 நிற்கும். மதிப்பை வெளியே பயன்படுத்த சார்பு அதை return செய்ய வேண்டும்.",
        },
      },
    ],
    quiz: [
      {
        id: "func:q1",
        q: {
          en: "def f(x): return x * 2  —  what is f(3) + f(4)?",
          si: "def f(x): return x * 2 — f(3) + f(4) කියන්නේ මොකක්ද?",
          ta: "def f(x): return x * 2 — f(3) + f(4) என்ன?",
        },
        options: [
          { en: "12", si: "12", ta: "12" },
          { en: "14", si: "14", ta: "14" },
          { en: "34", si: "34", ta: "34" },
          { en: "None", si: "None", ta: "None" },
        ],
        a: 1,
        why: {
          en: "f(3) is 6 and f(4) is 8, so 6 + 8 = 14.",
          si: "f(3) = 6, f(4) = 8 — ඒ නිසා 6 + 8 = 14.",
          ta: "f(3) = 6, f(4) = 8 — எனவே 6 + 8 = 14.",
        },
      },
      {
        id: "func:q2",
        q: {
          en: "What does a function without a return statement give back?",
          si: "return ප්‍රකාශයක් නැති ශ්‍රිතයක් ආපසු දෙන්නේ මොකක්ද?",
          ta: "return அறிவுறுத்தல் இல்லாத சார்பு திருப்பியனுப்புவது என்ன?",
        },
        options: [
          { en: "0", si: "0", ta: "0" },
          { en: "False", si: "False", ta: "False" },
          { en: "None", si: "None", ta: "None" },
          { en: "Empty string", si: "හිස් අකුරු තන්තුවක්", ta: "வெறும் சரம்" },
        ],
        a: 2,
        why: {
          en: "No return means the function returns None automatically.",
          si: "return නැත්නම් ශ්‍රිතය ස්වයංක්‍රීයව None return කරනවා.",
          ta: "return இல்லாதபோது சார்பு தானாகவே None திருப்பியனுப்பும்.",
        },
      },
      {
        id: "func:q3",
        q: {
          en: "In def area(w, h): — what are w and h called?",
          si: "def area(w, h): — w සහ h කියන්නේ මොනවටද?",
          ta: "def area(w, h): — w மற்றும் h என்றழைக்கப்படுவது என்ன?",
        },
        options: [
          { en: "Arguments", si: "Arguments", ta: "Arguments" },
          { en: "Parameters", si: "Parameters", ta: "Parameters" },
          { en: "Variables", si: "විචල්‍ය", ta: "மாறிகள்" },
          { en: "Keys", si: "Keys", ta: "Keys" },
        ],
        a: 1,
        why: {
          en: "Names in the definition are parameters; the actual values passed when calling are arguments.",
          si: "def කිරීමේ තියෙන නම් parameters; call කරද්දී යවන ඇත්ත අගයන් arguments.",
          ta: "வரையறையில் உள்ள பெயர்கள் parameters; அழைக்கும்போது அனுப்பும் உண்மை மதிப்புகள் arguments.",
        },
      },
    ],
    playground: `def area(w, h):\n    return w * h\n\ndef is_pass(marks):\n    return marks >= 50\n\nprint("Area:", area(5, 3))\nprint("Pass?", is_pass(65))\nprint("Pass?", is_pass(35))\n\n# Write your own function here:\ndef cube(n):\n    return n ** 3\n\nprint(cube(3))`,
  },
  {
    id: "oop",
    mod: "m2",
    minutes: 14,
    title: {
      en: "Classes & Objects (OOP)",
      si: "පන්ති සහ වස්තු (OOP)",
      ta: "வகுப்புகள் மற்றும் பொருள்கள் (OOP)",
    },
    intro: {
      en: "A class is a blueprint; an object is a real thing built from it. This Grade 13 topic looks scary but is just variables and functions glued to an object using the word self.",
      si: "පන්තියක් (class) කියන්නේ බ්ලූප්‍රින්ට් එකක්; වස්තුවක් (object) කියන්නේ ඒකෙන් හදපු ඇත්ත දෙයක්. Grade 13 මේ මාතෘකාව බිය ගන්නක් වගේ පේන්නේ, ඒත් ඇත්තටම විචල්‍ය සහ ශ්‍රිත වස්තුවකට self කියන වචනයෙන් බඳින එක විතරයි.",
      ta: "வகுப்பு (class) என்பது ஒரு வரைபடம்; பொருள் (object) என்பது அதிலிருந்து உருவாக்கப்பட்ட உண்மையான பொருள். Grade 13 இந்தத் தலைப்பு பயமுறுத்துவது போல தெரிந்தாலும், உண்மையில் மாறிகளும் சார்புகளும் self என்ற சொல்லால் பொருளுடன் இணைப்பது மட்டுமே.",
    },
    sections: [
      {
        h: { en: "The class blueprint", si: "පන්තිය කියන බ්ලූප්‍රින්ට් එක", ta: "வகுப்பு என்ற வரைபடம்" },
        body: {
          en: "__init__ runs automatically when you create an object — it sets up the starting attributes. self means THIS object: writing self.name stores the value inside that particular object, not somewhere global.",
          si: "ඔබ object එකක් හදද්දී __init__ එක ස්වයංක්‍රීයව run වෙනවා — ආරම්භක attributes සකසන්නේ ඒකෙන්. self කියන්නේ මේ object එක ම: self.name ලිව්වම අගය තැන්පත් වෙන්නේ ඒ දත්තයටම ඇතුළේ, ගෝලීය තැනක නෙවෙයි.",
          ta: "நீங்கள் object உருவாக்கும்போது __init__ தானாகவே இயங்கும் — தொடக்க attributes அமைக்கிறது. self என்பது இந்த object: self.name எழுதினால் மதிப்பு அந்தக் குறிப்பிட்ட பொருளுக்குள்ளேயே சேமிக்கப்படும், உலகளாவிய இடத்தில் அல்ல.",
        },
        code: `class Student:\n    def __init__(self, name, marks):\n        self.name = name\n        self.marks = marks\n\n    def show(self):\n        print(self.name, "-", self.marks)\n\ns1 = Student("Kasun", 75)\ns2 = Student("Sita", 82)\n\ns1.show()\ns2.show()\nprint(s1.name)`,
        out: `Kasun - 75\nSita - 82\nKasun`,
      },
      {
        h: { en: "Adding methods", si: "Methods එකතු කිරීම", ta: "Methods சேர்த்தல்" },
        body: {
          en: "A method is a function written inside a class — it always takes self as the first parameter, and every method call like s1.show() secretly passes the object itself in. You can also change attributes: s1.marks = 90.",
          si: "Method එකක් කියන්නේ පන්තියක් ඇතුළේ ලියන ශ්‍රිතයක් — ඒකට හැමවෙලේම පළමු parameter එක විදිහට self යනවා, s1.show() වගේ call එකකදී object එක ම රහසින් යවනවා. attributes වෙනස් කරන්නත් පුළුවන්: s1.marks = 90.",
          ta: "Method என்பது வகுப்புக்குள் எழுதப்படும் சார்பு — அதற்கு எப்போதும் முதல் parameter ஆக self வரும், s1.show() போன்ற அழைப்பில் object ரகசியமாக அனுப்பப்படும். attributes மாற்றவும் முடியும்: s1.marks = 90.",
        },
        code: `class Student:\n    def __init__(self, name, marks):\n        self.name = name\n        self.marks = marks\n\n    def bonus(self, extra):\n        self.marks = self.marks + extra\n\n    def show(self):\n        print(self.name, "-", self.marks)\n\ns = Student("Ruwan", 60)\ns.bonus(10)\ns.show()`,
        out: `Ruwan - 70`,
      },
    ],
    mistakes: [
      {
        bad: "class Student:\n    def __init__(name, marks):\n        name = name",
        good: "class Student:\n    def __init__(self, name, marks):\n        self.name = name",
        why: {
          en: "__init__ must take self as the first parameter, and attributes must be saved as self.name — otherwise nothing is stored on the object.",
          si: "__init__ එකට පළමු parameter එක self වෙන්න ඕනේ, attributes තියෙන්නෙත් self.name විදිහට — නැත්නම් object එකට කිසිම දෙයක් තැන්පත් වෙන්නේ නෑ.",
          ta: "__init__-க்கு முதல் parameter self ஆக இருக்க வேண்டும், attributes self.name ஆக சேமிக்க வேண்டும் — இல்லையென்றால் object-இல் எதுவும் சேமிக்காது.",
        },
      },
      {
        bad: "def show(self):\n    print(name)",
        good: "def show(self):\n    print(self.name)",
        why: {
          en: "Inside a method you must read attributes through self. Bare name looks for a global variable and crashes with NameError.",
          si: "Method එකක් ඇතුළේ attributes කියවන්නෙත් self එකෙන් විතරයි. තනි name කිව්වොත් global විචල්‍යයක් හොයනවා, NameError එකෙන් නවතිනවා.",
          ta: "Method-க்குள் attributes-ஐ self மூலமே வாசிக்க வேண்டும். தனியாக name எழுதினால் global மாறியைத் தேடி NameError வரும்.",
        },
      },
    ],
    quiz: [
      {
        id: "oop:q1",
        q: {
          en: "When does __init__ run?",
          si: "__init__ එක run වෙන්නේ කවදාද?",
          ta: "__init__ எப்போது இயங்கும்?",
        },
        options: [
          { en: "When the class is defined", si: "පන්තිය define කරද්දී", ta: "வகுப்பு வரையறுக்கப்படும்போது" },
          { en: "When an object is created", si: "object එකක් හදද්දී", ta: "object உருவாக்கப்படும்போது" },
          { en: "When the program ends", si: "වැඩසටහන අවසන් වෙද්දී", ta: "நிரல் முடியும்போது" },
          { en: "Never, you call it manually", si: "කවදාවත් නෑ, අතින් call කරන්න ඕනේ", ta: "ஒருபோதும் இல்லை, கையால் அழைக்க வேண்டும்" },
        ],
        a: 1,
        why: {
          en: "__init__ is the constructor — it runs automatically the moment an object is created.",
          si: "__init__ කියන්නේ constructor එක — object එකක් හදන ක්ෂණයේ ස්වයංක්‍රීයව run වෙනවා.",
          ta: "__init__ என்பது constructor — object உருவாக்கப்படும் கணமே தானாகவே இயங்கும்.",
        },
      },
      {
        id: "oop:q2",
        q: {
          en: 'class Dog: ... How do you create a Dog object called d?',
          si: 'class Dog: ... Dog object එකක් d නමින් හදන්නේ කොහොමද?',
          ta: 'class Dog: ... d என்ற Dog object உருவாக்குவது எப்படி?',
        },
        options: [
          { en: "d = Dog", si: "d = Dog", ta: "d = Dog" },
          { en: "d = Dog()", si: "d = Dog()", ta: "d = Dog()" },
          { en: "def d = Dog", si: "def d = Dog", ta: "def d = Dog" },
          { en: "new d = Dog", si: "new d = Dog", ta: "new d = Dog" },
        ],
        a: 1,
        why: {
          en: "Class name followed by brackets creates the object: d = Dog(). The new keyword belongs to Java, not Python!",
          si: "පන්තියේ නමට brackets දාලා object එක හදනවා: d = Dog(). new keyword එක Java එකේ එකක්, Python එකේ නෑ!",
          ta: "வகுப்பின் பெயருக்குப் பின் அடைப்புக் குறிகள் போட்டால் object உருவாகும்: d = Dog(). new keyword Java-க்கு சொந்தம், Python-இல் இல்லை!",
        },
      },
      {
        id: "oop:q3",
        q: {
          en: "What is self in a method?",
          si: "Method එකක self කියන්නේ මොකක්ද?",
          ta: "Method-இல் self என்பது என்ன?",
        },
        options: [
          { en: "The class name", si: "පන්තියේ නම", ta: "வகுப்பின் பெயர்" },
          { en: "The object itself", si: "ඒ වස්තුව ම", ta: "அந்தப் பொருள் அதுவே" },
          { en: "A Python keyword like def", si: "def වගේ Python keyword එකක්", ta: "def போன்ற Python keyword" },
          { en: "A global variable", si: "Global විචල්‍යයක්", ta: "Global மாறி" },
        ],
        a: 1,
        why: {
          en: "self refers to the object the method was called on — it lets the method read and change that object's attributes.",
          si: "self කියන්නේ method එක call කරපු object එක — ඒකෙන් method එකට ඒ වස්තුවේ attributes කියවලා වෙනස් කරන්න පුළුවන්.",
          ta: "self என்பது method அழைக்கப்பட்ட பொருள் — அதன் மூலம் method அந்தப் பொருளின் attributes-ஐ வாசித்து மாற்ற முடியும்.",
        },
      },
    ],
    playground: `class Student:\n    def __init__(self, name, marks):\n        self.name = name\n        self.marks = marks\n\n    def show(self):\n        print(self.name, "-", self.marks)\n\n    def is_pass(self):\n        return self.marks >= 50\n\ns1 = Student("Kasun", 75)\ns2 = Student("Ruwan", 45)\n\ns1.show()\nprint("Kasun passed:", s1.is_pass())\n\ns2.show()\nprint("Ruwan passed:", s2.is_pass())\n\n# Add a method called promote() that adds 1 to grade!`,
  },
];
