/* भाषा-सामग्री: SET 08–09 (हस्तलिखित) */
const I=(q,c,w,e,d='M',t)=>({q,c,w,e,d,t});
const EN='Comprehension: fact',EV='Vocabulary in context',EC='Comprehension: cause',EI='Comprehension: inference';
const HF='गद्यांश बोध: तथ्य',HS='गद्यांश बोध: सार',HT='गद्यांश बोध: शीर्षक',HW='शब्दार्थ';

const ENG=[
{ t:"Passage: Trees Are Our Friends",
  x:"Trees give us fruits, wood and shade. They also give us fresh air to breathe. Their roots hold the soil firmly, so heavy rain cannot wash it away. Birds build nests on trees and many animals live in forests. If we cut down too many trees, there will be less rain and the weather will become very hot. So we should plant a tree every year and take good care of it.",
  comp:[
   I("What do trees give us to breathe?","Fresh air",["Smoke","Dust","Warm water"],"The passage says trees give us fresh air to breathe.","E",EN),
   I("What do the roots of trees do?","Hold the soil firmly",["Make heavy rain","Give us fruit","Build nests"],"Their roots hold the soil firmly.","E",EN),
   I("Who build nests on trees?","Birds",["Fish","Cows","Frogs"],"The passage says birds build nests on trees.","E",EN),
   I("What will happen if too many trees are cut down?","There will be less rain",["There will be more shade","The soil will become stronger","The weather will become cool"],"Cutting too many trees means less rain and hotter weather.","M",EC),
   I("The phrase “take good care of it” means —","look after it well",["cut it down","sell it","ignore it"],"To take care of something is to look after it.","M",EV)],
  gram:[
   I("Trees ___ us shade every day.","give",["gives","giving","has given"],"“Trees” is plural, so the verb “give” is used.","E","Grammar: agreement"),
   I("Choose the correct plural of “leaf”.","leaves",["leafs","leafes","leavess"],"Leaf changes to leaves in the plural.","E","Grammar: plural"),
   I("Choose the word opposite in meaning to “less”.","more",["little","small","few"],"The opposite of less is more.","E","Vocabulary: antonym"),
   I("The sun rises ___ the east.","in",["on","at","to"],"We say “in the east”.","M","Grammar: preposition"),
   I("Birds build nests because ___ need a safe place.","they",["them","their","it"],"“They” is the subject pronoun that stands for “birds”.","D","Grammar: pronoun")]},
{ t:"Passage: The Library Van",
  x:"Once a week a van full of books comes to Ramu's village. The librarian, Mr. Das, parks it under the neem tree. Children rush to choose story books and picture books. Ramu likes books about space and stars. He reads one book every week and returns it on time. Because of the van, even children who cannot go to the city can enjoy reading.",
  comp:[
   I("How often does the van come to the village?","Once a week",["Every day","Once a year","Twice a month"],"The first sentence says it comes once a week.","E",EN),
   I("Where does Mr. Das park the van?","Under the neem tree",["Near the school gate","Beside the river","In front of the temple"],"The librarian parks it under the neem tree.","E",EN),
   I("What kind of books does Ramu like?","Books about space and stars",["Books about animals","Books about cooking","Books about sports"],"Ramu likes books about space and stars.","E",EN),
   I("Why can village children enjoy reading?","The van brings books to them",["They live in the city","The school has closed","They buy many books"],"Because of the van, even children who cannot go to the city can enjoy reading.","M",EC),
   I("Which word describes Ramu best?","Responsible",["Careless","Lazy","Rude"],"He reads a book every week and returns it on time, which shows he is responsible.","M",EI)],
  gram:[
   I("Ramu ___ one book every week and returns it.","reads",["read","reading","readed"],"The habit is in the present, so “reads” is used.","M","Grammar: tense"),
   I("Choose the correct plural of “story”.","stories",["storys","storyes","storyies"],"Words ending in consonant + y change y to ies: story → stories.","E","Grammar: plural"),
   I("Choose the word closest in meaning to “rush”.","hurry",["walk","sleep","wait"],"Rush means to move very quickly, the same as hurry.","E","Vocabulary: synonym"),
   I("Children rush ___ the van to choose books.","towards",["above","beneath","beyond"],"“Towards” shows movement in the direction of the van.","E","Grammar: preposition"),
   I("Choose the correctly spelt word.","Library",["Libary","Liberry","Lybrary"],"The correct spelling is L-i-b-r-a-r-y.","M","Spelling")]}
];

const HIN=[
{ t:"गद्यांश: खेल का महत्व",
  x:"खेल हमारे शरीर को स्वस्थ रखते हैं। खेलने से मन प्रसन्न रहता है और पढ़ाई में भी मन लगता है। खेलों से हमें मिल-जुलकर काम करना और हार-जीत को समान भाव से स्वीकार करना आता है। कबड्डी, खो-खो और गिल्ली-डंडा हमारे अपने देशी खेल हैं। हमें प्रतिदिन कुछ समय खेलकूद के लिए अवश्य निकालना चाहिए।",
  comp:[
   I("खेल हमारे शरीर को कैसा रखते हैं?","स्वस्थ",["बीमार","कमज़ोर","आलसी"],"पहली पंक्ति: खेल हमारे शरीर को स्वस्थ रखते हैं।","E",HF),
   I("खेलने से मन कैसा रहता है?","प्रसन्न",["उदास","क्रोधित","भयभीत"],"खेलने से मन प्रसन्न रहता है।","E",HF),
   I("गद्यांश में किन देशी खेलों के नाम आए हैं?","कबड्डी, खो-खो और गिल्ली-डंडा",["क्रिकेट, फुटबॉल और हॉकी","शतरंज, लूडो और कैरम","टेनिस, गोल्फ़ और पोलो"],"चौथे वाक्य में ये तीन देशी खेल बताए गए हैं।","E",HF),
   I("खेलों से हमें क्या सीखने को मिलता है?","हार-जीत को समान भाव से स्वीकार करना",["केवल जीतने की ज़िद करना","झगड़ा करना","आलस्य करना"],"खेल हमें हार-जीत को समान भाव से स्वीकार करना सिखाते हैं।","M",HS),
   I("“प्रसन्न” शब्द का अर्थ क्या है?","खुश",["दुखी","नाराज़","थका हुआ"],"प्रसन्न यानी खुश।","M",HW)],
  gram:[
   I("“शरीर” का पर्यायवाची शब्द कौन-सा है?","देह",["मन","बुद्धि","वस्त्र"],"शरीर, तन और देह समानार्थी शब्द हैं।","E","शब्द-ज्ञान: पर्यायवाची"),
   I("“हार” का विलोम शब्द क्या है?","जीत",["खेल","जोड़","आराम"],"हार का उलटा जीत होता है।","E","शब्द-ज्ञान: विलोम"),
   I("“टोली” का बहुवचन रूप क्या है?","टोलियाँ",["टोलीयाँ","टोलिएँ","टोलियों-टोलियाँ"],"“टोली” का बहुवचन “टोलियाँ” होता है।","M","व्याकरण: वचन"),
   I("मुहावरा “हाथ-पाँव फूलना” का अर्थ क्या है?","घबरा जाना",["मोटा हो जाना","खुश होना","हाथ-पाँव धोना"],"इसका अर्थ है डर या घबराहट से होश उड़ जाना।","M","मुहावरे"),
   I("सही वर्तनी वाला शब्द चुनिए।","स्वास्थ्य",["स्वाश्थ्य","स्वस्थ्य","सवास्थ्य"],"सही शब्द “स्वास्थ्य” है।","D","वर्तनी")]},
{ t:"गद्यांश: ईमानदार बालक",
  x:"मोहन को रास्ते में एक बटुआ मिला जिसमें काफ़ी रुपये थे। उसने इधर-उधर देखा, पर कोई दिखाई नहीं दिया। वह बटुआ लेकर सीधे अपने शिक्षक के पास गया। शिक्षक ने घोषणा करवाई और बटुआ उसके असली मालिक को लौटा दिया गया। मालिक ने मोहन को धन्यवाद दिया। सबने उसकी ईमानदारी की प्रशंसा की।",
  comp:[
   I("मोहन को रास्ते में क्या मिला?","बटुआ",["घड़ी","किताब","छाता"],"पहली पंक्ति: मोहन को रास्ते में एक बटुआ मिला।","E",HF),
   I("मोहन बटुआ लेकर किसके पास गया?","अपने शिक्षक के पास",["अपने पिता के पास","अपने मित्र के पास","पुलिस के पास"],"वह बटुआ लेकर सीधे शिक्षक के पास गया।","E",HF),
   I("बटुआ किसे लौटाया गया?","उसके असली मालिक को",["मोहन को","शिक्षक को","गाँव के मुखिया को"],"बटुआ असली मालिक को लौटा दिया गया।","E",HF),
   I("“प्रशंसा” शब्द का अर्थ क्या है?","तारीफ़",["निंदा","शिकायत","विरोध"],"प्रशंसा यानी तारीफ़।","M",HW),
   I("इस गद्यांश का सबसे उचित शीर्षक क्या होगा?","ईमानदार बालक",["मोहन की साइकिल","शिक्षक का घर","बाज़ार की सैर"],"पूरा गद्यांश मोहन की ईमानदारी के बारे में है।","M",HT)],
  gram:[
   I("“सच” का विलोम शब्द क्या है?","झूठ",["साँच","तथ्य","यथार्थ"],"सच का उलटा झूठ होता है; बाकी तीनों सच के पर्यायवाची हैं।","E","शब्द-ज्ञान: विलोम"),
   I("“धन” का पर्यायवाची शब्द कौन-सा है?","दौलत",["धरती","धूप","धुन"],"धन, दौलत और संपत्ति समानार्थी शब्द हैं।","E","शब्द-ज्ञान: पर्यायवाची"),
   I("“शिक्षक” का स्त्रीलिंग रूप क्या है?","शिक्षिका",["शिक्षकी","शिक्षका","शिक्षकनी"],"शिक्षक का स्त्रीलिंग शिक्षिका होता है।","M","व्याकरण: लिंग"),
   I("मुहावरा “नाक कटना” का अर्थ क्या है?","बदनामी होना",["चोट लगना","छींक आना","घमंड करना"],"इसका अर्थ है इज़्ज़त चली जाना, बदनामी होना।","D","मुहावरे"),
   I("सही वर्तनी वाला शब्द चुनिए।","ईमानदारी",["इमानदारी","ईमानदारि","ईमानदरी"],"सही शब्द “ईमानदारी” है (बड़ी ‘ई’ से शुरू)।","M","वर्तनी")]}
];

const CG=[
[
 I("“चिरई” का हिंदी अर्थ क्या है?","चिड़िया",["बिल्ली","तितली","मछली"],"छत्तीसगढ़ी में चिड़िया को “चिरई” कहते हैं।","E","छत्तीसगढ़ी: शब्दार्थ"),
 I("“संझा” का हिंदी अर्थ क्या है?","शाम",["सुबह","दोपहर","आधी रात"],"“संझा” यानी शाम।","E","छत्तीसगढ़ी: शब्दार्थ"),
 I("छत्तीसगढ़ी “ये” का हिंदी रूप क्या है?","यह",["वह","कौन","क्या"],"“ये” = यह, “ओ” = वह।","M","छत्तीसगढ़ी: सर्वनाम"),
 I("“भोजली” पर्व में किसकी पूजा और आदान-प्रदान होता है?","अंकुरित गेहूँ-धान के पौधों (भोजली दाई) की",["हल की","रथ की","दीपक की"],"भोजली में टोकरी में उगाए गए पौधों की पूजा होती है और मित्र एक-दूसरे को देकर “मितान” बनते हैं।","M","छत्तीसगढ़ी: लोक-संस्कृति"),
 I("“पंडवानी” क्या है?","महाभारत की कथा का गायन-वादन",["खेत जोतने की विधि","एक प्रकार का भोजन","मिट्टी के बर्तन बनाने की कला"],"पंडवानी छत्तीसगढ़ की प्रसिद्ध लोक-गायन शैली है जिसमें महाभारत की कथा सुनाई जाती है।","D","छत्तीसगढ़ी: लोक-संस्कृति")
],
[
 I("“कुरिया” का हिंदी अर्थ क्या है?","कमरा",["आँगन","छत","दरवाज़ा"],"छत्तीसगढ़ी में कमरे को “कुरिया” कहते हैं।","E","छत्तीसगढ़ी: शब्दार्थ"),
 I("“रुख” का हिंदी अर्थ क्या है?","पेड़",["पत्ता","जड़","फूल"],"“रुख-राई” यानी पेड़-पौधे।","E","छत्तीसगढ़ी: शब्दार्थ"),
 I("“तैं कहाँ जाथस?” का हिंदी रूप क्या है?","तुम कहाँ जाते हो?",["मैं कहाँ जाता हूँ?","वह कहाँ जाता है?","हम कहाँ जाएँगे?"],"“तैं” = तुम, “जाथस” = जाते हो।","M","छत्तीसगढ़ी: वाक्य-रचना"),
 I("“राउत नाचा” किस समुदाय का लोकनृत्य है?","यादव (राउत) समुदाय का",["गोंड समुदाय का","बैगा समुदाय का","कंवर समुदाय का"],"राउत नाचा दीपावली के समय यादव (राउत) समुदाय द्वारा किया जाता है।","M","छत्तीसगढ़ी: लोक-संस्कृति"),
 I("“गुरतुर” का विलोम (उल्टा) शब्द कौन-सा है?","करू",["लंबा","गोल","नवा"],"“गुरतुर” = मीठा और “करू” = कड़वा।","D","छत्तीसगढ़ी: विलोम")
]
];
module.exports={ENG,HIN,CG};
