/* भाषा-सामग्री: SET 10–11 (हस्तलिखित) */
const I=(q,c,w,e,d='M',t)=>({q,c,w,e,d,t});
const EN='Comprehension: fact',EV='Vocabulary in context',EC='Comprehension: cause',EI='Comprehension: inference';
const HF='गद्यांश बोध: तथ्य',HS='गद्यांश बोध: सार',HW='शब्दार्थ';

const ENG=[
{ t:"Passage: The Moon",
  x:"The moon goes round the earth. It takes about one month to complete one round. The moon has no light of its own; it shines because it reflects the light of the sun. Sometimes we see a full moon and sometimes only a thin curve. In 1969, human beings first walked on the moon. Since then, many countries have sent spacecraft to study it.",
  comp:[
   I("What does the moon go round?","The earth",["The sun","Mars","A star"],"The first sentence says the moon goes round the earth.","E",EN),
   I("How long does the moon take to complete one round?","About one month",["One day","One week","One year"],"It takes about one month to complete one round.","E",EN),
   I("Why does the moon shine?","It reflects the light of the sun",["It has its own light","It burns like a fire","Stars give it oil"],"The moon has no light of its own; it reflects sunlight.","E",EC),
   I("In which year did human beings first walk on the moon?","1969",["1947","1984","2001"],"The passage says that in 1969 human beings first walked on the moon.","M",EN),
   I("The word “reflects” in the passage means —","sends back light",["absorbs light","hides light","makes light"],"A thing that reflects light throws it back.","M",EV)],
  gram:[
   I("The moon ___ round the earth.","goes",["go","going","gone"],"“The moon” is singular, so “goes” is used.","E","Grammar: agreement"),
   I("Choose the correct plural of “country”.","countries",["countrys","countryes","countrees"],"Consonant + y changes to ies: country → countries.","E","Grammar: plural"),
   I("Choose the word opposite in meaning to “thin”.","thick",["slim","light","tall"],"The opposite of thin is thick.","E","Vocabulary: antonym"),
   I("Human beings first walked ___ the moon in 1969.","on",["in","over","with"],"We say “walked on the moon”.","M","Grammar: preposition"),
   I("The sun is ___ than the moon.","bigger",["big","biggest","more big"],"“Than” shows a comparison, so the comparative “bigger” is used.","D","Grammar: comparison")]},
{ t:"Passage: Our Postman",
  x:"Every morning Mr. Verma wears his khaki uniform and rides his old bicycle to the post office. He sorts the letters and parcels and then goes from house to house. In the rain he wraps the letters in a plastic sheet so that they do not get wet. People wait eagerly for his arrival because he brings news from far-off places. He is happy when he sees a smile on someone's face.",
  comp:[
   I("What does Mr. Verma wear?","A khaki uniform",["A white coat","A blue shirt","A red cap"],"He wears his khaki uniform every morning.","E",EN),
   I("How does Mr. Verma go to the post office?","On his old bicycle",["By bus","By train","By car"],"He rides his old bicycle to the post office.","E",EN),
   I("Why does he wrap the letters in a plastic sheet in the rain?","So that they do not get wet",["So that they look new","So that they become heavy","So that nobody can read them"],"The passage says he does it so that they do not get wet.","E",EC),
   I("The word “eagerly” in the passage means —","with excitement",["with anger","with sleepiness","with fear"],"To wait eagerly is to wait with excitement.","M",EV),
   I("What makes Mr. Verma happy?","Seeing a smile on someone's face",["Getting a holiday","Riding very fast","Receiving many parcels"],"The last sentence says he is happy when he sees a smile on someone's face.","M",EI)],
  gram:[
   I("Mr. Verma and his son ___ postmen.","are",["is","am","was"],"A plural subject takes the plural verb “are”.","E","Grammar: agreement"),
   I("Choose the correct plural of “parcel”.","parcels",["parcelses","parcelies","parcell"],"Add -s to make the plural of parcel.","E","Grammar: plural"),
   I("Choose the word closest in meaning to “eagerly”.","keenly",["slowly","sadly","rarely"],"Eagerly and keenly both mean with great interest.","M","Vocabulary: synonym"),
   I("Choose the word opposite in meaning to “arrival”.","departure",["entry","coming","reaching"],"Arrival means reaching a place; departure means leaving it.","M","Vocabulary: antonym"),
   I("Choose the correctly spelt word.","Environment",["Enviroment","Environmant","Envirenment"],"The correct spelling is E-n-v-i-r-o-n-m-e-n-t.","D","Spelling")]}
];

const HIN=[
{ t:"गद्यांश: दीपावली",
  x:"दीपावली प्रकाश का पर्व है। इस दिन लोग अपने घरों की सफ़ाई करके दीपक जलाते हैं और रंगोली बनाते हैं। बच्चे नए कपड़े पहनते हैं और मिठाइयाँ बाँटते हैं। यह पर्व हमें सिखाता है कि अँधेरा कितना भी गहरा हो, एक छोटा-सा दीपक भी उजाला फैला सकता है। हमें पटाखों से बचकर सावधानी से यह पर्व मनाना चाहिए।",
  comp:[
   I("दीपावली किसका पर्व है?","प्रकाश का",["रंगों का","फसल का","बारिश का"],"पहली पंक्ति: दीपावली प्रकाश का पर्व है।","E",HF),
   I("लोग घरों में दीपक जलाने के साथ क्या बनाते हैं?","रंगोली",["पतंग","खिलौने","मिट्टी के बैल"],"दूसरी पंक्ति में दीपक जलाने और रंगोली बनाने का उल्लेख है।","E",HF),
   I("बच्चे दीपावली पर क्या करते हैं?","नए कपड़े पहनते और मिठाइयाँ बाँटते हैं",["पतंग उड़ाते हैं","रंग खेलते हैं","व्रत रखते हैं"],"गद्यांश के अनुसार बच्चे नए कपड़े पहनते और मिठाइयाँ बाँटते हैं।","E",HF),
   I("इस पर्व से हमें क्या सीख मिलती है?","एक छोटा-सा दीपक भी उजाला फैला सकता है",["पटाखे खूब जलाने चाहिए","अँधेरे से डरना चाहिए","अकेले रहना चाहिए"],"चौथे वाक्य में यही सीख दी गई है।","M",HS),
   I("“सावधानी” शब्द का अर्थ क्या है?","सतर्कता से, ध्यान रखकर काम करना",["लापरवाही","जल्दबाज़ी","डर"],"सावधानी यानी सतर्क रहकर, ध्यान से काम करना।","M",HW)],
  gram:[
   I("“दीपक” का पर्यायवाची शब्द कौन-सा है?","दीप",["दीन","दीवार","दीक्षा"],"दीपक, दीप और दीया समानार्थी शब्द हैं।","E","शब्द-ज्ञान: पर्यायवाची"),
   I("“उजाला” का विलोम शब्द क्या है?","अँधेरा",["प्रकाश","ज्योति","किरण"],"उजाला का उलटा अँधेरा होता है।","E","शब्द-ज्ञान: विलोम"),
   I("“मिठाई” का बहुवचन रूप क्या है?","मिठाइयाँ",["मिठाईयाँ","मिठाइयों","मिठाई-मिठाई"],"ईकारांत स्त्रीलिंग शब्द के बहुवचन में “ई” का ह्रस्व “इ” होता है: मिठाई → मिठाइयाँ।","M","व्याकरण: वचन"),
   I("“नए कपड़े” में विशेषण कौन-सा शब्द है?","नए",["कपड़े","में","पहनते"],"“नए” शब्द “कपड़े” की विशेषता बताता है, इसलिए वह विशेषण है।","M","व्याकरण: विशेषण"),
   I("सही वर्तनी वाला शब्द चुनिए।","दीपावली",["दिपावली","दीपावलि","दीपावाली"],"सही शब्द “दीपावली” है।","D","वर्तनी")]},
{ t:"गद्यांश: हमारा राष्ट्रीय ध्वज",
  x:"हमारे राष्ट्रीय ध्वज में तीन रंग हैं — केसरिया, सफ़ेद और हरा। बीच की सफ़ेद पट्टी पर नीले रंग का अशोक चक्र बना है, जिसमें चौबीस तीलियाँ हैं। केसरिया रंग साहस का, सफ़ेद शांति का और हरा समृद्धि का प्रतीक माना जाता है। हम प्रतिवर्ष 15 अगस्त और 26 जनवरी को तिरंगा फहराते हैं। हमें अपने ध्वज का सदा सम्मान करना चाहिए।",
  comp:[
   I("हमारे राष्ट्रीय ध्वज में कितने रंग हैं?","तीन",["दो","चार","पाँच"],"पहली पंक्ति: ध्वज में तीन रंग हैं।","E",HF),
   I("अशोक चक्र में कितनी तीलियाँ हैं?","चौबीस",["बारह","अठारह","तीस"],"गद्यांश के अनुसार चक्र में चौबीस तीलियाँ हैं।","E",HF),
   I("अशोक चक्र किस रंग का है?","नीले",["काले","लाल","हरे"],"सफ़ेद पट्टी पर नीले रंग का अशोक चक्र बना है।","E",HF),
   I("गद्यांश के अनुसार सफ़ेद रंग किसका प्रतीक है?","शांति का",["साहस का","समृद्धि का","क्रोध का"],"सफ़ेद रंग शांति का प्रतीक माना जाता है।","M",HF),
   I("“प्रतीक” शब्द का अर्थ क्या है?","चिह्न",["लकीर","उत्सव","आदेश"],"प्रतीक यानी चिह्न, जो किसी भाव को दर्शाए।","M",HW)],
  gram:[
   I("“ध्वज” का पर्यायवाची शब्द कौन-सा है?","झंडा",["मंडप","चक्र","डंडा"],"ध्वज, झंडा और पताका समानार्थी शब्द हैं।","E","शब्द-ज्ञान: पर्यायवाची"),
   I("“सम्मान” का विलोम शब्द क्या है?","अपमान",["आदर","मान","प्रतिष्ठा"],"सम्मान का उलटा अपमान होता है।","E","शब्द-ज्ञान: विलोम"),
   I("“पट्टी” का बहुवचन रूप क्या है?","पट्टियाँ",["पट्टीयाँ","पट्टिएँ","पट्टियों-पट्टियाँ"],"ईकारांत स्त्रीलिंग शब्द का बहुवचन “-ियाँ” से बनता है।","M","व्याकरण: वचन"),
   I("“हमारे राष्ट्रीय ध्वज में कितने रंग हैं” — इस वाक्य के अंत में कौन-सा चिह्न लगेगा?","प्रश्नवाचक चिह्न (?)",["पूर्ण विराम (।)","विस्मयादिबोधक चिह्न (!)","अल्प विराम (,)"],"प्रश्न पूछने वाले वाक्य के अंत में प्रश्नवाचक चिह्न लगता है।","M","व्याकरण: विराम चिह्न"),
   I("सही वर्तनी वाला शब्द चुनिए।","राष्ट्रीय",["राश्ट्रीय","रास्ट्रीय","राष्टीय"],"सही शब्द “राष्ट्रीय” है (राष् + ट् + रीय)।","D","वर्तनी")]}
];

const CG=[
[
 I("“बहिनी” का हिंदी अर्थ क्या है?","बहन",["भाभी","दादी","मौसी"],"छत्तीसगढ़ी में बहन को “बहिनी” कहते हैं।","E","छत्तीसगढ़ी: शब्दार्थ"),
 I("“आगी” का हिंदी अर्थ क्या है?","आग",["पानी","हवा","धुआँ"],"“आगी” यानी आग।","E","छत्तीसगढ़ी: शब्दार्थ"),
 I("छत्तीसगढ़ी “हमन” का हिंदी रूप क्या है?","हम",["तुम","वे","मैं"],"“हमन” = हम, “तुमन” = तुम सब।","M","छत्तीसगढ़ी: सर्वनाम"),
 I("कर्मा नृत्य किससे जुड़ा माना जाता है?","कर्म वृक्ष की पूजा और प्रकृति से",["बैलों की पूजा से","होलिका दहन से","रथ-यात्रा से"],"कर्मा नृत्य कर्म वृक्ष की पूजा के अवसर पर किया जाता है।","M","छत्तीसगढ़ी: लोक-संस्कृति"),
 I("“मैं स्कूल जाथँव” का हिंदी रूप क्या है?","मैं विद्यालय जाता हूँ",["मैं विद्यालय गया था","वह विद्यालय जाता है","हम विद्यालय जाएँगे"],"“जाथँव” का अर्थ है “जाता हूँ”।","D","छत्तीसगढ़ी: वाक्य-रचना")
],
[
 I("“बजार” का हिंदी अर्थ क्या है?","बाज़ार",["बगीचा","बाड़ा","बारात"],"छत्तीसगढ़ी में बाज़ार को “बजार” कहते हैं।","E","छत्तीसगढ़ी: शब्दार्थ"),
 I("“मंझनिया” का हिंदी अर्थ क्या है?","दोपहर",["सुबह","शाम","रात"],"“मंझनिया” यानी दोपहर।","E","छत्तीसगढ़ी: शब्दार्थ"),
 I("“ओ आवत हे” का हिंदी रूप क्या है?","वह आ रहा है",["मैं आ रहा हूँ","वह जा रहा है","हम आ रहे हैं"],"“ओ” = वह, “आवत हे” = आ रहा है।","M","छत्तीसगढ़ी: वाक्य-रचना"),
 I("पंथी नृत्य किस समुदाय और संत से जुड़ा है?","सतनामी समुदाय और गुरु घासीदास से",["बैगा समुदाय और तुलसीदास से","कंवर समुदाय और महात्मा बुद्ध से","राउत समुदाय और सूरदास से"],"पंथी नृत्य सतनामी समुदाय का है और गुरु घासीदास की वाणी का गायन इसमें होता है।","M","छत्तीसगढ़ी: लोक-संस्कृति"),
 I("“हमर गाँव बहुत सुग्घर हे” का हिंदी रूप क्या है?","हमारा गाँव बहुत सुंदर है",["हमारा गाँव बहुत बड़ा है","मेरा गाँव बहुत दूर है","हम गाँव जा रहे हैं"],"“हमर” = हमारा, “सुग्घर” = सुंदर।","D","छत्तीसगढ़ी: वाक्य-रचना")
]
];
module.exports={ENG,HIN,CG};
