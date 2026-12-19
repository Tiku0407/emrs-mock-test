/* भाषा खंड की हस्तलिखित सामग्री: अंग्रेज़ी, हिंदी, छत्तीसगढ़ी (हर सेट के लिए एक-एक इकाई)
   आइटम: {q, c (सही), w:[3 गलत], e, d}  */
const I=(q,c,w,e,d='M',t)=>({q,c,w,e,d,t});

/* ---------------- अंग्रेज़ी ---------------- */
const ENG=[
{ t:'Passage: The Rice Bowl',
  x:`Chhattisgarh is known as the Rice Bowl of India. Farmers here grow many varieties of rice. In June, when the first rains arrive, they plough their fields with bullocks and sow the seeds. In August the green fields look like a soft carpet. By November the grains turn golden and the harvest begins. Whole families work together, cutting the crop and tying it in bundles. At the end of the season the farmers celebrate by sharing food with everyone in the village.`,
  comp:[
   I('What is Chhattisgarh known as?','The Rice Bowl of India',['The Sugar Bowl of India','The Land of Rivers','The Land of Mountains'],'The first sentence says Chhattisgarh is known as the Rice Bowl of India.','E','Comprehension: fact'),
   I('When do the farmers sow the seeds?','When the first rains arrive in June',['In November after the harvest','In August when the fields are green','In winter when it is cold'],'The passage says that in June, when the first rains arrive, farmers plough and sow.','E','Comprehension: fact'),
   I('How do the fields look in August?','Like a soft green carpet',['Golden and ready to cut','Dry and brown','Full of water like a lake'],'In August the green fields look like a soft carpet.','E','Comprehension: fact'),
   I('The word “harvest” in the passage means —','cutting and gathering the ripe crop',['sowing seeds in the field','ploughing with bullocks','selling grain in the market'],'The harvest begins when the grains turn golden: it is the cutting and gathering of the crop.','M','Vocabulary in context'),
   I('Which title suits the passage best?','The Rice Farmers of Chhattisgarh',['A Rainy Day in June','Bullocks and Carts','A Village Fair'],'The whole passage describes how rice is grown and harvested in Chhattisgarh.','M','Comprehension: title')],
  gram:[
   I('He ___ to school every day.','goes',['go','going','gone'],'The subject “He” is singular, so the present-tense verb takes -es: “goes”.','E','Grammar: verb form'),
   I('There is ___ elephant in the zoo.','an',['a','the','some'],'“Elephant” begins with a vowel sound, so we use “an”.','E','Grammar: articles'),
   I('Choose the correct plural of “child”.','children',['childs','childrens','childes'],'“Child” has an irregular plural: children.','E','Grammar: plural'),
   I('Choose the word opposite in meaning to “brave”.','cowardly',['bold','strong','fearless'],'“Brave” means not afraid; its opposite is “cowardly”.','M','Vocabulary: antonym'),
   I('The sun rises ___ the east.','in',['on','at','from'],'We say “in the east”: the preposition “in” is used with directions.','M','Grammar: preposition')]},
{ t:'Passage: The School Garden',
  x:`Our school has a small garden behind the library. Every Saturday, the students of Class 5 water the plants and remove the weeds. Last month they planted marigolds, tomatoes and spinach. Ms. Anita, the science teacher, taught them to make compost from dry leaves and vegetable peels. The tomatoes ripened first, and the children carried them home proudly. The principal said the garden had taught them patience, teamwork and love for nature.`,
  comp:[
   I('Where is the school garden?','Behind the library',['In front of the gate','Beside the playground','On the school roof'],'The first sentence says the garden is behind the library.','E','Comprehension: fact'),
   I('Who taught the children to make compost?','Ms. Anita',['The principal','The librarian','The gardener'],'Ms. Anita, the science teacher, taught them to make compost.','E','Comprehension: fact'),
   I('What was the compost made from?','Dry leaves and vegetable peels',['Cow dung and straw','Paper and plastic','Sand and stones'],'The passage says compost was made from dry leaves and vegetable peels.','E','Comprehension: fact'),
   I('The word “patience” means —','the ability to wait calmly',['the habit of speaking loudly','the power to run fast','a feeling of great anger'],'Patience means being able to wait calmly without getting upset.','M','Vocabulary in context'),
   I('What did the children carry home proudly?','Tomatoes',['Marigolds','Spinach','Compost'],'The tomatoes ripened first, and the children carried them home proudly.','M','Comprehension: detail')],
  gram:[
   I('The children ___ playing in the park.','are',['is','was','has'],'“Children” is plural and the action is going on now, so we use “are playing”.','E','Grammar: verb form'),
   I('Choose the past tense of “buy”.','bought',['buyed','boughten','buying'],'“Buy” is an irregular verb; its past tense is “bought”.','E','Grammar: tense'),
   I('Choose the word closest in meaning to “begin”.','start',['stop','end','finish'],'“Begin” and “start” have the same meaning.','E','Vocabulary: synonym'),
   I('She is good ___ drawing.','at',['in','on','to'],'We say “good at” a skill, so the correct word is “at”.','M','Grammar: preposition'),
   I('Choose the correctly spelt word.','Beautiful',['Beutiful','Beatiful','Beautifull'],'The correct spelling is B-e-a-u-t-i-f-u-l.','M','Spelling')]},
{ t:'Passage: The Lost Umbrella',
  x:`It was raining heavily when Ravi left school. He saw a small girl standing under a tree, shivering. She had forgotten her umbrella at home. Ravi had only one umbrella, but he did not think twice. He gave it to her and walked home in the rain. The next day he had a cold, but he was happy. When the girl's mother came to thank him, she gave him a box of sweets. Ravi smiled and shared them with his friends.`,
  comp:[
   I('Why was the girl standing under the tree?','She did not have an umbrella',['She was waiting for her mother','She was tired of walking','She was looking for Ravi'],'She had forgotten her umbrella at home, so she stood under a tree.','E','Comprehension: fact'),
   I('What did Ravi do for the girl?','He gave her his umbrella',['He took her home in a car','He called her mother','He bought her sweets'],'Ravi gave his only umbrella to the girl.','E','Comprehension: fact'),
   I('Why did Ravi catch a cold?','He walked home in the rain',['He ate too many sweets','He played in the sun','He forgot his school bag'],'He walked home in the rain without an umbrella, and the next day he had a cold.','E','Comprehension: cause'),
   I('“He did not think twice” means he —','decided quickly without hesitation',['thought about it for a long time','refused to help','forgot what to do'],'The phrase means he acted at once, without any doubt.','M','Vocabulary: phrase'),
   I('Which quality of Ravi is shown in the story?','Kindness',['Laziness','Anger','Greed'],'Ravi helped a stranger even though it caused him trouble, which shows kindness.','M','Comprehension: inference')],
  gram:[
   I('Yesterday I ___ my homework.','finished',['finish','finishes','finishing'],'“Yesterday” shows past time, so the verb must be in the past tense: “finished”.','E','Grammar: tense'),
   I('Neither of the boys ___ present.','was',['were','are','have been'],'“Neither” takes a singular verb, so “was” is correct.','M','Grammar: agreement'),
   I('Choose the word opposite in meaning to “heavy”.','light',['tall','loud','dark'],'The opposite of heavy is light.','E','Vocabulary: antonym'),
   I('This is the book ___ I told you about.','that',['who','whom','whose'],'For a thing we use the relative pronoun “that” (or “which”), not “who”.','M','Grammar: pronoun'),
   I('Choose the correct plural of “box”.','boxes',['boxs','boxies','boxen'],'Nouns ending in -x take -es in the plural: boxes.','E','Grammar: plural')]},
{ t:'Passage: Water Is Precious',
  x:`Water covers most of the Earth, but only a small part of it is fit for drinking. We use water for cooking, bathing, washing and farming. Yet many people waste it by leaving taps open. A dripping tap can waste hundreds of litres in a month. We should close taps tightly, reuse water for plants and collect rainwater. If we save water today, there will be enough for tomorrow.`,
  comp:[
   I('How much of the Earth\'s water is fit for drinking?','Only a small part',['All of it','Most of it','Exactly half of it'],'The passage says only a small part of the water is fit for drinking.','E','Comprehension: fact'),
   I('What can waste hundreds of litres in a month?','A dripping tap',['A closed tap','A rain barrel','A water bottle'],'A dripping tap can waste hundreds of litres in a month.','E','Comprehension: fact'),
   I('Which of these is a way to save water, according to the passage?','Reusing water for plants',['Leaving taps open','Washing cars every day','Throwing water on the road'],'The passage suggests reusing water for plants.','E','Comprehension: fact'),
   I('The word “precious” means —','very valuable',['very large','very dirty','very old'],'Something precious is of great value.','M','Vocabulary in context'),
   I('What is the main message of the passage?','We should save water',['We should drink more water','Water is found only in rivers','Farming needs no water'],'The passage ends by asking us to save water today so that there is enough tomorrow.','M','Comprehension: theme')],
  gram:[
   I('He has been ill ___ Monday.','since',['for','from','by'],'“Since” is used with a point of time (Monday); “for” is used with a period.','M','Grammar: preposition'),
   I('She sings ___ than her sister.','better',['good','best','more good'],'The comparative of “good/well” is “better”.','M','Grammar: comparison'),
   I('Choose one word for “a person who teaches”.','teacher',['doctor','farmer','driver'],'A person who teaches is a teacher.','E','Vocabulary: one word'),
   I('Water ___ at 100 °C.','boils',['boil','boiled','boiling'],'A scientific fact is written in the simple present; the singular subject takes “boils”.','E','Grammar: verb form'),
   I('Choose the word opposite in meaning to “waste”.','save',['spill','throw','break'],'To waste is to use carelessly; to save is the opposite.','E','Vocabulary: antonym')]},
{ t:'Passage: Raju and the Library',
  x:`Raju loved stories, but his family could not afford many books. One day his teacher took the class to the village library. Raju was amazed to see shelves full of books. He borrowed a book about birds and read it in two days. After that he visited the library every week. Soon he knew the names of fifty birds. When the school held a quiz, Raju won the first prize. He thanked the library and his teacher.`,
  comp:[
   I('Why did Raju not have many books?','His family could not afford them',['He did not like reading','The school had no library','He lost all of his books'],'The passage says his family could not afford many books.','E','Comprehension: fact'),
   I('Who took the class to the library?','The teacher',['The principal','Raju\'s father','The librarian'],'One day his teacher took the class to the village library.','E','Comprehension: fact'),
   I('What did Raju borrow first?','A book about birds',['A book of stories about kings','A book of maps','A book of poems'],'He borrowed a book about birds.','E','Comprehension: fact'),
   I('How many birds did Raju come to know by name?','Fifty',['Five','Fifteen','One hundred'],'Soon he knew the names of fifty birds.','M','Comprehension: detail'),
   I('The word “amazed” means —','very surprised',['very sleepy','very angry','very sad'],'To be amazed is to be greatly surprised.','M','Vocabulary in context')],
  gram:[
   I('The books ___ on the table.','are',['is','was','has'],'“Books” is plural, so the verb “are” is used.','E','Grammar: agreement'),
   I('He is taller ___ me.','than',['then','from','to'],'We use “than” to compare two things.','E','Grammar: comparison'),
   I('She has ___ her lunch.','eaten',['ate','eat','eating'],'After “has” we use the past participle: eaten.','M','Grammar: tense'),
   I('Choose the word opposite in meaning to “borrow”.','lend',['keep','take','buy'],'To borrow is to take for some time; to lend is to give for some time.','M','Vocabulary: antonym'),
   I('I saw ___ one-eyed man.','a',['an','the','some'],'“One-eyed” begins with the sound “w”, a consonant sound, so we use “a”.','D','Grammar: articles')]}
];

/* ---------------- हिंदी ---------------- */
const HIN=[
{ t:'गद्यांश: नदी की सीख',
  x:`नदी पहाड़ों से निकलकर मैदानों की ओर बहती है। रास्ते में उसे पत्थर, चट्टानें और मोड़ मिलते हैं, पर वह रुकती नहीं। वह खेतों को पानी देती है और प्यासे पशु-पक्षियों की प्यास बुझाती है। अंत में वह समुद्र में मिल जाती है। नदी हमें सिखाती है कि कठिनाइयों से घबराए बिना निरंतर आगे बढ़ते रहना चाहिए और दूसरों की सेवा करनी चाहिए।`,
  comp:[
   I('नदी कहाँ से निकलती है?','पहाड़ों से',['समुद्र से','खेतों से','गाँव से'],'पहली पंक्ति: नदी पहाड़ों से निकलकर मैदानों की ओर बहती है।','E','गद्यांश बोध: तथ्य'),
   I('नदी अंत में कहाँ मिल जाती है?','समुद्र में',['पहाड़ में','तालाब में','कुएँ में'],'गद्यांश के अनुसार अंत में वह समुद्र में मिल जाती है।','E','गद्यांश बोध: तथ्य'),
   I('नदी किसकी प्यास बुझाती है?','पशु-पक्षियों की',['केवल मनुष्यों की','केवल पेड़ों की','पत्थरों की'],'नदी खेतों को पानी देती है और प्यासे पशु-पक्षियों की प्यास बुझाती है।','E','गद्यांश बोध: तथ्य'),
   I('“निरंतर” शब्द का अर्थ क्या है?','लगातार',['कभी-कभी','धीरे-धीरे','अचानक'],'“निरंतर” का अर्थ है बिना रुके, लगातार।','M','शब्दार्थ'),
   I('नदी हमें क्या सिखाती है?','कठिनाइयों से घबराए बिना आगे बढ़ना और सेवा करना',['पहाड़ पर रहना','एक जगह रुके रहना','केवल अपना भला सोचना'],'अंतिम वाक्य में यही सीख दी गई है।','M','गद्यांश बोध: सार')],
  gram:[
   I('“जल” का पर्यायवाची शब्द कौन-सा है?','नीर',['अग्नि','पवन','धरा'],'जल, नीर, पानी — ये समान अर्थ वाले शब्द हैं।','E','शब्द-ज्ञान: पर्यायवाची'),
   I('“कठिन” का विलोम शब्द क्या है?','सरल',['जटिल','मुश्किल','भारी'],'कठिन का विलोम सरल (आसान) है।','E','शब्द-ज्ञान: विलोम'),
   I('“नदी” का बहुवचन क्या होगा?','नदियाँ',['नदीयाँ','नदिया','नदीएँ'],'इकारांत स्त्रीलिंग शब्दों का बहुवचन “-याँ” जोड़कर बनता है: नदी → नदियाँ।','M','व्याकरण: वचन'),
   I('इनमें से पुल्लिंग शब्द कौन-सा है?','पर्वत',['नदी','चट्टान','झील'],'नदी, चट्टान और झील स्त्रीलिंग हैं; पर्वत पुल्लिंग है।','M','व्याकरण: लिंग'),
   I('“वह खेतों को पानी देती है।” इस वाक्य में संज्ञा शब्द कौन-सा है?','खेतों',['वह','को','देती'],'“वह” सर्वनाम, “देती” क्रिया और “को” कारक-चिह्न है; “खेतों” संज्ञा है।','D','व्याकरण: संज्ञा')]},
{ t:'गद्यांश: सच्चा मित्र',
  x:`रमन और सोहन दो मित्र थे। एक दिन जंगल से लौटते समय रमन को रास्ते में सोने का एक सिक्का मिला। सोहन ने कहा कि इसे अपने पास रख लो, किसी को पता नहीं चलेगा। रमन ने मना कर दिया और सिक्का गाँव के मुखिया को सौंप दिया। मुखिया ने उसकी ईमानदारी की प्रशंसा की और पूरे गाँव के सामने उसे सम्मानित किया। सोहन को अपनी सलाह पर शर्म आई।`,
  comp:[
   I('रमन को रास्ते में क्या मिला?','सोने का एक सिक्का',['चाँदी की अँगूठी','पैसों की थैली','एक पुरानी किताब'],'रमन को रास्ते में सोने का एक सिक्का मिला।','E','गद्यांश बोध: तथ्य'),
   I('रमन ने सिक्का किसे सौंपा?','गाँव के मुखिया को',['सोहन को','अपने पिता को','शिक्षक को'],'रमन ने सिक्का गाँव के मुखिया को सौंप दिया।','E','गद्यांश बोध: तथ्य'),
   I('सोहन ने रमन को क्या सलाह दी?','सिक्का अपने पास रख लेने की',['सिक्का फेंक देने की','मुखिया को देने की','सिक्का बेच देने की'],'सोहन ने कहा कि इसे अपने पास रख लो, किसी को पता नहीं चलेगा।','E','गद्यांश बोध: तथ्य'),
   I('“प्रशंसा” शब्द का अर्थ है —','तारीफ़',['निंदा','शिकायत','सज़ा'],'प्रशंसा का अर्थ तारीफ़ करना है।','M','शब्दार्थ'),
   I('इस कहानी से हमें क्या शिक्षा मिलती है?','हमें ईमानदार रहना चाहिए',['हमें चीज़ें छिपा लेनी चाहिए','मित्र की हर सलाह माननी चाहिए','जंगल में नहीं जाना चाहिए'],'रमन की ईमानदारी की प्रशंसा हुई — इससे ईमानदारी की शिक्षा मिलती है।','M','गद्यांश बोध: सार')],
  gram:[
   I('“ईमानदार” का विलोम शब्द क्या है?','बेईमान',['सच्चा','भला','निर्धन'],'ईमानदार का विलोम बेईमान होता है।','E','शब्द-ज्ञान: विलोम'),
   I('“लड़की” का बहुवचन क्या है?','लड़कियाँ',['लड़कीयाँ','लड़कियाँएँ','लड़कीएँ'],'इकारांत स्त्रीलिंग शब्द में “ई” के स्थान पर “इयाँ” लगता है: लड़की → लड़कियाँ।','M','व्याकरण: वचन'),
   I('“मित्र” का पर्यायवाची शब्द कौन-सा है?','दोस्त',['शत्रु','पड़ोसी','अतिथि'],'मित्र और दोस्त समानार्थी हैं।','E','शब्द-ज्ञान: पर्यायवाची'),
   I('मुहावरा “आँखों का तारा” का अर्थ क्या है?','बहुत प्यारा',['बहुत दूर','बहुत चमकीला','बहुत कमज़ोर'],'आँखों का तारा = बहुत प्यारा।','M','मुहावरे'),
   I('सही वर्तनी वाला शब्द चुनिए।','प्रशंसा',['प्रसंशा','परशंसा','प्रशन्सा'],'सही वर्तनी “प्रशंसा” है।','D','वर्तनी')]},
{ t:'गद्यांश: वर्षा ऋतु',
  x:`वर्षा ऋतु में आकाश काले बादलों से भर जाता है। बिजली चमकती है और ठंडी हवा चलने लगती है। मोर पंख फैलाकर नाचते हैं और मेंढक टर्र-टर्र करने लगते हैं। किसान खुश होकर खेतों में बीज बोते हैं। नदियाँ, तालाब और कुएँ पानी से भर जाते हैं। इस ऋतु में कभी-कभी बाढ़ भी आ जाती है, इसलिए हमें सावधान रहना चाहिए।`,
  comp:[
   I('वर्षा ऋतु में आकाश किससे भर जाता है?','काले बादलों से',['सफ़ेद धुएँ से','पतंगों से','तारों से'],'पहली पंक्ति: आकाश काले बादलों से भर जाता है।','E','गद्यांश बोध: तथ्य'),
   I('पंख फैलाकर कौन नाचता है?','मोर',['तोता','कबूतर','कौआ'],'गद्यांश के अनुसार मोर पंख फैलाकर नाचते हैं।','E','गद्यांश बोध: तथ्य'),
   I('वर्षा ऋतु में किसान खेतों में क्या करते हैं?','बीज बोते हैं',['फसल काटते हैं','मेला लगाते हैं','पतंग उड़ाते हैं'],'किसान खुश होकर खेतों में बीज बोते हैं।','E','गद्यांश बोध: तथ्य'),
   I('“सावधान” शब्द का अर्थ है —','सतर्क',['लापरवाह','उदास','थका हुआ'],'सावधान का अर्थ है सतर्क, चौकन्ना।','M','शब्दार्थ'),
   I('गद्यांश के अनुसार वर्षा ऋतु की एक हानि क्या है?','बाढ़ आ जाना',['पेड़ सूख जाना','ठंड बढ़ जाना','बिजली न चमकना'],'कभी-कभी बाढ़ भी आ जाती है, इसलिए सावधान रहना चाहिए।','M','गद्यांश बोध: तथ्य')],
  gram:[
   I('“आकाश” का पर्यायवाची शब्द कौन-सा है?','गगन',['धरती','सागर','पर्वत'],'आकाश, गगन, नभ — समानार्थी शब्द हैं।','E','शब्द-ज्ञान: पर्यायवाची'),
   I('“ठंडा” का विलोम शब्द क्या है?','गरम',['सर्द','शीतल','नरम'],'ठंडा का विलोम गरम है।','E','शब्द-ज्ञान: विलोम'),
   I('“मेंढक टर्र-टर्र करता है।” इस वाक्य में क्रिया शब्द कौन-सा है?','करता है',['मेंढक','टर्र-टर्र','वाक्य'],'काम होने का बोध कराने वाले शब्द “करता है” को क्रिया कहते हैं।','M','व्याकरण: क्रिया'),
   I('“तुम कहाँ जा रहे हो__” — रिक्त स्थान पर कौन-सा विराम चिह्न लगेगा?','?',['।','!',','],'प्रश्न पूछने वाले वाक्य के अंत में प्रश्नवाचक चिह्न (?) लगता है।','M','व्याकरण: विराम चिह्न'),
   I('“मोर” का स्त्रीलिंग रूप क्या है?','मोरनी',['मोरी','मोराइन','मोरिका'],'मोर का स्त्रीलिंग मोरनी होता है।','D','व्याकरण: लिंग')]},
{ t:'गद्यांश: स्वच्छता',
  x:`स्वच्छता हमारे जीवन का एक आवश्यक अंग है। जहाँ सफ़ाई होती है, वहाँ बीमारियाँ कम फैलती हैं। हमें प्रतिदिन स्नान करना चाहिए, हाथ धोकर भोजन करना चाहिए और अपने घर तथा आस-पास की जगह को साफ़ रखना चाहिए। कचरा कूड़ेदान में ही डालना चाहिए। यदि सब मिलकर प्रयास करें तो हमारा गाँव और शहर सुंदर तथा स्वस्थ बन सकता है।`,
  comp:[
   I('जहाँ सफ़ाई होती है, वहाँ क्या कम फैलता है?','बीमारियाँ',['पानी','हवा','रोशनी'],'जहाँ सफ़ाई होती है, वहाँ बीमारियाँ कम फैलती हैं।','E','गद्यांश बोध: तथ्य'),
   I('भोजन करने से पहले हमें क्या करना चाहिए?','हाथ धोना',['सो जाना','टहलना','पानी पीना'],'गद्यांश में कहा गया है कि हाथ धोकर भोजन करना चाहिए।','E','गद्यांश बोध: तथ्य'),
   I('कचरा कहाँ डालना चाहिए?','कूड़ेदान में',['सड़क पर','नदी में','पड़ोसी के घर के सामने'],'कचरा कूड़ेदान में ही डालना चाहिए।','E','गद्यांश बोध: तथ्य'),
   I('“आवश्यक” शब्द का अर्थ है —','ज़रूरी',['बेकार','कठिन','पुराना'],'आवश्यक का अर्थ ज़रूरी होता है।','M','शब्दार्थ'),
   I('इस गद्यांश का सबसे उपयुक्त शीर्षक क्या होगा?','स्वच्छता का महत्त्व',['बीमारियों के नाम','नहाने की विधि','कचरे का व्यापार'],'पूरा गद्यांश स्वच्छता के महत्त्व और उसके उपायों के बारे में है।','M','गद्यांश बोध: शीर्षक')],
  gram:[
   I('“स्वच्छ” का विलोम शब्द क्या है?','गंदा',['साफ़','निर्मल','उजला'],'स्वच्छ का विलोम गंदा (अस्वच्छ) है।','E','शब्द-ज्ञान: विलोम'),
   I('“घर” का पर्यायवाची शब्द कौन-सा है?','मकान',['मार्ग','बाग़','दुकान'],'घर, गृह, मकान, भवन — समानार्थी हैं।','E','शब्द-ज्ञान: पर्यायवाची'),
   I('“सुंदर” शब्द किस प्रकार का शब्द है?','विशेषण',['संज्ञा','क्रिया','सर्वनाम'],'संज्ञा की विशेषता बताने वाला शब्द विशेषण कहलाता है।','M','व्याकरण: विशेषण'),
   I('“स्वस्थ” का विलोम शब्द क्या है?','अस्वस्थ',['निरोगी','तंदुरुस्त','स्वच्छ'],'स्वस्थ का विलोम अस्वस्थ (बीमार) होता है।','M','शब्द-ज्ञान: विलोम'),
   I('इनमें से शुद्ध वाक्य कौन-सा है?','हमें रोज़ नहाना चाहिए।',['हम रोज़ नहाना चाहिए।','हमें रोज़ नहाते चाहिए।','हमारा रोज़ नहाना चाहिए।'],'“हमें … चाहिए” के साथ क्रिया का मूल रूप “नहाना” आता है।','D','व्याकरण: वाक्य शुद्धि')]},
{ t:'गद्यांश: मेहनत का फल',
  x:`गोपाल एक गरीब किसान का बेटा था। वह प्रतिदिन दो किलोमीटर पैदल चलकर विद्यालय जाता था। घर लौटकर वह पिता के साथ खेत में काम करता और रात को लालटेन की रोशनी में पढ़ता था। उसकी लगन देखकर शिक्षक उसे निःशुल्क पुस्तकें देते थे। वार्षिक परीक्षा में गोपाल ने पूरे ज़िले में प्रथम स्थान पाया। उसके माता-पिता की आँखें खुशी से भर आईं।`,
  comp:[
   I('गोपाल प्रतिदिन कितनी दूर पैदल चलकर विद्यालय जाता था?','दो किलोमीटर',['एक किलोमीटर','पाँच किलोमीटर','दस किलोमीटर'],'गद्यांश में लिखा है कि वह प्रतिदिन दो किलोमीटर पैदल चलकर विद्यालय जाता था।','E','गद्यांश बोध: तथ्य'),
   I('गोपाल रात को किसकी रोशनी में पढ़ता था?','लालटेन की',['बिजली के बल्ब की','टॉर्च की','चाँदनी की'],'वह रात को लालटेन की रोशनी में पढ़ता था।','E','गद्यांश बोध: तथ्य'),
   I('शिक्षक गोपाल को क्या देते थे?','निःशुल्क पुस्तकें',['नए कपड़े','पैसे','मिठाई'],'उसकी लगन देखकर शिक्षक उसे निःशुल्क पुस्तकें देते थे।','E','गद्यांश बोध: तथ्य'),
   I('“लगन” शब्द का अर्थ है —','किसी काम में पूरा मन लगाना',['काम से बचना','दूसरों से झगड़ना','आराम करना'],'लगन का अर्थ है किसी काम में पूरे मन से जुटे रहना।','M','शब्दार्थ'),
   I('वार्षिक परीक्षा में गोपाल को कौन-सा स्थान मिला?','प्रथम स्थान',['द्वितीय स्थान','तृतीय स्थान','पाँचवाँ स्थान'],'गोपाल ने पूरे ज़िले में प्रथम स्थान पाया।','M','गद्यांश बोध: तथ्य')],
  gram:[
   I('“गरीब” का विलोम शब्द क्या है?','अमीर',['निर्धन','दीन','कंगाल'],'गरीब का विलोम अमीर होता है।','E','शब्द-ज्ञान: विलोम'),
   I('“विद्यालय” का पर्यायवाची शब्द कौन-सा है?','पाठशाला',['अस्पताल','बाज़ार','मंदिर'],'विद्यालय और पाठशाला समानार्थी हैं।','E','शब्द-ज्ञान: पर्यायवाची'),
   I('मुहावरे “आँखें भर आना” का अर्थ क्या है?','आँसू आ जाना',['आँखें दुखना','बहुत सोना','गुस्सा करना'],'भावुक होने पर आँखों में आँसू आ जाना — इसे “आँखें भर आना” कहते हैं।','M','मुहावरे'),
   I('“पुस्तक” का बहुवचन क्या है?','पुस्तकें',['पुस्तकों','पुस्तकियाँ','पुस्तकाएँ'],'अकारांत स्त्रीलिंग शब्द का बहुवचन “-एँ” लगाकर बनता है: पुस्तक → पुस्तकें।','M','व्याकरण: वचन'),
   I('“निःशुल्क” का अर्थ क्या है?','बिना शुल्क के',['बहुत महँगा','आधे दाम पर','उधार पर'],'“निः” का अर्थ बिना है, इसलिए निःशुल्क = बिना शुल्क के।','D','शब्दार्थ')]}
];

/* ---------------- छत्तीसगढ़ी ----------------
   सिर्फ़ वही शब्द/वाक्य जिन पर भरोसा है। प्रकाशन से पहले किसी छत्तीसगढ़ी भाषी से जाँच करवाएँ। */
const CG=[
 [ I('छत्तीसगढ़ी शब्द “काबर” का हिंदी अर्थ क्या है?','क्यों',['कैसे','कब','कहाँ'],'छत्तीसगढ़ी में “काबर” का अर्थ “क्यों” होता है।','E','छत्तीसगढ़ी: शब्दार्थ'),
   I('हिंदी शब्द “माँ” को छत्तीसगढ़ी में क्या कहते हैं?','दाई',['ददा','नोनी','सियान'],'छत्तीसगढ़ी में माँ को “दाई” और पिता को “ददा” कहते हैं।','E','छत्तीसगढ़ी: शब्द-भंडार'),
   I('“अब्बड़ गुरतुर” का हिंदी अर्थ क्या है?','बहुत मीठा',['बहुत खट्टा','थोड़ा मीठा','बहुत कड़वा'],'“अब्बड़” = बहुत, “गुरतुर” = मीठा।','M','छत्तीसगढ़ी: शब्दार्थ'),
   I('छत्तीसगढ़ का कौन-सा पर्व किसानों द्वारा कृषि-औज़ारों की पूजा से जुड़ा है?','हरेली',['पोरा','छेरछेरा','तीजा'],'हरेली पर किसान हल, कुदाल आदि कृषि-औज़ारों की पूजा करते हैं।','M','छत्तीसगढ़ी: लोक-संस्कृति'),
   I('“अपन हाथ जगन्नाथ” कहावत का भाव क्या है?','अपना काम स्वयं करना चाहिए',['भगवान पर निर्भर रहना','दूसरों से काम करवाना','हाथ जोड़कर बैठना'],'इस कहावत का आशय है कि अपना काम अपने हाथ से करने में ही भलाई है।','D','छत्तीसगढ़ी: कहावत')],
 [ I('“नोनी” शब्द का हिंदी अर्थ क्या है?','लड़की',['लड़का','बुज़ुर्ग','सखी'],'छत्तीसगढ़ी में “नोनी” का अर्थ लड़की है (और “बाबू” का लड़का)।','E','छत्तीसगढ़ी: शब्दार्थ'),
   I('हिंदी शब्द “मेरा” को छत्तीसगढ़ी में क्या कहते हैं?','मोर',['तोर','हमर','ओखर'],'“मोर” = मेरा, “तोर” = तेरा/तुम्हारा, “हमर” = हमारा।','E','छत्तीसगढ़ी: सर्वनाम'),
   I('“सुरुज” शब्द का अर्थ क्या है?','सूरज',['चाँद','बादल','तारा'],'छत्तीसगढ़ी में सूरज को “सुरुज” और चाँद को “चंदा” कहते हैं।','M','छत्तीसगढ़ी: शब्दार्थ'),
   I('छत्तीसगढ़ में पौष पूर्णिमा को धान की फसल कटने की खुशी में अन्नदान का कौन-सा पर्व मनाया जाता है?','छेरछेरा',['हरेली','पोरा','देवारी'],'छेरछेरा पर बच्चे-बड़े घर-घर जाकर अन्न माँगते हैं; यह अन्नदान का पर्व है।','M','छत्तीसगढ़ी: लोक-संस्कृति'),
   I('“जइसन खाबे अन्न तइसन होही मन” — इसका आशय क्या है?','जैसा अन्न खाओगे, वैसा ही मन होगा',['अन्न कभी नहीं खाना चाहिए','मन सदा अच्छा रहता है','अन्न का दान करना चाहिए'],'“जइसन” = जैसा, “खाबे” = खाओगे, “तइसन” = वैसा, “होही” = होगा।','D','छत्तीसगढ़ी: कहावत')],
 [ I('“सियान” शब्द का हिंदी अर्थ क्या है?','बुज़ुर्ग',['बच्चा','मित्र','किसान'],'छत्तीसगढ़ी में बड़े-बुज़ुर्ग को “सियान” कहते हैं।','E','छत्तीसगढ़ी: शब्दार्थ'),
   I('हिंदी शब्द “क्यों नहीं” में “क्यों” के लिए छत्तीसगढ़ी का शब्द कौन-सा है?','काबर',['कइसे','कहाँ','कब'],'“काबर” = क्यों; “कइसे” = कैसे।','E','छत्तीसगढ़ी: शब्द-भंडार'),
   I('“घाम” शब्द का अर्थ क्या है?','धूप',['छाया','बारिश','हवा'],'छत्तीसगढ़ी में धूप को “घाम” कहते हैं।','M','छत्तीसगढ़ी: शब्दार्थ'),
   I('बैलों की पूजा और मिट्टी के बैल-खिलौनों से जुड़ा छत्तीसगढ़ का पर्व कौन-सा है?','पोरा',['तीजा','हरेली','छेरछेरा'],'पोरा पर्व पर किसान अपने बैलों की पूजा करते हैं और बच्चे मिट्टी के बैल से खेलते हैं।','M','छत्तीसगढ़ी: लोक-संस्कृति'),
   I('“हम लिख रहे थे” का छत्तीसगढ़ी रूप कौन-सा है?','हमन लिखत रहेन',['हमन लिखे हन','हम लिखबो','हमन लिखत हन'],'“हमन” = हम, “लिखत” = लिखते हुए, “रहेन” = थे।','D','छत्तीसगढ़ी: वाक्य-रचना')],
 [ I('“बादर” का हिंदी अर्थ क्या है?','बादल',['बारिश','आँधी','बिजली'],'छत्तीसगढ़ी में बादल को “बादर” कहते हैं।','E','छत्तीसगढ़ी: शब्दार्थ'),
   I('“कुकुर” का क्या अर्थ है?','कुत्ता',['बिल्ली','चिड़िया','बैल'],'“कुकुर” = कुत्ता, “बिलई” = बिल्ली, “चिरई” = चिड़िया।','E','छत्तीसगढ़ी: शब्दार्थ'),
   I('छत्तीसगढ़ी में “नवा” का विलोम (उल्टा) शब्द कौन-सा है?','जुन्ना',['बने','नानुक','अब्बड़'],'“नवा” = नया और “जुन्ना” = पुराना।','M','छत्तीसगढ़ी: विलोम'),
   I('छत्तीसगढ़ में महिलाएँ पति की लंबी आयु के लिए निर्जला व्रत रखकर कौन-सा पर्व मनाती हैं?','तीजा',['पोरा','हरेली','छेरछेरा'],'तीजा (हरितालिका तीज) में महिलाएँ मायके आकर निर्जला व्रत रखती हैं।','M','छत्तीसगढ़ी: लोक-संस्कृति'),
   I('“बेंदरा का जानय अदरक के सुवाद” कहावत का हिंदी रूप क्या है?','बंदर क्या जाने अदरक का स्वाद',['बंदर को अदरक पसंद है','अदरक बहुत स्वादिष्ट है','बंदर अदरक खाता है'],'“बेंदरा” = बंदर, “का जानय” = क्या जाने, “सुवाद” = स्वाद।','D','छत्तीसगढ़ी: कहावत')],
 [ I('“मितान” शब्द का अर्थ क्या है?','मित्र',['शत्रु','पड़ोसी','रिश्तेदार'],'छत्तीसगढ़ में “मितान” का अर्थ गहरा मित्र है।','E','छत्तीसगढ़ी: शब्दार्थ'),
   I('हिंदी शब्द “बहुत” को छत्तीसगढ़ी में क्या कहते हैं?','अब्बड़',['थोरकुन','नानुक','बने'],'छत्तीसगढ़ी में “अब्बड़” का अर्थ बहुत होता है।','E','छत्तीसगढ़ी: शब्द-भंडार'),
   I('“भुइयाँ” का हिंदी अर्थ क्या है?','ज़मीन',['आकाश','पानी','पेड़'],'छत्तीसगढ़ी में “भुइयाँ” का अर्थ भूमि/ज़मीन है।','M','छत्तीसगढ़ी: शब्दार्थ'),
   I('छत्तीसगढ़ी में “रँधनी खोली” किसे कहते हैं?','रसोईघर',['स्नानघर','बैठक','गौशाला'],'“रँधनी” = पकाने की जगह; “रँधनी खोली” यानी रसोईघर।','M','छत्तीसगढ़ी: शब्दार्थ'),
   I('इनमें से कौन-सा शब्द दीपावली के लिए छत्तीसगढ़ में प्रचलित है?','देवारी',['हरेली','तीजा','पोरा'],'छत्तीसगढ़ में दीपावली को “देवारी” कहा जाता है।','D','छत्तीसगढ़ी: लोक-संस्कृति')]
];
for(const f of ['./lang_more_a.js','./lang_more_b.js','./lang_more_c.js']){const M=require(f);ENG.push(...M.ENG);HIN.push(...M.HIN);CG.push(...M.CG)}
module.exports={ENG,HIN,CG};
