import type { Lesson } from "./types";

export const m1: Lesson[] = [
  {
    id: "variables",
    mod: "m1",
    minutes: 10,
    title: {
      en: "Variables & Data Types",
      si: "විචල්‍ය සහ දත්ත වර්ග",
      ta: "மாறிகள் மற்றும் தரவு வகைகள்",
    },
    intro: {
      en: "A variable is a named box in the computer's memory where we keep one piece of data. In this lesson you will create your first variables, learn the four basic data types, and convert between them.",
      si: "විචල්‍යයක් කියන්නේ පරිගණකයේ මතකයේ නම් කළ කූඩයක් — අපි දත්ත කැබැල්ලක් තැන්පත් කරන්නේ ඒ ඇතුළේ. මේ පාඩමේදී ඔබේ පළමු විචල්‍ය හදාගෙන, මූලික දත්ත වර්ග හතර ඉගෙන ගෙන, ඒවා අතර හැරවීමත් ඉගෙන ගන්නවා.",
      ta: "மாறி என்பது கணினியின் நினைவகத்தில் பெயரிடப்பட்ட ஒரு பெட்டி — தரவுத் துண்டை அதில் சேமிக்கிறோம். இந்தப் பாடத்தில் உங்கள் முதல் மாறிகளை உருவாக்கி, நான்கு அடிப்படைத் தரவு வகைகளைக் கற்று, அவற்றை மாற்றுவதும் கற்பீர்கள்.",
    },
    sections: [
      {
        h: { en: "Creating a variable", si: "විචල්‍යයක් හදන විදිහ", ta: "மாறியை உருவாக்குவது" },
        body: {
          en: "In Python you create a variable just by giving it a name and a value with the = sign. No type declaration needed — Python figures out the type automatically. Names must start with a letter or underscore, can contain letters, digits and underscores, and are case sensitive: age and Age are two different variables.",
          si: "Python වලදී විචල්‍යයක් හදන්නේ නමක් දීලා = ලකුණෙන් අගයක් දීමෙන් විතරයි. type එකක් දාන්න අවශ්‍ය නෑ — Python type එක විස්තර නොකියාම හඳුනාගන්නවා. නම පටන් ගන්නේ අකුරකින් හෝ _ වලින් විතරයි වෙන්න ඕනේ; අකුරු, ඉලක්කම්, _ අඩංගු වෙන්න පුළුවන්; අකුරු වල විශාලත්වයට වෙනස් — age සහ Age කියන්නේ වෙනස් විචල්‍ය දෙකක්.",
          ta: "Python-இல் ஒரு மாறியை உருவாக்க, ஒரு பெயர் கொடுத்து = குறியால் மதிப்பு கொடுக்கிறோம். வகையை அறிவிக்கத் தேவையில்லை — Python தானாகவே வகையைக் கண்டுபிடிக்கும். பெயர் எழுத்து அல்லது _ இல் தொடங்க வேண்டும்; எழுத்துகள், இலக்கங்கள், _ ஆகியவை இருக்கலாம்; பெரிய/சிறிய எழுத்து வேறுபடும் — age மற்றும் Age இரண்டு வேறு மாறிகள்.",
        },
        code: `age = 17\nname = "Kasun"\nprice = 125.50\nis_pass = True\n\nprint(age)\nprint(name)\nprint(price)\nprint(is_pass)`,
        out: `17\nKasun\n125.5\nTrue`,
      },
      {
        h: { en: "The four basic data types", si: "මූලික දත්ත වර්ග හතර", ta: "நான்கு அடிப்படைத் தரவு வகைகள்" },
        body: {
          en: "int is a whole number, float is a number with a decimal point, str is text written inside quotes, and bool is True or False. The type() function tells you the type of any value — this is a favourite exam question!",
          si: "int කියන්නේ නිඛිලයක් (ශුන්‍ය දශම නැති සංඛ්‍යාවක්), float කියන්නේ දශම ලකුණක් තියෙන සංඛ්‍යාවක්, str කියන්නේ උද්ධෘත චිහ්න ඇතුළේ ලියන අකුරු තන්තුවක්, bool කියන්නේ True හෝ False. type() ශ්‍රිතයෙන් ඕනෑම අගයක වර්ගය බලන්න පුළුවන් — විභාගවල අසන ප්‍රසිද්ධ ප්‍රශ්නයක් මේක!",
          ta: "int என்பது முழு எண், float என்பது தசமப் புள்ளி உள்ள எண், str என்பது மேற்கோள் குறிகளுக்குள் எழுதப்படும் சரம் (உரை), bool என்பது True அல்லது False. type() சார்பு எந்த மதிப்பின் வகையையும் கூறும் — இது தேர்வில் கேட்கப்படும் பிரபல வினா!",
        },
        code: `print(type(17))\nprint(type(125.50))\nprint(type("Kasun"))\nprint(type(True))`,
        out: `<class 'int'>\n<class 'float'>\n<class 'str'>\n<class 'bool'>`,
      },
      {
        h: { en: "Casting — converting types", si: "කාස්ටිං — වර්ග හැරවීම", ta: "வகை மாற்றம் (Casting)" },
        body: {
          en: "Sometimes a number arrives as text — for example from input(). Convert it with int(), float() or str(). But you can only cast text that really looks like a number: int(\"hello\") crashes with a ValueError.",
          si: "සමහර වෙලාවට සංඛ්‍යාවක් එන්නේ අකුරු තන්තුවක් විදිහට — input() එකෙන් ආවා වගේ. ඒක int(), float() හෝ str() වලින් හරවන්න පුළුවන්. ඒත් හරවන්න පුළුවන් වෙන්නේ ඇත්තටම සංඛ්‍යාවක් වගේ පේන අකුරු වලට විතරයි: int(\"hello\") කිව්වොත් ValueError එකක් එනවා.",
          ta: "சில சமயம் ஒரு எண் உரையாக வரும் — input()-இலிருந்து வருவது போல. அதை int(), float() அல்லது str() மூலம் மாற்றலாம். ஆனால் உண்மையில் எண்ணாகத் தெரியும் உரையை மட்டுமே மாற்ற முடியும்: int(\"hello\") என்றால் ValueError வரும்.",
        },
        code: `text = "25"\nnumber = int(text)\nprint(number + 5)\n\nprint(str(99) + "!")\nprint(float(10))`,
        out: `30\n99!\n10.0`,
      },
    ],
    mistakes: [
      {
        bad: "1age = 17",
        good: "age1 = 17",
        why: {
          en: "A variable name can never start with a digit — Python throws a SyntaxError before the program even runs.",
          si: "විචල්‍ය නමක් කවදාවත් ඉලක්කමකින් පටන් ගන්න බෑ — වැඩසටහන run කරන්නත් කලින් Python SyntaxError එකක් දෙනවා.",
          ta: "ஒரு மாறியின் பெயர் எப்போதும் இலக்கத்தில் தொடங்கக் கூடாது — நிரல் இயங்குவதற்கே முன்பே Python SyntaxError தரும்.",
        },
      },
      {
        bad: 'age = "17" + 1',
        good: 'age = int("17") + 1',
        why: {
          en: "You cannot add a str and an int together. Python crashes with TypeError. Cast the text to a number first.",
          si: "str එකකුත් int එකකුත් එකතු කරන්න බෑ. Python TypeError එකක් දීලා නවතිනවා. මුලින්ම අකුරු තන්තුව සංඛ්‍යාවකට හරවන්න.",
          ta: "ஒரு str-ஐயும் int-ஐயும் கூட்ட முடியாது. Python TypeError தந்து நிற்கும். முதலில் உரையை எண்ணாக மாற்றுங்கள்.",
        },
      },
      {
        bad: 'message = "Hello',
        good: 'message = "Hello"',
        why: {
          en: "Every opening quote needs a closing quote. An unmatched quote gives a SyntaxError — a classic MCQ trap.",
          si: "ඇරඹෙන හැම උද්ධෘත චිහ්නයකට අයින් වෙන එකක් ඕනේ. හරියට හමාර නොවූ උද්ධෘත චිහ්නයකින් SyntaxError එකක් එනවා — MCQ ප්‍රශ්නවල ප්‍රසිද්ධ උගුලක්.",
          ta: "திறக்கும் ஒவ்வொரு மேற்கோள் குறிக்கும் மூடும் குறி தேவை. இணைக்கப்படாத மேற்கோள் SyntaxError தரும் — பல தெரிவு வினாக்களில் பிரபல பொறி.",
        },
      },
    ],
    quiz: [
      {
        id: "variables:q1",
        q: { en: "Which of these is a VALID variable name?", si: "මේවායින් වලංගු විචල්‍ය නම කුමක්ද?", ta: "இவற்றில் சரியான மாறி பெயர் எது?" },
        options: [
          { en: "2marks", si: "2marks", ta: "2marks" },
          { en: "student_name", si: "student_name", ta: "student_name" },
          { en: "my-name", si: "my-name", ta: "my-name" },
          { en: "class", si: "class", ta: "class" },
        ],
        a: 1,
        why: {
          en: "student_name starts with a letter and uses only letters and underscores. 2marks starts with a digit, my-name has a hyphen, and class is a reserved Python keyword.",
          si: "student_name පටන් ගන්නේ අකුරකින්, ඇතුළත් වෙන්නෙත් අකුරු සහ _ විතරයි. 2marks ඉලක්කමකින් පටන් ගන්නවා, my-name වල සුළු කොටු ලකුණක් තියෙනවා, class කියන්නේ Python වෙන් කර තබාගත් (reserved) වචනයක්.",
          ta: "student_name எழுத்தில் தொடங்கி எழுத்துகளும் _ மட்டுமே கொண்டது. 2marks இலக்கத்தில் தொடங்குகிறது, my-name-இல் குறை குறி உள்ளது, class என்பது Python-இன் ஒதுக்கப்பட்ட சொல்.",
        },
      },
      {
        id: "variables:q2",
        q: { en: 'What does type(3.14) return?', si: "type(3.14) කියන්නේ මොකක්ද return කරන්නේ?", ta: "type(3.14) என்பது என்ன திருப்பியனுப்பும்?" },
        options: [
          { en: "<class 'int'>", si: "<class 'int'>", ta: "<class 'int'>" },
          { en: "<class 'float'>", si: "<class 'float'>", ta: "<class 'float'>" },
          { en: "<class 'str'>", si: "<class 'str'>", ta: "<class 'str'>" },
          { en: "<class 'bool'>", si: "<class 'bool'>", ta: "<class 'bool'>" },
        ],
        a: 1,
        why: {
          en: "3.14 has a decimal point, so it is a float. Any value with a decimal point is float, even 10.0.",
          si: "3.14 වල දශම ලකුණක් තියෙන නිසා ඒක float එකක්. දශම ලකුණක් තියෙන ඕනෑම අගයක් float — 10.0 වගේ ඒවාත් float ම.",
          ta: "3.14-இல் தசமப் புள்ளி உள்ளது, எனவே அது float. தசமப் புள்ளி உள்ள எந்த மதிப்பும் float, 10.0 கூட.",
        },
      },
      {
        id: "variables:q3",
        q: { en: 'What is the output of  int("5") + 2 ?', si: 'int("5") + 2 ඒකේ ප්‍රතිදානය මොකක්ද?', ta: 'int("5") + 2 இதன் வெளியீடு என்ன?' },
        options: [
          { en: "52", si: "52", ta: "52" },
          { en: "7", si: "7", ta: "7" },
          { en: "TypeError", si: "TypeError", ta: "TypeError" },
          { en: '"5" + 2', si: '"5" + 2', ta: '"5" + 2' },
        ],
        a: 1,
        why: {
          en: 'int("5") converts the text "5" into the number 5, so 5 + 2 = 7.',
          si: 'int("5") කියන්නේ අකුරු "5" සංඛ්‍යා 5 ට හැරවීමයි — ඒ නිසා 5 + 2 = 7.',
          ta: 'int("5") என்பது "5" உரையை 5 எண்ணாக மாற்றுவது — எனவே 5 + 2 = 7.',
        },
      },
    ],
    playground: `# Make your own variables here!\nname = "your name here"\nage = 17\n\nprint("Hello", name)\nprint("Next year you will be", age + 1)\n\n# What type are they?\nprint(type(name), type(age))`,
  },
  {
    id: "io-operators",
    mod: "m1",
    minutes: 12,
    title: {
      en: "Input, Output & Operators",
      si: "ආදාන, ප්‍රතිදාන සහ මෙහෙයුම්",
      ta: "உள்ளீடு, வெளியீடு மற்றும் செயலிகள்",
    },
    intro: {
      en: "Programs talk to the user with input() and print(), and do maths with operators. This lesson covers them both — plus f-strings, the modern way to mix text and variables.",
      si: "වැඩසටහන් පරිශීලකයා එක්ක කතා කරන්නේ input() සහ print() වලින්, ගණිත වැඩ කරන්නේ මෙහෙයුම් (operators) වලින්. මේ පාඩමේදී ඒ දෙකම ඉගෙන ගන්නවා — අකුරු සහ විචල්‍ය එකට කලවම් කරන f-string ක්‍රමයත් එක්ක.",
      ta: "நிரல்கள் பயனருடன் input() மற்றும் print() மூலம் பேசுகின்றன, கணிதத்திற்கு செயலிகளைப் (operators) பயன்படுத்துகின்றன. இந்தப் பாடத்தில் இரண்டையும் கற்போம் — உரையும் மாறிகளும் கலக்கும் f-string முறையும் ஒன்றாக.",
    },
    sections: [
      {
        h: { en: "print() and input()", si: "print() සහ input()", ta: "print() மற்றும் input()" },
        body: {
          en: "print() shows values on the screen. input() shows a prompt, waits for the user to type, and ALWAYS returns what they typed as a str — even if they typed digits. That is why we cast with int() or float() before doing maths.",
          si: "print() අගයන් screen එකේ පෙන්නනවා. input() පුකාසුකමක් පෙන්නලා, පරිශීලකයා type කරනකං ඉන්න අවසර ඉල්ලලා, ඒ ලියපු දේ str විදිහට විතරයි හැමවෙලේම return කරන්නේ — ඉලක්කම් ලිව්වත්. ඒ නිසා ගණිත කිරීමට කලින් int() හෝ float() වලින් හරවන්න ඕනේ.",
          ta: "print() மதிப்புகளைத் திரையில் காட்டும். input() ஒரு அறிவுறுத்தலைக் காட்டி, பயனர் தட்டச்சு செய்யும் வரை காத்திருந்து, எழுதியதை எப்போதும் str ஆகவே திருப்பியனுப்பும் — இலக்கங்கள் தட்டச்சு செய்தாலும். எனவே கணக்கிடுவதற்கு முன் int() அல்லது float() மூலம் மாற்ற வேண்டும்.",
        },
        code: `name = input("Your name: ")\nage = int(input("Your age: "))\n\nprint("Hello", name)\nprint("Next year:", age + 1)\n\n# f-strings: text and variables mixed easily\nprint(f"{name} will be {age + 1} next year")`,
        out: `Hello Kasun\nNext year: 18\nKasun will be 18 next year`,
      },
      {
        h: { en: "Arithmetic operators", si: "ගණිත මෙහෙයුම්", ta: "கணிதச் செயலிகள்" },
        body: {
          en: "You know + - * already. The tricky three are: / real division (always gives a float), // floor division (cuts off the decimal part), and % modulus (the remainder). ** raises to a power. Exam papers love mixing these!",
          si: "+ - * ඔබ දන්නවා ඇති. අමාරු තුන: / සැබෑ බෙදීම (හැමවෙලේම float එකක් දෙනවා), // බෙදීමේ පොළොව (දශම කොටස කපලා දානවා), % modulus (ශේෂය). ** කියන්නේ බලයට නැංවීමයි. විභාග ප්‍රශ්න පත්‍රවල මේවා කලවම් කරලා අහනවා!",
          ta: "+ - * உங்களுக்குத் தெரியும். கடினமான மூன்று: / மெய்யான வகுப்பு (எப்போதும் float தரும்), // தரை வகுப்பு (தசமப் பகுதியை நீக்கும்), % மாடுலஸ் (எச்சம்). ** என்பது அடுக்குக்கு உயர்த்துவது. தேர்வுத் தாள்களில் இவற்றைக் கலந்து கேட்பார்கள்!",
        },
        code: `print(7 / 2)   # real division\nprint(7 // 2)  # floor division\nprint(7 % 2)   # remainder\nprint(2 ** 3)  # power\nprint(10 / 5)  # still a float!`,
        out: `3.5\n3\n1\n8\n2.0`,
      },
      {
        h: { en: "Comparison operators", si: "සැසඳීමේ මෙහෙයුම්", ta: "ஒப்பீட்டுச் செயலிகள்" },
        body: {
          en: "Comparisons return True or False: == equal to, != not equal, > greater, < less, >= and <=. Remember: a single = assigns a value, a double == compares two values. This single difference is worth marks in the exam!",
          si: "සැසඳීම් return කරන්නේ True හෝ False: == සමානද, != අසමානද, > වැඩිද, < අඩුද, >= සහ <=. මතක තියාගන්න: තනි = අගයක් දෙනවා (assign), දෙබලක් == දෙයක් සැසඳනවා (compare). මේ තනි වෙනසම විභාගෙදි ලකුණු වටිනවා!",
          ta: "ஒப்பீடுகள் True அல்லது False திருப்பியனுப்பும்: == சமமா, != சமமன்றா, > பெரிதா, < சிறிதா, >= மற்றும் <=. நினைவில் வையுங்கள்: ஒற்றை = மதிப்பு கொடுக்கும் (assign), இரட்டை == இரண்டை ஒப்பிடும் (compare). இந்த ஒற்றை வேறுபாடே தேர்வில் மதிப்பெண் தரும்!",
        },
        code: `marks = 75\n\nprint(marks == 75)   # True\nprint(marks != 75)   # False\nprint(marks >= 50)   # True\nprint(marks < 40)    # False`,
        out: `True\nFalse\nTrue\nFalse`,
      },
    ],
    mistakes: [
      {
        bad: 'age = input("Age: ")\nprint(age + 1)',
        good: 'age = int(input("Age: "))\nprint(age + 1)',
        why: {
          en: "input() always returns a str. Adding 1 to text crashes with TypeError — cast to int first. The most common runtime error in A/L practicals!",
          si: "input() හැමවෙලේම str එකක් return කරනවා. අකුරු වලට 1 එකතු කළොත් TypeError එකෙන් වැඩසටහන නවතිනවා — මුලින්ම int ට හරවන්න. A/L practical වල වඩාත්ම සුලභ runtime error එක මේක!",
          ta: "input() எப்போதும் str திருப்பியனுப்பும். உரைக்கு 1 கூட்டினால் TypeError-இல் நிரல் நிற்கும் — முதலில் int ஆக மாற்றுங்கள். A/L நடைமுறைத் தேர்வுகளில் மிகப் பொதுவான பிழை இது!",
        },
      },
      {
        bad: "if x = 5:",
        good: "if x == 5:",
        why: {
          en: "Inside a condition you must compare with ==, not assign with =. Writing = gives a SyntaxError in Python.",
          si: "කොන්දේසියක් ඇතුළේ සැසඳීමට == ඕනේ, අගය දීමට = නෙවෙයි. = ලිව්වොත් Python SyntaxError එකක් දෙනවා.",
          ta: "நிபந்தனைக்குள் ஒப்பிட ==, மதிப்பு கொடுக்க = அல்ல. = எழுதினால் Python SyntaxError தரும்.",
        },
      },
      {
        bad: "print(7 // 2 == 3.5)",
        good: "print(7 / 2 == 3.5)",
        why: {
          en: "// is floor division and gives 3, while / gives 3.5. Mixing them up is a favourite MCQ trick.",
          si: "// කියන්නේ පොළොව බෙදීම — ඒකෙන් එන්නේ 3; / එකෙන් එන්නේ 3.5. මේ දෙක මාරු කරන එක MCQ වල ප්‍රසිද්ධ අඩංගුවක්.",
          ta: "// என்பது தரை வகுப்பு — அது 3 தரும்; / 3.5 தரும். இவற்றை மாற்றி எழுதுவது பல தெரிவு வினாக்களின் அன்றாட மாயை.",
        },
      },
    ],
    quiz: [
      {
        id: "io:q1",
        q: { en: "What does 7 % 2 give?", si: "7 % 2 කියන්නේ දෙන්නේ මොකක්ද?", ta: "7 % 2 என்பது என்ன தரும்?" },
        options: [
          { en: "3.5", si: "3.5", ta: "3.5" },
          { en: "3", si: "3", ta: "3" },
          { en: "1", si: "1", ta: "1" },
          { en: "0", si: "0", ta: "0" },
        ],
        a: 2,
        why: {
          en: "% gives the remainder of division. 7 divided by 2 is 3 remainder 1, so 7 % 2 = 1.",
          si: "% එකෙන් එන්නේ බෙදූ විට ඉතුරු වන ශේෂය. 7 දෙකෙන් බෙදුවම ශේෂය 1 — ඒ නිසා 7 % 2 = 1.",
          ta: "% என்பது வகுத்த பின் மிஞ்சும் எச்சம். 7 ஐ 2 ஆல் வகுத்தால் எச்சம் 1 — எனவே 7 % 2 = 1.",
        },
      },
      {
        id: "io:q2",
        q: { en: "What data type does input() always return?", si: "input() හැමවෙලේම return කරන්නේ මොන දත්ත වර්ගයද?", ta: "input() எப்போதும் எந்தத் தரவு வகையைத் திருப்பியனுப்பும்?" },
        options: [
          { en: "int", si: "int", ta: "int" },
          { en: "float", si: "float", ta: "float" },
          { en: "str", si: "str", ta: "str" },
          { en: "bool", si: "bool", ta: "bool" },
        ],
        a: 2,
        why: {
          en: "input() returns everything as a str. Cast with int() or float() before doing maths.",
          si: "input() හැම දෙයක්ම str විදිහට return කරනවා. ගණිත කිරීමට කලින් int() හෝ float() වලින් හරවන්න.",
          ta: "input() எதையும் str ஆகவே திருப்பியனுப்பும். கணக்கிடுவதற்கு முன் int() அல்லது float() மூலம் மாற்றுங்கள்.",
        },
      },
      {
        id: "io:q3",
        q: { en: "What is the output of print(2 ** 3)?", si: "print(2 ** 3) ඒකේ ප්‍රතිදානය මොකක්ද?", ta: "print(2 ** 3) இதன் வெளியீடு என்ன?" },
        options: [
          { en: "6", si: "6", ta: "6" },
          { en: "8", si: "8", ta: "8" },
          { en: "9", si: "9", ta: "9" },
          { en: "23", si: "23", ta: "23" },
        ],
        a: 1,
        why: {
          en: "** means power: 2 ** 3 = 2 × 2 × 2 = 8.",
          si: "** කියන්නේ බලය: 2 ** 3 = 2 × 2 × 2 = 8.",
          ta: "** என்பது அடுக்கு: 2 ** 3 = 2 × 2 × 2 = 8.",
        },
      },
    ],
    playground: `# Change the numbers and run again!\na = 17\nb = 5\n\nprint("sum:", a + b)\nprint("divide:", a / b)\nprint("floor:", a // b)\nprint("remainder:", a % b)\nprint("power:", a ** 2)\n\nname = input("Your name: ")\nprint(f"Hello {name}!")`,
  },
  {
    id: "conditions",
    mod: "m1",
    minutes: 12,
    title: {
      en: "if / elif / else — Making Decisions",
      si: "if / elif / else — තීරණ ගැනීම",
      ta: "if / elif / else — முடிவெடுப்பது",
    },
    intro: {
      en: "Real programs make decisions: if the marks are enough, pass; otherwise fail. Python does this with if, elif and else — and with indentation, which tells Python which lines belong inside the decision.",
      si: "සැබෑ වැඩසටහන් තීරණ ගන්නවා: ලකුණු ප්‍රමාණවත් නම් pass, නැත්නම් fail. Python ඒක කරන්නේ if, elif සහ else වලින් — ඒ වගේම indentation එකෙන් (තීරු ඇතුළට දාමා ලිවීමෙන්) තීරණය ඇතුළට අයිති පේළි මොනවද කියලා.",
      ta: "உண்மையான நிரல்கள் முடிவெடுக்கின்றன: மதிப்பெண் போதுமானதாக இருந்தால் pass, இல்லையென்றால் fail. Python இதை if, elif மற்றும் else மூலம் செய்கிறது — மேலும் உள்தள்ளல் (indentation) மூலம் எந்த வரிகள் முடிவுக்குள் அடங்கும் என்பதைக் கூறுகிறது.",
    },
    sections: [
      {
        h: { en: "The if statement", si: "if ප්‍රකාශය", ta: "if அறிவுறுத்தல்" },
        body: {
          en: "After if <condition>: every line indented by 4 spaces runs only when the condition is True. The colon : at the end is compulsory, and so is the indentation. Forgetting either one is the #1 syntax error in exams.",
          si: "if <කොන්දේසිය>: කිව්වට පස්සේ ඉඩ 4කින් ඇතුළට දාලා ලියන පේළි ක්‍රියාත්මක වෙන්නේ කොන්දේසිය True නම් විතරයි. අගට ලියන : ලකුණ අනිවාර්යයි, indentation එකත් අනිවාර්යයි. ඒ දෙකෙන් එකක් අමතක වීම විභාගවල #1 syntax error එක.",
          ta: "if <நிபந்தனை>: என்பதற்குப் பிறகு, 4 இடங்கள் உள்தள்ளி எழுதப்படும் வரிகள் நிபந்தனை True என்றால் மட்டுமே இயங்கும். இறுதியில் : குறி கட்டாயம், உள்தள்ளலும் கட்டாயம். இவற்றில் ஒன்றை மறப்பது தேர்வுகளில் #1 தொடரியல் பிழை.",
        },
        code: `marks = 62\n\nif marks >= 50:\n    print("PASS")\n    print("Well done!")\n\nprint("This line always runs")`,
        out: `PASS\nWell done!\nThis line always runs`,
      },
      {
        h: { en: "elif and else", si: "elif සහ else", ta: "elif மற்றும் else" },
        body: {
          en: "elif checks another condition when the first one fails; else runs when nothing matched. Python checks them top to bottom and runs only the FIRST matching block — so the order of your conditions matters.",
          si: "පළමු කොන්දේසිය වැරදි වුනොත් elif එකෙන් ඊළඟ කොන්දේසිය පරීක්ෂා වෙනවා; කිසිම එකක් match නොවුනොත් else ක්‍රියාත්මක වෙනවා. Python ඉහළේ සිට පහළට පරීක්ෂා කරලා, match වෙන පළමු block එක විතරයි දුවවන්නේ — ඒ නිසා කොන්දේසි අනුපිළිවෙල වැදගත්.",
          ta: "முதல் நிபந்தனை தோற்கும்போது elif அடுத்த நிபந்தனையைச் சோதிக்கும்; எதுவும் பொருந்தாதபோது else இயங்கும். Python மேலிருந்து கீழ் சோதித்து, பொருந்தும் முதல் block மட்டுமே இயக்கும் — எனவே நிபந்தனைகளின் வரிசை முக்கியம்.",
        },
        code: `marks = 75\n\nif marks >= 75:\n    print("A")\nelif marks >= 65:\n    print("B")\nelif marks >= 50:\n    print("C")\nelse:\n    print("F")`,
        out: `A`,
      },
      {
        h: { en: "Combining conditions: and, or, not", si: "කොන්දේසි එකට යෙදීම: and, or, not", ta: "நிபந்தனைகளை இணைத்தல்: and, or, not" },
        body: {
          en: "and needs BOTH sides to be True; or needs at least one; not flips the result. Use brackets to keep complex conditions readable.",
          si: "and වලට දෙපැත්තම True වෙන්න ඕනේ; or වලට අඩුම තරමින් එකක් විතරක් සෑම; not එකෙන් ප්‍රතිඵලය උඩ යට කරනවා. සංකීර්ණ කොන්දේසි කියවිය හැකි වෙන්න brackets පාවිච්චි කරන්න.",
          ta: "and-க்கு இரு பக்கமும் True ஆக வேண்டும்; or-க்கு குறைந்தது ஒன்று போதும்; not முடிவை மாற்றும். சிக்கலான நிபந்தனைகளை வாசிக்க எளிதாக அடைப்புக் குறிகளைப் பயன்படுத்துங்கள்.",
        },
        code: `age = 17\nhas_id = True\n\nif age >= 18 and has_id:\n    print("Entry allowed")\nelif age >= 18 or has_id:\n    print("Check at the counter")\nelse:\n    print("Entry denied")`,
        out: `Check at the counter`,
      },
    ],
    mistakes: [
      {
        bad: "if marks >= 50\n    print(\"PASS\")",
        good: "if marks >= 50:\n    print(\"PASS\")",
        why: {
          en: "The colon at the end of the if line is compulsory. Python reports a SyntaxError pointing at the next line.",
          si: "if පේළිය අගට යන තිත-දෙක (colon) අනිවාර්යයි. ඒක නැත්නම් Python SyntaxError එකක් කියනවා — ඊළඟ පේළිය පෙන්නමින්.",
          ta: "if வரியின் இறுதியில் இரட்டைப் புள்ளி (colon) கட்டாயம். இல்லாதபோது Python அடுத்த வரியைக் காட்டி SyntaxError சொல்லும்.",
        },
      },
      {
        bad: "if marks >= 50:\nprint(\"PASS\")",
        good: "if marks >= 50:\n    print(\"PASS\")",
        why: {
          en: "The print must be indented 4 spaces to belong to the if. Without indentation Python says IndentationError.",
          si: "print එක if එකට අයිති වෙන්න ඉඩ 4කින් ඇතුළට යෙදෙන්න ඕනේ. indentation නැත්නම් Python IndentationError කියනවා.",
          ta: "print என்பது if-க்கு சொந்தமாக 4 இடங்கள் உள்தள்ள வேண்டும். உள்தள்ளல் இல்லாதபோது Python IndentationError சொல்லும்.",
        },
      },
      {
        bad: "if marks >= 75:\n    print(\"A\")\nelif marks >= 50:\n    print(\"C\")\nelif marks >= 65:\n    print(\"B\")",
        good: "if marks >= 75:\n    print(\"A\")\nelif marks >= 65:\n    print(\"B\")\nelif marks >= 50:\n    print(\"C\")",
        why: {
          en: "With marks = 70 the wrong version prints C, because 70 >= 50 matches first. Always order conditions from highest to lowest.",
          si: "ලකුණු 70 ආවොත් වැරදි ක්‍රමයෙන් C එක ප්‍රින්ට් වෙනවා — 70 >= 50 පළමුව match වෙන නිසා. කොන්දේසි හැමවෙලේම වැඩි අගයේ සිට අඩු අගයට අනුපිළිවෙලට ලියන්න.",
          ta: "மதிப்பெண் 70 என்றால் தவறான வரிசை C அச்சிடும் — 70 >= 50 முதலில் பொருந்துவதால். நிபந்தனைகளை எப்போதும் அதிகம் முதல் குறைவு வரை வரிசைப்படுத்துங்கள்.",
        },
      },
    ],
    quiz: [
      {
        id: "cond:q1",
        q: {
          en: "x = 10. What does the program print?",
          si: "x = 10. වැඩසටහන ප්‍රින්ට් කරන්නේ මොකක්ද?",
          ta: "x = 10. நிரல் என்ன அச்சிடும்?",
        },
        options: [
          { en: "big", si: "big", ta: "big" },
          { en: "small", si: "small", ta: "small" },
          { en: "Nothing at all", si: "කිසිම දෙයක් නෑ", ta: "எதுவும் இல்லை" },
          { en: "SyntaxError", si: "SyntaxError", ta: "SyntaxError" },
        ],
        a: 0,
        why: {
          en: "10 >= 5 is True, so the if block runs and prints big. The elif is skipped.",
          si: "10 >= 5 True නිසා if block එක දුවලා big ප්‍රින්ට් වෙනවා. elif එක මඟ හරිනවා.",
          ta: "10 >= 5 True என்பதால் if block இயங்கி big அச்சிடும். elif தவிர்க்கப்படும்.",
        },
      },
      {
        id: "cond:q2",
        q: {
          en: "Which operator checks equality in a condition?",
          si: "කොන්දේසියක සමානකම පරීක්ෂා කරන්නේ මොන මෙහෙයුමෙන්ද?",
          ta: "நிபந்தனையில் சமத்துவத்தைச் சோதிக்கும் செயலி எது?",
        },
        options: [
          { en: "=", si: "=", ta: "=" },
          { en: "==", si: "==", ta: "==" },
          { en: "=>", si: "=>", ta: "=>" },
          { en: "===", si: "===", ta: "===" },
        ],
        a: 1,
        why: {
          en: "== compares two values. A single = is assignment and gives a SyntaxError inside a condition.",
          si: "== එකෙන් අගය දෙකක් සැසඳෙනවා. තනි = එක අගය දීමයි — කොන්දේසියක ලිව්වොත් SyntaxError එකක්.",
          ta: "== இரு மதிப்புகளை ஒப்பிடும். ஒற்றை = மதிப்பு கொடுப்பதாகும் — நிபந்தனையில் எழுதினால் SyntaxError.",
        },
      },
      {
        id: "cond:q3",
        q: {
          en: "age = 15. What is True?  age >= 18 and has_id  ·  age >= 18 or has_id  ·  not has_id  (has_id = False)",
          si: "age = 15, has_id = False නම් ඇත්ත (True) වන්නේ මොකක්ද?  age >= 18 and has_id  ·  age >= 18 or has_id  ·  not has_id",
          ta: "age = 15, has_id = False என்றால் உண்மை (True) எது?  age >= 18 and has_id  ·  age >= 18 or has_id  ·  not has_id",
        },
        options: [
          { en: "age >= 18 and has_id", si: "age >= 18 and has_id", ta: "age >= 18 and has_id" },
          { en: "age >= 18 or has_id", si: "age >= 18 or has_id", ta: "age >= 18 or has_id" },
          { en: "not has_id", si: "not has_id", ta: "not has_id" },
          { en: "None of them", si: "කිසිවක්ම නෑ", ta: "எதுவும் இல்லை" },
        ],
        a: 2,
        why: {
          en: "not has_id flips False to True. The and is False (both fail), the or is False (both sides fail too).",
          si: "not has_id එකෙන් False එක True වෙනවා. and එක False (දෙකම වැරදි), or එකත් False (දෙපැත්තම වැරදි).",
          ta: "not has_id, False-ஐ True ஆக்கும். and False (இரண்டும் தோற்றது), or-உம் False (இரு பக்கமும் தோற்றது).",
        },
      },
    ],
    playground: `marks = int(input("Marks: "))\n\nif marks >= 75:\n    print("Grade A")\nelif marks >= 65:\n    print("Grade B")\nelif marks >= 50:\n    print("Grade C")\nelse:\n    print("Grade F - try again!")\n\n# Change the numbers, add your own grades!`,
  },
  {
    id: "loops",
    mod: "m1",
    minutes: 14,
    title: {
      en: "Loops — for & while",
      si: "පුනරාවර්තන — for සහ while",
      ta: "மடக்குகள் — for மற்றும் while",
    },
    intro: {
      en: "A loop repeats lines of code so you do not have to write them 100 times. Python has two loops: for counts through a sequence, while repeats as long as a condition stays True.",
      si: "Loop එකක් කේත පේළි නැවත නැවත ක්‍රියාත්මක කරනවා — ඒවා වර 100ක් ලියන්න ඕනේ නෑ. Python වල loop දෙකක් තියෙනවා: for එකෙන් අනුපිළිවෙලක් පුරා ගණන් කරනවා, while එකෙන් කොන්දේසිය True වෙද්දී දිගටම පුනරාවර්තනය වෙනවා.",
      ta: "ஒரு மடக்கு (loop) குறியீட்டு வரிகளை மறு-மறு-முறை இயக்கும் — அவற்றை 100 முறை எழுத வேண்டியதில்லை. Python-இல் இரண்டு மடக்குகள் உள்ளன: for ஒரு வரிசை முழுவதும் எண்ணும், while நிபந்தனை True இருக்கும் வரை மறுக்கும்.",
    },
    sections: [
      {
        h: { en: "for loops and range()", si: "for loop සහ range()", ta: "for மடக்கு மற்றும் range()" },
        body: {
          en: "range(1, 6) generates 1, 2, 3, 4, 5 — the end value is NEVER included. range(5) starts at 0. range(0, 10, 2) jumps by 2. This one little function is behind half the loop questions in past papers.",
          si: "range(1, 6) එකෙන් එන්නේ 1, 2, 3, 4, 5 — අගට යන අගය කවදාවත් අයිති වෙන්නේ නෑ. range(5) එකෙන් පටන් ගන්නේ 0 එකෙන්. range(0, 10, 2) එකෙන් පිම්ම 2කින් යනවා. පුංචි function එකක් වුණත් පැරණි ප්‍රශ්න පත්‍රවල loop ප්‍රශ්න අඩක් ම මේක වටා යනවා.",
          ta: "range(1, 6) 1, 2, 3, 4, 5 தரும் — இறுதி மதிப்பு எப்போதும் சேராது. range(5) 0-இல் தொடங்கும். range(0, 10, 2) 2-2 பிம்மாகச் செல்லும். இந்தச் சிறிய சார்புக்குப் பின்னால் தான் பழன் வினாத்தாள்களில் உள்ள மடக்கு வினாக்களில் அரை வாசம் உள்ளது.",
        },
        code: `for i in range(1, 6):\n    print(i)\n\nprint("---")\n\nfor i in range(0, 10, 2):\n    print(i)`,
        out: `1\n2\n3\n4\n5\n---\n0\n2\n4\n6\n8`,
      },
      {
        h: { en: "while loops", si: "while loop", ta: "while மடக்கு" },
        body: {
          en: "A while loop keeps running while its condition is True. YOU are responsible for updating the variable inside the loop — if the condition can never become False, you get an infinite loop that never ends.",
          si: "while loop එක කොන්දේසිය True වෙද්දී දිගටම දුවනවා. loop එක ඇතුළේ විචල්‍යය update කරන එක ඔබේ වගකීමයි — කොන්දේසිය කවදාවත් False වෙන්නේ නැත්නම්, කිසිදා අවසන් නොවන infinite loop එකක් හැදෙනවා.",
          ta: "while மடக்கு நிபந்தனை True இருக்கும் வரை இயங்கும். மடக்குக்குள் மாறியை புதுப்பிப்பது உங்கள் பொறுப்பு — நிபந்தனை ஒருபோதும் False ஆக முடியாதென்றால், ஒருபோதும் முடியாத infinite loop உருவாகும்.",
        },
        code: `count = 3\n\nwhile count > 0:\n    print(count)\n    count = count - 1\n\nprint("Lift off!")`,
        out: `3\n2\n1\nLift off!`,
      },
      {
        h: { en: "break, continue and totals", si: "break, continue සහ එකතු කිරීම්", ta: "break, continue மற்றும் கூட்டல்" },
        body: {
          en: "break exits the loop immediately; continue skips to the next round. Two classic patterns: running total (total = total + n) and counting (count = count + 1). Practise these until you can trace them on paper.",
          si: "break එකෙන් loop එකෙන් කෙලින්ම පිට වෙනවා; continue එකෙන් මේ වටේ මඟ හරිනවා, ඊළඟ වටේට යනවා. ප්‍රසිද්ධ රටා දෙකක්: එකතුව ගොඩගැහීම (total = total + n) සහ ගණන් කිරීම (count = count + 1). පේපර් එකේ trace කරන්න පුළුවන් මට්ටමට මේවා practise කරන්න.",
          ta: "break மடக்கை உடனே விட்டு வெளியேறும்; continue இந்த சுற்றைத் தாண்டி அடுத்த சுற்றுக்குச் செல்லும். இரண்டு பிரபல முறைகள்: மொத்தம் கூட்டுதல் (total = total + n) மற்றும் எண்ணுதல் (count = count + 1). காகிதத்தில் trace செய்யக் கூடிய மட்டத்திற்கு இவற்றைப் பயிற்சி செய்யுங்கள்.",
        },
        code: `total = 0\n\nfor n in range(1, 11):\n    total = total + n\n\nprint("Sum 1 to 10 =", total)\n\nfor n in range(1, 6):\n    if n == 3:\n        break\n    print(n)`,
        out: `Sum 1 to 10 = 55\n1\n2`,
      },
    ],
    mistakes: [
      {
        bad: "for i in range(1, 10):\n    print(i)",
        good: "for i in range(1, 11):\n    print(i)",
        why: {
          en: "range(1, 10) stops at 9 — the end value is excluded. To count 1 to 10 you need range(1, 11). Off-by-one errors lose easy marks!",
          si: "range(1, 10) එකෙන් නවතින්නේ 9 එකේ — අගට යන අගය අයිති නෑ. 1 පටන් 10 දක්වා ගන්න range(1, 11) ඕනේ. මේ off-by-one වැරදියෙන් ලේසි ලකුණු නැති වෙනවා!",
          ta: "range(1, 10) 9-இல் நிற்கும் — இறுதி மதிப்பு சேராது. 1 முதல் 10 வரைக்கு range(1, 11) தேவை. இந்த off-by-one பிழையில் எளிதான மதிப்பெண் போகும்!",
        },
      },
      {
        bad: "x = 5\nwhile x > 0:\n    print(x)",
        good: "x = 5\nwhile x > 0:\n    print(x)\n    x = x - 1",
        why: {
          en: "Without x = x - 1 the condition stays True forever — an infinite loop that freezes the program.",
          si: "x = x - 1 ලියලා නැත්නම් කොන්දේසිය කවදාවත් True ම වෙනවා — වැඩසටහන කැටි වෙච්ච infinite loop එකක්.",
          ta: "x = x - 1 எழுதாதபோது நிபந்தனை என்றென்றும் True — நிரலை உறைய வைக்கும் infinite loop.",
        },
      },
      {
        bad: "total = 0\nfor n in range(1, 4):\n    total = n",
        good: "total = 0\nfor n in range(1, 4):\n    total = total + n",
        why: {
          en: "total = n throws the old value away. To accumulate, add to the old total: total = total + n.",
          si: "total = n ලිව්වම පරණ අගය විසි වෙනවා. එකතු වෙලා යන්න පරණ total එකට add කරන්න: total = total + n.",
          ta: "total = n என்றால் பழைய மதிப்பு உதைக்கப்படும். கூட்டி சேர்க்க பழைய total-இல் add செய்யுங்கள்: total = total + n.",
        },
      },
    ],
    quiz: [
      {
        id: "loops:q1",
        q: {
          en: "How many numbers does range(1, 5) print?",
          si: "range(1, 5) එකෙන් ඉලක්කම් කීයක් ප්‍රින්ට් වෙනවා ද?",
          ta: "range(1, 5) எத்தனை இலக்கங்களை அச்சிடும்?",
        },
        options: [
          { en: "3", si: "3", ta: "3" },
          { en: "4", si: "4", ta: "4" },
          { en: "5", si: "5", ta: "5" },
          { en: "6", si: "6", ta: "6" },
        ],
        a: 1,
        why: {
          en: "It prints 1, 2, 3, 4 — four numbers, because 5 is excluded.",
          si: "ප්‍රින්ට් වෙන්නේ 1, 2, 3, 4 — ඉලක්කම් හතරක්, 5 අයිති නැති නිසා.",
          ta: "1, 2, 3, 4 அச்சிடும் — நான்கு இலக்கங்கள், 5 சேராததால்.",
        },
      },
      {
        id: "loops:q2",
        q: {
          en: "total = 0; for n in range(1, 4): total = total + n; print(total)  — what is printed?",
          si: "total = 0; for n in range(1, 4): total = total + n; print(total) — ප්‍රින්ට් වෙන්නේ මොකක්ද?",
          ta: "total = 0; for n in range(1, 4): total = total + n; print(total) — என்ன அச்சிடப்படும்?",
        },
        options: [
          { en: "3", si: "3", ta: "3" },
          { en: "6", si: "6", ta: "6" },
          { en: "10", si: "10", ta: "10" },
          { en: "123", si: "123", ta: "123" },
        ],
        a: 1,
        why: {
          en: "1 + 2 + 3 = 6. The loop adds each number from 1 up to 3 (4 excluded).",
          si: "1 + 2 + 3 = 6. Loop එකෙන් 1 පටන් 3 දක්වා (4 අයිති නෑ) එක එක එකතු වෙනවා.",
          ta: "1 + 2 + 3 = 6. மடக்கு 1 முதல் 3 வரை (4 சேராது) ஒவ்வொன்றையும் கூட்டுகிறது.",
        },
      },
      {
        id: "loops:q3",
        q: {
          en: "Which code correctly counts down 5, 4, 3, 2, 1?",
          si: "5, 4, 3, 2, 1 විදිහට පහළට ගණන් කරන්නේ මොන කේතයද?",
          ta: "5, 4, 3, 2, 1 என்று கீழிறங்க சரியான குறியீடு எது?",
        },
        options: [
          { en: "for i in range(5, 1): print(i)", si: "for i in range(5, 1): print(i)", ta: "for i in range(5, 1): print(i)" },
          { en: "for i in range(5, 0, -1): print(i)", si: "for i in range(5, 0, -1): print(i)", ta: "for i in range(5, 0, -1): print(i)" },
          { en: "for i in range(1, 5): print(i)", si: "for i in range(1, 5): print(i)", ta: "for i in range(1, 5): print(i)" },
          { en: "for i in range(5, 1, -1): print(i)", si: "for i in range(5, 1, -1): print(i)", ta: "for i in range(5, 1, -1): print(i)" },
        ],
        a: 1,
        why: {
          en: "Negative step counts down: range(5, 0, -1) gives 5, 4, 3, 2, 1 (stops before 0).",
          si: "ඍණ පිම්ම (negative step) එකෙන් පහළට ගණන් කරනවා: range(5, 0, -1) එකෙන් එන්නේ 5, 4, 3, 2, 1 (0 කලින් නවතිනවා).",
          ta: "எதிர்மறை பிம்மம் கீழிறங்கும்: range(5, 0, -1) தருவது 5, 4, 3, 2, 1 (0-க்கு முன் நிற்கும்).",
        },
      },
    ],
    playground: `# Pattern printing - exam favourite!\nfor i in range(1, 6):\n    print("*" * i)\n\nprint("---")\n\n# Sum of even numbers 1 to 20\ntotal = 0\nfor n in range(2, 21, 2):\n    total = total + n\nprint("Even sum:", total)`,
  },
];
