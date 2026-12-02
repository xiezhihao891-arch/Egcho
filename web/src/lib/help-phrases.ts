export type Phrase = { local: string; zh: string };

export type PhraseSituationId =
  | "lost-property"
  | "lost-person"
  | "fraud"
  | "theft"
  | "medical"
  | "traffic"
  | "threat";

const PHRASES: Record<string, Record<PhraseSituationId, Phrase[]>> = {
  "ar": {
    "lost-property": [
      { local: "مرحبا، هل هذه الشرطة؟ أنا سائح وأحتاج إلى مساعدة.", zh: "你好，是警察吗？我是旅客，需要帮助。" },
      { local: "لقد فقدت جواز سفري أو هويتي أو أغراضي.", zh: "我的护照、证件或东西丢了。" },
      { local: "آخر مرة رأيتها كانت قرب {place}.", zh: "我最后一次看见它是在{place}附近。" },
      { local: "لا أتكلم العربية جيداً. الرجاء مساعدتي.", zh: "我不太会说阿拉伯语，请帮帮我。" },
    ],
    "lost-person": [
      { local: "مرحبا، أنا سائح وقد تِهت. أحتاج إلى مساعدة.", zh: "你好，我是旅客，我走丢了，需要帮助。" },
      { local: "لا أجد الطريق، أو لا أجد الشخص الذي كنت معه.", zh: "我找不到路，或者找不到和我在一起的人。" },
      { local: "أنا الآن قرب {place}.", zh: "我现在在{place}附近。" },
      { local: "لا أتكلم العربية جيداً. الرجاء مساعدتي.", zh: "我不太会说阿拉伯语，请帮帮我。" },
    ],
    "fraud": [
      { local: "مرحبا، هل هذه الشرطة؟ أنا سائح. تعرضت للاحتيال.", zh: "你好，是警察吗？我是旅客，我遇到了诈骗。" },
      { local: "خدعني أحد وأخذ مالي أو معلوماتي.", zh: "有人骗走了我的钱或信息。" },
      { local: "أنا الآن قرب {place}.", zh: "我现在在{place}附近。" },
      { local: "لا أتكلم العربية جيداً. أريد الإبلاغ عن ذلك.", zh: "我不太会说阿拉伯语，我想报警。" },
    ],
    "theft": [
      { local: "مرحبا، هل هذه الشرطة؟ أنا سائح. سُرق محفظتي أو هاتفي.", zh: "你好，是警察吗？我是旅客，我的钱包或手机被偷了。" },
      { local: "حدث ذلك قرب {place}.", zh: "事情发生在{place}附近。" },
      { local: "لا أتكلم العربية جيداً. الرجاء مساعدتي.", zh: "我不太会说阿拉伯语，请帮帮我。" },
    ],
    "medical": [
      { local: "مرحبا، أحتاج إلى سيارة إسعاف. هذه حالة طبية طارئة.", zh: "你好，我需要救护车。这是医疗紧急情况。" },
      { local: "هناك شخص مصاب أو مريض جداً. الرجاء إرسال المساعدة.", zh: "有人受伤或病得很重，请派人来。" },
      { local: "نحن قرب {place}.", zh: "我们在{place}附近。" },
      { local: "لا أتكلم العربية جيداً.", zh: "我不太会说阿拉伯语。" },
    ],
    "traffic": [
      { local: "مرحبا، أحتاج إلى مساعدة. وقع حادث مروري.", zh: "你好，我需要帮助。这里发生了交通事故。" },
      { local: "أرسلوا الشرطة من فضلكم. إذا كان هناك مصاب، أرسلوا أيضاً سيارة إسعاف.", zh: "请派警察来。如果有人受伤，也请派救护车。" },
      { local: "الموقع قرب {place}.", zh: "地点在{place}附近。" },
      { local: "أنا سائح ولا أتكلم العربية جيداً.", zh: "我是旅客，不太会说阿拉伯语。" },
    ],
    "threat": [
      { local: "مرحبا، الشرطة؟ أحتاج إلى مساعدة. أنا في خطر.", zh: "你好，是警察吗？我需要帮助，我有危险。" },
      { local: "أنا سائح. الرجاء إرسال الشرطة.", zh: "我是旅客，请派警察来。" },
      { local: "أنا الآن قرب {place}.", zh: "我现在在{place}附近。" },
      { local: "لا أتكلم العربية جيداً.", zh: "我不太会说阿拉伯语。" },
    ],
  },
  "cs": {
    "lost-property": [
      { local: "Haló, je to policie? Jsem turista a potřebuji pomoc.", zh: "你好，是警察吗？我是旅客，需要帮助。" },
      { local: "Ztratil jsem pas, doklady nebo věci.", zh: "我的护照、证件或东西丢了。" },
      { local: "Naposledy jsem to měl poblíž {place}.", zh: "我最后一次看见它是在{place}附近。" },
      { local: "Nemluvím dobře česky. Prosím, pomozte mi.", zh: "我不太会说捷克语，请帮帮我。" },
    ],
    "lost-person": [
      { local: "Haló, jsem turista a ztratil jsem se. Potřebuji pomoc.", zh: "你好，我是旅客，我走丢了，需要帮助。" },
      { local: "Nemohu najít cestu, nebo nemohu najít osobu, se kterou jsem byl.", zh: "我找不到路，或者找不到和我在一起的人。" },
      { local: "Teď jsem poblíž {place}.", zh: "我现在在{place}附近。" },
      { local: "Nemluvím dobře česky. Prosím, pomozte mi.", zh: "我不太会说捷克语，请帮帮我。" },
    ],
    "fraud": [
      { local: "Haló, je to policie? Jsem turista. Byl jsem podveden.", zh: "你好，是警察吗？我是旅客，我遇到了诈骗。" },
      { local: "Někdo mě oklamal a vzal mi peníze nebo údaje.", zh: "有人骗走了我的钱或信息。" },
      { local: "Teď jsem poblíž {place}.", zh: "我现在在{place}附近。" },
      { local: "Nemluvím dobře česky. Chci to nahlásit.", zh: "我不太会说捷克语，我想报警。" },
    ],
    "theft": [
      { local: "Haló, je to policie? Jsem turista. Ukradli mi peněženku nebo telefon.", zh: "你好，是警察吗？我是旅客，我的钱包或手机被偷了。" },
      { local: "Stalo se to poblíž {place}.", zh: "事情发生在{place}附近。" },
      { local: "Nemluvím dobře česky. Prosím, pomozte mi.", zh: "我不太会说捷克语，请帮帮我。" },
    ],
    "medical": [
      { local: "Haló, potřebuji sanitku. Je to zdravotní nouze.", zh: "你好，我需要救护车。这是医疗紧急情况。" },
      { local: "Někdo je zraněný nebo velmi nemocný. Prosím, pošlete pomoc.", zh: "有人受伤或病得很重，请派人来。" },
      { local: "Jsme poblíž {place}.", zh: "我们在{place}附近。" },
      { local: "Nemluvím dobře česky.", zh: "我不太会说捷克语。" },
    ],
    "traffic": [
      { local: "Haló, potřebuji pomoc. Stala se dopravní nehoda.", zh: "你好，我需要帮助。这里发生了交通事故。" },
      { local: "Pošlete policii. Pokud je někdo zraněný, pošlete také sanitku.", zh: "请派警察来。如果有人受伤，也请派救护车。" },
      { local: "Je to poblíž {place}.", zh: "地点在{place}附近。" },
      { local: "Jsem turista a nemluvím dobře česky.", zh: "我是旅客，不太会说捷克语。" },
    ],
    "threat": [
      { local: "Haló, policie? Potřebuji pomoc. Jsem v nebezpečí.", zh: "你好，是警察吗？我需要帮助，我有危险。" },
      { local: "Jsem turista. Prosím, pošlete policii.", zh: "我是旅客，请派警察来。" },
      { local: "Teď jsem poblíž {place}.", zh: "我现在在{place}附近。" },
      { local: "Nemluvím dobře česky.", zh: "我不太会说捷克语。" },
    ],
  },
  "da": {
    "lost-property": [
      { local: "Hej, er det politiet? Jeg er turist og har brug for hjælp.", zh: "你好，是警察吗？我是旅客，需要帮助。" },
      { local: "Jeg har mistet mit pas, ID eller mine ting.", zh: "我的护照、证件或东西丢了。" },
      { local: "Jeg havde det sidst nær {place}.", zh: "我最后一次看见它是在{place}附近。" },
      { local: "Jeg taler ikke godt dansk. Hjælp mig venligst.", zh: "我不太会说丹麦语，请帮帮我。" },
    ],
    "lost-person": [
      { local: "Hej, jeg er turist, og jeg er faret vild. Jeg har brug for hjælp.", zh: "你好，我是旅客，我走丢了，需要帮助。" },
      { local: "Jeg kan ikke finde vejen, eller den person jeg var sammen med.", zh: "我找不到路，或者找不到和我在一起的人。" },
      { local: "Jeg er nu nær {place}.", zh: "我现在在{place}附近。" },
      { local: "Jeg taler ikke godt dansk. Hjælp mig venligst.", zh: "我不太会说丹麦语，请帮帮我。" },
    ],
    "fraud": [
      { local: "Hej, er det politiet? Jeg er turist. Jeg er blevet svindlet.", zh: "你好，是警察吗？我是旅客，我遇到了诈骗。" },
      { local: "Nogen narrede mig og tog mine penge eller oplysninger.", zh: "有人骗走了我的钱或信息。" },
      { local: "Jeg er nu nær {place}.", zh: "我现在在{place}附近。" },
      { local: "Jeg taler ikke godt dansk. Jeg vil gerne anmelde det.", zh: "我不太会说丹麦语，我想报警。" },
    ],
    "theft": [
      { local: "Hej, er det politiet? Jeg er turist. Min pung eller telefon blev stjålet.", zh: "你好，是警察吗？我是旅客，我的钱包或手机被偷了。" },
      { local: "Det skete nær {place}.", zh: "事情发生在{place}附近。" },
      { local: "Jeg taler ikke godt dansk. Hjælp mig venligst.", zh: "我不太会说丹麦语，请帮帮我。" },
    ],
    "medical": [
      { local: "Hej, jeg har brug for en ambulance. Det er en medicinsk nødsituation.", zh: "你好，我需要救护车。这是医疗紧急情况。" },
      { local: "Nogen er såret eller meget syg. Send venligst hjælp.", zh: "有人受伤或病得很重，请派人来。" },
      { local: "Vi er nær {place}.", zh: "我们在{place}附近。" },
      { local: "Jeg taler ikke godt dansk.", zh: "我不太会说丹麦语。" },
    ],
    "traffic": [
      { local: "Hej, jeg har brug for hjælp. Der er sket et færdselsuheld.", zh: "你好，我需要帮助。这里发生了交通事故。" },
      { local: "Send politiet. Hvis nogen er såret, send også en ambulance.", zh: "请派警察来。如果有人受伤，也请派救护车。" },
      { local: "Det er nær {place}.", zh: "地点在{place}附近。" },
      { local: "Jeg er turist og taler ikke godt dansk.", zh: "我是旅客，不太会说丹麦语。" },
    ],
    "threat": [
      { local: "Hej, politiet? Jeg har brug for hjælp. Jeg er i fare.", zh: "你好，是警察吗？我需要帮助，我有危险。" },
      { local: "Jeg er turist. Send venligst politiet.", zh: "我是旅客，请派警察来。" },
      { local: "Jeg er nu nær {place}.", zh: "我现在在{place}附近。" },
      { local: "Jeg taler ikke godt dansk.", zh: "我不太会说丹麦语。" },
    ],
  },
  "de": {
    "lost-property": [
      { local: "Hallo, ist das die Polizei? Ich bin Tourist und brauche Hilfe.", zh: "你好，是警察吗？我是旅客，需要帮助。" },
      { local: "Ich habe meinen Pass, Ausweis oder meine Sachen verloren.", zh: "我的护照、证件或东西丢了。" },
      { local: "Zuletzt hatte ich es in der Nähe von {place}.", zh: "我最后一次看见它是在{place}附近。" },
      { local: "Ich spreche nicht gut Deutsch. Bitte helfen Sie mir.", zh: "我不太会说德语，请帮帮我。" },
    ],
    "lost-person": [
      { local: "Hallo, ich bin Tourist und ich habe mich verirrt. Ich brauche Hilfe.", zh: "你好，我是旅客，我走丢了，需要帮助。" },
      { local: "Ich finde den Weg nicht, oder ich finde die Person nicht, mit der ich unterwegs war.", zh: "我找不到路，或者找不到和我在一起的人。" },
      { local: "Ich bin jetzt in der Nähe von {place}.", zh: "我现在在{place}附近。" },
      { local: "Ich spreche nicht gut Deutsch. Bitte helfen Sie mir.", zh: "我不太会说德语，请帮帮我。" },
    ],
    "fraud": [
      { local: "Hallo, ist das die Polizei? Ich bin Tourist. Ich wurde betrogen.", zh: "你好，是警察吗？我是旅客，我遇到了诈骗。" },
      { local: "Jemand hat mich getäuscht und mein Geld oder meine Daten genommen.", zh: "有人骗走了我的钱或信息。" },
      { local: "Ich bin jetzt in der Nähe von {place}.", zh: "我现在在{place}附近。" },
      { local: "Ich spreche nicht gut Deutsch. Ich möchte Anzeige erstatten.", zh: "我不太会说德语，我想报警。" },
    ],
    "theft": [
      { local: "Hallo, ist das die Polizei? Ich bin Tourist. Mein Portemonnaie oder Handy wurde gestohlen.", zh: "你好，是警察吗？我是旅客，我的钱包或手机被偷了。" },
      { local: "Es ist in der Nähe von {place} passiert.", zh: "事情发生在{place}附近。" },
      { local: "Ich spreche nicht gut Deutsch. Bitte helfen Sie mir.", zh: "我不太会说德语，请帮帮我。" },
    ],
    "medical": [
      { local: "Hallo, ich brauche einen Krankenwagen. Das ist ein medizinischer Notfall.", zh: "你好，我需要救护车。这是医疗紧急情况。" },
      { local: "Jemand ist verletzt oder sehr krank. Bitte schicken Sie Hilfe.", zh: "有人受伤或病得很重，请派人来。" },
      { local: "Wir sind in der Nähe von {place}.", zh: "我们在{place}附近。" },
      { local: "Ich spreche nicht gut Deutsch.", zh: "我不太会说德语。" },
    ],
    "traffic": [
      { local: "Hallo, ich brauche Hilfe. Es hat einen Verkehrsunfall gegeben.", zh: "你好，我需要帮助。这里发生了交通事故。" },
      { local: "Bitte schicken Sie die Polizei. Wenn jemand verletzt ist, schicken Sie auch einen Krankenwagen.", zh: "请派警察来。如果有人受伤，也请派救护车。" },
      { local: "Es ist in der Nähe von {place}.", zh: "地点在{place}附近。" },
      { local: "Ich bin Tourist und spreche nicht gut Deutsch.", zh: "我是旅客，不太会说德语。" },
    ],
    "threat": [
      { local: "Hallo, Polizei? Ich brauche Hilfe. Ich bin in Gefahr.", zh: "你好，是警察吗？我需要帮助，我有危险。" },
      { local: "Ich bin Tourist. Bitte schicken Sie die Polizei.", zh: "我是旅客，请派警察来。" },
      { local: "Ich bin jetzt in der Nähe von {place}.", zh: "我现在在{place}附近。" },
      { local: "Ich spreche nicht gut Deutsch.", zh: "我不太会说德语。" },
    ],
  },
  "el": {
    "lost-property": [
      { local: "Παρακαλώ, είναι η αστυνομία; Είμαι τουρίστας και χρειάζομαι βοήθεια.", zh: "你好，是警察吗？我是旅客，需要帮助。" },
      { local: "Έχασα το διαβατήριο, τα έγγραφα ή τα πράγματά μου.", zh: "我的护照、证件或东西丢了。" },
      { local: "Το είχα τελευταία φορά κοντά στο {place}.", zh: "我最后一次看见它是在{place}附近。" },
      { local: "Δεν μιλάω καλά ελληνικά. Παρακαλώ βοηθήστε με.", zh: "我不太会说希腊语，请帮帮我。" },
    ],
    "lost-person": [
      { local: "Γεια σας, είμαι τουρίστας και έχω χαθεί. Χρειάζομαι βοήθεια.", zh: "你好，我是旅客，我走丢了，需要帮助。" },
      { local: "Δεν μπορώ να βρω τον δρόμο, ή δεν βρίσκω το άτομο με το οποίο ήμουν.", zh: "我找不到路，或者找不到和我在一起的人。" },
      { local: "Είμαι τώρα κοντά στο {place}.", zh: "我现在在{place}附近。" },
      { local: "Δεν μιλάω καλά ελληνικά. Παρακαλώ βοηθήστε με.", zh: "我不太会说希腊语，请帮帮我。" },
    ],
    "fraud": [
      { local: "Παρακαλώ, είναι η αστυνομία; Είμαι τουρίστας. Με εξαπάτησαν.", zh: "你好，是警察吗？我是旅客，我遇到了诈骗。" },
      { local: "Κάποιος με ξεγέλασε και πήρε τα χρήματα ή τα στοιχεία μου.", zh: "有人骗走了我的钱或信息。" },
      { local: "Είμαι τώρα κοντά στο {place}.", zh: "我现在在{place}附近。" },
      { local: "Δεν μιλάω καλά ελληνικά. Θέλω να κάνω καταγγελία.", zh: "我不太会说希腊语，我想报警。" },
    ],
    "theft": [
      { local: "Παρακαλώ, είναι η αστυνομία; Είμαι τουρίστας. Μου έκλεψαν το πορτοφόλι ή το κινητό.", zh: "你好，是警察吗？我是旅客，我的钱包或手机被偷了。" },
      { local: "Έγινε κοντά στο {place}.", zh: "事情发生在{place}附近。" },
      { local: "Δεν μιλάω καλά ελληνικά. Παρακαλώ βοηθήστε με.", zh: "我不太会说希腊语，请帮帮我。" },
    ],
    "medical": [
      { local: "Παρακαλώ, χρειάζομαι ασθενοφόρο. Είναι ιατρικό επείγον.", zh: "你好，我需要救护车。这是医疗紧急情况。" },
      { local: "Κάποιος είναι τραυματίας ή πολύ άρρωστος. Παρακαλώ στείλτε βοήθεια.", zh: "有人受伤或病得很重，请派人来。" },
      { local: "Είμαστε κοντά στο {place}.", zh: "我们在{place}附近。" },
      { local: "Δεν μιλάω καλά ελληνικά.", zh: "我不太会说希腊语。" },
    ],
    "traffic": [
      { local: "Παρακαλώ, χρειάζομαι βοήθεια. Έγινε τροχαίο ατύχημα.", zh: "你好，我需要帮助。这里发生了交通事故。" },
      { local: "Στείλτε την αστυνομία. Αν υπάρχει τραυματίας, στείλτε και ασθενοφόρο.", zh: "请派警察来。如果有人受伤，也请派救护车。" },
      { local: "Είναι κοντά στο {place}.", zh: "地点在{place}附近。" },
      { local: "Είμαι τουρίστας και δεν μιλάω καλά ελληνικά.", zh: "我是旅客，不太会说希腊语。" },
    ],
    "threat": [
      { local: "Παρακαλώ, αστυνομία; Χρειάζομαι βοήθεια. Κινδυνεύω.", zh: "你好，是警察吗？我需要帮助，我有危险。" },
      { local: "Είμαι τουρίστας. Παρακαλώ στείλτε την αστυνομία.", zh: "我是旅客，请派警察来。" },
      { local: "Είμαι τώρα κοντά στο {place}.", zh: "我现在在{place}附近。" },
      { local: "Δεν μιλάω καλά ελληνικά.", zh: "我不太会说希腊语。" },
    ],
  },
  "en": {
    "lost-property": [
      { local: "Hello, is this the police? I am a tourist and I need help.", zh: "你好，是警察吗？我是旅客，需要帮助。" },
      { local: "I have lost my passport, ID, or belongings.", zh: "我的护照、证件或随身物品丢了。" },
      { local: "I last had it near {place}.", zh: "我最后一次看见它是在{place}附近。" },
      { local: "I do not speak the language well. Please help me.", zh: "我不太会说当地语言，请帮帮我。" },
    ],
    "lost-person": [
      { local: "Hello, I am a tourist and I am lost. I need help.", zh: "你好，我是旅客，我走丢了，需要帮助。" },
      { local: "I cannot find my way, or I cannot find the person I was with.", zh: "我找不到路，或者找不到和我在一起的人。" },
      { local: "I am now near {place}.", zh: "我现在在{place}附近。" },
      { local: "I do not speak the language well. Please help me.", zh: "我不太会说当地语言，请帮帮我。" },
    ],
    "fraud": [
      { local: "Hello, is this the police? I am a tourist. I think I have been scammed.", zh: "你好，是警察吗？我是旅客，我遇到了诈骗。" },
      { local: "Someone tricked me and took my money or information.", zh: "有人骗走了我的钱或信息。" },
      { local: "I am now near {place}.", zh: "我现在在{place}附近。" },
      { local: "I do not speak the language well. Please help me report this.", zh: "我不太会说当地语言，请帮我报警。" },
    ],
    "theft": [
      { local: "Hello, is this the police? I am a tourist. My wallet or phone was stolen.", zh: "你好，是警察吗？我是旅客，我的钱包或手机被偷了。" },
      { local: "It happened near {place}.", zh: "事情发生在{place}附近。" },
      { local: "I do not speak the language well. Please help me.", zh: "我不太会说当地语言，请帮帮我。" },
    ],
    "medical": [
      { local: "Hello, I need an ambulance. This is a medical emergency.", zh: "你好，我需要救护车。这是医疗紧急情况。" },
      { local: "Someone is injured or very ill. Please send help.", zh: "有人受伤或病得很重，请派人来。" },
      { local: "We are near {place}.", zh: "我们在{place}附近。" },
      { local: "I do not speak the language well.", zh: "我不太会说当地语言。" },
    ],
    "traffic": [
      { local: "Hello, I need help. There has been a traffic accident.", zh: "你好，我需要帮助。这里发生了交通事故。" },
      { local: "Please send the police. If someone is injured, please also send an ambulance.", zh: "请派警察来。如果有人受伤，也请派救护车。" },
      { local: "It is near {place}.", zh: "地点在{place}附近。" },
      { local: "I am a tourist and I do not speak the language well.", zh: "我是旅客，不太会说当地语言。" },
    ],
    "threat": [
      { local: "Hello, police? I need help. I am in danger.", zh: "你好，是警察吗？我需要帮助，我有危险。" },
      { local: "I am a tourist. Please send the police.", zh: "我是旅客，请派警察来。" },
      { local: "I am now near {place}.", zh: "我现在在{place}附近。" },
      { local: "I do not speak the language well.", zh: "我不太会说当地语言。" },
    ],
  },
  "es": {
    "lost-property": [
      { local: "¿Hola, es la policía? Soy turista y necesito ayuda.", zh: "你好，是警察吗？我是旅客，需要帮助。" },
      { local: "He perdido mi pasaporte, mi documento o mis pertenencias.", zh: "我的护照、证件或随身物品丢了。" },
      { local: "Lo tuve por última vez cerca de {place}.", zh: "我最后一次看见它是在{place}附近。" },
      { local: "No hablo bien español. Por favor, ayúdenme.", zh: "我不太会说西班牙语，请帮帮我。" },
    ],
    "lost-person": [
      { local: "Hola, soy turista y estoy perdido. Necesito ayuda.", zh: "你好，我是旅客，我走丢了，需要帮助。" },
      { local: "No encuentro el camino, o no encuentro a la persona con la que estaba.", zh: "我找不到路，或者找不到和我在一起的人。" },
      { local: "Ahora estoy cerca de {place}.", zh: "我现在在{place}附近。" },
      { local: "No hablo bien español. Por favor, ayúdenme.", zh: "我不太会说西班牙语，请帮帮我。" },
    ],
    "fraud": [
      { local: "¿Hola, es la policía? Soy turista. Creo que me han estafado.", zh: "你好，是警察吗？我是旅客，我遇到了诈骗。" },
      { local: "Alguien me engañó y se llevó mi dinero o mi información.", zh: "有人骗走了我的钱或信息。" },
      { local: "Ahora estoy cerca de {place}.", zh: "我现在在{place}附近。" },
      { local: "No hablo bien español. Quiero denunciar esto.", zh: "我不太会说西班牙语，我想报警。" },
    ],
    "theft": [
      { local: "¿Hola, es la policía? Soy turista. Me han robado la cartera o el teléfono.", zh: "你好，是警察吗？我是旅客，我的钱包或手机被偷了。" },
      { local: "Ocurrió cerca de {place}.", zh: "事情发生在{place}附近。" },
      { local: "No hablo bien español. Por favor, ayúdenme.", zh: "我不太会说西班牙语，请帮帮我。" },
    ],
    "medical": [
      { local: "Hola, necesito una ambulancia. Es una emergencia médica.", zh: "你好，我需要救护车。这是医疗紧急情况。" },
      { local: "Alguien está herido o muy enfermo. Por favor, envíen ayuda.", zh: "有人受伤或病得很重，请派人来。" },
      { local: "Estamos cerca de {place}.", zh: "我们在{place}附近。" },
      { local: "No hablo bien español.", zh: "我不太会说西班牙语。" },
    ],
    "traffic": [
      { local: "Hola, necesito ayuda. Ha habido un accidente de tráfico.", zh: "你好，我需要帮助。这里发生了交通事故。" },
      { local: "Por favor, envíen a la policía. Si hay heridos, envíen también una ambulancia.", zh: "请派警察来。如果有人受伤，也请派救护车。" },
      { local: "Es cerca de {place}.", zh: "地点在{place}附近。" },
      { local: "Soy turista y no hablo bien español.", zh: "我是旅客，不太会说西班牙语。" },
    ],
    "threat": [
      { local: "¿Hola, policía? Necesito ayuda. Estoy en peligro.", zh: "你好，是警察吗？我需要帮助，我有危险。" },
      { local: "Soy turista. Por favor, envíen a la policía.", zh: "我是旅客，请派警察来。" },
      { local: "Ahora estoy cerca de {place}.", zh: "我现在在{place}附近。" },
      { local: "No hablo bien español.", zh: "我不太会说西班牙语。" },
    ],
  },
  "fi": {
    "lost-property": [
      { local: "Haloo, onko siellä poliisi? Olen turisti ja tarvitsen apua.", zh: "你好，是警察吗？我是旅客，需要帮助。" },
      { local: "Olen kadottanut passini, henkilöllisyystodistukseni tai tavarani.", zh: "我的护照、证件或东西丢了。" },
      { local: "Näin sen viimeksi lähellä paikkaa {place}.", zh: "我最后一次看见它是在{place}附近。" },
      { local: "En puhu hyvin suomea. Auttakaa minua, olkaa hyvä.", zh: "我不太会说芬兰语，请帮帮我。" },
    ],
    "lost-person": [
      { local: "Haloo, olen turisti ja olen eksynyt. Tarvitsen apua.", zh: "你好，我是旅客，我走丢了，需要帮助。" },
      { local: "En löydä tietä tai henkilöä, jonka kanssa olin.", zh: "我找不到路，或者找不到和我在一起的人。" },
      { local: "Olen nyt lähellä paikkaa {place}.", zh: "我现在在{place}附近。" },
      { local: "En puhu hyvin suomea. Auttakaa minua, olkaa hyvä.", zh: "我不太会说芬兰语，请帮帮我。" },
    ],
    "fraud": [
      { local: "Haloo, onko siellä poliisi? Olen turisti. Minua on huijattu.", zh: "你好，是警察吗？我是旅客，我遇到了诈骗。" },
      { local: "Joku huijasi minua ja otti rahani tai tietoni.", zh: "有人骗走了我的钱或信息。" },
      { local: "Olen nyt lähellä paikkaa {place}.", zh: "我现在在{place}附近。" },
      { local: "En puhu hyvin suomea. Haluan tehdä ilmoituksen.", zh: "我不太会说芬兰语，我想报警。" },
    ],
    "theft": [
      { local: "Haloo, onko siellä poliisi? Olen turisti. Lompakkoni tai puhelimeni varastettiin.", zh: "你好，是警察吗？我是旅客，我的钱包或手机被偷了。" },
      { local: "Se tapahtui lähellä paikkaa {place}.", zh: "事情发生在{place}附近。" },
      { local: "En puhu hyvin suomea. Auttakaa minua, olkaa hyvä.", zh: "我不太会说芬兰语，请帮帮我。" },
    ],
    "medical": [
      { local: "Haloo, tarvitsen ambulanssin. Tämä on lääketieteellinen hätätilanne.", zh: "你好，我需要救护车。这是医疗紧急情况。" },
      { local: "Joku on loukkaantunut tai hyvin sairas. Lähettäkää apua, olkaa hyvä.", zh: "有人受伤或病得很重，请派人来。" },
      { local: "Olemme lähellä paikkaa {place}.", zh: "我们在{place}附近。" },
      { local: "En puhu hyvin suomea.", zh: "我不太会说芬兰语。" },
    ],
    "traffic": [
      { local: "Haloo, tarvitsen apua. On tapahtunut liikenneonnettomuus.", zh: "你好，我需要帮助。这里发生了交通事故。" },
      { local: "Lähettäkää poliisi. Jos joku on loukkaantunut, lähettäkää myös ambulanssi.", zh: "请派警察来。如果有人受伤，也请派救护车。" },
      { local: "Se on lähellä paikkaa {place}.", zh: "地点在{place}附近。" },
      { local: "Olen turisti enkä puhu hyvin suomea.", zh: "我是旅客，不太会说芬兰语。" },
    ],
    "threat": [
      { local: "Haloo, poliisi? Tarvitsen apua. Olen vaarassa.", zh: "你好，是警察吗？我需要帮助，我有危险。" },
      { local: "Olen turisti. Lähettäkää poliisi, olkaa hyvä.", zh: "我是旅客，请派警察来。" },
      { local: "Olen nyt lähellä paikkaa {place}.", zh: "我现在在{place}附近。" },
      { local: "En puhu hyvin suomea.", zh: "我不太会说芬兰语。" },
    ],
  },
  "fr": {
    "lost-property": [
      { local: "Allô, la police ? Je suis un touriste et j'ai besoin d'aide.", zh: "你好，是警察吗？我是旅客，需要帮助。" },
      { local: "J'ai perdu mon passeport, mon identité ou mes affaires.", zh: "我的护照、证件或随身物品丢了。" },
      { local: "Je l'ai vu pour la dernière fois près de {place}.", zh: "我最后一次看见它是在{place}附近。" },
      { local: "Je ne parle pas bien français. Aidez-moi, s'il vous plaît.", zh: "我不太会说法语，请帮帮我。" },
    ],
    "lost-person": [
      { local: "Allô, je suis un touriste et je suis perdu. J'ai besoin d'aide.", zh: "你好，我是旅客，我走丢了，需要帮助。" },
      { local: "Je ne trouve pas mon chemin, ou je ne trouve pas la personne avec qui j'étais.", zh: "我找不到路，或者找不到和我在一起的人。" },
      { local: "Je suis maintenant près de {place}.", zh: "我现在在{place}附近。" },
      { local: "Je ne parle pas bien français. Aidez-moi, s'il vous plaît.", zh: "我不太会说法语，请帮帮我。" },
    ],
    "fraud": [
      { local: "Allô, la police ? Je suis un touriste. J'ai été victime d'une arnaque.", zh: "你好，是警察吗？我是旅客，我遇到了诈骗。" },
      { local: "Quelqu'un m'a trompé et a pris mon argent ou mes informations.", zh: "有人骗走了我的钱或信息。" },
      { local: "Je suis maintenant près de {place}.", zh: "我现在在{place}附近。" },
      { local: "Je ne parle pas bien français. Je voudrais porter plainte.", zh: "我不太会说法语，我想报警。" },
    ],
    "theft": [
      { local: "Allô, la police ? Je suis un touriste. On m'a volé mon portefeuille ou mon téléphone.", zh: "你好，是警察吗？我是旅客，我的钱包或手机被偷了。" },
      { local: "C'est arrivé près de {place}.", zh: "事情发生在{place}附近。" },
      { local: "Je ne parle pas bien français. Aidez-moi, s'il vous plaît.", zh: "我不太会说法语，请帮帮我。" },
    ],
    "medical": [
      { local: "Allô, j'ai besoin d'une ambulance. C'est une urgence médicale.", zh: "你好，我需要救护车。这是医疗紧急情况。" },
      { local: "Quelqu'un est blessé ou très malade. Envoyez de l'aide, s'il vous plaît.", zh: "有人受伤或病得很重，请派人来。" },
      { local: "Nous sommes près de {place}.", zh: "我们在{place}附近。" },
      { local: "Je ne parle pas bien français.", zh: "我不太会说法语。" },
    ],
    "traffic": [
      { local: "Allô, j'ai besoin d'aide. Il y a eu un accident de la route.", zh: "你好，我需要帮助。这里发生了交通事故。" },
      { local: "Envoyez la police. Si quelqu'un est blessé, envoyez aussi une ambulance.", zh: "请派警察来。如果有人受伤，也请派救护车。" },
      { local: "C'est près de {place}.", zh: "地点在{place}附近。" },
      { local: "Je suis un touriste et je ne parle pas bien français.", zh: "我是旅客，不太会说法语。" },
    ],
    "threat": [
      { local: "Allô, police ? J'ai besoin d'aide. Je suis en danger.", zh: "你好，是警察吗？我需要帮助，我有危险。" },
      { local: "Je suis un touriste. Envoyez la police, s'il vous plaît.", zh: "我是旅客，请派警察来。" },
      { local: "Je suis maintenant près de {place}.", zh: "我现在在{place}附近。" },
      { local: "Je ne parle pas bien français.", zh: "我不太会说法语。" },
    ],
  },
  "he": {
    "lost-property": [
      { local: "שלום, זו המשטרה? אני תייר ואני צריך עזרה.", zh: "你好，是警察吗？我是旅客，需要帮助。" },
      { local: "איבדתי את הדרכון, תעודת הזהות או החפצים שלי.", zh: "我的护照、证件或东西丢了。" },
      { local: " בפעם האחרונה זה היה ליד {place}.", zh: "我最后一次看见它是在{place}附近。" },
      { local: "אני לא מדבר/ת טוב עברית. בבקשה עזרו לי.", zh: "我不太会说希伯来语，请帮帮我。" },
    ],
    "lost-person": [
      { local: "שלום, אני תייר ואבדתי את הדרך. אני צריך עזרה.", zh: "你好，我是旅客，我走丢了，需要帮助。" },
      { local: "אני לא מוצא את הדרך, או את האדם שהייתי איתו.", zh: "我找不到路，或者找不到和我在一起的人。" },
      { local: "אני עכשיו ליד {place}.", zh: "我现在在{place}附近。" },
      { local: "אני לא מדבר/ת טוב עברית. בבקשה עזרו לי.", zh: "我不太会说希伯来语，请帮帮我。" },
    ],
    "fraud": [
      { local: "שלום, זו המשטרה? אני תייר. הונתי אותי.", zh: "你好，是警察吗？我是旅客，我遇到了诈骗。" },
      { local: "מישהו רימה אותי ולקח לי כסף או מידע.", zh: "有人骗走了我的钱或信息。" },
      { local: "אני עכשיו ליד {place}.", zh: "我现在在{place}附近。" },
      { local: "אני לא מדבר/ת טוב עברית. אני רוצה להגיש תלונה.", zh: "我不太会说希伯来语，我想报警。" },
    ],
    "theft": [
      { local: "שלום, זו המשטרה? אני תייר. גנבו לי את הארנק או את הטלפון.", zh: "你好，是警察吗？我是旅客，我的钱包或手机被偷了。" },
      { local: "זה קרה ליד {place}.", zh: "事情发生在{place}附近。" },
      { local: "אני לא מדבר/ת טוב עברית. בבקשה עזרו לי.", zh: "我不太会说希伯来语，请帮帮我。" },
    ],
    "medical": [
      { local: "שלום, אני צריך אמבולנס. זו חירום רפואי.", zh: "你好，我需要救护车。这是医疗紧急情况。" },
      { local: "מישהו פצוע או חולה מאוד. בבקשה שלחו עזרה.", zh: "有人受伤或病得很重，请派人来。" },
      { local: "אנחנו ליד {place}.", zh: "我们在{place}附近。" },
      { local: "אני לא מדבר/ת טוב עברית.", zh: "我不太会说希伯来语。" },
    ],
    "traffic": [
      { local: "שלום, אני צריך עזרה. התרחשה תאונת דרכים.", zh: "你好，我需要帮助。这里发生了交通事故。" },
      { local: "שלחו את המשטרה. אם מישהו פצוע, שלחו גם אמבולנס.", zh: "请派警察来。如果有人受伤，也请派救护车。" },
      { local: "זה ליד {place}.", zh: "地点在{place}附近。" },
      { local: "אני תייר ולא מדבר/ת טוב עברית.", zh: "我是旅客，不太会说希伯来语。" },
    ],
    "threat": [
      { local: "שלום, משטרה? אני צריך עזרה. אני בסכנה.", zh: "你好，是警察吗？我需要帮助，我有危险。" },
      { local: "אני תייר. בבקשה שלחו את המשטרה.", zh: "我是旅客，请派警察来。" },
      { local: "אני עכשיו ליד {place}.", zh: "我现在在{place}附近。" },
      { local: "אני לא מדבר/ת טוב עברית.", zh: "我不太会说希伯来语。" },
    ],
  },
  "hi": {
    "lost-property": [
      { local: "नमस्ते, क्या यह पुलिस है? मैं पर्यटक हूँ और मुझे मदद चाहिए।", zh: "你好，是警察吗？我是旅客，需要帮助。" },
      { local: "मेरा पासपोर्ट, पहचान पत्र या सामान खो गया है।", zh: "我的护照、证件或东西丢了。" },
      { local: "मैंने इसे आखिरी बार {place} के पास देखा था।", zh: "我最后一次看见它是在{place}附近。" },
      { local: "मैं हिंदी अच्छी तरह नहीं बोलता/बोलती। कृपया मदद कीजिए।", zh: "我不太会说印地语，请帮帮我。" },
    ],
    "lost-person": [
      { local: "नमस्ते, मैं पर्यटक हूँ और मैं खो गया/गई हूँ। मुझे मदद चाहिए।", zh: "你好，我是旅客，我走丢了，需要帮助。" },
      { local: "मुझे रास्ता नहीं मिल रहा, या जिसके साथ मैं था वह नहीं मिल रहा।", zh: "我找不到路，或者找不到和我在一起的人。" },
      { local: "मैं अभी {place} के पास हूँ।", zh: "我现在在{place}附近。" },
      { local: "मैं हिंदी अच्छी तरह नहीं बोलता/बोलती। कृपया मदद कीजिए।", zh: "我不太会说印地语，请帮帮我。" },
    ],
    "fraud": [
      { local: "नमस्ते, क्या यह पुलिस है? मैं पर्यटक हूँ। मेरे साथ धोखा हुआ है।", zh: "你好，是警察吗？我是旅客，我遇到了诈骗。" },
      { local: "किसी ने मुझे धोखा दिया और मेरा पैसा या जानकारी ले ली।", zh: "有人骗走了我的钱或信息。" },
      { local: "मैं अभी {place} के पास हूँ।", zh: "我现在在{place}附近。" },
      { local: "मैं हिंदी अच्छी तरह नहीं बोलता/बोलती। मैं रिपोर्ट करना चाहता/चाहती हूँ।", zh: "我不太会说印地语，我想报警。" },
    ],
    "theft": [
      { local: "नमस्ते, क्या यह पुलिस है? मैं पर्यटक हूँ। मेरा बटुआ या फ़ोन चोरी हो गया है।", zh: "你好，是警察吗？我是旅客，我的钱包或手机被偷了。" },
      { local: "यह {place} के पास हुआ।", zh: "事情发生在{place}附近。" },
      { local: "मैं हिंदी अच्छी तरह नहीं बोलता/बोलती। कृपया मदद कीजिए।", zh: "我不太会说印地语，请帮帮我。" },
    ],
    "medical": [
      { local: "नमस्ते, मुझे एम्बुलेंस चाहिए। यह चिकित्सा आपात स्थिति है।", zh: "你好，我需要救护车。这是医疗紧急情况。" },
      { local: "कोई घायल है या बहुत बीमार है। कृपया मदद भेजिए।", zh: "有人受伤或病得很重，请派人来。" },
      { local: "हम {place} के पास हैं।", zh: "我们在{place}附近。" },
      { local: "मैं हिंदी अच्छी तरह नहीं बोलता/बोलती।", zh: "我不太会说印地语。" },
    ],
    "traffic": [
      { local: "नमस्ते, मुझे मदद चाहिए। एक सड़क दुर्घटना हुई है।", zh: "你好，我需要帮助。这里发生了交通事故。" },
      { local: "कृपया पुलिस भेजिए। यदि कोई घायल है, तो एम्बुलेंस भी भेजिए।", zh: "请派警察来。如果有人受伤，也请派救护车。" },
      { local: "यह {place} के पास है।", zh: "地点在{place}附近。" },
      { local: "मैं पर्यटक हूँ और हिंदी अच्छी तरह नहीं बोलता/बोलती।", zh: "我是旅客，不太会说印地语。" },
    ],
    "threat": [
      { local: "नमस्ते, पुलिस? मुझे मदद चाहिए। मैं खतरे में हूँ।", zh: "你好，是警察吗？我需要帮助，我有危险。" },
      { local: "मैं पर्यटक हूँ। कृपया पुलिस भेजिए।", zh: "我是旅客，请派警察来。" },
      { local: "मैं अभी {place} के पास हूँ।", zh: "我现在在{place}附近。" },
      { local: "मैं हिंदी अच्छी तरह नहीं बोलता/बोलती।", zh: "我不太会说印地语。" },
    ],
  },
  "hu": {
    "lost-property": [
      { local: "Halló, a rendőrség? Turista vagyok, és segítségre van szükségem.", zh: "你好，是警察吗？我是旅客，需要帮助。" },
      { local: "Elvesztettem az útlevelemet, az irataimat vagy a holmimat.", zh: "我的护照、证件或东西丢了。" },
      { local: "Utoljára a {place} közelében volt nálam.", zh: "我最后一次看见它是在{place}附近。" },
      { local: "Nem beszélek jól magyarul. Kérem, segítsenek.", zh: "我不太会说匈牙利语，请帮帮我。" },
    ],
    "lost-person": [
      { local: "Halló, turista vagyok, és eltévedtem. Segítségre van szükségem.", zh: "你好，我是旅客，我走丢了，需要帮助。" },
      { local: "Nem találom az utat, vagy azt a személyt, akivel együtt voltam.", zh: "我找不到路，或者找不到和我在一起的人。" },
      { local: "Most a {place} közelében vagyok.", zh: "我现在在{place}附近。" },
      { local: "Nem beszélek jól magyarul. Kérem, segítsenek.", zh: "我不太会说匈牙利语，请帮帮我。" },
    ],
    "fraud": [
      { local: "Halló, a rendőrség? Turista vagyok. Atvertek.", zh: "你好，是警察吗？我是旅客，我遇到了诈骗。" },
      { local: "Valaki becsapott, és elvette a pénzemet vagy az adataimat.", zh: "有人骗走了我的钱或信息。" },
      { local: "Most a {place} közelében vagyok.", zh: "我现在在{place}附近。" },
      { local: "Nem beszélek jól magyarul. Feljelentést szeretnék tenni.", zh: "我不太会说匈牙利语，我想报警。" },
    ],
    "theft": [
      { local: "Halló, a rendőrség? Turista vagyok. Ellopták a pénztárcámat vagy a telefonomat.", zh: "你好，是警察吗？我是旅客，我的钱包或手机被偷了。" },
      { local: "Ez a {place} közelében történt.", zh: "事情发生在{place}附近。" },
      { local: "Nem beszélek jól magyarul. Kérem, segítsenek.", zh: "我不太会说匈牙利语，请帮帮我。" },
    ],
    "medical": [
      { local: "Halló, mentőre van szükségem. Ez orvosi vészhelyzet.", zh: "你好，我需要救护车。这是医疗紧急情况。" },
      { local: "Valaki megsérült, vagy nagyon beteg. Kérem, küldjenek segítséget.", zh: "有人受伤或病得很重，请派人来。" },
      { local: "A {place} közelében vagyunk.", zh: "我们在{place}附近。" },
      { local: "Nem beszélek jól magyarul.", zh: "我不太会说匈牙利语。" },
    ],
    "traffic": [
      { local: "Halló, segítségre van szükségem. Közlekedési baleset történt.", zh: "你好，我需要帮助。这里发生了交通事故。" },
      { local: "Kérem, küldjék a rendőrséget. Ha valaki megsérült, küldjenek mentőt is.", zh: "请派警察来。如果有人受伤，也请派救护车。" },
      { local: "A {place} közelében van.", zh: "地点在{place}附近。" },
      { local: "Turista vagyok, és nem beszélek jól magyarul.", zh: "我是旅客，不太会说匈牙利语。" },
    ],
    "threat": [
      { local: "Halló, rendőrség? Segítségre van szükségem. Veszélyben vagyok.", zh: "你好，是警察吗？我需要帮助，我有危险。" },
      { local: "Turista vagyok. Kérem, küldjék a rendőrséget.", zh: "我是旅客，请派警察来。" },
      { local: "Most a {place} közelében vagyok.", zh: "我现在在{place}附近。" },
      { local: "Nem beszélek jól magyarul.", zh: "我不太会说匈牙利语。" },
    ],
  },
  "id": {
    "lost-property": [
      { local: "Halo, ini polisi? Saya wisatawan dan saya butuh bantuan.", zh: "你好，是警察吗？我是旅客，需要帮助。" },
      { local: "Saya kehilangan paspor, identitas, atau barang saya.", zh: "我的护照、证件或东西丢了。" },
      { local: "Terakhir kali saya melihatnya dekat {place}.", zh: "我最后一次看见它是在{place}附近。" },
      { local: "Saya tidak fasih berbahasa Indonesia. Tolong bantu saya.", zh: "我不太会说印尼语，请帮帮我。" },
    ],
    "lost-person": [
      { local: "Halo, saya wisatawan dan saya tersesat. Saya butuh bantuan.", zh: "你好，我是旅客，我走丢了，需要帮助。" },
      { local: "Saya tidak menemukan jalan, atau tidak menemukan orang yang bersama saya.", zh: "我找不到路，或者找不到和我在一起的人。" },
      { local: "Saya sekarang dekat {place}.", zh: "我现在在{place}附近。" },
      { local: "Saya tidak fasih berbahasa Indonesia. Tolong bantu saya.", zh: "我不太会说印尼语，请帮帮我。" },
    ],
    "fraud": [
      { local: "Halo, ini polisi? Saya wisatawan. Saya tertipu.", zh: "你好，是警察吗？我是旅客，我遇到了诈骗。" },
      { local: "Seseorang menipu saya dan mengambil uang atau data saya.", zh: "有人骗走了我的钱或信息。" },
      { local: "Saya sekarang dekat {place}.", zh: "我现在在{place}附近。" },
      { local: "Saya tidak fasih berbahasa Indonesia. Saya ingin membuat laporan.", zh: "我不太会说印尼语，我想报警。" },
    ],
    "theft": [
      { local: "Halo, ini polisi? Saya wisatawan. Dompet atau ponsel saya dicuri.", zh: "你好，是警察吗？我是旅客，我的钱包或手机被偷了。" },
      { local: "Itu terjadi dekat {place}.", zh: "事情发生在{place}附近。" },
      { local: "Saya tidak fasih berbahasa Indonesia. Tolong bantu saya.", zh: "我不太会说印尼语，请帮帮我。" },
    ],
    "medical": [
      { local: "Halo, saya butuh ambulans. Ini keadaan darurat medis.", zh: "你好，我需要救护车。这是医疗紧急情况。" },
      { local: "Ada orang yang terluka atau sangat sakit. Tolong kirim bantuan.", zh: "有人受伤或病得很重，请派人来。" },
      { local: "Kami dekat {place}.", zh: "我们在{place}附近。" },
      { local: "Saya tidak fasih berbahasa Indonesia.", zh: "我不太会说印尼语。" },
    ],
    "traffic": [
      { local: "Halo, saya butuh bantuan. Terjadi kecelakaan lalu lintas.", zh: "你好，我需要帮助。这里发生了交通事故。" },
      { local: "Tolong kirim polisi. Jika ada yang terluka, kirim juga ambulans.", zh: "请派警察来。如果有人受伤，也请派救护车。" },
      { local: "Lokasinya dekat {place}.", zh: "地点在{place}附近。" },
      { local: "Saya wisatawan dan tidak fasih berbahasa Indonesia.", zh: "我是旅客，不太会说印尼语。" },
    ],
    "threat": [
      { local: "Halo, polisi? Saya butuh bantuan. Saya dalam bahaya.", zh: "你好，是警察吗？我需要帮助，我有危险。" },
      { local: "Saya wisatawan. Tolong kirim polisi.", zh: "我是旅客，请派警察来。" },
      { local: "Saya sekarang dekat {place}.", zh: "我现在在{place}附近。" },
      { local: "Saya tidak fasih berbahasa Indonesia.", zh: "我不太会说印尼语。" },
    ],
  },
  "it": {
    "lost-property": [
      { local: "Pronto, è la polizia? Sono un turista e ho bisogno di aiuto.", zh: "你好，是警察吗？我是旅客，需要帮助。" },
      { local: "Ho perso il passaporto, i documenti o i miei effetti personali.", zh: "我的护照、证件或随身物品丢了。" },
      { local: "L'ho visto l'ultima volta vicino a {place}.", zh: "我最后一次看见它是在{place}附近。" },
      { local: "Non parlo bene l'italiano. Per favore, aiutatemi.", zh: "我不太会说意大利语，请帮帮我。" },
    ],
    "lost-person": [
      { local: "Pronto, sono un turista e mi sono perso. Ho bisogno di aiuto.", zh: "你好，我是旅客，我走丢了，需要帮助。" },
      { local: "Non trovo la strada, oppure non trovo la persona con cui ero.", zh: "我找不到路，或者找不到和我在一起的人。" },
      { local: "Adesso sono vicino a {place}.", zh: "我现在在{place}附近。" },
      { local: "Non parlo bene l'italiano. Per favore, aiutatemi.", zh: "我不太会说意大利语，请帮帮我。" },
    ],
    "fraud": [
      { local: "Pronto, è la polizia? Sono un turista. Sono stato truffato.", zh: "你好，是警察吗？我是旅客，我遇到了诈骗。" },
      { local: "Qualcuno mi ha ingannato e ha preso i miei soldi o i miei dati.", zh: "有人骗走了我的钱或信息。" },
      { local: "Adesso sono vicino a {place}.", zh: "我现在在{place}附近。" },
      { local: "Non parlo bene l'italiano. Voglio fare una denuncia.", zh: "我不太会说意大利语，我想报警。" },
    ],
    "theft": [
      { local: "Pronto, è la polizia? Sono un turista. Mi hanno rubato il portafoglio o il telefono.", zh: "你好，是警察吗？我是旅客，我的钱包或手机被偷了。" },
      { local: "È successo vicino a {place}.", zh: "事情发生在{place}附近。" },
      { local: "Non parlo bene l'italiano. Per favore, aiutatemi.", zh: "我不太会说意大利语，请帮帮我。" },
    ],
    "medical": [
      { local: "Pronto, ho bisogno di un'ambulanza. È un'emergenza medica.", zh: "你好，我需要救护车。这是医疗紧急情况。" },
      { local: "Qualcuno è ferito o sta molto male. Per favore, mandate aiuto.", zh: "有人受伤或病得很重，请派人来。" },
      { local: "Siamo vicino a {place}.", zh: "我们在{place}附近。" },
      { local: "Non parlo bene l'italiano.", zh: "我不太会说意大利语。" },
    ],
    "traffic": [
      { local: "Pronto, ho bisogno di aiuto. C'è stato un incidente stradale.", zh: "你好，我需要帮助。这里发生了交通事故。" },
      { local: "Mandate la polizia. Se qualcuno è ferito, mandate anche un'ambulanza.", zh: "请派警察来。如果有人受伤，也请派救护车。" },
      { local: "È vicino a {place}.", zh: "地点在{place}附近。" },
      { local: "Sono un turista e non parlo bene l'italiano.", zh: "我是旅客，不太会说意大利语。" },
    ],
    "threat": [
      { local: "Pronto, polizia? Ho bisogno di aiuto. Sono in pericolo.", zh: "你好，是警察吗？我需要帮助，我有危险。" },
      { local: "Sono un turista. Per favore, mandate la polizia.", zh: "我是旅客，请派警察来。" },
      { local: "Adesso sono vicino a {place}.", zh: "我现在在{place}附近。" },
      { local: "Non parlo bene l'italiano.", zh: "我不太会说意大利语。" },
    ],
  },
  "ja": {
    "lost-property": [
      { local: "もしもし、警察ですか。私は旅行者です。助けてください。", zh: "你好，是警察吗？我是旅客，请帮帮我。" },
      { local: "パスポートや身分証、荷物をなくしました。", zh: "我的护照、证件或行李丢了。" },
      { local: "最後に見たのは{place}の近くです。", zh: "我最后一次看见它是在{place}附近。" },
      { local: "日本語がよく話せません。助けてください。", zh: "我不太会说日语，请帮帮我。" },
    ],
    "lost-person": [
      { local: "もしもし、私は旅行者です。道に迷いました。助けてください。", zh: "你好，我是旅客，我走丢了，请帮帮我。" },
      { local: "行き方が分からないか、一緒にいた人と離れました。", zh: "我找不到路，或者和同伴走散了。" },
      { local: "今は{place}の近くにいます。", zh: "我现在在{place}附近。" },
      { local: "日本語がよく話せません。助けてください。", zh: "我不太会说日语，请帮帮我。" },
    ],
    "fraud": [
      { local: "もしもし、警察ですか。私は旅行者です。詐欺に遭いました。", zh: "你好，是警察吗？我是旅客，我遇到了诈骗。" },
      { local: "騙されて、お金や情報を取られました。", zh: "我被骗了，钱或信息被拿走了。" },
      { local: "今は{place}の近くにいます。", zh: "我现在在{place}附近。" },
      { local: "日本語がよく話せません。被害を届けたいです。", zh: "我不太会说日语，我想报警。" },
    ],
    "theft": [
      { local: "もしもし、警察ですか。私は旅行者です。財布か携帯電話を盗まれました。", zh: "你好，是警察吗？我是旅客，我的钱包或手机被偷了。" },
      { local: "{place}の近くで起きました。", zh: "事情发生在{place}附近。" },
      { local: "日本語がよく話せません。助けてください。", zh: "我不太会说日语，请帮帮我。" },
    ],
    "medical": [
      { local: "もしもし、救急車をお願いします。急病です。", zh: "你好，请派救护车。这是急症。" },
      { local: "怪我をしている人、またはとても具合が悪い人がいます。来てください。", zh: "有人受伤或病得很重，请派人来。" },
      { local: "{place}の近くにいます。", zh: "我们在{place}附近。" },
      { local: "日本語がよく話せません。", zh: "我不太会说日语。" },
    ],
    "traffic": [
      { local: "もしもし、助けてください。交通事故が起きました。", zh: "你好，请帮帮我。这里发生了交通事故。" },
      { local: "警察を呼んでください。けが人がいれば救急車もお願いします。", zh: "请派警察来。如果有人受伤，也请派救护车。" },
      { local: "場所は{place}の近くです。", zh: "地点在{place}附近。" },
      { local: "私は旅行者で、日本語がよく話せません。", zh: "我是旅客，不太会说日语。" },
    ],
    "threat": [
      { local: "もしもし、警察ですか。助けてください。危険です。", zh: "你好，是警察吗？请帮帮我，我有危险。" },
      { local: "私は旅行者です。警察を呼んでください。", zh: "我是旅客，请派警察来。" },
      { local: "今は{place}の近くにいます。", zh: "我现在在{place}附近。" },
      { local: "日本語がよく話せません。", zh: "我不太会说日语。" },
    ],
  },
  "ko": {
    "lost-property": [
      { local: "여보세요, 경찰인가요? 저는 여행객입니다. 도와주세요.", zh: "你好，是警察吗？我是旅客，请帮帮我。" },
      { local: "여권이나 신분증, 물건을 잃어버렸습니다.", zh: "我的护照、证件或东西丢了。" },
      { local: "마지막으로 본 곳은 {place} 근처입니다.", zh: "我最后一次看见它是在{place}附近。" },
      { local: "한국어를 잘 못합니다. 도와주세요.", zh: "我不太会说韩语，请帮帮我。" },
    ],
    "lost-person": [
      { local: "여보세요, 저는 여행객입니다. 길을 잃었습니다. 도와주세요.", zh: "你好，我是旅客，我走丢了，请帮帮我。" },
      { local: "길을 찾을 수 없거나, 함께 있던 사람을 잃어버렸습니다.", zh: "我找不到路，或者和同伴走散了。" },
      { local: "지금은 {place} 근처에 있습니다.", zh: "我现在在{place}附近。" },
      { local: "한국어를 잘 못합니다. 도와주세요.", zh: "我不太会说韩语，请帮帮我。" },
    ],
    "fraud": [
      { local: "여보세요, 경찰인가요? 저는 여행객입니다. 사기를 당했습니다.", zh: "你好，是警察吗？我是旅客，我遇到了诈骗。" },
      { local: "속아서 돈이나 정보를 빼앗겼습니다.", zh: "我被骗了，钱或信息被拿走了。" },
      { local: "지금은 {place} 근처에 있습니다.", zh: "我现在在{place}附近。" },
      { local: "한국어를 잘 못합니다. 신고하고 싶습니다.", zh: "我不太会说韩语，我想报警。" },
    ],
    "theft": [
      { local: "여보세요, 경찰인가요? 저는 여행객입니다. 지갑이나 휴대전화를 도난당했습니다.", zh: "你好，是警察吗？我是旅客，我的钱包或手机被偷了。" },
      { local: "{place} 근처에서 일어났습니다.", zh: "事情发生在{place}附近。" },
      { local: "한국어를 잘 못합니다. 도와주세요.", zh: "我不太会说韩语，请帮帮我。" },
    ],
    "medical": [
      { local: "여보세요, 구급차가 필요합니다. 응급 상황입니다.", zh: "你好，我需要救护车。这是紧急情况。" },
      { local: "다친 사람이나 많이 아픈 사람이 있습니다. 와 주세요.", zh: "有人受伤或病得很重，请派人来。" },
      { local: "{place} 근처에 있습니다.", zh: "我们在{place}附近。" },
      { local: "한국어를 잘 못합니다.", zh: "我不太会说韩语。" },
    ],
    "traffic": [
      { local: "여보세요, 도와주세요. 교통사고가 났습니다.", zh: "你好，请帮帮我。这里发生了交通事故。" },
      { local: "경찰을 보내 주세요. 다친 사람이 있으면 구급차도 보내 주세요.", zh: "请派警察来。如果有人受伤，也请派救护车。" },
      { local: "장소는 {place} 근처입니다.", zh: "地点在{place}附近。" },
      { local: "저는 여행객이고 한국어를 잘 못합니다.", zh: "我是旅客，不太会说韩语。" },
    ],
    "threat": [
      { local: "여보세요, 경찰인가요? 도와주세요. 위험합니다.", zh: "你好，是警察吗？请帮帮我，我有危险。" },
      { local: "저는 여행객입니다. 경찰을 보내 주세요.", zh: "我是旅客，请派警察来。" },
      { local: "지금은 {place} 근처에 있습니다.", zh: "我现在在{place}附近。" },
      { local: "한국어를 잘 못합니다.", zh: "我不太会说韩语。" },
    ],
  },
  "ms": {
    "lost-property": [
      { local: "Halo, ini polis? Saya pelancong dan saya perlukan bantuan.", zh: "你好，是警察吗？我是旅客，需要帮助。" },
      { local: "Saya hilang pasport, kad pengenalan atau barang saya.", zh: "我的护照、证件或东西丢了。" },
      { local: "Kali terakhir saya nampaknya dekat {place}.", zh: "我最后一次看见它是在{place}附近。" },
      { local: "Saya tidak fasih berbahasa Melayu. Tolong bantu saya.", zh: "我不太会说马来语，请帮帮我。" },
    ],
    "lost-person": [
      { local: "Halo, saya pelancong dan saya sesat. Saya perlukan bantuan.", zh: "你好，我是旅客，我走丢了，需要帮助。" },
      { local: "Saya tidak jumpa jalan, atau tidak jumpa orang yang bersama saya.", zh: "我找不到路，或者找不到和我在一起的人。" },
      { local: "Saya sekarang dekat {place}.", zh: "我现在在{place}附近。" },
      { local: "Saya tidak fasih berbahasa Melayu. Tolong bantu saya.", zh: "我不太会说马来语，请帮帮我。" },
    ],
    "fraud": [
      { local: "Halo, ini polis? Saya pelancong. Saya ditipu.", zh: "你好，是警察吗？我是旅客，我遇到了诈骗。" },
      { local: "Seseorang menipu saya dan mengambil wang atau maklumat saya.", zh: "有人骗走了我的钱或信息。" },
      { local: "Saya sekarang dekat {place}.", zh: "我现在在{place}附近。" },
      { local: "Saya tidak fasih berbahasa Melayu. Saya mahu membuat laporan.", zh: "我不太会说马来语，我想报警。" },
    ],
    "theft": [
      { local: "Halo, ini polis? Saya pelancong. Dompet atau telefon saya dicuri.", zh: "你好，是警察吗？我是旅客，我的钱包或手机被偷了。" },
      { local: "Ia berlaku dekat {place}.", zh: "事情发生在{place}附近。" },
      { local: "Saya tidak fasih berbahasa Melayu. Tolong bantu saya.", zh: "我不太会说马来语，请帮帮我。" },
    ],
    "medical": [
      { local: "Halo, saya perlukan ambulans. Ini kecemasan perubatan.", zh: "你好，我需要救护车。这是医疗紧急情况。" },
      { local: "Ada orang cedera atau sangat sakit. Tolong hantar bantuan.", zh: "有人受伤或病得很重，请派人来。" },
      { local: "Kami dekat {place}.", zh: "我们在{place}附近。" },
      { local: "Saya tidak fasih berbahasa Melayu.", zh: "我不太会说马来语。" },
    ],
    "traffic": [
      { local: "Halo, saya perlukan bantuan. Ada kemalangan jalan raya.", zh: "你好，我需要帮助。这里发生了交通事故。" },
      { local: "Tolong hantar polis. Jika ada yang cedera, hantar juga ambulans.", zh: "请派警察来。如果有人受伤，也请派救护车。" },
      { local: "Ia dekat {place}.", zh: "地点在{place}附近。" },
      { local: "Saya pelancong dan tidak fasih berbahasa Melayu.", zh: "我是旅客，不太会说马来语。" },
    ],
    "threat": [
      { local: "Halo, polis? Saya perlukan bantuan. Saya dalam bahaya.", zh: "你好，是警察吗？我需要帮助，我有危险。" },
      { local: "Saya pelancong. Tolong hantar polis.", zh: "我是旅客，请派警察来。" },
      { local: "Saya sekarang dekat {place}.", zh: "我现在在{place}附近。" },
      { local: "Saya tidak fasih berbahasa Melayu.", zh: "我不太会说马来语。" },
    ],
  },
  "nl": {
    "lost-property": [
      { local: "Hallo, is dit de politie? Ik ben toerist en ik heb hulp nodig.", zh: "你好，是警察吗？我是旅客，需要帮助。" },
      { local: "Ik ben mijn paspoort, identiteitsbewijs of spullen kwijt.", zh: "我的护照、证件或东西丢了。" },
      { local: "Ik had het voor het laatst in de buurt van {place}.", zh: "我最后一次看见它是在{place}附近。" },
      { local: "Ik spreek niet goed Nederlands. Help me alstublieft.", zh: "我不太会说荷兰语，请帮帮我。" },
    ],
    "lost-person": [
      { local: "Hallo, ik ben toerist en ik ben verdwaald. Ik heb hulp nodig.", zh: "你好，我是旅客，我走丢了，需要帮助。" },
      { local: "Ik kan de weg niet vinden, of ik kan de persoon niet vinden met wie ik was.", zh: "我找不到路，或者找不到和我在一起的人。" },
      { local: "Ik ben nu in de buurt van {place}.", zh: "我现在在{place}附近。" },
      { local: "Ik spreek niet goed Nederlands. Help me alstublieft.", zh: "我不太会说荷兰语，请帮帮我。" },
    ],
    "fraud": [
      { local: "Hallo, is dit de politie? Ik ben toerist. Ik ben opgelicht.", zh: "你好，是警察吗？我是旅客，我遇到了诈骗。" },
      { local: "Iemand heeft me bedrogen en mijn geld of gegevens meegenomen.", zh: "有人骗走了我的钱或信息。" },
      { local: "Ik ben nu in de buurt van {place}.", zh: "我现在在{place}附近。" },
      { local: "Ik spreek niet goed Nederlands. Ik wil aangifte doen.", zh: "我不太会说荷兰语，我想报警。" },
    ],
    "theft": [
      { local: "Hallo, is dit de politie? Ik ben toerist. Mijn portemonnee of telefoon is gestolen.", zh: "你好，是警察吗？我是旅客，我的钱包或手机被偷了。" },
      { local: "Het is gebeurd in de buurt van {place}.", zh: "事情发生在{place}附近。" },
      { local: "Ik spreek niet goed Nederlands. Help me alstublieft.", zh: "我不太会说荷兰语，请帮帮我。" },
    ],
    "medical": [
      { local: "Hallo, ik heb een ambulance nodig. Dit is een medisch noodgeval.", zh: "你好，我需要救护车。这是医疗紧急情况。" },
      { local: "Iemand is gewond of erg ziek. Stuur alstublieft hulp.", zh: "有人受伤或病得很重，请派人来。" },
      { local: "We zijn in de buurt van {place}.", zh: "我们在{place}附近。" },
      { local: "Ik spreek niet goed Nederlands.", zh: "我不太会说荷兰语。" },
    ],
    "traffic": [
      { local: "Hallo, ik heb hulp nodig. Er is een verkeersongeval gebeurd.", zh: "你好，我需要帮助。这里发生了交通事故。" },
      { local: "Stuur de politie. Als iemand gewond is, stuur dan ook een ambulance.", zh: "请派警察来。如果有人受伤，也请派救护车。" },
      { local: "Het is in de buurt van {place}.", zh: "地点在{place}附近。" },
      { local: "Ik ben toerist en spreek niet goed Nederlands.", zh: "我是旅客，不太会说荷兰语。" },
    ],
    "threat": [
      { local: "Hallo, politie? Ik heb hulp nodig. Ik ben in gevaar.", zh: "你好，是警察吗？我需要帮助，我有危险。" },
      { local: "Ik ben toerist. Stuur alstublieft de politie.", zh: "我是旅客，请派警察来。" },
      { local: "Ik ben nu in de buurt van {place}.", zh: "我现在在{place}附近。" },
      { local: "Ik spreek niet goed Nederlands.", zh: "我不太会说荷兰语。" },
    ],
  },
  "no": {
    "lost-property": [
      { local: "Hallo, er dette politiet? Jeg er turist og trenger hjelp.", zh: "你好，是警察吗？我是旅客，需要帮助。" },
      { local: "Jeg har mistet passet, ID-en eller eiendelene mine.", zh: "我的护照、证件或东西丢了。" },
      { local: "Jeg hadde det sist i nærheten av {place}.", zh: "我最后一次看见它是在{place}附近。" },
      { local: "Jeg snakker ikke godt norsk. Vennligst hjelp meg.", zh: "我不太会说挪威语，请帮帮我。" },
    ],
    "lost-person": [
      { local: "Hallo, jeg er turist og har gått meg vill. Jeg trenger hjelp.", zh: "你好，我是旅客，我走丢了，需要帮助。" },
      { local: "Jeg finner ikke veien, eller personen jeg var sammen med.", zh: "我找不到路，或者找不到和我在一起的人。" },
      { local: "Jeg er nå i nærheten av {place}.", zh: "我现在在{place}附近。" },
      { local: "Jeg snakker ikke godt norsk. Vennligst hjelp meg.", zh: "我不太会说挪威语，请帮帮我。" },
    ],
    "fraud": [
      { local: "Hallo, er dette politiet? Jeg er turist. Jeg har blitt svindlet.", zh: "你好，是警察吗？我是旅客，我遇到了诈骗。" },
      { local: "Noen lurte meg og tok pengene eller opplysningene mine.", zh: "有人骗走了我的钱或信息。" },
      { local: "Jeg er nå i nærheten av {place}.", zh: "我现在在{place}附近。" },
      { local: "Jeg snakker ikke godt norsk. Jeg vil anmelde dette.", zh: "我不太会说挪威语，我想报警。" },
    ],
    "theft": [
      { local: "Hallo, er dette politiet? Jeg er turist. Lommeboken eller telefonen min ble stjålet.", zh: "你好，是警察吗？我是旅客，我的钱包或手机被偷了。" },
      { local: "Det skjedde i nærheten av {place}.", zh: "事情发生在{place}附近。" },
      { local: "Jeg snakker ikke godt norsk. Vennligst hjelp meg.", zh: "我不太会说挪威语，请帮帮我。" },
    ],
    "medical": [
      { local: "Hallo, jeg trenger en ambulanse. Dette er en medisinsk nødsituasjon.", zh: "你好，我需要救护车。这是医疗紧急情况。" },
      { local: "Noen er skadet eller svært syk. Vennligst send hjelp.", zh: "有人受伤或病得很重，请派人来。" },
      { local: "Vi er i nærheten av {place}.", zh: "我们在{place}附近。" },
      { local: "Jeg snakker ikke godt norsk.", zh: "我不太会说挪威语。" },
    ],
    "traffic": [
      { local: "Hallo, jeg trenger hjelp. Det har skjedd en trafikkulykke.", zh: "你好，我需要帮助。这里发生了交通事故。" },
      { local: "Send politiet. Hvis noen er skadet, send også en ambulanse.", zh: "请派警察来。如果有人受伤，也请派救护车。" },
      { local: "Det er i nærheten av {place}.", zh: "地点在{place}附近。" },
      { local: "Jeg er turist og snakker ikke godt norsk.", zh: "我是旅客，不太会说挪威语。" },
    ],
    "threat": [
      { local: "Hallo, politiet? Jeg trenger hjelp. Jeg er i fare.", zh: "你好，是警察吗？我需要帮助，我有危险。" },
      { local: "Jeg er turist. Vennligst send politiet.", zh: "我是旅客，请派警察来。" },
      { local: "Jeg er nå i nærheten av {place}.", zh: "我现在在{place}附近。" },
      { local: "Jeg snakker ikke godt norsk.", zh: "我不太会说挪威语。" },
    ],
  },
  "pl": {
    "lost-property": [
      { local: "Halo, czy to policja? Jestem turystą i potrzebuję pomocy.", zh: "你好，是警察吗？我是旅客，需要帮助。" },
      { local: "Zgubiłem paszport, dokumenty albo rzeczy.", zh: "我的护照、证件或东西丢了。" },
      { local: "Ostatnio miałem to w pobliżu {place}.", zh: "我最后一次看见它是在{place}附近。" },
      { local: "Słabo mówię po polsku. Proszę o pomoc.", zh: "我不太会说波兰语，请帮帮我。" },
    ],
    "lost-person": [
      { local: "Halo, jestem turystą i zgubiłem się. Potrzebuję pomocy.", zh: "你好，我是旅客，我走丢了，需要帮助。" },
      { local: "Nie mogę znaleźć drogi albo osoby, z którą byłem.", zh: "我找不到路，或者找不到和我在一起的人。" },
      { local: "Teraz jestem w pobliżu {place}.", zh: "我现在在{place}附近。" },
      { local: "Słabo mówię po polsku. Proszę o pomoc.", zh: "我不太会说波兰语，请帮帮我。" },
    ],
    "fraud": [
      { local: "Halo, czy to policja? Jestem turystą. Zostałem oszukany.", zh: "你好，是警察吗？我是旅客，我遇到了诈骗。" },
      { local: "Ktoś mnie oszukał i zabrał pieniądze albo dane.", zh: "有人骗走了我的钱或信息。" },
      { local: "Teraz jestem w pobliżu {place}.", zh: "我现在在{place}附近。" },
      { local: "Słabo mówię po polsku. Chcę zgłosić sprawę.", zh: "我不太会说波兰语，我想报警。" },
    ],
    "theft": [
      { local: "Halo, czy to policja? Jestem turystą. Skradziono mi portfel albo telefon.", zh: "你好，是警察吗？我是旅客，我的钱包或手机被偷了。" },
      { local: "To stało się w pobliżu {place}.", zh: "事情发生在{place}附近。" },
      { local: "Słabo mówię po polsku. Proszę o pomoc.", zh: "我不太会说波兰语，请帮帮我。" },
    ],
    "medical": [
      { local: "Halo, potrzebuję karetki. To nagły wypadek medyczny.", zh: "你好，我需要救护车。这是医疗紧急情况。" },
      { local: "Ktoś jest ranny albo bardzo chory. Proszę przysłać pomoc.", zh: "有人受伤或病得很重，请派人来。" },
      { local: "Jesteśmy w pobliżu {place}.", zh: "我们在{place}附近。" },
      { local: "Słabo mówię po polsku.", zh: "我不太会说波兰语。" },
    ],
    "traffic": [
      { local: "Halo, potrzebuję pomocy. Doszło do wypadku drogowego.", zh: "你好，我需要帮助。这里发生了交通事故。" },
      { local: "Proszę przysłać policję. Jeśli ktoś jest ranny, proszę też o karetkę.", zh: "请派警察来。如果有人受伤，也请派救护车。" },
      { local: "To jest w pobliżu {place}.", zh: "地点在{place}附近。" },
      { local: "Jestem turystą i słabo mówię po polsku.", zh: "我是旅客，不太会说波兰语。" },
    ],
    "threat": [
      { local: "Halo, policja? Potrzebuję pomocy. Jestem w niebezpieczeństwie.", zh: "你好，是警察吗？我需要帮助，我有危险。" },
      { local: "Jestem turystą. Proszę przysłać policję.", zh: "我是旅客，请派警察来。" },
      { local: "Teraz jestem w pobliżu {place}.", zh: "我现在在{place}附近。" },
      { local: "Słabo mówię po polsku.", zh: "我不太会说波兰语。" },
    ],
  },
  "pt": {
    "lost-property": [
      { local: "Alô, é a polícia? Sou turista e preciso de ajuda.", zh: "你好，是警察吗？我是旅客，需要帮助。" },
      { local: "Perdi o meu passaporte, documento ou os meus pertences.", zh: "我的护照、证件或随身物品丢了。" },
      { local: "Vi pela última vez perto de {place}.", zh: "我最后一次看见它是在{place}附近。" },
      { local: "Não falo bem português. Por favor, ajudem-me.", zh: "我不太会说葡萄牙语，请帮帮我。" },
    ],
    "lost-person": [
      { local: "Alô, sou turista e estou perdido. Preciso de ajuda.", zh: "你好，我是旅客，我走丢了，需要帮助。" },
      { local: "Não encontro o caminho, ou não encontro a pessoa com quem eu estava.", zh: "我找不到路，或者找不到和我在一起的人。" },
      { local: "Agora estou perto de {place}.", zh: "我现在在{place}附近。" },
      { local: "Não falo bem português. Por favor, ajudem-me.", zh: "我不太会说葡萄牙语，请帮帮我。" },
    ],
    "fraud": [
      { local: "Alô, é a polícia? Sou turista. Acho que fui enganado.", zh: "你好，是警察吗？我是旅客，我遇到了诈骗。" },
      { local: "Alguém me enganou e ficou com o meu dinheiro ou as minhas informações.", zh: "有人骗走了我的钱或信息。" },
      { local: "Agora estou perto de {place}.", zh: "我现在在{place}附近。" },
      { local: "Não falo bem português. Quero fazer uma denúncia.", zh: "我不太会说葡萄牙语，我想报警。" },
    ],
    "theft": [
      { local: "Alô, é a polícia? Sou turista. Roubaram a minha carteira ou o meu telemóvel.", zh: "你好，是警察吗？我是旅客，我的钱包或手机被偷了。" },
      { local: "Aconteceu perto de {place}.", zh: "事情发生在{place}附近。" },
      { local: "Não falo bem português. Por favor, ajudem-me.", zh: "我不太会说葡萄牙语，请帮帮我。" },
    ],
    "medical": [
      { local: "Alô, preciso de uma ambulância. É uma emergência médica.", zh: "你好，我需要救护车。这是医疗紧急情况。" },
      { local: "Alguém está ferido ou muito doente. Por favor, enviem ajuda.", zh: "有人受伤或病得很重，请派人来。" },
      { local: "Estamos perto de {place}.", zh: "我们在{place}附近。" },
      { local: "Não falo bem português.", zh: "我不太会说葡萄牙语。" },
    ],
    "traffic": [
      { local: "Alô, preciso de ajuda. Houve um acidente de trânsito.", zh: "你好，我需要帮助。这里发生了交通事故。" },
      { local: "Enviem a polícia. Se alguém estiver ferido, enviem também uma ambulância.", zh: "请派警察来。如果有人受伤，也请派救护车。" },
      { local: "É perto de {place}.", zh: "地点在{place}附近。" },
      { local: "Sou turista e não falo bem português.", zh: "我是旅客，不太会说葡萄牙语。" },
    ],
    "threat": [
      { local: "Alô, polícia? Preciso de ajuda. Estou em perigo.", zh: "你好，是警察吗？我需要帮助，我有危险。" },
      { local: "Sou turista. Por favor, enviem a polícia.", zh: "我是旅客，请派警察来。" },
      { local: "Agora estou perto de {place}.", zh: "我现在在{place}附近。" },
      { local: "Não falo bem português.", zh: "我不太会说葡萄牙语。" },
    ],
  },
  "ro": {
    "lost-property": [
      { local: "Alo, este poliția? Sunt turist și am nevoie de ajutor.", zh: "你好，是警察吗？我是旅客，需要帮助。" },
      { local: "Mi-am pierdut pașaportul, actele sau lucrurile.", zh: "我的护照、证件或东西丢了。" },
      { local: "L-am avut ultima dată lângă {place}.", zh: "我最后一次看见它是在{place}附近。" },
      { local: "Nu vorbesc bine românește. Vă rog, ajutați-mă.", zh: "我不太会说罗马尼亚语，请帮帮我。" },
    ],
    "lost-person": [
      { local: "Alo, sunt turist și m-am rătăcit. Am nevoie de ajutor.", zh: "你好，我是旅客，我走丢了，需要帮助。" },
      { local: "Nu găsesc drumul sau persoana cu care eram.", zh: "我找不到路，或者找不到和我在一起的人。" },
      { local: "Acum sunt lângă {place}.", zh: "我现在在{place}附近。" },
      { local: "Nu vorbesc bine românește. Vă rog, ajutați-mă.", zh: "我不太会说罗马尼亚语，请帮帮我。" },
    ],
    "fraud": [
      { local: "Alo, este poliția? Sunt turist. Am fost înșelat.", zh: "你好，是警察吗？我是旅客，我遇到了诈骗。" },
      { local: "Cineva m-a păcălit și mi-a luat banii sau datele.", zh: "有人骗走了我的钱或信息。" },
      { local: "Acum sunt lângă {place}.", zh: "我现在在{place}附近。" },
      { local: "Nu vorbesc bine românește. Vreau să fac o plângere.", zh: "我不太会说罗马尼亚语，我想报警。" },
    ],
    "theft": [
      { local: "Alo, este poliția? Sunt turist. Mi-au fost furate portofelul sau telefonul.", zh: "你好，是警察吗？我是旅客，我的钱包或手机被偷了。" },
      { local: "S-a întâmplat lângă {place}.", zh: "事情发生在{place}附近。" },
      { local: "Nu vorbesc bine românește. Vă rog, ajutați-mă.", zh: "我不太会说罗马尼亚语，请帮帮我。" },
    ],
    "medical": [
      { local: "Alo, am nevoie de o ambulanță. Este o urgență medicală.", zh: "你好，我需要救护车。这是医疗紧急情况。" },
      { local: "Cineva este rănit sau foarte bolnav. Vă rog, trimiteți ajutor.", zh: "有人受伤或病得很重，请派人来。" },
      { local: "Suntem lângă {place}.", zh: "我们在{place}附近。" },
      { local: "Nu vorbesc bine românește.", zh: "我不太会说罗马尼亚语。" },
    ],
    "traffic": [
      { local: "Alo, am nevoie de ajutor. A avut loc un accident rutier.", zh: "你好，我需要帮助。这里发生了交通事故。" },
      { local: "Trimiteți poliția. Dacă este cineva rănit, trimiteți și o ambulanță.", zh: "请派警察来。如果有人受伤，也请派救护车。" },
      { local: "Este lângă {place}.", zh: "地点在{place}附近。" },
      { local: "Sunt turist și nu vorbesc bine românește.", zh: "我是旅客，不太会说罗马尼亚语。" },
    ],
    "threat": [
      { local: "Alo, poliția? Am nevoie de ajutor. Sunt în pericol.", zh: "你好，是警察吗？我需要帮助，我有危险。" },
      { local: "Sunt turist. Vă rog, trimiteți poliția.", zh: "我是旅客，请派警察来。" },
      { local: "Acum sunt lângă {place}.", zh: "我现在在{place}附近。" },
      { local: "Nu vorbesc bine românește.", zh: "我不太会说罗马尼亚语。" },
    ],
  },
  "ru": {
    "lost-property": [
      { local: "Алло, это полиция? Я турист, мне нужна помощь.", zh: "你好，是警察吗？我是旅客，需要帮助。" },
      { local: "Я потерял паспорт, документы или вещи.", zh: "我的护照、证件或东西丢了。" },
      { local: "В последний раз я видел это рядом с {place}.", zh: "我最后一次看见它是在{place}附近。" },
      { local: "Я плохо говорю по-русски. Пожалуйста, помогите.", zh: "我不太会说俄语，请帮帮我。" },
    ],
    "lost-person": [
      { local: "Алло, я турист, я заблудился. Мне нужна помощь.", zh: "你好，我是旅客，我走丢了，需要帮助。" },
      { local: "Я не могу найти дорогу или человека, с которым я был.", zh: "我找不到路，或者找不到和我在一起的人。" },
      { local: "Сейчас я рядом с {place}.", zh: "我现在在{place}附近。" },
      { local: "Я плохо говорю по-русски. Пожалуйста, помогите.", zh: "我不太会说俄语，请帮帮我。" },
    ],
    "fraud": [
      { local: "Алло, это полиция? Я турист. Меня обманули.", zh: "你好，是警察吗？我是旅客，我遇到了诈骗。" },
      { local: "Меня обманули и забрали деньги или данные.", zh: "有人骗走了我的钱或信息。" },
      { local: "Сейчас я рядом с {place}.", zh: "我现在在{place}附近。" },
      { local: "Я плохо говорю по-русски. Хочу подать заявление.", zh: "我不太会说俄语，我想报警。" },
    ],
    "theft": [
      { local: "Алло, это полиция? Я турист. У меня украли кошелёк или телефон.", zh: "你好，是警察吗？我是旅客，我的钱包或手机被偷了。" },
      { local: "Это случилось рядом с {place}.", zh: "事情发生在{place}附近。" },
      { local: "Я плохо говорю по-русски. Пожалуйста, помогите.", zh: "我不太会说俄语，请帮帮我。" },
    ],
    "medical": [
      { local: "Алло, мне нужна скорая помощь. Это неотложная ситуация.", zh: "你好，我需要救护车。这是紧急情况。" },
      { local: "Кто-то ранен или очень плохо себя чувствует. Пришлите помощь.", zh: "有人受伤或病得很重，请派人来。" },
      { local: "Мы рядом с {place}.", zh: "我们在{place}附近。" },
      { local: "Я плохо говорю по-русски.", zh: "我不太会说俄语。" },
    ],
    "traffic": [
      { local: "Алло, мне нужна помощь. Произошла дорожная авария.", zh: "你好，我需要帮助。这里发生了交通事故。" },
      { local: "Пришлите полицию. Если есть раненые, пришлите также скорую.", zh: "请派警察来。如果有人受伤，也请派救护车。" },
      { local: "Это рядом с {place}.", zh: "地点在{place}附近。" },
      { local: "Я турист и плохо говорю по-русски.", zh: "我是旅客，不太会说俄语。" },
    ],
    "threat": [
      { local: "Алло, полиция? Мне нужна помощь. Я в опасности.", zh: "你好，是警察吗？我需要帮助，我有危险。" },
      { local: "Я турист. Пожалуйста, пришлите полицию.", zh: "我是旅客，请派警察来。" },
      { local: "Сейчас я рядом с {place}.", zh: "我现在在{place}附近。" },
      { local: "Я плохо говорю по-русски.", zh: "我不太会说俄语。" },
    ],
  },
  "sv": {
    "lost-property": [
      { local: "Hej, är det polisen? Jag är turist och behöver hjälp.", zh: "你好，是警察吗？我是旅客，需要帮助。" },
      { local: "Jag har tappat mitt pass, ID eller mina saker.", zh: "我的护照、证件或东西丢了。" },
      { local: "Jag hade det senast nära {place}.", zh: "我最后一次看见它是在{place}附近。" },
      { local: "Jag talar inte bra svenska. Hjälp mig tack.", zh: "我不太会说瑞典语，请帮帮我。" },
    ],
    "lost-person": [
      { local: "Hej, jag är turist och har gått vilse. Jag behöver hjälp.", zh: "你好，我是旅客，我走丢了，需要帮助。" },
      { local: "Jag hittar inte vägen, eller personen jag var med.", zh: "我找不到路，或者找不到和我在一起的人。" },
      { local: "Jag är nu nära {place}.", zh: "我现在在{place}附近。" },
      { local: "Jag talar inte bra svenska. Hjälp mig tack.", zh: "我不太会说瑞典语，请帮帮我。" },
    ],
    "fraud": [
      { local: "Hej, är det polisen? Jag är turist. Jag har blivit lurad.", zh: "你好，是警察吗？我是旅客，我遇到了诈骗。" },
      { local: "Någon lurade mig och tog mina pengar eller uppgifter.", zh: "有人骗走了我的钱或信息。" },
      { local: "Jag är nu nära {place}.", zh: "我现在在{place}附近。" },
      { local: "Jag talar inte bra svenska. Jag vill göra en anmälan.", zh: "我不太会说瑞典语，我想报警。" },
    ],
    "theft": [
      { local: "Hej, är det polisen? Jag är turist. Min plånbok eller telefon blev stulen.", zh: "你好，是警察吗？我是旅客，我的钱包或手机被偷了。" },
      { local: "Det hände nära {place}.", zh: "事情发生在{place}附近。" },
      { local: "Jag talar inte bra svenska. Hjälp mig tack.", zh: "我不太会说瑞典语，请帮帮我。" },
    ],
    "medical": [
      { local: "Hej, jag behöver en ambulans. Det är ett medicinskt nödläge.", zh: "你好，我需要救护车。这是医疗紧急情况。" },
      { local: "Någon är skadad eller mycket sjuk. Skicka hjälp tack.", zh: "有人受伤或病得很重，请派人来。" },
      { local: "Vi är nära {place}.", zh: "我们在{place}附近。" },
      { local: "Jag talar inte bra svenska.", zh: "我不太会说瑞典语。" },
    ],
    "traffic": [
      { local: "Hej, jag behöver hjälp. Det har skett en trafikolycka.", zh: "你好，我需要帮助。这里发生了交通事故。" },
      { local: "Skicka polisen. Om någon är skadad, skicka också en ambulans.", zh: "请派警察来。如果有人受伤，也请派救护车。" },
      { local: "Det är nära {place}.", zh: "地点在{place}附近。" },
      { local: "Jag är turist och talar inte bra svenska.", zh: "我是旅客，不太会说瑞典语。" },
    ],
    "threat": [
      { local: "Hej, polisen? Jag behöver hjälp. Jag är i fara.", zh: "你好，是警察吗？我需要帮助，我有危险。" },
      { local: "Jag är turist. Skicka polisen tack.", zh: "我是旅客，请派警察来。" },
      { local: "Jag är nu nära {place}.", zh: "我现在在{place}附近。" },
      { local: "Jag talar inte bra svenska.", zh: "我不太会说瑞典语。" },
    ],
  },
  "th": {
    "lost-property": [
      { local: "สวัสดีครับ/ค่ะ นี่ตำรวจไหม ฉันเป็นนักท่องเที่ยวและต้องการความช่วยเหลือ", zh: "你好，是警察吗？我是旅客，需要帮助。" },
      { local: "ฉันทำพาสปอร์ต บัตร หรือของหาย", zh: "我的护照、证件或东西丢了。" },
      { local: "เห็นครั้งสุดท้ายใกล้ {place}", zh: "我最后一次看见它是在{place}附近。" },
      { local: "ฉันพูดภาษาไทยได้ไม่ดี กรุณาช่วยด้วย", zh: "我不太会说泰语，请帮帮我。" },
    ],
    "lost-person": [
      { local: "สวัสดีครับ/ค่ะ ฉันเป็นนักท่องเที่ยวและหลงทาง ต้องการความช่วยเหลือ", zh: "你好，我是旅客，我走丢了，需要帮助。" },
      { local: "ฉันหาทางไม่เจอ หรือหาคนที่มาด้วยกันไม่เจอ", zh: "我找不到路，或者找不到和我在一起的人。" },
      { local: "ตอนนี้อยู่ใกล้ {place}", zh: "我现在在{place}附近。" },
      { local: "ฉันพูดภาษาไทยได้ไม่ดี กรุณาช่วยด้วย", zh: "我不太会说泰语，请帮帮我。" },
    ],
    "fraud": [
      { local: "สวัสดีครับ/ค่ะ นี่ตำรวจไหม ฉันเป็นนักท่องเที่ยว ฉันถูกหลอกลวง", zh: "你好，是警察吗？我是旅客，我遇到了诈骗。" },
      { local: "มีคนหลอกและเอาเงินหรือข้อมูลไป", zh: "有人骗走了我的钱或信息。" },
      { local: "ตอนนี้อยู่ใกล้ {place}", zh: "我现在在{place}附近。" },
      { local: "ฉันพูดภาษาไทยได้ไม่ดี อยากแจ้งความ", zh: "我不太会说泰语，我想报警。" },
    ],
    "theft": [
      { local: "สวัสดีครับ/ค่ะ นี่ตำรวจไหม ฉันเป็นนักท่องเที่ยว กระเป๋าเงินหรือมือถือถูกขโมย", zh: "你好，是警察吗？我是旅客，我的钱包或手机被偷了。" },
      { local: "เกิดเหตุใกล้ {place}", zh: "事情发生在{place}附近。" },
      { local: "ฉันพูดภาษาไทยได้ไม่ดี กรุณาช่วยด้วย", zh: "我不太会说泰语，请帮帮我。" },
    ],
    "medical": [
      { local: "สวัสดีครับ/ค่ะ ฉันต้องการรถพยาบาล เป็นเหตุฉุกเฉินทางการแพทย์", zh: "你好，我需要救护车。这是医疗紧急情况。" },
      { local: "มีคนบาดเจ็บหรือป่วยหนัก กรุณาส่งความช่วยเหลือมา", zh: "有人受伤或病得很重，请派人来。" },
      { local: "เราอยู่ใกล้ {place}", zh: "我们在{place}附近。" },
      { local: "ฉันพูดภาษาไทยได้ไม่ดี", zh: "我不太会说泰语。" },
    ],
    "traffic": [
      { local: "สวัสดีครับ/ค่ะ ฉันต้องการความช่วยเหลือ มีอุบัติเหตุทางรถ", zh: "你好，我需要帮助。这里发生了交通事故。" },
      { local: "กรุณาส่งตำรวจมา ถ้ามีคนเจ็บ กรุณาส่งรถพยาบาลด้วย", zh: "请派警察来。如果有人受伤，也请派救护车。" },
      { local: "ที่เกิดเหตุใกล้ {place}", zh: "地点在{place}附近。" },
      { local: "ฉันเป็นนักท่องเที่ยวและพูดภาษาไทยได้ไม่ดี", zh: "我是旅客，不太会说泰语。" },
    ],
    "threat": [
      { local: "สวัสดีครับ/ค่ะ นี่ตำรวจไหม ฉันต้องการความช่วยเหลือ ฉันตกอยู่ในอันตราย", zh: "你好，是警察吗？我需要帮助，我有危险。" },
      { local: "ฉันเป็นนักท่องเที่ยว กรุณาส่งตำรวจมา", zh: "我是旅客，请派警察来。" },
      { local: "ตอนนี้อยู่ใกล้ {place}", zh: "我现在在{place}附近。" },
      { local: "ฉันพูดภาษาไทยได้ไม่ดี", zh: "我不太会说泰语。" },
    ],
  },
  "tr": {
    "lost-property": [
      { local: "Alo, polis mi? Turistim ve yardıma ihtiyacım var.", zh: "你好，是警察吗？我是旅客，需要帮助。" },
      { local: "Pasaportumu, kimliğimi veya eşyalarımı kaybettim.", zh: "我的护照、证件或东西丢了。" },
      { local: "En son {place} yakınında gördüm.", zh: "我最后一次看见它是在{place}附近。" },
      { local: "Türkçem iyi değil. Lütfen bana yardım edin.", zh: "我不太会说土耳其语，请帮帮我。" },
    ],
    "lost-person": [
      { local: "Alo, turistim ve kayboldum. Yardıma ihtiyacım var.", zh: "你好，我是旅客，我走丢了，需要帮助。" },
      { local: "Yolumu bulamıyorum ya da birlikte olduğum kişiyi bulamıyorum.", zh: "我找不到路，或者找不到和我在一起的人。" },
      { local: "Şu an {place} yakınındayım.", zh: "我现在在{place}附近。" },
      { local: "Türkçem iyi değil. Lütfen bana yardım edin.", zh: "我不太会说土耳其语，请帮帮我。" },
    ],
    "fraud": [
      { local: "Alo, polis mi? Turistim. Dolandırıldım.", zh: "你好，是警察吗？我是旅客，我遇到了诈骗。" },
      { local: "Biri beni kandırdı ve paramı veya bilgilerimi aldı.", zh: "有人骗走了我的钱或信息。" },
      { local: "Şu an {place} yakınındayım.", zh: "我现在在{place}附近。" },
      { local: "Türkçem iyi değil. Şikayet etmek istiyorum.", zh: "我不太会说土耳其语，我想报警。" },
    ],
    "theft": [
      { local: "Alo, polis mi? Turistim. Cüzdanım veya telefonum çalındı.", zh: "你好，是警察吗？我是旅客，我的钱包或手机被偷了。" },
      { local: "Olay {place} yakınında oldu.", zh: "事情发生在{place}附近。" },
      { local: "Türkçem iyi değil. Lütfen bana yardım edin.", zh: "我不太会说土耳其语，请帮帮我。" },
    ],
    "medical": [
      { local: "Alo, ambulansa ihtiyacım var. Bu tıbbi bir acil durum.", zh: "你好，我需要救护车。这是医疗紧急情况。" },
      { local: "Birisi yaralı veya çok hasta. Lütfen yardım gönderin.", zh: "有人受伤或病得很重，请派人来。" },
      { local: "{place} yakınındayız.", zh: "我们在{place}附近。" },
      { local: "Türkçem iyi değil.", zh: "我不太会说土耳其语。" },
    ],
    "traffic": [
      { local: "Alo, yardıma ihtiyacım var. Bir trafik kazası oldu.", zh: "你好，我需要帮助。这里发生了交通事故。" },
      { local: "Lütfen polis gönderin. Yaralı varsa ambulans da gönderin.", zh: "请派警察来。如果有人受伤，也请派救护车。" },
      { local: "Yer {place} yakını.", zh: "地点在{place}附近。" },
      { local: "Turistim ve Türkçem iyi değil.", zh: "我是旅客，不太会说土耳其语。" },
    ],
    "threat": [
      { local: "Alo, polis mi? Yardıma ihtiyacım var. Tehlikedeyim.", zh: "你好，是警察吗？我需要帮助，我有危险。" },
      { local: "Turistim. Lütfen polis gönderin.", zh: "我是旅客，请派警察来。" },
      { local: "Şu an {place} yakınındayım.", zh: "我现在在{place}附近。" },
      { local: "Türkçem iyi değil.", zh: "我不太会说土耳其语。" },
    ],
  },
  "uk": {
    "lost-property": [
      { local: "Алло, це поліція? Я турист, мені потрібна допомога.", zh: "你好，是警察吗？我是旅客，需要帮助。" },
      { local: "Я загубив паспорт, документи або речі.", zh: "我的护照、证件或东西丢了。" },
      { local: "Востаннє я бачив це біля {place}.", zh: "我最后一次看见它是在{place}附近。" },
      { local: "Я погано розмовляю українською. Будь ласка, допоможіть.", zh: "我不太会说乌克兰语，请帮帮我。" },
    ],
    "lost-person": [
      { local: "Алло, я турист, я заблукав. Мені потрібна допомога.", zh: "你好，我是旅客，我走丢了，需要帮助。" },
      { local: "Я не можу знайти дорогу або людину, з якою я був.", zh: "我找不到路，或者找不到和我在一起的人。" },
      { local: "Зараз я біля {place}.", zh: "我现在在{place}附近。" },
      { local: "Я погано розмовляю українською. Будь ласка, допоможіть.", zh: "我不太会说乌克兰语，请帮帮我。" },
    ],
    "fraud": [
      { local: "Алло, це поліція? Я турист. Мене обманули.", zh: "你好，是警察吗？我是旅客，我遇到了诈骗。" },
      { local: "Мене обманули і забрали гроші або дані.", zh: "有人骗走了我的钱或信息。" },
      { local: "Зараз я біля {place}.", zh: "我现在在{place}附近。" },
      { local: "Я погано розмовляю українською. Хочу подати заяву.", zh: "我不太会说乌克兰语，我想报警。" },
    ],
    "theft": [
      { local: "Алло, це поліція? Я турист. У мене вкрали гаманець або телефон.", zh: "你好，是警察吗？我是旅客，我的钱包或手机被偷了。" },
      { local: "Це сталося біля {place}.", zh: "事情发生在{place}附近。" },
      { local: "Я погано розмовляю українською. Будь ласка, допоможіть.", zh: "我不太会说乌克兰语，请帮帮我。" },
    ],
    "medical": [
      { local: "Алло, мені потрібна швидка допомога. Це невідкладна ситуація.", zh: "你好，我需要救护车。这是紧急情况。" },
      { local: "Хтось поранений або дуже погано себе почуває. Надішліть допомогу.", zh: "有人受伤或病得很重，请派人来。" },
      { local: "Ми біля {place}.", zh: "我们在{place}附近。" },
      { local: "Я погано розмовляю українською.", zh: "我不太会说乌克兰语。" },
    ],
    "traffic": [
      { local: "Алло, мені потрібна допомога. Сталася дорожня аварія.", zh: "你好，我需要帮助。这里发生了交通事故。" },
      { local: "Надішліть поліцію. Якщо є поранені, надішліть також швидку.", zh: "请派警察来。如果有人受伤，也请派救护车。" },
      { local: "Це біля {place}.", zh: "地点在{place}附近。" },
      { local: "Я турист і погано розмовляю українською.", zh: "我是旅客，不太会说乌克兰语。" },
    ],
    "threat": [
      { local: "Алло, поліція? Мені потрібна допомога. Я в небезпеці.", zh: "你好，是警察吗？我需要帮助，我有危险。" },
      { local: "Я турист. Будь ласка, надішліть поліцію.", zh: "我是旅客，请派警察来。" },
      { local: "Зараз я біля {place}.", zh: "我现在在{place}附近。" },
      { local: "Я погано розмовляю українською.", zh: "我不太会说乌克兰语。" },
    ],
  },
  "vi": {
    "lost-property": [
      { local: "Alo, đây là cảnh sát phải không? Tôi là khách du lịch và cần giúp đỡ.", zh: "你好，是警察吗？我是旅客，需要帮助。" },
      { local: "Tôi đã làm mất hộ chiếu, giấy tờ hoặc đồ đạc.", zh: "我的护照、证件或东西丢了。" },
      { local: "Lần cuối tôi thấy nó là gần {place}.", zh: "我最后一次看见它是在{place}附近。" },
      { local: "Tôi nói tiếng Việt không giỏi. Xin hãy giúp tôi.", zh: "我不太会说越南语，请帮帮我。" },
    ],
    "lost-person": [
      { local: "Alo, tôi là khách du lịch và tôi bị lạc. Tôi cần giúp đỡ.", zh: "你好，我是旅客，我走丢了，需要帮助。" },
      { local: "Tôi không tìm được đường, hoặc không tìm được người đi cùng.", zh: "我找不到路，或者找不到和我在一起的人。" },
      { local: "Bây giờ tôi ở gần {place}.", zh: "我现在在{place}附近。" },
      { local: "Tôi nói tiếng Việt không giỏi. Xin hãy giúp tôi.", zh: "我不太会说越南语，请帮帮我。" },
    ],
    "fraud": [
      { local: "Alo, đây là cảnh sát phải không? Tôi là khách du lịch. Tôi bị lừa đảo.", zh: "你好，是警察吗？我是旅客，我遇到了诈骗。" },
      { local: "Có người lừa tôi và lấy tiền hoặc thông tin của tôi.", zh: "有人骗走了我的钱或信息。" },
      { local: "Bây giờ tôi ở gần {place}.", zh: "我现在在{place}附近。" },
      { local: "Tôi nói tiếng Việt không giỏi. Tôi muốn trình báo.", zh: "我不太会说越南语，我想报警。" },
    ],
    "theft": [
      { local: "Alo, đây là cảnh sát phải không? Tôi là khách du lịch. Ví hoặc điện thoại của tôi bị mất trộm.", zh: "你好，是警察吗？我是旅客，我的钱包或手机被偷了。" },
      { local: "Chuyện xảy ra gần {place}.", zh: "事情发生在{place}附近。" },
      { local: "Tôi nói tiếng Việt không giỏi. Xin hãy giúp tôi.", zh: "我不太会说越南语，请帮帮我。" },
    ],
    "medical": [
      { local: "Alo, tôi cần xe cấp cứu. Đây là tình huống y tế khẩn cấp.", zh: "你好，我需要救护车。这是医疗紧急情况。" },
      { local: "Có người bị thương hoặc rất nặng. Xin hãy cử người đến.", zh: "有人受伤或病得很重，请派人来。" },
      { local: "Chúng tôi ở gần {place}.", zh: "我们在{place}附近。" },
      { local: "Tôi nói tiếng Việt không giỏi.", zh: "我不太会说越南语。" },
    ],
    "traffic": [
      { local: "Alo, tôi cần giúp đỡ. Có tai nạn giao thông.", zh: "你好，我需要帮助。这里发生了交通事故。" },
      { local: "Xin hãy cử cảnh sát đến. Nếu có người bị thương, hãy cử cả xe cấp cứu.", zh: "请派警察来。如果有人受伤，也请派救护车。" },
      { local: "Ở gần {place}.", zh: "地点在{place}附近。" },
      { local: "Tôi là khách du lịch và nói tiếng Việt không giỏi.", zh: "我是旅客，不太会说越南语。" },
    ],
    "threat": [
      { local: "Alo, cảnh sát à? Tôi cần giúp đỡ. Tôi đang gặp nguy hiểm.", zh: "你好，是警察吗？我需要帮助，我有危险。" },
      { local: "Tôi là khách du lịch. Xin hãy cử cảnh sát đến.", zh: "我是旅客，请派警察来。" },
      { local: "Bây giờ tôi ở gần {place}.", zh: "我现在在{place}附近。" },
      { local: "Tôi nói tiếng Việt không giỏi.", zh: "我不太会说越南语。" },
    ],
  },
  "zh-Hans": {
    "lost-property": [
      { local: "你好，是警察吗？我是旅客，需要帮助。", zh: "你好，是警察吗？我是旅客，需要帮助。" },
      { local: "我的护照、证件或随身物品丢了。", zh: "我的护照、证件或随身物品丢了。" },
      { local: "我最后一次看见它是在{place}附近。", zh: "我最后一次看见它是在{place}附近。" },
      { local: "请帮帮我。", zh: "请帮帮我。" },
    ],
    "lost-person": [
      { local: "你好，我是旅客，我走丢了，需要帮助。", zh: "你好，我是旅客，我走丢了，需要帮助。" },
      { local: "我找不到路，或者找不到和我在一起的人。", zh: "我找不到路，或者找不到和我在一起的人。" },
      { local: "我现在在{place}附近。", zh: "我现在在{place}附近。" },
      { local: "请帮帮我。", zh: "请帮帮我。" },
    ],
    "fraud": [
      { local: "你好，是警察吗？我是旅客，我遇到了诈骗。", zh: "你好，是警察吗？我是旅客，我遇到了诈骗。" },
      { local: "有人骗走了我的钱或信息。", zh: "有人骗走了我的钱或信息。" },
      { local: "我现在在{place}附近。", zh: "我现在在{place}附近。" },
      { local: "请帮我报警。", zh: "请帮我报警。" },
    ],
    "theft": [
      { local: "你好，是警察吗？我是旅客，我的钱包或手机被偷了。", zh: "你好，是警察吗？我是旅客，我的钱包或手机被偷了。" },
      { local: "事情发生在{place}附近。", zh: "事情发生在{place}附近。" },
      { local: "请帮帮我。", zh: "请帮帮我。" },
    ],
    "medical": [
      { local: "你好，我需要救护车。这是医疗紧急情况。", zh: "你好，我需要救护车。这是医疗紧急情况。" },
      { local: "有人受伤或病得很重，请派人来。", zh: "有人受伤或病得很重，请派人来。" },
      { local: "我们在{place}附近。", zh: "我们在{place}附近。" },
    ],
    "traffic": [
      { local: "你好，我需要帮助。这里发生了交通事故。", zh: "你好，我需要帮助。这里发生了交通事故。" },
      { local: "请派警察来。如果有人受伤，也请派救护车。", zh: "请派警察来。如果有人受伤，也请派救护车。" },
      { local: "地点在{place}附近。", zh: "地点在{place}附近。" },
      { local: "我是旅客。", zh: "我是旅客。" },
    ],
    "threat": [
      { local: "你好，是警察吗？我需要帮助，我有危险。", zh: "你好，是警察吗？我需要帮助，我有危险。" },
      { local: "我是旅客，请派警察来。", zh: "我是旅客，请派警察来。" },
      { local: "我现在在{place}附近。", zh: "我现在在{place}附近。" },
    ],
  },
  "zh-Hant": {
    "lost-property": [
      { local: "你好，是警察嗎？我是旅客，需要幫忙。", zh: "你好，是警察吗？我是旅客，需要帮助。" },
      { local: "我的護照、證件或隨身物品不見了。", zh: "我的护照、证件或随身物品丢了。" },
      { local: "我最後一次看到它是在{place}附近。", zh: "我最后一次看见它是在{place}附近。" },
      { local: "請幫幫我。", zh: "请帮帮我。" },
    ],
    "lost-person": [
      { local: "你好，我是旅客，我走丟了，需要幫忙。", zh: "你好，我是旅客，我走丢了，需要帮助。" },
      { local: "我找不到路，或者找不到和我在一起的人。", zh: "我找不到路，或者找不到和我在一起的人。" },
      { local: "我現在在{place}附近。", zh: "我现在在{place}附近。" },
      { local: "請幫幫我。", zh: "请帮帮我。" },
    ],
    "fraud": [
      { local: "你好，是警察嗎？我是旅客，我遇到詐騙了。", zh: "你好，是警察吗？我是旅客，我遇到了诈骗。" },
      { local: "有人騙走了我的錢或資料。", zh: "有人骗走了我的钱或信息。" },
      { local: "我現在在{place}附近。", zh: "我现在在{place}附近。" },
      { local: "請幫我報案。", zh: "请帮我报警。" },
    ],
    "theft": [
      { local: "你好，是警察嗎？我是旅客，我的錢包或手機被偷了。", zh: "你好，是警察吗？我是旅客，我的钱包或手机被偷了。" },
      { local: "事情發生在{place}附近。", zh: "事情发生在{place}附近。" },
      { local: "請幫幫我。", zh: "请帮帮我。" },
    ],
    "medical": [
      { local: "你好，我需要救護車。這是醫療緊急情況。", zh: "你好，我需要救护车。这是医疗紧急情况。" },
      { local: "有人受傷或病得很重，請派人來。", zh: "有人受伤或病得很重，请派人来。" },
      { local: "我們在{place}附近。", zh: "我们在{place}附近。" },
    ],
    "traffic": [
      { local: "你好，我需要幫忙。這裡發生了交通事故。", zh: "你好，我需要帮助。这里发生了交通事故。" },
      { local: "請派警察來。如果有人受傷，也請派救護車。", zh: "请派警察来。如果有人受伤，也请派救护车。" },
      { local: "地點在{place}附近。", zh: "地点在{place}附近。" },
      { local: "我是旅客。", zh: "我是旅客。" },
    ],
    "threat": [
      { local: "你好，是警察嗎？我需要幫忙，我有危險。", zh: "你好，是警察吗？我需要帮助，我有危险。" },
      { local: "我是旅客，請派警察來。", zh: "我是旅客，请派警察来。" },
      { local: "我現在在{place}附近。", zh: "我现在在{place}附近。" },
    ],
  },
};


const LANG_BY_ISO: Record<string, string> = {
  JP: "ja", KR: "ko", KP: "ko",
  CN: "zh-Hans", SG: "en", TW: "zh-Hant", HK: "zh-Hant", MO: "zh-Hant",
  FR: "fr", BE: "fr", LU: "fr", MC: "fr", SN: "fr", CI: "fr", ML: "fr",
  BF: "fr", NE: "fr", TG: "fr", BJ: "fr", GA: "fr", CG: "fr", CD: "fr",
  CM: "fr", MG: "fr", HT: "fr", GN: "fr", RW: "fr", BI: "fr", TD: "fr",
  CF: "fr", DJ: "fr", KM: "fr", VU: "fr", NC: "fr", PF: "fr", RE: "fr",
  MQ: "fr", GP: "fr", GF: "fr", YT: "fr", WF: "fr",
  DE: "de", AT: "de", LI: "de", CH: "de",
  ES: "es", MX: "es", AR: "es", CL: "es", CO: "es", PE: "es", VE: "es",
  EC: "es", GT: "es", CU: "es", BO: "es", DO: "es", HN: "es", PY: "es",
  SV: "es", NI: "es", CR: "es", PA: "es", UY: "es", PR: "es", GQ: "es",
  IT: "it", SM: "it", VA: "it",
  PT: "pt", BR: "pt", AO: "pt", MZ: "pt", CV: "pt", GW: "pt", ST: "pt", TL: "pt",
  NL: "nl", SR: "nl", AW: "nl", CW: "nl", BQ: "nl",
  RU: "ru", BY: "ru", KZ: "ru", KG: "ru",
  UA: "uk",
  PL: "pl",
  CZ: "cs",
  GR: "el", CY: "el",
  TR: "tr",
  SA: "ar", AE: "ar", EG: "ar", QA: "ar", KW: "ar", BH: "ar", OM: "ar",
  JO: "ar", LB: "ar", IQ: "ar", MA: "ar", TN: "ar", DZ: "ar", LY: "ar",
  YE: "ar", PS: "ar", MR: "ar", SD: "ar", SO: "ar",
  TH: "th",
  VN: "vi",
  ID: "id",
  MY: "ms", BN: "ms",
  IN: "hi",
  IL: "he",
  SE: "sv",
  DK: "da",
  NO: "no",
  FI: "fi",
  HU: "hu",
  RO: "ro", MD: "ro",
  US: "en", GB: "en", AU: "en", NZ: "en", CA: "en", IE: "en", ZA: "en",
  PH: "en", NG: "en", KE: "en", GH: "en", JM: "en", TT: "en", MT: "en",
  ZW: "en", UG: "en", TZ: "en",
};

export function languageForCountry(iso: string): string {
  const code = iso.trim().toUpperCase() === "UK" ? "GB" : iso.trim().toUpperCase();
  return LANG_BY_ISO[code] || "en";
}

export function languageNameZh(lang: string): string {
  const key = lang.trim();
  try {
    const name = new Intl.DisplayNames(["zh"], { type: "language" }).of(key);
    if (name) return name;
  } catch {
    // ignore
  }
  return key;
}

export function isChineseLang(lang: string): boolean {
  return lang === "zh-Hans" || lang === "zh-Hant" || lang === "zh";
}

function resolveLang(lang: string): { lang: string; usedFallback: boolean } {
  if (PHRASES[lang]) return { lang, usedFallback: false };
  const base = lang.split("-")[0];
  if (base === "zh") {
    if (/-hant|tw|hk|mo/i.test(lang) && PHRASES["zh-Hant"]) {
      return { lang: "zh-Hant", usedFallback: false };
    }
    if (PHRASES["zh-Hans"]) return { lang: "zh-Hans", usedFallback: false };
  }
  if (PHRASES[base]) return { lang: base, usedFallback: false };
  return { lang: "en", usedFallback: true };
}

export function phrasesFor(
  id: PhraseSituationId,
  lang: string,
  place: string | null,
): { lang: string; phrases: Phrase[]; usedFallback: boolean } {
  const resolved = resolveLang(lang);
  const rows = PHRASES[resolved.lang]?.[id] ?? PHRASES.en[id];
  const usedFallback = resolved.usedFallback || !PHRASES[resolved.lang]?.[id];
  const phrases: Phrase[] = [];
  for (const row of rows) {
    if (row.local.includes("{place}") || row.zh.includes("{place}")) {
      if (!place) continue;
      phrases.push({
        local: row.local.replaceAll("{place}", place),
        zh: row.zh.replaceAll("{place}", place),
      });
    } else {
      phrases.push(row);
    }
  }
  return { lang: usedFallback ? "en" : resolved.lang, phrases, usedFallback };
}

export function supportedPhraseLangs(): string[] {
  return Object.keys(PHRASES).sort();
}
