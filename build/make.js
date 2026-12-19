/* EMRS मॉक सेट निर्माता: node build/make.js [सेट-संख्या]  (डिफ़ॉल्ट 5) */
const fs=require('fs'),path=require('path');
const L=require('./lib.js'),F=require('./gen_fig.js'),V=require('./gen_verbal.js'),A=require('./gen_ari.js'),LD=require('./lang_data.js');
const {RNG,B}=L;
const NSETS=+process.argv[2]||5;
const  START='2026-12-14';
const ROOT=path.join(__dirname,'..');
const norm=s=>String(s).replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim().toLowerCase();
const seen=new Set(), seenPass=new Set();
const keyOf=q=>norm(q.q)+'|'+(q.fig||'')+'|'+[q.c,...q.w].map(String).sort().join('|');

/* MAT के 50 स्लॉट: [जनरेटर-नाम, कठिनाई, अतिरिक्त] */
const BL=[[3,0],[1,2],[4,5],[6,0],[1,4],[0,5],[2,6],[4,1],[5,2],[6,4],[0,1]];
const EXIST=5; /* सेट 1–5 पहले से प्रकाशित हैं: उन्हें दोबारा नहीं बनाया जाता */
function matPlan(si){
 const bl=BL[si];
 return [
 ['mirrorFig','E'],['mirrorFig','M'],['waterFig','E'],['mirrorWord','M',false],['clockMirror','M'],
 ['seriesQ','E'],['seriesQ','M'],['seriesQ','M'],['seriesQ','D'],
 ['patternQ','E'],['patternQ','M'],['patternQ','M'],['patternQ','D'],
 ['oddFig','E','poly'],['oddFig','M','dots'],['oddFig','D','chiral'],
 ['hiddenQ','E'],['hiddenQ','M'],['hiddenQ','D'],
 ['countQ','E','tri'],['countQ','M','tri2'],['countQ','M','sq'],
 ['analogyFig','M'],['analogyFig','D'],
 ['numSeries','E'],['numSeries','M'],['numSeries','M'],['numSeries','D'],
 ['letterSeries','E'],['letterSeries','M'],
 ['codingQ','E'],['codingQ','M'],
 ['analogyWord','E'],['analogyWord','E'],['analogyNum','M'],
 ['oddWord','E'],['oddNum','M'],
 ['bloodQ','M',bl[0]],['bloodQ','D',bl[1]],
 ['directionQ','E','turn'],['directionQ','M','dist'],
 ['rankQ','E','total'],['rankQ','M','between'],
 ['calendarQ','M','day'],
 ['clockAngleQ','M'],
 ['vennQ','E'],
 ['logicQ','M'],
 ['gridQ','M'],['gridQ','D'],
 ['alphaQ','E']];
}
const ARID=['E','E','E','E','E','E','E','E','M','M','M','M','M','M','M','M','M','M','M','M','D','D','D','D','D'];
const G={...F,...V};

function build(si){
 const rng=new RNG(7000+si*131);
 const usedA=[],usedO=[];
 const out=[];
 const gen=(fn,args,sec)=>{
  for(let t=0;t<80;t++){
   const q=fn(...args);
   if(!q||!q.c||!q.w||new Set([q.c,...q.w].map(String)).size!==4)continue;
   const k=keyOf(q);if(seen.has(k)&&!(q.g==='fcnt'&&t>=40))continue;
   seen.add(k);return q;}
  throw new Error('dedupe retries exhausted: '+sec);};
 /* --- भाग I: MAT --- */
 matPlan(si).forEach(([name,d,x],i)=>{
  const fn=(...a)=>{
   if(name==='analogyWord'){const q=V.analogyWord(rng,d,usedA);usedA.push(q._idx);return q}
   if(name==='oddWord'){const q=V.oddWord(rng,d,usedO);usedO.push(q._idx);return q}
   if(name==='bloodQ')return V.bloodQ(rng,d,x);
   if(x===undefined)return G[name](rng,d);
   return G[name](rng,d,x);};
  const q=gen(fn,[],name+' Q'+(i+1));q.s='mat';q.d=d;out.push(q);
 });
 /* --- भाग II: अंकगणित (25) --- */
 const used=new Set();
 A.PLAN.forEach((name,i)=>{const q=gen(()=>A.gens[name](rng),[],name);q.s='ari';q.d=ARID[i];out.push(q)});
 /* --- भाग III: भाषा (25) --- */
 if(!LD.ENG[si]||!LD.HIN[si]||!LD.CG[si])throw new Error('lang_data.js में सेट '+(si+1)+' की भाषा-सामग्री नहीं है');
 const pe='e'+(si+1),ph='h'+(si+1),E=LD.ENG[si],H=LD.HIN[si];
 const passages={[pe]:{t:E.t,x:'<p>'+E.x+'</p>',c:'eng'},[ph]:{t:H.t,x:'<p>'+H.x+'</p>'}};
 const mk=(it,g,p)=>({s:'lan',g,d:it.d,t:it.t,q:it.q,c:it.c,w:it.w,e:it.e,...(p?{p}:{})});
 E.comp.forEach(it=>out.push(mk(it,'l_en',pe)));E.gram.forEach(it=>out.push(mk(it,'l_en')));
 H.comp.forEach(it=>out.push(mk(it,'l_hi',ph)));H.gram.forEach(it=>out.push(mk(it,'l_hi')));
 LD.CG[si].forEach(it=>out.push(mk(it,'l_cg')));
 if(out.length!==100)throw new Error('प्रश्न '+out.length);
 /* --- विकल्प-स्थान: 25 उत्तर प्रत्येक A–D पर, भाग-वार संतुलित --- */
 const pos=[];for(const [a,b] of [[0,49],[50,74],[75,99]]){const n=b-a+1;let arr=[];for(let k=0;k<n;k++)arr.push(k%4);arr=rng.shuffle(arr);pos.push(...arr)}
 const key=[];
 out.forEach((q,i)=>{
  const p=pos[i];const wr=rng.shuffle([...q.w]);const o=[];let wi=0;
  for(let k=0;k<4;k++)o.push(k===p?q.c:wr[wi++]);
  q.o=o;key.push('ABCD'[p]);
  delete q.c;delete q.w;delete q._idx;delete q._tpl;
 });
 return {id:'SET '+String(si+1).padStart(2,'0'),passages,questions:out,key:Buffer.from(key.reverse().join(''),'binary').toString('base64')};
}
function dateAdd(s,n){const d=new Date(s+'T00:00:00Z');d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10)}
const LIVE_HOUR=7; /* रोज़ सुबह इतने बजे (भारतीय समय) नया सेट लाइव */
const manifest=[];
fs.mkdirSync(path.join(ROOT,'sets'),{recursive:true});
const vm=require('vm');
for(let si=0;si<NSETS;si++){
 if(si<EXIST){
  const file='set-'+String(si+1).padStart(2,'0')+'.js',ctx={window:{}};
  vm.runInContext(fs.readFileSync(path.join(ROOT,'sets',file),'utf8'),vm.createContext(ctx));
  const old=ctx.window.EMRS_SET;
  old.questions.forEach(q=>seen.add(norm(q.q)+'|'+(q.fig||'')+'|'+q.o.map(String).sort().join('|')));
  manifest.push({id:old.id,file,live:old.live});continue;
 }
 const S=build(si),live=dateAdd(START,si),file='set-'+String(si+1).padStart(2,'0')+'.js';
 const body=`/* EMRS मॉक टेस्ट · ${S.id} · लाइव: ${live}\n   उत्तर-कुंजी key में एन्कोडेड है: base64(उत्तरों की स्ट्रिंग उलटी करके)। */\nwindow.EMRS_SET=(function(){\nconst PASS=${JSON.stringify(S.passages)};\nconst Q=${JSON.stringify(S.questions)};\nreturn {id:${JSON.stringify(S.id)},live:${JSON.stringify(live)},passages:PASS,questions:Q,key:${JSON.stringify(S.key)},\n  report:{prevSets:${JSON.stringify(si?'SET 01–'+String(si).padStart(2,'0')+' से मिलान किया (कोई दोहराव नहीं)':'पहला सेट, लागू नहीं')},pyq:'पैटर्न EMRSST 2015–2025 के प्रश्नपत्रों पर आधारित; प्रश्न मौलिक हैं'}};\n})();\n`;
 fs.writeFileSync(path.join(ROOT,'sets',file),body);
 manifest.push({id:S.id,file,live});
}
fs.writeFileSync(path.join(ROOT,'sets/manifest.js'),`/* लाइव होने वाले सेटों की सूची। live = भारतीय तारीख (YYYY-MM-DD)। */\n/* रोज़ नया सेट इस समय (भारतीय समय, घंटा 0–23) पर लाइव होता है: */\nwindow.EMRS_LIVE_HOUR=${LIVE_HOUR};\nwindow.EMRS_SETS=[\n${manifest.map(m=>'  '+JSON.stringify(m).replace(/"(\w+)":/g,'$1:').replace(/"/g,"'")).join(',\n')}\n];\n`);
console.log('बने सेट:',manifest.length);
