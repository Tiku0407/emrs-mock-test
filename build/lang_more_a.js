/* भाषा-सामग्री: SET 06–07 (हस्तलिखित) */
const I=(q,c,w,e,d='M',t)=>({q,c,w,e,d,t});
const EN='Comprehension: fact',EV='Vocabulary in context',EC='Comprehension: cause',EI='Comprehension: inference',ET='Comprehension: theme';
const HF='गद्यांश बोध: तथ्य',HS='गद्यांश बोध: सार',HT='गद्यांश बोध: शीर्षक',HW='शब्दार्थ';

const ENG=[
{ t:"Passage: The Sparrow's Nest",
  x:"A little sparrow built a nest on the branch of a mango tree. Every morning she flew far away to find tiny twigs and grass. Her work was slow, but she never gave up. One night a strong wind began to blow and the branches shook. In the morning the other nests lay broken on the ground, but the sparrow's nest was safe because she had tied it firmly to the branch. Her friends were surprised and learnt that careful work is never wasted.",
  comp:[
   I("Where did the sparrow build her nest?","On the branch of a mango tree",["In a hole in a wall","On the roof of a house","Under a bridge"],"The first sentence says she built it on the branch of a mango tree.","E",EN),
   I("What did she collect for the nest?","Tiny twigs and grass",["Stones and mud","Cotton and wool","Leaves and flowers"],"She flew far every morning to find tiny twigs and grass.","E",EN),
   I("Why did the sparrow's nest stay safe in the storm?","She had tied it firmly to the branch",["It was built on the ground","It was very big","There was no wind that night"],"The passage says the nest was safe because she had tied it firmly to the branch.","M",EC),
   I("The word “firmly” in the passage means —","tightly and strongly",["slowly and softly","quickly and loosely","happily and loudly"],"“Tied firmly” means tied tightly so that it does not come loose.","M",EV),
   I("What lesson does the passage give?","Careful work is never wasted",["Birds should live on the ground","Strong winds are good for nests","Friends should not talk to each other"],"The last sentence gives this lesson.","M",ET)],
  gram:[
   I("The sparrow ___ a nest last week.","built",["build","builds","building"],"“Last week” shows past time, so the past form “built” is used.","E","Grammar: tense"),
   I("Choose the correct plural of “branch”.","branches",["branchs","branchies","branchses"],"Words ending in -ch take -es: branch → branches.","E","Grammar: plural"),
   I("Choose the word opposite in meaning to “strong”.","weak",["firm","tough","hard"],"The opposite of strong is weak.","E","Vocabulary: antonym"),
   I("One of the nests ___ broken.","was",["were","are","be"],"“One” is singular, so the singular verb “was” is used.","M","Grammar: agreement"),
   I("Choose the correctly spelt word.","Necessary",["Neccessary","Necesary","Neccesary"],"The correct spelling is N-e-c-e-s-s-a-r-y (one c, two s).","D","Spelling")]},
{ t:"Passage: A Day at the Fair",
  x:"Last Sunday, Meena went to the village fair with her father. There were many shops selling sweets, toys and bangles. Meena bought a red balloon and a small clay horse. She also rode on a giant wheel and could see the whole village from the top. In the evening, a puppet show began and all the children sat in a circle to watch. When it was time to go home, Meena was tired but very happy.",
  comp:[
   I("Who went to the fair with Meena?","Her father",["Her mother","Her teacher","Her brother"],"The first sentence says she went with her father.","E",EN),
   I("What did Meena buy?","A red balloon and a small clay horse",["A toy car and sweets","Bangles and a kite","A drum and a doll"],"The passage says she bought a red balloon and a small clay horse.","E",EN),
   I("What could Meena see from the top of the giant wheel?","The whole village",["Only the river","Only her school","Nothing at all"],"From the top she could see the whole village.","E",EN),
   I("How did the children sit to watch the puppet show?","In a circle",["In a line","On the giant wheel","On a stage"],"The passage says all the children sat in a circle.","M",EN),
   I("How did Meena feel at the end of the day?","Tired but happy",["Angry and sad","Afraid and lonely","Lost and worried"],"The last sentence says she was tired but very happy.","M",EI)],
  gram:[
   I("Meena ___ to the fair last Sunday.","went",["go","goes","going"],"“Last Sunday” shows past time, so “went” is used.","E","Grammar: tense"),
   I("The fair was crowded, ___ Meena enjoyed it.","but",["or","so","if"],"“But” joins two ideas that contrast with each other.","E","Grammar: conjunction"),
   I("Choose the word closest in meaning to “giant”.","huge",["tiny","thin","weak"],"Giant means very big, the same as huge.","E","Vocabulary: synonym"),
   I("There ___ many shops at the fair.","were",["was","is","be"],"“Many shops” is plural, so “were” is used.","M","Grammar: agreement"),
   I("Choose the correctly spelt word.","Separate",["Seperate","Separete","Sepparate"],"The correct spelling is S-e-p-a-r-a-t-e.","D","Spelling")]}
];

const HIN=[
{ t:"गद्यांश: समय का महत्व",
  x:"समय बहुत कीमती है। बीता हुआ समय कभी वापस नहीं आता। जो विद्यार्थी समय पर पढ़ाई करते हैं, वे परीक्षा में अच्छे अंक पाते हैं। जो आज का काम कल पर छोड़ देते हैं, उन्हें बाद में पछताना पड़ता है। इसलिए हमें हर काम समय पर करना चाहिए। घड़ी की सुइयाँ हमें यही सिखाती हैं कि वे कभी रुकती नहीं हैं।",
  comp:[
   I("बीता हुआ समय क्या नहीं करता?","कभी वापस नहीं आता",["बहुत धीरे चलता है","सबको धन देता है","हमेशा रुक जाता है"],"दूसरी पंक्ति: बीता हुआ समय कभी वापस नहीं आता।","E",HF),
   I("परीक्षा में अच्छे अंक कौन पाते हैं?","जो समय पर पढ़ाई करते हैं",["जो केवल खेलते रहते हैं","जो काम कल पर छोड़ते हैं","जो घड़ी देखते रहते हैं"],"गद्यांश के अनुसार समय पर पढ़ाई करने वाले अच्छे अंक पाते हैं।","E",HF),
   I("आज का काम कल पर छोड़ने वालों को क्या करना पड़ता है?","पछताना",["इनाम पाना","खेलना","हँसना"],"उन्हें बाद में पछताना पड़ता है।","E",HF),
   I("“कीमती” शब्द का अर्थ क्या है?","मूल्यवान",["सस्ता","पुराना","छोटा"],"कीमती यानी बहुत मूल्यवान।","M",HW),
   I("घड़ी की सुइयाँ हमें क्या सिखाती हैं?","कभी न रुकना और समय का सम्मान करना",["आराम करते रहना","जल्दी सो जाना","धीरे-धीरे काम करना"],"अंतिम वाक्य में यही सीख दी गई है।","M",HS)],
  gram:[
   I("“समय” का पर्यायवाची शब्द कौन-सा है?","वक्त",["धन","पाठ","घर"],"समय और वक्त एक ही अर्थ के शब्द हैं।","E","शब्द-ज्ञान: पर्यायवाची"),
   I("“सफल” का विलोम शब्द क्या है?","असफल",["सरल","सुंदर","सबल"],"सफल का उलटा असफल होता है।","E","शब्द-ज्ञान: विलोम"),
   I("“घड़ी” का बहुवचन रूप क्या है?","घड़ियाँ",["घड़ीयाँ","घड़ियों","घड़ी-घड़ी"],"इकारांत स्त्रीलिंग शब्द का बहुवचन “-ियाँ” से बनता है: घड़ी → घड़ियाँ।","M","व्याकरण: वचन"),
   I("मुहावरा “हाथ पर हाथ धरे बैठना” का अर्थ क्या है?","कुछ काम न करना",["हाथ जोड़ना","हाथ धोना","खूब मेहनत करना"],"इसका अर्थ है बेकार बैठे रहना, कोई काम न करना।","M","मुहावरे"),
   I("सही वर्तनी वाला शब्द चुनिए।","प्रतीक्षा",["प्रतिक्षा","प्रतीक्शा","प्रतिक्शा"],"सही शब्द “प्रतीक्षा” है (प्र + ती + क्षा)।","D","वर्तनी")]},
{ t:"गद्यांश: हमारा गाँव",
  x:"हमारा गाँव हरे-भरे खेतों के बीच बसा है। सुबह होते ही चिड़ियों की चहचहाहट सुनाई देती है। किसान बैलों के साथ खेतों की ओर निकल पड़ते हैं। बच्चे पैदल चलकर पास के विद्यालय जाते हैं। शाम को चौपाल पर बैठकर बड़े-बुज़ुर्ग कहानियाँ सुनाते हैं। गाँव के लोग मिल-जुलकर रहते हैं और हर त्योहार साथ मनाते हैं।",
  comp:[
   I("गाँव किनके बीच बसा है?","हरे-भरे खेतों के",["ऊँचे पहाड़ों के","बड़े शहरों के","रेगिस्तान के"],"पहली पंक्ति: गाँव हरे-भरे खेतों के बीच बसा है।","E",HF),
   I("सुबह होते ही क्या सुनाई देता है?","चिड़ियों की चहचहाहट",["रेल की सीटी","मशीनों का शोर","बाजे की धुन"],"दूसरी पंक्ति में चिड़ियों की चहचहाहट का उल्लेख है।","E",HF),
   I("बच्चे विद्यालय कैसे जाते हैं?","पैदल चलकर",["बस से","रेल से","नाव से"],"गद्यांश के अनुसार बच्चे पैदल चलकर जाते हैं।","E",HF),
   I("“चौपाल” का क्या अर्थ है?","गाँव में लोगों के बैठने की जगह",["खेत का रास्ता","पशुओं का बाड़ा","कुएँ का पानी"],"चौपाल गाँव की वह जगह है जहाँ लोग मिल-बैठकर बातें करते हैं।","M",HW),
   I("गाँव के लोगों के बारे में कौन-सा कथन सही है?","वे मिल-जुलकर रहते हैं",["वे आपस में झगड़ते हैं","वे त्योहार नहीं मनाते","वे सब शहर में रहते हैं"],"अंतिम वाक्य: लोग मिल-जुलकर रहते हैं।","M",HS)],
  gram:[
   I("“बच्चा” का बहुवचन रूप क्या है?","बच्चे",["बच्चें","बच्चाएँ","बच्चियाँ"],"आकारांत पुल्लिंग शब्द “बच्चा” का बहुवचन “बच्चे” होता है।","E","व्याकरण: वचन"),
   I("“बड़ा” का विलोम शब्द क्या है?","छोटा",["मोटा","लंबा","भारी"],"बड़ा का उलटा छोटा होता है।","E","शब्द-ज्ञान: विलोम"),
   I("“पक्षी” का पर्यायवाची शब्द कौन-सा है?","खग",["नदी","पवन","वन"],"पक्षी, खग, विहग — ये समानार्थी शब्द हैं।","E","शब्द-ज्ञान: पर्यायवाची"),
   I("सही वाक्य चुनिए।","बच्चे विद्यालय जाते हैं।",["बच्चे विद्यालय जाता है।","बच्चे विद्यालय जाती है।","बच्चा विद्यालय जाते हैं।"],"कर्ता “बच्चे” बहुवचन है, इसलिए क्रिया “जाते हैं” होगी।","M","व्याकरण: वाक्य शुद्धि"),
   I("मुहावरा “आसमान सिर पर उठाना” का अर्थ क्या है?","बहुत शोर मचाना",["आकाश में उड़ना","सिर पर बोझ उठाना","गुस्से में चुप रहना"],"इसका अर्थ है बहुत अधिक शोर या उपद्रव करना।","D","मुहावरे")]}
];

const CG=[
[
 I("छत्तीसगढ़ी शब्द “लइका” का हिंदी अर्थ क्या है?","बच्चा",["बूढ़ा","किसान","मित्र"],"छत्तीसगढ़ी में “लइका” का अर्थ बच्चा होता है।","E","छत्तीसगढ़ी: शब्दार्थ"),
 I("“बिहनिया” का हिंदी अर्थ क्या है?","सुबह",["शाम","रात","दोपहर"],"“बिहनिया” यानी सुबह; “संझा” यानी शाम।","E","छत्तीसगढ़ी: शब्दार्थ"),
 I("छत्तीसगढ़ी “हमर” का हिंदी रूप क्या है?","हमारा",["तुम्हारा","उसका","मेरा"],"“हमर” = हमारा, “मोर” = मेरा, “तोर” = तुम्हारा।","M","छत्तीसगढ़ी: सर्वनाम"),
 I("“नवाखाई” पर्व किस अवसर पर मनाया जाता है?","नई फसल के नए अन्न का पहला भोग करने पर",["होली की तैयारी पर","बैलों की दौड़ पर","वर्षा की शुरुआत पर"],"नवाखाई में नई फसल के अन्न को देवताओं को अर्पित कर परिवार सहित खाया जाता है।","M","छत्तीसगढ़ी: लोक-संस्कृति"),
 I("बस्तर दशहरा की कौन-सी विशेषता प्रसिद्ध है?","इसमें रावण-दहन के बजाय रथ-यात्रा निकलती है",["इसमें रावण का पुतला जलाया जाता है","यह केवल एक दिन चलता है","यह बैलों की पूजा का पर्व है"],"बस्तर दशहरा लगभग 75 दिनों तक चलता है और इसमें विशाल रथ की यात्रा मुख्य आकर्षण है।","D","छत्तीसगढ़ी: लोक-संस्कृति")
],
[
 I("“नोनी” और “बाबू” शब्दों का हिंदी अर्थ क्रमशः क्या है?","लड़की और लड़का",["माँ और पिता","भाई और बहन","रानी और राजा"],"छत्तीसगढ़ी में लड़की को “नोनी” और लड़के को “बाबू” कहते हैं।","E","छत्तीसगढ़ी: शब्दार्थ"),
 I("“मछरी” का हिंदी अर्थ क्या है?","मछली",["मक्खी","मच्छर","चिड़िया"],"“मछरी” का अर्थ मछली है।","E","छत्तीसगढ़ी: शब्दार्थ"),
 I("“तोर” का हिंदी रूप क्या है?","तुम्हारा / तेरा",["मेरा","हमारा","उसका"],"“मोर” = मेरा, “तोर” = तुम्हारा।","M","छत्तीसगढ़ी: सर्वनाम"),
 I("सुआ नृत्य छत्तीसगढ़ की महिलाएँ किस पर्व के आसपास करती हैं?","दीपावली",["होली","रक्षाबंधन","गणेश चतुर्थी"],"सुआ नृत्य दीपावली के आसपास किया जाने वाला महिलाओं का लोकनृत्य है।","M","छत्तीसगढ़ी: लोक-संस्कृति"),
 I("“हमन खेलत हन” का हिंदी रूप क्या है?","हम खेल रहे हैं",["हम खेलेंगे","हम खेल चुके","तुम खेल रहे हो"],"“हमन” = हम, “खेलत हन” = खेल रहे हैं।","D","छत्तीसगढ़ी: वाक्य-रचना")
]
];
module.exports={ENG,HIN,CG};
