/* तर्क (verbal / numeric reasoning) प्रश्न: हर उत्तर कोड से निकाला जाता है */
const L=require('./lib.js');
const {B,O,svg,T,numWrong,gcd,MALE,FEMALE,NAMES}=L;

const SERQ='font:700 22px var(--f-display);margin-top:8px;letter-spacing:.03em';
const serHtml=(arr)=>`<div style="${SERQ}">${arr.join(' , ')}</div>`;
const AL='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const bi=s=>{const [h,e]=s.split('|');return {h,e}};
const OP=s=>{const {h,e}=bi(s);return O(h,e)};
const pickN=(rng,arr,n,not)=>rng.sample(arr.filter(x=>x!==not),n);

/* ---------- संख्या श्रृंखला ---------- */
function numSeries(rng,d){
  const kinds={E:['ap','mulk','sq','missing'],M:['incr','alt','mul2p','tri','sq'],D:['fib','alt2','n2n','incr2','mul2p']};
  const kind=rng.pick(kinds[d]);
  let shown,ans,e,step=1;
  if(kind==='ap'){const a=rng.int(3,25),dd=rng.int(3,9);shown=Array.from({length:5},(_,i)=>a+i*dd);ans=a+5*dd;step=dd;e=`हर संख्या में ${dd} जुड़ता है। ${shown[4]} + ${dd} = ${ans}.`}
  else if(kind==='mulk'){const a=rng.int(2,4),r=rng.pick([2,3]);shown=Array.from({length:5},(_,i)=>a*Math.pow(r,i));ans=a*Math.pow(r,5);e=`हर संख्या को ${r} से गुणा किया जाता है। ${shown[4]} × ${r} = ${ans}.`;step=shown[4]}
  else if(kind==='sq'){const k=rng.int(2,7);shown=Array.from({length:5},(_,i)=>(k+i)**2);ans=(k+5)**2;e=`ये क्रमागत संख्याओं के वर्ग हैं: ${[...Array(6)].map((_,i)=>(k+i)+'²').join(', ')}। अगली संख्या ${(k+5)}² = ${ans}.`;step=2*(k+5)}
  else if(kind==='missing'){const k=rng.int(2,6);const full=Array.from({length:6},(_,i)=>(k+i)**2);const pos=rng.int(2,4);ans=full[pos];shown=full.map((x,i)=>i===pos?'?':x);e=`ये क्रमागत संख्याओं के वर्ग हैं; लुप्त संख्या ${k+pos}² = ${ans}.`;step=2*(k+pos)}
  else if(kind==='incr'){const a=rng.int(2,12),s=rng.int(1,3);let v=a,inc=s+1;shown=[v];for(let i=0;i<4;i++){v+=inc+i;shown.push(v)}ans=v+inc+4;e=`अंतर क्रम से ${shown.map((x,i)=>i?x-shown[i-1]:null).slice(1).join(', ')} है, यानी हर बार 1 बढ़ता है। अगला अंतर ${inc+4}, इसलिए ${ans}.`;step=inc+4}
  else if(kind==='alt'){const a=rng.int(3,12),b=rng.int(30,60),p=rng.int(2,5),q=rng.int(3,7);shown=[a,b,a+p,b-q,a+2*p,b-2*q];ans=a+3*p;e=`यह दो श्रृंखलाओं का मेल है: विषम स्थानों पर हर बार +${p} (${a}, ${a+p}, ${a+2*p}, …) और सम स्थानों पर −${q}। अगला (विषम स्थान) = ${ans}.`;step=p}
  else if(kind==='mul2p'){const a=rng.int(1,4);shown=[a];for(let i=0;i<4;i++)shown.push(shown[i]*2+1);ans=shown[4]*2+1;e=`हर संख्या = पिछली × 2 + 1। ${shown[4]} × 2 + 1 = ${ans}.`;step=shown[4]}
  else if(kind==='tri'){const k=rng.int(1,4);shown=Array.from({length:5},(_,i)=>(k+i)*(k+i+1)/2);ans=(k+5)*(k+6)/2;e=`अंतर क्रम से ${k+1}, ${k+2}, ${k+3}, ${k+4} हैं (हर बार 1 बढ़ता है)। अगला अंतर ${k+5}, इसलिए ${shown[4]} + ${k+5} = ${ans}.`;step=k+5}
  else if(kind==='fib'){const a=rng.int(1,4),b=rng.int(2,6);shown=[a,b];for(let i=0;i<3;i++)shown.push(shown[i]+shown[i+1]);ans=shown[3]+shown[4];e=`हर संख्या पिछली दो संख्याओं का योग है। ${shown[3]} + ${shown[4]} = ${ans}.`;step=shown[3]}
  else if(kind==='alt2'){const a=rng.int(2,5),b=rng.int(2,4);shown=[a,a*2,a*2+b,(a*2+b)*2,(a*2+b)*2+b];ans=shown[4]*2;e=`बारी-बारी से ×2 और +${b} होता है। ${shown[4]} × 2 = ${ans}.`;step=b}
  else if(kind==='n2n'){const k=rng.int(1,4);shown=Array.from({length:5},(_,i)=>(k+i)*(k+i)+(k+i));ans=(k+5)*(k+5)+(k+5);e=`हर संख्या n² + n है: ${[...Array(6)].map((_,i)=>`${k+i}²+${k+i}`).join(', ')}. अगली ${(k+5)}²+${k+5} = ${ans}.`;step=2*(k+5)}
  else{ // incr2: अंतर 3,5,7,9
    const a=rng.int(1,9);shown=[a];let inc=3;for(let i=0;i<4;i++){shown.push(shown[i]+inc);inc+=2}ans=shown[4]+inc;e=`अंतर 3, 5, 7, 9, … (हर बार 2 बढ़ता है)। अगला अंतर ${inc}, इसलिए ${ans}.`;step=inc}
  const cands=[ans+1,ans-1,ans+step,ans-step,ans+2,ans-2,ans+10];
  const w=numWrong(ans,cands,rng).map(String);
  const sh=kind==='missing'?shown:[...shown,'?'];
  return {g:'nser',t:'संख्या श्रृंखला',q:B(kind==='missing'?'श्रृंखला में लुप्त संख्या ज्ञात कीजिए।':'श्रृंखला में अगली संख्या क्या होगी?',kind==='missing'?'Find the missing number in the series.':'What number will come next in the series?')+serHtml(sh),c:String(ans),w,e};
}

/* ---------- अक्षर श्रृंखला ---------- */
function letterSeries(rng,d){
  const kind=d==='E'?'ap':rng.pick(['alt','pair','ap2']);
  let shown,ans,e;
  if(kind==='ap'){const k=rng.int(2,3),s=rng.int(1,26-5*k-1);shown=Array.from({length:5},(_,i)=>AL[s-1+i*k]);ans=AL[s-1+5*k];e=`हर अक्षर वर्णमाला में ${k} स्थान आगे है: ${shown[4]} से ${k} आगे ${ans}.`}
  else if(kind==='ap2'){const s=rng.int(1,6);let v=s,inc=1;shown=[AL[v-1]];for(let i=0;i<4;i++){v+=inc;inc++;shown.push(AL[v-1])}ans=AL[v+inc-1];e=`अक्षरों के बीच का अंतर 1, 2, 3, 4 … बढ़ता जाता है। अगला अंतर ${inc}, इसलिए ${ans}.`}
  else if(kind==='alt'){const a=rng.int(1,8),b=rng.int(12,18);shown=[AL[a-1],AL[b-1],AL[a],AL[b],AL[a+1],AL[b+1]];ans=AL[a+2];e=`यह दो श्रृंखलाएँ हैं: विषम स्थान ${AL[a-1]}, ${AL[a]}, ${AL[a+1]} (+1) और सम स्थान ${AL[b-1]}, ${AL[b]}, ${AL[b+1]} (+1)। अगला विषम स्थान पर ${ans}.`}
  else{const t=rng.int(1,8);shown=Array.from({length:4},(_,i)=>AL[t-1+i]+AL[26-t-i]);ans=AL[t+3]+AL[26-t-4];e=`पहला अक्षर आगे बढ़ता है (+1) और दूसरा अक्षर पीछे (−1)। अगला जोड़ा ${ans}.`}
  const cl=(x)=>x;
  let w;
  if(kind==='pair'){const a=AL.indexOf(ans[0]),b=AL.indexOf(ans[1]);w=[AL[a+1]+AL[b-1],AL[a]+AL[b-1],AL[a-1]+AL[b+1]].filter(x=>x!==ans)}
  else{const i=AL.indexOf(ans);w=[AL[i+1],AL[i-1],AL[i+2],AL[i-2]].filter(x=>x&&x!==ans)}
  w=[...new Set(w)].slice(0,3);
  return {g:'lser',t:'अक्षर श्रृंखला',q:B('अक्षर श्रृंखला में अगला पद क्या होगा?','What will come next in the letter series?')+serHtml([...shown,'?']),c:ans,w,e};
}

/* ---------- कूट भाषा ---------- */
const CW3=['CAT','DOG','PEN','SUN','MAP','HEN','RAT','CUP','JAR','PIG','FAN','NET','BAG','BED','TEN','LID','HAT','KEY'];
const CW4=['BOOK','LAMP','FISH','MILK','DESK','RAIN','TREE','BIRD','COIN','LION','ROSE','DOOR'];
const shiftW=(w,k)=>w.split('').map(c=>AL[(AL.indexOf(c)+k+26)%26]).join('');
function codingQ(rng,d){
  const kind=d==='E'?rng.pick(['shift','num']):rng.pick(['shift2','altpm','num2']);
  if(kind==='shift'){
    const k=rng.int(1,3),[a,b]=rng.sample(CW3,2);
    const ca=shiftW(a,k),c=shiftW(b,k);
    const w=[shiftW(b,k+1),shiftW(b,k-1),b.split('').reverse().join('')].filter(x=>x!==c);
    return {g:'code',t:'कूट भाषा',q:B(`एक कूट भाषा में ${a} को ${ca} लिखा जाता है। उसी भाषा में ${b} को कैसे लिखा जाएगा?`,`In a certain code, ${a} is written as ${ca}. How will ${b} be written in that code?`),c,w:[...new Set(w)].slice(0,3),e:`हर अक्षर को वर्णमाला में ${k} स्थान आगे लिखा गया है (${a[0]}→${ca[0]}). इसलिए ${b} → ${c}.`};
  }
  if(kind==='num'){
    const [a,b]=rng.sample(['BAD','CAB','DAB','FAD','BEE','ACE','FED','BAG','DEB'],2);
    const nm=w=>w.split('').map(c=>AL.indexOf(c)+1).join(' ');
    const c=nm(b);
    const w=[nm(b).split(' ').reverse().join(' '),b.split('').map(x=>AL.indexOf(x)).join(' '),b.split('').map(x=>AL.indexOf(x)+2).join(' ')].filter(x=>x!==c);
    return {g:'code',t:'अक्षर-संख्या कूट',q:B(`यदि ${a} को ${nm(a)} लिखा जाता है, तो ${b} को कैसे लिखा जाएगा?`,`If ${a} is written as ${nm(a)}, how will ${b} be written?`),c,w:[...new Set(w)].slice(0,3),e:`हर अक्षर को वर्णमाला में उसके स्थान-क्रम से लिखा गया है (A=1, B=2, C=3, …)। इसलिए ${b} → ${c}.`};
  }
  if(kind==='shift2'){
    const k=rng.int(2,4),[a,b]=rng.sample(CW4,2);
    const ca=shiftW(a,k),c=shiftW(b,k);
    const w=[shiftW(b,k+1),shiftW(b,-k),b.split('').reverse().join('')].filter(x=>x!==c);
    return {g:'code',t:'कूट भाषा',q:B(`एक कूट भाषा में ${a} को ${ca} लिखा जाता है। उसी भाषा में ${b} को कैसे लिखा जाएगा?`,`In a certain code, ${a} is written as ${ca}. How will ${b} be written in that code?`),c,w:[...new Set(w)].slice(0,3),e:`हर अक्षर वर्णमाला में ${k} स्थान आगे है (${a[0]}→${ca[0]}, ${a[1]}→${ca[1]}). इसलिए ${b} → ${c}.`};
  }
  if(kind==='altpm'){
    const [a,b]=rng.sample(CW4,2);
    const f=w=>w.split('').map((x,i)=>AL[(AL.indexOf(x)+(i%2?-1:1)+26)%26]).join('');
    const c=f(b),ca=f(a);
    const g2=w=>w.split('').map((x,i)=>AL[(AL.indexOf(x)+(i%2?1:-1)+26)%26]).join('');
    const w=[g2(b),shiftW(b,1),shiftW(b,-1)].filter(x=>x!==c);
    return {g:'code',t:'कूट भाषा',q:B(`एक कूट भाषा में ${a} को ${ca} लिखा जाता है। उसी भाषा में ${b} को कैसे लिखा जाएगा?`,`In a certain code, ${a} is written as ${ca}. How will ${b} be written in that code?`),c,w:[...new Set(w)].slice(0,3),e:`पहले, तीसरे अक्षर में +1 और दूसरे, चौथे अक्षर में −1 किया गया है (${a} → ${ca}). वही नियम ${b} पर: ${c}.`};
  }
  // num2: शब्द का अक्षर-संख्या योग
  const [a,b]=rng.sample(['BAD','CAB','FED','ACE','BAG','DEB','FAB'],2);
  const sm=w=>w.split('').reduce((s,c)=>s+AL.indexOf(c)+1,0);
  const c=String(sm(b));
  const w=numWrong(sm(b),[sm(b)+1,sm(b)-1,sm(b)+2,sm(b)-2,sm(b)*2],rng).map(String);
  return {g:'code',t:'अक्षर-योग',q:B(`यदि A=1, B=2, C=3, … हो, तो ${a} के अक्षरों के मानों का योग ${sm(a)} है। ${b} के अक्षरों के मानों का योग क्या होगा?`,`If A=1, B=2, C=3, …, the sum of values of the letters of ${a} is ${sm(a)}. What is the sum of values of the letters of ${b}?`),c,w,e:`${b} = ${b.split('').map(x=>AL.indexOf(x)+1).join(' + ')} = ${c}.`};
}

/* ---------- सादृश्य (शब्द) ---------- */
const ANA=[
 ['चश्मा|Spectacles','आँख|Eye','श्रवण-यंत्र|Hearing aid','कान|Ear','नाक|Nose','मुँह|Mouth','हाथ|Hand'],
 ['डॉक्टर|Doctor','अस्पताल|Hospital','शिक्षक|Teacher','विद्यालय|School','बाज़ार|Market','खेत|Field','थाना|Police station'],
 ['पेन|Pen','लिखना|Write','चाकू|Knife','काटना|Cut','खाना|Eat','पढ़ना|Read','दौड़ना|Run'],
 ['हाथ|Hand','दस्ताना|Glove','पैर|Foot','जूता|Shoe','टोपी|Cap','कमीज़|Shirt','पैंट|Trouser'],
 ['कुत्ता|Dog','भौंकना|Bark','शेर|Lion','दहाड़ना|Roar','हिनहिनाना|Neigh','चहचहाना|Chirp','मिमियाना|Bleat'],
 ['पुस्तक|Book','पुस्तकालय|Library','फिल्म|Film','सिनेमाघर|Cinema hall','विद्यालय|School','बाज़ार|Market','मंदिर|Temple'],
 ['अंडा|Egg','चूज़ा|Chick','बीज|Seed','पौधा|Plant','घोंसला|Nest','पंख|Feather','दाना|Grain'],
 ['गाय|Cow','दूध|Milk','मुर्गी|Hen','अंडा|Egg','ऊन|Wool','शहद|Honey','रेशम|Silk'],
 ['सर्दी|Winter','स्वेटर|Sweater','बारिश|Rain','छाता|Umbrella','पंखा|Fan','कंबल|Blanket','चश्मा|Spectacles'],
 ['आँख|Eye','देखना|See','कान|Ear','सुनना|Hear','सूँघना|Smell','चखना|Taste','बोलना|Speak'],
 ['चिड़िया|Bird','उड़ना|Fly','मछली|Fish','तैरना|Swim','चलना|Walk','कूदना|Jump','रेंगना|Crawl'],
 ['सोना|Gold','गहना|Ornament','मिट्टी|Clay','बर्तन|Pot','खेत|Field','फसल|Crop','पेड़|Tree'],
 ['कैंची|Scissors','काटना|Cut','सुई|Needle','सिलना|Stitch','खोदना|Dig','धोना|Wash','तोलना|Weigh'],
 ['माली|Gardener','बाग़|Garden','किसान|Farmer','खेत|Field','रसोई|Kitchen','सड़क|Road','नदी|River'], ['पक्षी|Bird','घोंसला|Nest','मधुमक्खी|Bee','छत्ता|Hive','सड़क|Road','किताब|Book','कुर्सी|Chair'],
 ['घड़ी|Clock','समय|Time','थर्मामीटर|Thermometer','तापमान|Temperature','कुर्सी|Chair','पानी|Water','जूता|Shoe'],
 ['दर्जी|Tailor','कपड़ा|Cloth','बढ़ई|Carpenter','लकड़ी|Wood','दूध|Milk','पत्थर|Stone','कपास|Cotton'],
 ['साबुन|Soap','सफ़ाई|Cleaning','कलम|Pen','लिखना|Writing','खाना|Eating','सोना|Sleeping','दौड़ना|Running'],
 ['दिन|Day','सूरज|Sun','रात|Night','चाँद|Moon','बादल|Cloud','पहाड़|Mountain','नदी|River'],
 ['पहिया|Wheel','साइकिल|Bicycle','पंख|Wing','हवाई जहाज़|Aeroplane','नाव|Boat','बस|Bus','ट्रेन|Train'],
 ['आम|Mango','फल|Fruit','गुलाब|Rose','फूल|Flower','सब्ज़ी|Vegetable','पत्ता|Leaf','जड़|Root'],
 ['ऊँट|Camel','रेगिस्तान|Desert','मछली|Fish','पानी|Water','रेत|Sand','जंगल|Forest','पहाड़|Mountain'],
 ['आँख|Eye','पलक|Eyelid','मुँह|Mouth','होंठ|Lip','नाक|Nose','कान|Ear','हाथ|Hand'],
 ['जनवरी|January','फ़रवरी|February','मार्च|March','अप्रैल|April','मई|May','दिसंबर|December','सोमवार|Monday'],
 ['सर्दी|Winter','ठंडा|Cold','गर्मी|Summer','गरम|Hot','गीला|Wet','मीठा|Sweet','ऊँचा|High'],
 ['घी|Ghee','दूध|Milk','तेल|Oil','सरसों|Mustard','पानी|Water','चीनी|Sugar','नमक|Salt'],
 ['मोर|Peacock','राष्ट्रीय पक्षी|National bird','बाघ|Tiger','राष्ट्रीय पशु|National animal','राष्ट्रीय फूल|National flower','राष्ट्रीय फल|National fruit','राष्ट्रीय खेल|National game'],
 ['पैर|Foot','जूता|Shoe','सिर|Head','टोपी|Cap','दस्ताना|Glove','कमीज़|Shirt','बेल्ट|Belt']
];
function analogyWord(rng,d,usedIdx){
  const idx=rng.pick(ANA.map((_,i)=>i).filter(i=>!(usedIdx||[]).includes(i)));
  const it=ANA[idx];
  const [a,b,c,ans,w1,w2,w3]=it.map(bi);
  return {g:'ana',t:'शब्द सादृश्य',_idx:idx,q:B(`${a.h} : ${b.h} :: ${c.h} : ?`,`${a.e} : ${b.e} :: ${c.e} : ?`),c:O(ans.h,ans.e),w:[w1,w2,w3].map(x=>O(x.h,x.e)),e:`जैसे ${a.h} का संबंध ${b.h} से है, वैसे ही ${c.h} का संबंध ${ans.h} से है। (${a.e} : ${b.e} :: ${c.e} : ${ans.e})`};
}
function analogyNum(rng,d){
  const kinds=d==='E'?['sq','add','mul']:['cube','sqp','mul2','add'];
  const k=rng.pick(kinds);let a,b,c,ans,e;
  const x=rng.int(2,9),y=rng.pick([2,3,4,5,6,7,8,9].filter(v=>v!==x));
  if(k==='sq'){a=x;b=x*x;c=y;ans=y*y;e=`हर संख्या का वर्ग: ${a}² = ${b}. इसलिए ${c}² = ${ans}.`}
  else if(k==='add'){const t=rng.int(4,12);a=x*3;b=a+t;c=y*4;ans=c+t;e=`हर संख्या में ${t} जोड़ा गया है: ${a}+${t}=${b}. इसलिए ${c}+${t}=${ans}.`}
  else if(k==='mul'){const t=rng.int(3,9);a=x;b=x*t;c=y;ans=y*t;e=`हर संख्या को ${t} से गुणा किया गया है: ${a}×${t}=${b}. इसलिए ${c}×${t}=${ans}.`}
  else if(k==='cube'){a=rng.int(2,4);b=a**3;c=rng.pick([2,3,4,5].filter(v=>v!==a));ans=c**3;e=`हर संख्या का घन: ${a}³ = ${b}. इसलिए ${c}³ = ${ans}.`}
  else if(k==='sqp'){a=x;b=x*x+1;c=y;ans=y*y+1;e=`संख्या का वर्ग + 1: ${a}²+1=${b}. इसलिए ${c}²+1=${ans}.`}
  else{const t=rng.int(2,4);a=x;b=x*t+1;c=y;ans=y*t+1;e=`संख्या × ${t} + 1: ${a}×${t}+1=${b}. इसलिए ${c}×${t}+1=${ans}.`}
  const w=numWrong(ans,[ans+1,ans-1,ans+c,ans-c,ans+2],rng).map(String);
  return {g:'ana',t:'संख्या सादृश्य',q:B(`${a} : ${b} :: ${c} : ?`,`${a} : ${b} :: ${c} : ?`),c:String(ans),w,e};
}

/* ---------- विषम (शब्द / संख्या) ---------- */
const ODDW=[
 ['गाजर|Carrot','आम|Mango','केला|Banana','सेब|Apple','गाजर सब्ज़ी है, बाकी फल हैं।'],
 ['मछली|Fish','कौआ|Crow','तोता|Parrot','कबूतर|Pigeon','मछली जल में रहती है; बाकी पक्षी हैं।'],
 ['कुर्सी|Chair','गाय|Cow','घोड़ा|Horse','भालू|Bear','कुर्सी निर्जीव वस्तु है; बाकी जानवर हैं।'],
 ['हिमालय|Himalaya','गंगा|Ganga','यमुना|Yamuna','नर्मदा|Narmada','हिमालय पर्वत है; बाकी नदियाँ हैं।'],
 ['बुधवार|Wednesday','जनवरी|January','मार्च|March','मई|May','बुधवार सप्ताह का दिन है; बाकी महीने हैं।'],
 ['लाल|Red','वर्ग|Square','वृत्त|Circle','आयत|Rectangle','लाल रंग है; बाकी आकृतियाँ हैं।'],
 ['नाव|Boat','बस|Bus','कार|Car','ट्रक|Truck','नाव जल में चलती है; बाकी सड़क पर चलते हैं।'],
 ['आँख|Eye','कुर्ता|Kurta','पैंट|Trouser','कमीज़|Shirt','आँख अंग है; बाकी वस्त्र हैं।'],
 ['रायपुर|Raipur','बिहार|Bihar','केरल|Kerala','पंजाब|Punjab','रायपुर शहर है; बाकी राज्य हैं।'],
 ['गुलाब|Rose','आम|Mango','नीम|Neem','पीपल|Peepal','गुलाब छोटा फूलों वाला पौधा है; बाकी बड़े पेड़ हैं।'],
 ['मीठा|Sweet','दौड़ना|Run','कूदना|Jump','तैरना|Swim','मीठा विशेषण है; बाकी क्रियाएँ हैं।'],
 ['पर्वत|Mountain','नदी|River','तालाब|Pond','झील|Lake','पर्वत भूमि का रूप है; बाकी जल के स्रोत हैं।'],
 ['सोमवार|Monday','लाल|Red','पीला|Yellow','हरा|Green','सोमवार दिन है; बाकी रंग हैं।'],
 ['तबला|Tabla','आम|Mango','अमरूद|Guava','पपीता|Papaya','तबला वाद्य है; बाकी फल हैं।'],
 ['तराजू|Balance','गिलास|Glass','कटोरी|Bowl','थाली|Plate','तराजू तोलने का साधन है; बाकी बर्तन हैं।'],
 ['चाँद|Moon','गाय|Cow','बकरी|Goat','भैंस|Buffalo','चाँद आकाश में है; बाकी पालतू पशु हैं।'],
 ['पेंसिल|Pencil','दिल्ली|Delhi','मुंबई|Mumbai','चेन्नई|Chennai','पेंसिल लिखने की वस्तु है; बाकी शहर हैं।'],
 ['गिटार|Guitar','डॉक्टर|Doctor','इंजीनियर|Engineer','वकील|Lawyer','गिटार वाद्य है; बाकी पेशे हैं।'],
 ['हवा|Air','सोना|Gold','चाँदी|Silver','लोहा|Iron','हवा गैस है; बाकी धातुएँ हैं।'],
 ['घंटा|Hour','मीटर|Metre','किलोमीटर|Kilometre','सेंटीमीटर|Centimetre','घंटा समय की इकाई है; बाकी लंबाई की इकाइयाँ हैं।'],
 ['तितली|Butterfly','सेब|Apple','संतरा|Orange','अंगूर|Grapes','तितली कीट है; बाकी फल हैं।'],
 ['चम्मच|Spoon','मोर|Peacock','कोयल|Koel','मैना|Myna','चम्मच बर्तन है; बाकी पक्षी हैं।'],
 ['दूध|Milk','स्कूटर|Scooter','साइकिल|Bicycle','मोटरसाइकिल|Motorcycle','दूध पेय है; बाकी दो पहिया वाहन हैं।'],
 ['सितार|Sitar','गेहूँ|Wheat','चावल|Rice','मक्का|Maize','सितार वाद्य है; बाकी अनाज हैं।']
];
function oddWord(rng,d,usedIdx){
  const idx=rng.pick(ODDW.map((_,i)=>i).filter(i=>!(usedIdx||[]).includes(i)));
  const it=ODDW[idx],[odd,a,b,c]=it.slice(0,4).map(bi);
  return {g:'odd',t:'विषम शब्द',_idx:idx,q:B('दिए गए विकल्पों में से विषम (अलग) शब्द चुनिए।','Choose the odd one out from the given options.'),c:O(odd.h,odd.e),w:[a,b,c].map(x=>O(x.h,x.e)),e:it[4]+' (Odd one out)'};
}
function oddNum(rng,d){
  const props=[
    ['वर्ग संख्याएँ','square numbers',n=>Math.sqrt(n)%1===0,[4,9,16,25,36,49,64,81]],
    ['अभाज्य संख्याएँ','prime numbers',n=>{if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true},[2,3,5,7,11,13,17,19,23,29,31]],
    ['7 के गुणज','multiples of 7',n=>n%7===0,[14,21,28,35,42,49,56,63,70]],
    ['सम संख्याएँ','even numbers',n=>n%2===0,[12,14,18,22,26,30,34,38,42]],
    ['3 के गुणज','multiples of 3',n=>n%3===0,[12,15,18,21,24,27,30,33,36,39]]
  ];
  for(;;){
    const [hi,en,f,pool]=rng.pick(props.slice(0,d==='E'?3:5));
    const three=rng.sample(pool,3);
    const cand=rng.int(10,60);
    if(f(cand)||three.includes(cand))continue;
    if(props.some(p=>p!==props.find(x=>x[0]===hi)&&false))continue;
    return {g:'odd',t:'विषम संख्या',q:B('दी गई संख्याओं में से विषम (अलग) संख्या चुनिए।','Choose the odd number out.'),c:String(cand),w:three.map(String),e:`तीन संख्याएँ ${hi} (${en}) हैं, ${cand} नहीं है। इसलिए ${cand} विषम है।`};
  }
}

/* ---------- रक्त संबंध ---------- */
const REL={father:'पिता|Father',mother:'माता|Mother',uncle:'चाचा/ताऊ|Uncle (paternal)',mamaa:'मामा|Maternal uncle',mausi:'मौसी|Maternal aunt',nana:'नाना|Maternal grandfather',nani:'नानी|Maternal grandmother',wife:'पत्नी|Wife',husband:'पति|Husband',daughter:'बेटी|Daughter',son:'बेटा|Son',grandson:'पोता|Grandson',brother:'भाई|Brother',sister:'बहन|Sister',dada:'दादा|Paternal grandfather',nephew:'भतीजा|Nephew',bhanja:'भांजा|Sister\'s son'};
const nm=(rng,pool,ex=[])=>rng.pick(pool.filter(p=>!ex.includes(p)));
function bloodQ(rng,d,tpl){
  const t=tpl;
  const M=()=>nm(rng,MALE),F=()=>nm(rng,FEMALE);
  let q,ans,e;
  if(t===0){const a=M(),b=nm(rng,FEMALE),c=nm(rng,MALE,[a]),dd=nm(rng,NAMES.map(x=>x),[a,b,c]);
    q=B(`${a[0]} ${b[0]} का भाई है। ${b[0]} ${c[0]} की बहन है। ${c[0]} ${dd[0]} का पिता है। ${a[0]} का ${dd[0]} से क्या संबंध है?`,`${a[1]} is the brother of ${b[1]}. ${b[1]} is the sister of ${c[1]}. ${c[1]} is the father of ${dd[1]}. How is ${a[1]} related to ${dd[1]}?`);
    ans='uncle';e=`${a[0]} और ${c[0]} भाई हैं (${b[0]} दोनों की बहन है)। ${c[0]} ${dd[0]} का पिता है, इसलिए ${a[0]} ${dd[0]} का चाचा/ताऊ है।`}
  else if(t===1){const p=M(),qn=nm(rng,FEMALE),r=nm(rng,NAMES,[p,qn]);
    q=B(`${p[0]} ${qn[0]} का पिता है। ${qn[0]} ${r[0]} की माँ है। ${p[0]} का ${r[0]} से क्या संबंध है?`,`${p[1]} is the father of ${qn[1]}. ${qn[1]} is the mother of ${r[1]}. How is ${p[1]} related to ${r[1]}?`);
    ans='nana';e=`${p[0]} ${qn[0]} के पिता हैं और ${qn[0]} ${r[0]} की माँ हैं; इसलिए ${p[0]}, ${r[0]} की माँ के पिता यानी नाना हैं।`}
  else if(t===2){const p=nm(rng,FEMALE),qn=nm(rng,NAMES),r=nm(rng,NAMES,[qn]),s=M();
    q=B(`${p[0]} ${qn[0]} की माँ है। ${qn[0]} ${r[0]} का भाई/बहन है। ${s[0]} ${r[0]} का पिता है। ${p[0]} का ${s[0]} से क्या संबंध है?`,`${p[1]} is the mother of ${qn[1]}. ${qn[1]} is a sibling of ${r[1]}. ${s[1]} is the father of ${r[1]}. How is ${p[1]} related to ${s[1]}?`);
    ans='wife';e=`${qn[0]} और ${r[0]} सगे भाई-बहन हैं, इसलिए उनके माता-पिता वही हैं। ${p[0]} माँ और ${s[0]} पिता हैं, अतः ${p[0]} ${s[0]} की पत्नी है।`}
  else if(t===3){
    q=B('एक आदमी ने एक लड़की की ओर इशारा करके कहा, "वह मेरे पिता के इकलौते पुत्र की पुत्री है।" लड़की का उस आदमी से क्या संबंध है?','Pointing to a girl, a man said, "She is the daughter of my father\'s only son." How is the girl related to the man?');
    ans='daughter';e='आदमी के पिता का इकलौता पुत्र वह आदमी स्वयं है। इसलिए लड़की उसकी बेटी है।'}
  else if(t===4){const a=nm(rng,FEMALE),b=nm(rng,FEMALE,[a]),c=M();
    q=B(`${a[0]} ${b[0]} की बहन है। ${b[0]} ${c[0]} की माँ है। ${a[0]} का ${c[0]} से क्या संबंध है?`,`${a[1]} is the sister of ${b[1]}. ${b[1]} is the mother of ${c[1]}. How is ${a[1]} related to ${c[1]}?`);
    ans='mausi';e=`${a[0]} ${c[0]} की माँ की बहन है, इसलिए वह ${c[0]} की मौसी है।`}
  else if(t===5){const a=nm(rng,MALE),b=nm(rng,MALE,[a]);
    q=B(`${a[0]} ${b[0]} के पुत्र का पुत्र है। ${a[0]} का ${b[0]} से क्या संबंध है?`,`${a[1]} is the son of ${b[1]}'s son. How is ${a[1]} related to ${b[1]}?`);
    ans='grandson';e=`${b[0]} का पुत्र ${a[0]} का पिता है, इसलिए ${a[0]} ${b[0]} का पोता है।`}
  else{const a=nm(rng,FEMALE),b=nm(rng,NAMES,[a]);
    q=B(`${a[0]} की माँ ${b[0]} की बहन हैं। ${b[0]} का ${a[0]} से क्या संबंध है?`,`${a[1]}'s mother is the sister of ${b[1]}. How is ${b[1]} related to ${a[1]}?`);
    ans='mausi';e=`${a[0]} की माँ की बहन ${a[0]} की मौसी होती है। इसलिए ${b[0]} ${a[0]} की मौसी है।`}
  const pool=Object.keys(REL).filter(k=>k!==ans&&!(ans==='uncle'&&k==='mamaa'&&false));
  const near={uncle:['mamaa','father','dada'],nana:['dada','father','mamaa'],wife:['daughter','mother','sister'],daughter:['sister','wife','mother'],mausi:['mother','nani','sister'],grandson:['son','nephew','brother']}[ans];
  return {g:'blood',t:'रक्त संबंध',_tpl:t,q,c:OP(REL[ans]),w:near.map(k=>OP(REL[k])),e};
}

/* ---------- दिशा ज्ञान ---------- */
const DIRN=['उत्तर|North','पूर्व|East','दक्षिण|South','पश्चिम|West'];
function directionQ(rng,d,kind){
  if(kind==='turn'){
    const h0=rng.int(0,3),turns=Array.from({length:rng.int(3,4)},()=>rng.pick(['R','L']));
    let h=h0;turns.forEach(t=>h=(h+(t==='R'?1:3))%4);
    const th=t=>t==='R'?'दाएँ':'बाएँ',te=t=>t==='R'?'right':'left';
    const hs=turns.map(th).join(', फिर '),es=turns.map(te).join(', then ');
    const c=OP(DIRN[h]),w=[0,1,2,3].filter(x=>x!==h).map(x=>OP(DIRN[x]));
    return {g:'dir',t:'दिशा ज्ञान',q:B(`एक बालक ${bi(DIRN[h0]).h} की ओर मुँह करके खड़ा है। वह क्रम से ${hs} मुड़ता है। अब उसका मुँह किस दिशा में है?`,`A boy is standing facing ${bi(DIRN[h0]).e}. He turns ${es}. Which direction is he facing now?`),c,w,e:`दाएँ मुड़ने पर दिशा घड़ी की दिशा में बदलती है (उत्तर→पूर्व→दक्षिण→पश्चिम), बाएँ मुड़ने पर उल्टी। क्रम से चलने पर अंतिम दिशा ${bi(DIRN[h]).h} मिलती है।`};
  }
  const tri=rng.pick([[3,4,5],[6,8,10],[5,12,13],[9,12,15],[8,15,17],[12,16,20]]);
  const [a,b,c0]=tri,h0=rng.pick([0,1,2,3]);
  const nxt=(h0+1)%4;
  const unit=rng.pick(['मीटर|metres','किमी|km']);
  const [uh,ue]=unit.split('|');
  const w=numWrong(c0,[a+b,Math.abs(a-b),c0+2,c0-1,a*b],rng).map(x=>`${x} ${uh}`);
  return {g:'dir',t:'दिशा ज्ञान (दूरी)',q:B(`एक व्यक्ति ${bi(DIRN[h0]).h} दिशा में ${a} ${uh} चलता है, फिर दाएँ मुड़कर ${b} ${uh} चलता है। वह प्रारंभिक स्थान से सीधी दूरी पर कितनी दूर है?`,`A man walks ${a} ${ue} towards ${bi(DIRN[h0]).e}, then turns right and walks ${b} ${ue}. How far is he from the starting point in a straight line?`),c:`${c0} ${uh}`,w,e:`दोनों रास्ते समकोण बनाते हैं, इसलिए दूरी = √(${a}² + ${b}²) = √${a*a+b*b} = ${c0} ${uh}.`};
}

/* ---------- क्रम / रैंक ---------- */
function rankQ(rng,d,kind){
  if(kind==='total'){const a=rng.int(5,15),b=rng.int(8,20),n=a+b-1;const [nmH,nmE]=rng.pick(MALE);
    return {g:'rank',t:'क्रम और रैंक',q:B(`एक कक्षा में ${nmH} का स्थान ऊपर से ${a}वाँ और नीचे से ${b}वाँ है। कक्षा में कुल कितने विद्यार्थी हैं?`,`In a class, ${nmE} ranks ${a}th from the top and ${b}th from the bottom. How many students are there in the class?`),c:String(n),w:numWrong(n,[a+b,n+2,n-2,a*b,n+1],rng).map(String),e:`कुल = ऊपर से स्थान + नीचे से स्थान − 1 = ${a} + ${b} − 1 = ${n}.`};}
  if(kind==='right'){const n=rng.int(25,45),a=rng.int(8,20),r=n-a+1;const [nmH,nmE]=rng.pick(FEMALE);
    return {g:'rank',t:'क्रम और रैंक',q:B(`${n} विद्यार्थियों की एक पंक्ति में ${nmH} बाईं ओर से ${a}वीं है। दाईं ओर से उसका स्थान क्या होगा?`,`In a row of ${n} students, ${nmE} is ${a}th from the left. What is her position from the right?`),c:`${r}वाँ`,w:numWrong(r,[n-a,r+1,r-1,a+1,n-a-1],rng).map(x=>`${x}वाँ`),e:`दाईं ओर से स्थान = ${n} − ${a} + 1 = ${r}.`};}
  const a=rng.int(5,12),gap=rng.int(4,9),b=a+gap,c=gap-1;const [x1,x2]=rng.sample(MALE,2);
  return {g:'rank',t:'क्रम और रैंक',q:B(`एक पंक्ति में ${x1[0]} ऊपर से ${a}वें स्थान पर और ${x2[0]} ऊपर से ${b}वें स्थान पर है। उन दोनों के बीच कितने विद्यार्थी हैं?`,`In a row, ${x1[1]} is ${a}th from the top and ${x2[1]} is ${b}th from the top. How many students are between them?`),c:String(c),w:numWrong(c,[gap,gap+1,c-1,c+2],rng).map(String),e:`बीच के विद्यार्थी = ${b} − ${a} − 1 = ${c}.`};
}

/* ---------- कैलेंडर ---------- */
const DAYS=['रविवार|Sunday','सोमवार|Monday','मंगलवार|Tuesday','बुधवार|Wednesday','गुरुवार|Thursday','शुक्रवार|Friday','शनिवार|Saturday'];
const MON=['जनवरी|January','फ़रवरी|February','मार्च|March','अप्रैल|April','मई|May','जून|June','जुलाई|July','अगस्त|August','सितंबर|September','अक्टूबर|October','नवंबर|November','दिसंबर|December'];
const dim=(y,m)=>new Date(Date.UTC(y,m+1,0)).getUTCDate();
function calendarQ(rng,d,kind){
  const y=rng.pick([2026,2027,2028]);
  if(kind==='count'){
    const days=rng.pick([30,31]),start=rng.int(0,6),target=rng.int(0,6);
    let c=0;for(let i=0;i<days;i++)if((start+i)%7===target)c++;
    return {g:'cal',t:'कैलेंडर',q:B(`${days} दिनों के एक महीने की पहली तारीख ${bi(DAYS[start]).h} को है। उस महीने में ${bi(DAYS[target]).h} कितनी बार आएगा?`,`The 1st of a ${days}-day month is a ${bi(DAYS[start]).e}. How many ${bi(DAYS[target]).e}s are there in that month?`),c:String(c),w:numWrong(c,[3,4,5,c+1,c-1],rng).map(String).filter(x=>x!==String(c)),e:`${days} = 28 + ${days-28}. पहले 28 दिनों में हर वार 4 बार आता है; बचे ${days-28} दिन ${[...Array(days-28)].map((_,i)=>bi(DAYS[(start+i)%7]).h).join(', ')} हैं। इसलिए ${bi(DAYS[target]).h} ${c} बार।`};
  }
  const m=rng.int(0,10),d1=rng.int(1,dim(y,m)),dd=rng.int(8,26);
  const dt1=new Date(Date.UTC(y,m,d1)),dt2=new Date(dt1.getTime()+dd*86400000);
  const w1=dt1.getUTCDay(),w2=dt2.getUTCDay();
  const m2=dt2.getUTCMonth(),d2=dt2.getUTCDate();
  const c=DAYS[w2];
  const w=[0,1,2,3,4,5,6].filter(x=>x!==w2);
  const pick=rng.sample(w,3).map(x=>OP(DAYS[x]));
  return {g:'cal',t:'कैलेंडर',q:B(`यदि ${d1} ${bi(MON[m]).h} ${y} को ${bi(DAYS[w1]).h} है, तो ${d2} ${bi(MON[m2]).h} ${y} को कौन-सा दिन होगा?`,`If ${d1} ${bi(MON[m]).e} ${y} is a ${bi(DAYS[w1]).e}, what day will ${d2} ${bi(MON[m2]).e} ${y} be?`),c:OP(c),w:pick,e:`दोनों तारीखों के बीच ${dd} दिन हैं। ${dd} = 7×${Math.floor(dd/7)} + ${dd%7}; इसलिए ${bi(DAYS[w1]).h} से ${dd%7} दिन आगे ${bi(c).h}.`};
}

/* ---------- घड़ी: कोण ---------- */
function clockAngleQ(rng,d){
  const opts=[[2,0],[3,0],[4,0],[5,0],[7,0],[8,0],[10,0],[2,30],[3,30],[4,30],[6,30],[9,30],[3,15],[9,15],[12,30],[1,30]];
  const [h,m]=rng.pick(d==='E'?opts.slice(0,7):opts);
  let a=Math.abs(30*h-5.5*m)%360;if(a>180)a=360-a;
  const fmt=x=>String(+x.toFixed(1)).replace(/\.0$/,'')+'°';
  const cands=[360-a,30*h%360,a+30,a-15,a+15,Math.abs(30*h-6*m)%360].map(x=>(x>180?360-x:x)).filter(x=>x>0&&x!==a);
  const w=[...new Set(cands)].slice(0,3).map(fmt);
  return {g:'clk',t:'घड़ी: कोण',q:B(`${h}:${String(m).padStart(2,'0')} बजे घड़ी की घंटे और मिनट की सुइयों के बीच का कोण कितना होगा?`,`What is the angle between the hour hand and the minute hand of a clock at ${h}:${String(m).padStart(2,'0')}?`),c:fmt(a),w,e:`घंटे की सुई ${30*h+0.5*m}° पर और मिनट की सुई ${6*m}° पर है। अंतर = ${fmt(a)} (180° से अधिक हो तो 360° में से घटाएँ)।`};
}

/* ---------- वेन आरेख ---------- */
const VENN={
  nest:[['शरीर|Body','हाथ|Hand','उँगली|Finger'],['भारत|India','छत्तीसगढ़|Chhattisgarh','रायपुर|Raipur'],['पौधा|Plant','पेड़|Tree','आम का पेड़|Mango tree'],['पशु|Animal','स्तनधारी|Mammal','शेर|Lion']],
  sib:[['पशु|Animals','गाय|Cow','शेर|Lion'],['फूल|Flowers','गुलाब|Rose','कमल|Lotus'],['वाहन|Vehicles','बस|Bus','साइकिल|Bicycle'],['पक्षी|Birds','मोर|Peacock','तोता|Parrot']],
  sep:[['कुर्सी|Chair','कुत्ता|Dog','सेब|Apple'],['आम|Mango','कार|Car','पेंसिल|Pencil'],['नदी|River','किताब|Book','मोर|Peacock']],
  ovl:[['लड़के|Boys','खिलाड़ी|Players','विद्यार्थी|Students'],['डॉक्टर|Doctors','पुरुष|Men','शिक्षक|Teachers'],['महिलाएँ|Women','शिक्षक|Teachers','गायक|Singers']]
};
const circ=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}"/>`;
const VD={nest:()=>circ(50,50,42)+circ(50,58,28)+circ(50,65,14),sib:()=>circ(50,50,42)+circ(34,54,14)+circ(66,54,14),sep:()=>circ(25,32,17)+circ(75,32,17)+circ(50,76,17),ovl:()=>circ(38,40,26)+circ(62,40,26)+circ(50,62,26)};
const VDESC={nest:'तीनों वृत्त एक के अंदर एक (सबसे बड़ा वर्ग/समूह → उसका भाग → उसका भी भाग)।',sib:'दो छोटे वृत्त अलग-अलग, दोनों एक बड़े वृत्त के अंदर।',sep:'तीनों वृत्त अलग-अलग (आपस में कोई संबंध नहीं)।',ovl:'तीनों वृत्त आपस में एक-दूसरे को काटते हैं (कुछ सदस्य एक से अधिक समूह में आ सकते हैं)।'};
function vennQ(rng,d,kind){
  const k=kind||rng.pick(['nest','sib','sep','ovl']);
  const it=rng.pick(VENN[k]).map(bi);
  const q=B(`${it[0].h}, ${it[1].h}, ${it[2].h} — इन तीनों का आपसी संबंध किस वेन आरेख से सही दिखाया गया है?`,`${it[0].e}, ${it[1].e}, ${it[2].e} — which Venn diagram correctly shows the relationship among these three?`);
  const others=['nest','sib','sep','ovl'].filter(x=>x!==k);
  return {g:'venn',t:'वेन आरेख',q,fo:1,c:svg(100,100,VD[k]()),w:others.map(x=>svg(100,100,VD[x]())),e:`${it[0].h}, ${it[1].h}, ${it[2].h}: ${VDESC[k]}`};
}

/* ---------- तर्क / निष्कर्ष ---------- */
const SYL=[
 ['गुलाब|Roses','फूल|Flowers','पौधे|Plants'],['कुत्ते|Dogs','पशु|Animals','जीवित प्राणी|Living beings'],['आम|Mangoes','फल|Fruits','खाने की वस्तुएँ|Edible things'],['कमल|Lotuses','फूल|Flowers','सुंदर वस्तुएँ|Beautiful things'],['मोर|Peacocks','पक्षी|Birds','उड़ने वाले जीव|Flying creatures'],['पेन|Pens','लिखने के साधन|Writing tools','वस्तुएँ|Objects']
];
function logicQ(rng,d,kind){
  const k=kind||rng.pick(['all','some']);
  const it=rng.pick(SYL).map(bi);
  const [A,Bw,C]=it;
  const optsT=[['केवल निष्कर्ष I सही है|Only conclusion I follows',1],['केवल निष्कर्ष II सही है|Only conclusion II follows',2],['I और II दोनों सही हैं|Both I and II follow',3],['न I सही है, न II|Neither I nor II follows',0]];
  let q,ans;
  if(k==='all'){
    q=B(`कथन: सभी ${A.h} ${Bw.h} हैं। सभी ${Bw.h} ${C.h} हैं।<br>निष्कर्ष: I. सभी ${A.h} ${C.h} हैं। II. सभी ${C.h} ${A.h} हैं।`,`Statements: All ${A.e} are ${Bw.e}. All ${Bw.e} are ${C.e}.<br>Conclusions: I. All ${A.e} are ${C.e}. II. All ${C.e} are ${A.e}.`);ans=1;
  }else{
    q=B(`कथन: कुछ ${A.h} ${Bw.h} हैं। सभी ${Bw.h} ${C.h} हैं।<br>निष्कर्ष: I. कुछ ${A.h} ${C.h} हैं। II. सभी ${A.h} ${C.h} हैं।`,`Statements: Some ${A.e} are ${Bw.e}. All ${Bw.e} are ${C.e}.<br>Conclusions: I. Some ${A.e} are ${C.e}. II. All ${A.e} are ${C.e}.`);ans=1;
  }
  const cc=optsT.find(o=>o[1]===ans),ww=optsT.filter(o=>o[1]!==ans);
  return {g:'logic',t:'कथन और निष्कर्ष',q,c:OP(cc[0]),w:ww.map(o=>OP(o[0])),e:k==='all'?`सभी ${A.h} ⊂ ${Bw.h} ⊂ ${C.h}, इसलिए I सही है। लेकिन सभी ${C.h} का ${A.h} होना आवश्यक नहीं, इसलिए II गलत।`:`जो ${A.h} ${Bw.h} हैं वे सब ${C.h} भी हैं, इसलिए कुछ ${A.h} ${C.h} हैं (I सही)। सभी ${A.h} के ${C.h} होने की पुष्टि नहीं, इसलिए II गलत।`};
}

/* ---------- 3×3 तालिका में लुप्त संख्या ---------- */
function gridQ(rng,d,kind){
  const rules={
    sum:[(a,b)=>a+b,'तीसरा = पहला + दूसरा','third = first + second'],
    mul:[(a,b)=>a*b,'तीसरा = पहला × दूसरा','third = first × second'],
    dbl:[(a,b)=>2*a+b,'तीसरा = पहला × 2 + दूसरा','third = first × 2 + second'],
    sub:[(a,b)=>a*a-b,'तीसरा = पहले का वर्ग − दूसरा','third = square of first − second']
  };
  const rk=kind||rng.pick(d==='E'?['sum','mul']:['dbl','sub','mul']);
  const [fn,hh,ee]=rules[rk];
  const rows=[];
  while(rows.length<3){
    let a=rng.int(rk==='sub'?3:2,rk==='mul'?9:8),b=rng.int(1,rk==='sub'?Math.max(1,a*a-1):9);
    if(rk==='sub'&&a*a-b<=0)continue;
    if(rows.some(r=>r[0]===a&&r[1]===b))continue;
    rows.push([a,b,fn(a,b)]);
  }
  const ans=rows[2][2];
  let s='';
  for(let r=0;r<3;r++)for(let c=0;c<3;c++){
    const x=14+c*28,y=16+r*30;
    s+=`<rect x="${x}" y="${y}" width="28" height="30" stroke-width="1.6"/>`+T(x+14,y+15,(r===2&&c===2)?'?':rows[r][c],15);
  }
  const w=numWrong(ans,[ans+1,ans-1,ans+2,ans-2,rows[2][0]+rows[2][1],rows[2][0]*rows[2][1]],rng).map(String);
  return {g:'grid',t:'लुप्त संख्या',q:B('तालिका की प्रत्येक पंक्ति में एक ही नियम लगा है। प्रश्नचिह्न (?) के स्थान पर कौन-सी संख्या आएगी?','The same rule is applied in each row of the table. Which number replaces the question mark (?)?'),fig:svg(112,112,s),c:String(ans),w,e:`नियम: ${hh} (${ee}). तीसरी पंक्ति में ${rows[2][0]}, ${rows[2][1]} से उत्तर ${ans}.`};
}

/* ---------- वर्णानुक्रम ---------- */
const WL=['PLANET','FOREST','BRIGHT','MARKET','CASTLE','WINTER','GARDEN','SILVER','FLOWER','MONKEY','PLANTS'];
function alphaQ(rng,d){
  const kind=rng.pick(['sort','right']);
  if(kind==='sort'){
    const w=rng.sample(WL.filter(x=>new Set(x).size===x.length),1)[0];
    const sorted=w.split('').sort(),pos=rng.int(2,4);
    const c=sorted[pos-1];
    const wr=[sorted[pos],sorted[pos-2],w[pos-1]].filter((x,i,arr)=>x!==c&&arr.indexOf(x)===i);
    while(wr.length<3){const x=rng.pick(sorted);if(x!==c&&!wr.includes(x))wr.push(x)}
    return {g:'alpha',t:'वर्णानुक्रम',q:B(`शब्द ${w} के अक्षरों को वर्णमाला (A–Z) के क्रम में लिखने पर ${pos}रा अक्षर कौन-सा होगा?`,`If the letters of the word ${w} are arranged in alphabetical order, which letter will be at position ${pos}?`),c,w:wr.slice(0,3),e:`${w} के अक्षर वर्णानुक्रम में: ${sorted.join(', ')}. ${pos}रा अक्षर ${c}.`};
  }
  const s=rng.int(1,12),k=rng.int(3,6),dirn=rng.chance(.5);
  const ans=AL[dirn?s-1+k:s-1-k+0];
  if(!dirn&&s-1-k<0)return alphaQ(rng,d);
  const w=[AL[(dirn?s-1+k:s-1-k)+1],AL[(dirn?s-1+k:s-1-k)-1],AL[s-1]].filter(x=>x&&x!==ans);
  return {g:'alpha',t:'वर्णमाला में स्थान',q:B(`वर्णमाला में ${AL[s-1]} से ${dirn?'दाईं ओर (आगे)':'बाईं ओर (पीछे)'} ${k}वाँ अक्षर कौन-सा है?`,`Which letter is the ${k}th ${dirn?'to the right (after)':'to the left (before)'} of ${AL[s-1]} in the English alphabet?`),c:ans,w:[...new Set(w)].slice(0,3),e:`${AL[s-1]} (${s}वाँ अक्षर) से ${k} स्थान ${dirn?'आगे':'पीछे'} ${ans} (${AL.indexOf(ans)+1}वाँ) है।`};
}

module.exports={numSeries,letterSeries,codingQ,analogyWord,analogyNum,oddWord,oddNum,bloodQ,directionQ,rankQ,calendarQ,clockAngleQ,vennQ,logicQ,gridQ,alphaQ,ANA,ODDW};
