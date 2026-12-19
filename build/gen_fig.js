/* आकृति-आधारित मानसिक योग्यता प्रश्न (हर उत्तर कोड से निकाला जाता है) */
const L=require('./lib.js');
const {B,O,svg,fr,T,one,tile,seqSvg,Ln,Ci,Po,Re,TF,tr,canon,keyOf,draw,allDistinct,arrow,rn}=L;

const LAT=[16,32,50,68,84];
const T100=tr(100),T50=tr(50);
const segDist=(px,py,x1,y1,x2,y2)=>{const dx=x2-x1,dy=y2-y1,l2=dx*dx+dy*dy;let t=l2?((px-x1)*dx+(py-y1)*dy)/l2:0;t=Math.max(0,Math.min(1,t));return Math.hypot(px-(x1+t*dx),py-(y1+t*dy))};
const symDiff=(a,b)=>{const A=new Set(a.map(keyOf)),Bs=new Set(b.map(keyOf));let n=0;A.forEach(k=>{if(!Bs.has(k))n++});Bs.forEach(k=>{if(!A.has(k))n++});return n};
const variants=(F,t)=>({id:F,mV:TF(F,t.mV),mH:TF(F,t.mH),r180:TF(F,t.r180),r90:TF(F,t.r90),r270:TF(F,t.r270)});

/* यादृच्छिक असमित आकृति (n=100 बॉक्स या 50 टाइल) */
function randFig(rng,{size=100,strict=false,rich=false}={}){
  const lat=size===100?LAT:[9,18,25,32,41];
  const t=size===100?T100:T50;
  const minLen=size===100?26:14,maxLen=size===100?70:34,circR=size===100?7:4,gap=size===100?20:11;
  for(let tries=0;tries<2000;tries++){
    const items=[];
    const nl=rich?rng.int(3,4):rng.int(2,3);
    for(let i=0;i<nl;i++){
      const a=[rng.pick(lat),rng.pick(lat)],b=[rng.pick(lat),rng.pick(lat)];
      const len=Math.hypot(a[0]-b[0],a[1]-b[1]);
      if(len<minLen||len>maxLen)continue;
      items.push(Ln(a[0],a[1],b[0],b[1]));
    }
    if(items.length<2)continue;
    const nc=rich?2:rng.int(1,2);
    for(let i=0;i<nc;i++){
      const p=[rng.pick(lat),rng.pick(lat)];
      if(items.some(it=>it.k==='c'&&Math.hypot(it.x-p[0],it.y-p[1])<gap))continue;
      if(items.some(it=>it.k==='l'&&segDist(p[0],p[1],it.x1,it.y1,it.x2,it.y2)<circR+4))continue;
      items.push(Ci(p[0],p[1],circR,i===0?1:rng.int(0,1)));
    }
    if(!items.some(it=>it.k==='c'))continue;
    if(rng.chance(.7)){ // छोटा भरा त्रिभुज
      const p=[rng.pick(lat),rng.pick(lat)],s=size===100?10:6;
      if(!items.some(it=>(it.k==='c'&&Math.hypot(it.x-p[0],it.y-p[1])<gap)||(it.k==='l'&&segDist(p[0],p[1],it.x1,it.y1,it.x2,it.y2)<s+3)))
        items.push(Po([[p[0],p[1]-s],[p[0]-s,p[1]+s*.8],[p[0]+s,p[1]+s*.8]],1));
    }
    if(items.length<4)continue;
    const v=variants(items,t),ks=Object.fromEntries(Object.entries(v).map(([k,x])=>[k,canon(x)]));
    const need=strict?['id','mV','mH','r180','r90','r270']:['id','mV','mH','r180'];
    if(!allDistinct(need.map(k=>ks[k])))continue;
    let ok=true;
    for(let i=0;i<need.length&&ok;i++)for(let j=i+1;j<need.length;j++)if(symDiff(v[need[i]],v[need[j]])<4){ok=false;break}
    if(!ok)continue;
    return items;
  }
  throw new Error('randFig failed');
}

/* एक छोटा बदलाव (सूक्ष्म distractor) */
function perturb(items,rng,size=100){
  const lat=size===100?LAT:[9,18,25,32,41];
  for(let t=0;t<60;t++){
    const a=items.map(x=>({...x,pts:x.pts&&x.pts.map(p=>p.slice())}));
    const kind=rng.int(0,2),i=rng.int(0,a.length-1),it=a[i];
    if(kind===0){
      if(it.k==='c')it.f=it.f?0:1;
      else if(it.k==='p')it.f=it.f?0:1;
      else continue;
    }else if(kind===1){
      if(it.k!=='l')continue;
      const e=rng.chance(.5);const nx=rng.pick(lat),ny=rng.pick(lat);
      if(e){it.x2=nx;it.y2=ny}else{it.x1=nx;it.y1=ny}
      if(Math.hypot(it.x2-it.x1,it.y2-it.y1)<(size===100?20:10))continue;
    }else{
      if(a.length<=4)continue;
      a.splice(i,1);
    }
    return a;
  }
  return items;
}
function distinctPerturbs(base,n,rng,exclude,size=100){
  const seen=new Set([canon(base),...exclude.map(canon)]),out=[];
  for(let t=0;t<200&&out.length<n;t++){
    const p=perturb(out.length&&rng.chance(.4)?out[out.length-1]:base,rng,size),k=canon(p);
    if(seen.has(k)||symDiff(p,base)<1)continue;
    seen.add(k);out.push(p);
  }
  if(out.length<n)throw new Error('perturb fail');
  return out;
}

/* ---------- दर्पण / जल प्रतिबिंब ---------- */
function mirrorSvg(F){
  return svg(130,126,`<g transform="translate(0 12)">${fr()}${draw(F)}</g><line x1="115" y1="12" x2="115" y2="112" stroke-width="3.4" stroke-dasharray="6 4"/>${T(115,6,'X',13)}${T(115,120,'Y',13)}`);
}
function waterSvg(F){
  return svg(114,132,`<g transform="translate(7 0)">${fr()}${draw(F)}</g><line x1="2" y1="115" x2="112" y2="115" stroke-width="3.4" stroke-dasharray="6 4"/>${T(8,126,'X',13)}${T(106,126,'Y',13)}`);
}
function mirrorFig(rng,d){
  const F=randFig(rng,{rich:d==='D'});
  const m=TF(F,T100.mV);
  let wrong;
  if(d==='E')wrong=[F,TF(F,T100.mH),TF(F,T100.r180)];
  else if(d==='M')wrong=[TF(F,T100.mH),...distinctPerturbs(m,2,rng,[F,TF(F,T100.mH)])];
  else wrong=distinctPerturbs(m,3,rng,[F]);
  return {g:'mir',t:'दर्पण प्रतिबिंब',q:B('दिए गए प्रश्न-आकृति का दर्पण (XY) में बनने वाला सही प्रतिबिंब चुनिए।','Choose the correct mirror image of the given figure in the mirror XY.'),fig:mirrorSvg(F),fo:1,
    c:one(draw(m)),w:wrong.map(x=>one(draw(x))),
    e:'दर्पण (ऊर्ध्वाधर रेखा XY) में आकृति का बायाँ भाग दायाँ और दायाँ भाग बायाँ हो जाता है; ऊपर-नीचे का क्रम नहीं बदलता। Mirror image = left ↔ right.'};
}
function waterFig(rng,d){
  const F=randFig(rng,{rich:d==='D'});
  const m=TF(F,T100.mH);
  let wrong;
  if(d==='E')wrong=[F,TF(F,T100.mV),TF(F,T100.r180)];
  else wrong=[TF(F,T100.mV),...distinctPerturbs(m,2,rng,[F,TF(F,T100.mV)])];
  return {g:'mir',t:'जल प्रतिबिंब',q:B('जल-सतह XY में दिखने वाला सही जल-प्रतिबिंब (water image) चुनिए।','Choose the correct water image of the given figure (surface XY).'),fig:waterSvg(F),fo:1,
    c:one(draw(m)),w:wrong.map(x=>one(draw(x))),
    e:'जल-प्रतिबिंब में आकृति ऊपर से नीचे उलट जाती है (ऊपर का भाग नीचे); बाएँ-दाएँ का क्रम वही रहता है। Water image = top ↔ bottom.'};
}
const ASYM='BDEFGJKLNPQRSZ',DIG='2345679';
function mirrorWord(rng,d,water){
  let s='';
  const pool=(rng.chance(.5)?ASYM:ASYM+DIG).split('');
  while(s.length<(d==='E'?3:4)){const ch=rng.pick(pool);if(!s.includes(ch))s+=ch}
  const W=(t,c='')=>`<span class="word ${c}">${t}</span>`;
  const q=water?`<div class="mirror col">${W(s)}<span class="mline h" aria-label="जल-सतह XY"><b>X</b><i></i><b>Y</b></span></div>`
               :`<div class="mirror">${W(s)}<span class="mline v" aria-label="दर्पण XY"><b>X</b><i></i><b>Y</b></span></div>`;
  const rev=s.split('').reverse().join('');
  return {g:'mir',t:water?'अक्षर जल-प्रतिबिंब':'अक्षर दर्पण-प्रतिबिंब',q:water?B('दिए गए अक्षर-समूह का जल-प्रतिबिंब चुनिए।','Choose the water image of the given letters/numbers.'):B('दिए गए अक्षर-समूह का दर्पण-प्रतिबिंब चुनिए।','Choose the mirror image of the given letters/numbers.'),
    fig:q,fo:1,
    c:water?W(s,'fy'):W(s,'fx'),
    w:water?[W(s,'fx'),W(s,'r180'),W(rev)]:[W(s,'fy'),W(s,'r180'),W(rev)],
    e:water?'जल-प्रतिबिंब में अक्षर ऊपर-नीचे उलट जाते हैं, क्रम वही रहता है।':'दर्पण-प्रतिबिंब में अक्षरों का क्रम उलट जाता है और हर अक्षर बाएँ-दाएँ पलट जाता है।'};
}
function clockSvg(h,m){
  let s=`<circle cx="50" cy="50" r="46"/>`;
  for(let i=0;i<12;i++)s+=`<line x1="50" y1="6" x2="50" y2="${i%3?10:13}" stroke-width="2" transform="rotate(${i*30} 50 50)"/>`;
  for(let i=1;i<=12;i++){const a=i*Math.PI/6;s+=T(50+34*Math.sin(a),50-34*Math.cos(a),i,10)}
  const ha=((h%12)+m/60)*30,ma=m*6;
  s+=`<line x1="50" y1="50" x2="50" y2="29" stroke-width="4.2" transform="rotate(${ha} 50 50)"/><line x1="50" y1="50" x2="50" y2="14" stroke-width="2.4" transform="rotate(${ma} 50 50)"/><circle cx="50" cy="50" r="3" fill="currentColor"/>`;
  return svg(100,100,s,`घड़ी ${h}:${String(m).padStart(2,'0')}`);
}
const fmtT=(h,m)=>`${h===0?12:h}:${String(m).padStart(2,'0')}`;
function clockMirror(rng,d){
  for(;;){
    const h=rng.int(1,11),m=rng.pick(d==='E'?[15,20,25,40,45,50]:[10,15,20,25,35,40,45,50,55]);
    let t=h*60+m,mt=(720-t)%720;if(mt===t||mt===0)continue;
    const mh=Math.floor(mt/60),mm=mt%60;
    const c=fmtT(mh,mm);
    const cand=[fmtT((12-h)%12,m),fmtT(h,(60-m)%60),fmtT((11-h+12)%12,m),fmtT((12-h)%12,(60-m)%60)];
    const w=[...new Set(cand.filter(x=>x!==c&&x!==fmtT(h,m)))];
    if(w.length<3)continue;
    return {g:'mir',t:'घड़ी का दर्पण-प्रतिबिंब',q:B('दर्पण में देखने पर घड़ी में दिखाया गया समय कौन-सा दिखेगा?','What time will the clock show when seen in a mirror?'),fig:clockSvg(h,m),
      c:`<b>${c}</b>`,w:w.slice(0,3).map(x=>`<b>${x}</b>`),fo:0,
      e:`दर्पण में समय = 11:60 − दिया समय। 11:60 − ${fmtT(h,m)} = ${c}. (Mirror time = 11:60 − given time)`};
  }
}

/* ---------- आकृति श्रृंखला ---------- */
const CORN={tl:[26,26],tr:[74,26],br:[74,74],bl:[26,74]};
const poly=(n,r=34,cx=50,cy=50,rot=0)=>{const p=[];for(let i=0;i<n;i++){const a=-Math.PI/2+rot+i*2*Math.PI/n;p.push([cx+r*Math.cos(a),cy+r*Math.sin(a)])}return Po(p,0)};
function seriesQ(rng,d){
  const kind=rng.pick(['rot','corner','poly','rotshade']);
  const qText=B('नीचे दी गई श्रृंखला में प्रश्नचिह्न (?) के स्थान पर कौन-सी आकृति आएगी?','Which figure will replace the question mark (?) in the series?');
  let steps=[],ans,wrong,e;
  if(kind==='rot'){
    const a0=rng.pick([0,45,90,135,180,225,270,315]),dl=rng.pick([45,90,135,-45,-90]);
    const mk=(k,ang,n)=>[...arrow(50,44,ang,40),...Array.from({length:n},(_,i)=>Ci(22+i*14,88,4,1))];
    for(let k=1;k<=3;k++)steps.push(mk(k,a0+k*dl,k));
    ans=mk(4,a0+4*dl,4);
    wrong=[mk(4,a0+5*dl,4),mk(4,a0+4*dl,3),mk(4,a0+4*dl,5)];
    e=`तीर हर चरण में ${Math.abs(dl)}° ${dl>0?'घड़ी की दिशा में':'घड़ी की उल्टी दिशा में'} घूमता है और नीचे एक बिंदु बढ़ता है। चौथे चरण में तीर का कोण 4×${dl}° और 4 बिंदु।`;
  }else if(kind==='corner'){
    const order=rng.chance(.5)?['tl','tr','br','bl']:['tl','bl','br','tr'];
    const st=rng.int(0,3),sh=rng.pick(['sq','tri']),f0=rng.int(0,1);
    const piece=(c,f)=>{const p=CORN[c];return sh==='sq'?[Re(p[0]-11,p[1]-11,22,22,f)]:[Po([[p[0],p[1]-13],[p[0]-13,p[1]+11],[p[0]+13,p[1]+11]],f)]};
    const pos=k=>order[(st+k)%4],fl=k=>(f0+k)%2;
    for(let k=0;k<3;k++)steps.push(piece(pos(k),fl(k)));
    ans=piece(pos(3),fl(3));
    wrong=[piece(pos(3),1-fl(3)),piece(pos(2),fl(3)),piece(pos(4),fl(3))];
    e='आकृति हर चरण में अगले कोने पर जाती है और उसका रंग (काला/खाली) बारी-बारी से बदलता है। दोनों नियम एक साथ सही होने पर ही उत्तर मिलता है.';
  }else if(kind==='poly'){
    const n0=rng.int(3,4),rot=rng.pick([0,Math.PI/6,Math.PI/4]);
    const mk=(n,f)=>[poly(n,34,50,50,rot),...(f?[Ci(50,50,6,1)]:[])];
    for(let k=0;k<3;k++)steps.push(mk(n0+k,k%2===0));
    ans=mk(n0+3,3%2===0);
    wrong=[mk(n0+2,false),mk(n0+4,true),mk(n0+3,true)];
    e=`हर चरण में भुजाओं की संख्या 1 बढ़ती है (${n0}, ${n0+1}, ${n0+2}, …) और बीच का बिंदु एक चरण छोड़कर आता है। इसलिए अगली आकृति ${n0+3} भुजाओं की होगी, बिना बिंदु के।`;
  }else{ // rotshade: वर्ग घूमता है + बीच का आकार बदलता है
    const rotp=(dx,dy,a)=>{const r=a*Math.PI/180;return [50+dx*Math.cos(r)-dy*Math.sin(r),50+dx*Math.sin(r)+dy*Math.cos(r)]};
    const sq=(a,f)=>{const mk=rotp(-17,-17,a);return [Po([[-30,-30],[30,-30],[30,30],[-30,30]].map(p=>rotp(p[0],p[1],a)),0),Ci(mk[0],mk[1],4.5,1),...(f===0?[Ci(50,50,6,1)]:f===1?[Ln(38,50,62,50)]:[Re(44,44,12,12,1)])]};
    for(let k=0;k<3;k++)steps.push(sq(k*45,k%3));
    ans=sq(135,0);
    wrong=[sq(135,1),sq(90,0),sq(180,0)];
    e='वर्ग (कोने के काले बिंदु सहित) हर चरण में 45° घूमता है और बीच का चिह्न क्रम से (बिंदु → रेखा → छोटा वर्ग) बदलता है। चौथे चरण में वर्ग 135° घूमा हुआ और बीच में बिंदु वाला होगा।';
  }
  const fig=seqSvg([...steps.map(x=>draw(x)),T(50,50,'?',36)]);
  return {g:'fser',t:'आकृति श्रृंखला',q:qText,fig,fo:1,c:one(draw(ans)),w:wrong.map(x=>one(draw(x))),e};
}

/* ---------- पैटर्न पूर्ति (लुप्त भाग) ---------- */
function patternQ(rng,d){
  for(let tries=0;tries<50;tries++){
    const motif=randFig(rng,{size:50,strict:true,rich:d==='D'});
    const rule=rng.pick(['rot','mir']);
    const place=(items,ox,oy)=>TF(items,(x,y)=>[x+ox,y+oy]);
    const TLi=motif;
    const TRi=rule==='rot'?TF(motif,T50.r90):TF(motif,T50.mV);
    const BLi=rule==='rot'?TF(motif,T50.r270):TF(motif,T50.mH);
    const BRi=TF(motif,T50.r180);
    const full=[...place(TLi,0,0),...place(TRi,50,0),...place(BLi,0,50)];
    const cross=`<line x1="50" y1="6" x2="50" y2="94" stroke-width="1" opacity=".25"/><line x1="6" y1="50" x2="94" y2="50" stroke-width="1" opacity=".25"/>`;
    const fig=one(cross+draw(full)+`<rect x="50.7" y="50.7" width="45.8" height="45.8" style="fill:var(--surface)" stroke="none"/>`+T(73.5,73.5,'?',30));
    const v=variants(motif,T50);
    const pool=rule==='rot'?[v.id,v.r90,v.r270,v.mV]:[v.id,v.mV,v.mH,v.r90];
    const wrong=pool.filter(x=>canon(x)!==canon(BRi)).slice(0,3);
    if(wrong.length<3||!allDistinct([canon(BRi),...wrong.map(canon)]))continue;
    return {g:'fpat',t:'पैटर्न पूर्ति',q:B('प्रश्न-आकृति में एक भाग लुप्त है (?)। वह विकल्प चुनिए जो पैटर्न को बिना दिशा बदले पूरा करे।','A part of the pattern is missing (?). Choose the option that completes the pattern without changing its orientation.'),
      fig,fo:1,c:tile(draw(BRi)),w:wrong.map(x=>tile(draw(x))),
      e:rule==='rot'?'हर खंड में वही आकृति घड़ी की दिशा में 90° घूमती जाती है। दाएँ-नीचे वाला खंड ऊपर-बाएँ से 180° घूमा हुआ होगा।':'ऊपर-दाएँ खंड में आकृति बाएँ-दाएँ पलटी है और नीचे-बाएँ में ऊपर-नीचे। इसलिए नीचे-दाएँ में दोनों पलटावों का असर (180° घुमाव) होगा।'};
  }
  throw new Error('pattern fail');
}

/* ---------- विषम आकृति ---------- */
function oddFig(rng,d,kind){
  const qd=B('चार आकृतियों में से तीन किसी प्रकार समान हैं जबकि एक भिन्न है। भिन्न आकृति चुनिए।','Three of the four figures are alike in some way, one is different. Select the different figure.');
  if(kind==='poly'){
    const n=rng.int(3,5),odd=n===3?4:n+rng.pick([1,-1]);
    const mk=(k,r)=>one(draw([poly(k,34,50,50,r)]));
    const rots=rng.shuffle([0,Math.PI/5,Math.PI/3,Math.PI/2.3]);
    return {g:'fodd',t:'विषम आकृति',q:qd,fo:1,c:mk(odd,rots[0]),w:[mk(n,rots[1]),mk(n,rots[2]),mk(n,rots[3])],e:`तीन आकृतियों में ${n} भुजाएँ हैं, एक में ${odd}। इसलिए ${odd} भुजा वाली आकृति भिन्न है।`};
  }
  if(kind==='dots'){
    const pts=[[22,22],[50,22],[78,22],[22,50],[50,50],[78,50],[22,78],[50,78],[78,78]];
    const k=rng.int(3,5),odd=k+rng.pick([1,-1]);
    const mk=n=>one(draw(rng.sample(pts,n).map(p=>Ci(p[0],p[1],6,1))));
    const seen=new Set(),ws=[];
    let tries=0;while(ws.length<3&&tries++<50){const s=mk(k);if(!seen.has(s)){seen.add(s);ws.push(s)}}
    const c=mk(odd);
    return {g:'fodd',t:'विषम आकृति',q:qd,fo:1,c,w:ws,e:`तीन आकृतियों में ${k} बिंदु हैं और एक में ${odd}। इसलिए ${odd} बिंदुओं वाली आकृति भिन्न है।`};
  }
  // chiral: तीन घुमावदार रूप, एक दर्पण-रूप
  const F=randFig(rng,{strict:true});
  const v=variants(F,T100);
  const odd=v.mV;
  const rots=rng.sample([v.id,v.r90,v.r180,v.r270],3);
  return {g:'fodd',t:'विषम आकृति',q:qd,fo:1,c:one(draw(odd)),w:rots.map(x=>one(draw(x))),e:'तीन आकृतियाँ एक ही आकृति के घुमाव (rotation) हैं, जबकि एक आकृति उसका दर्पण-रूप (mirror image) है, जो घुमाने से नहीं मिलता।'};
}

/* ---------- छिपी हुई आकृति (जाली पर) ---------- */
const TARGETS=[
 {n:'L',s:[[0,0,0,1],[0,1,0,2],[0,2,1,2]]},
 {n:'सीढ़ी',s:[[0,0,1,0],[1,0,1,1],[1,1,2,1]]},
 {n:'T',s:[[0,0,1,0],[1,0,2,0],[1,0,1,1],[1,1,1,2]]},
 {n:'V',s:[[0,0,1,1],[1,1,2,0]]},
 {n:'हुक',s:[[0,0,1,0],[1,0,1,1],[1,1,0,1]]},
 {n:'त्रिभुज',s:[[0,0,1,0],[1,0,1,1],[1,1,0,0]]},
 {n:'Z',s:[[0,0,1,0],[1,0,0,1],[0,1,1,1]]},
 {n:'तीर',s:[[0,1,1,1],[1,1,2,1],[2,1,1,0],[2,1,1,2]]},
 {n:'पंखा',s:[[1,1,0,0],[1,1,2,0],[1,1,1,2],[1,1,0,2]]}
];
const skey=s=>{const a=s[0]+','+s[1],b=s[2]+','+s[3];return a<b?a+'|'+b:b+'|'+a};
function allSegs(N){const out=[];for(let x=0;x<=N;x++)for(let y=0;y<=N;y++){
  if(x<N)out.push([x,y,x+1,y]);if(y<N)out.push([x,y,x,y+1]);
  if(x<N&&y<N){out.push([x,y,x+1,y+1]);out.push([x+1,y,x,y+1])}}return out}
const ALLS=allSegs(4);
const bbox=S=>{let a=1e9,b=1e9,c=-1e9,d=-1e9;S.forEach(s=>{a=Math.min(a,s[0],s[2]);b=Math.min(b,s[1],s[3]);c=Math.max(c,s[0],s[2]);d=Math.max(d,s[1],s[3])});return [a,b,c,d]};
function containsTarget(set,T){
  const bb=bbox(T);
  for(let dx=-bb[0];dx<=4-bb[2];dx++)for(let dy=-bb[1];dy<=4-bb[3];dy++){
    if(T.every(s=>set.has(skey([s[0]+dx,s[1]+dy,s[2]+dx,s[3]+dy]))))return true;
  }
  return false;
}
const rotS=(S,k)=>S.map(s=>{let [a,b,c,d]=s;for(let i=0;i<k;i++){[a,b]=[-b,a];[c,d]=[-d,c]}return [a,b,c,d]});
const mirS=S=>S.map(s=>[-s[0],s[1],-s[2],s[3]]);
const normS=S=>{const bb=bbox(S);return S.map(s=>[s[0]-bb[0],s[1]-bb[1],s[2]-bb[0],s[3]-bb[1]])};
const segSvg=(set,N=4)=>{const u=17,o=16;return [...set].map(k=>{const [p,q]=k.split('|').map(z=>z.split(',').map(Number));return `<line x1="${o+p[0]*u}" y1="${o+p[1]*u}" x2="${o+q[0]*u}" y2="${o+q[1]*u}"/>`}).join('')};
function addWalks(set,rng,d){
  const verts=()=>{const v=[];set.forEach(k=>{k.split('|').forEach(z=>v.push(z.split(',').map(Number)))});return v};
  const nW=2,lo=d==='E'?2:3,hi=d==='E'?3:5;
  for(let w=0;w<nW;w++){
    let cur=rng.chance(.7)&&set.size?rng.pick(verts()):[rng.int(0,4),rng.int(0,4)];
    const L=rng.int(lo,hi);
    for(let i=0;i<L;i++){
      const nb=ALLS.filter(s=>(s[0]===cur[0]&&s[1]===cur[1])||(s[2]===cur[0]&&s[3]===cur[1]));
      const sg=rng.pick(nb);set.add(skey(sg));
      cur=(sg[0]===cur[0]&&sg[1]===cur[1])?[sg[2],sg[3]]:[sg[0],sg[1]];
    }
  }
}
function hiddenQ(rng,d){
  for(let tries=0;tries<400;tries++){
    const tg=rng.pick(TARGETS),T0=normS(tg.s),bb=bbox(T0);
    const dx=rng.int(0,4-bb[2]),dy=rng.int(0,4-bb[3]);
    const corr=new Set(T0.map(s=>skey([s[0]+dx,s[1]+dy,s[2]+dx,s[3]+dy])));
    addWalks(corr,rng,d);
    const wrongs=[];
    // near-miss: घुमी/पलटी आकृति + अन्य रेखाएँ
    const alts=[normS(rotS(T0,1)),normS(rotS(T0,2)),normS(rotS(T0,3)),normS(mirS(T0)),normS(mirS(rotS(T0,1)))].filter(a=>{const b=bbox(a);return b[2]<=4&&b[3]<=4});
    let guard=0;
    while(wrongs.length<3&&guard++<300){
      const a=rng.pick(alts),b=bbox(a);
      const ox=rng.int(0,4-b[2]),oy=rng.int(0,4-b[3]);
      const set=new Set(a.map(s=>skey([s[0]+ox,s[1]+oy,s[2]+ox,s[3]+oy])));
      addWalks(set,rng,d);
      if(containsTarget(set,T0))continue;
      const k=[...set].sort().join(';');
      if(wrongs.some(w=>[...w].sort().join(';')===k)||k===[...corr].sort().join(';'))continue;
      wrongs.push(set);
    }
    if(wrongs.length<3)continue;
    const u=17,o=16,ox=o+(4-bb[2])/2*u,oy=o+(4-bb[3])/2*u;
    const tgSvg=T0.map(s=>`<line x1="${ox+s[0]*u}" y1="${oy+s[1]*u}" x2="${ox+s[2]*u}" y2="${oy+s[3]*u}"/>`).join('');
    return {g:'fhid',t:'छिपी हुई आकृति',q:B('प्रश्न-आकृति (X) किस उत्तर-आकृति में उसी आकार और उसी दिशा में छिपी हुई है?','In which answer figure is the question figure (X) hidden, in the same size and orientation?'),
      fig:svg(100,100,fr()+tgSvg+T(14,10,'X',11)),fo:1,
      c:one(segSvg(corr)),w:wrongs.map(w=>one(segSvg(w))),
      e:'सही उत्तर-आकृति में प्रश्न-आकृति उसी दिशा और आकार में मौजूद है। अन्य आकृतियों में वह घुमी/पलटी हुई है या कोई रेखा कम है।'};
  }
  throw new Error('hidden fail');
}

/* ---------- आकृतियाँ गिनना ---------- */
function countQ(rng,d,kind){
  const qd=B('दी गई आकृति में कुल कितने त्रिभुज हैं?','How many triangles are there in the given figure?');
  if(kind==='tri'||kind==='tri2'){
    const parallel=kind==='tri2',h=parallel?rng.pick([1,1,2]):0,k=parallel?rng.int(2,8):rng.int(2,12);
    const xs=Array.from({length:k},(_,i)=>8+(84)*(i+1)/(k+1));
    let s=`<polygon points="50,8 8,92 92,92"/>`+xs.map(x=>`<line x1="50" y1="8" x2="${x}" y2="92"/>`).join('');
    const ys=h===1?[52]:[38,66];
    ys.forEach(y=>{const xl=50-(42*(y-8)/84),xr=50+(42*(y-8)/84);s+=`<line x1="${xl}" y1="${y}" x2="${xr}" y2="${y}"/>`});
    const base=(k+2)*(k+1)/2,c=base*(h+1);
    const w=[c-1,c+1,base,c+2,c-2,k+1,c+base].filter(x=>x!==c&&x>0);
    const ws=[...new Set(w)].slice(0,3);
    return {g:'fcnt',t:'त्रिभुज गिनना',q:qd,fig:one(s),c:String(c),w:ws.map(String),e:parallel?`शीर्ष से ${k+2} रेखाएँ (किनारे सहित) हैं और ${h} क्षैतिज रेखा${h>1?'एँ':''} (आधार सहित कुल ${h+1} आधार)। हर दो रेखाओं और हर आधार से एक त्रिभुज बनता है: C(${k+2},2)×${h+1} = ${c}.`:`शीर्ष से ${k+2} रेखाएँ (दो किनारे + ${k} अंदर की) हैं; आधार पर हर दो रेखाओं से 1 त्रिभुज: C(${k+2},2) = ${c}.`};
  }
  const cols=rng.int(2,6),rows=rng.int(2,Math.min(cols,5)),W=80/Math.max(cols,rows),ox=50-W*cols/2,oy=50-W*rows/2;
  let s='';for(let i=0;i<=cols;i++){const x=ox+W*i;s+=`<line x1="${x}" y1="${oy}" x2="${x}" y2="${oy+W*rows}"/>`}
  for(let j=0;j<=rows;j++){const y=oy+W*j;s+=`<line x1="${ox}" y1="${y}" x2="${ox+W*cols}" y2="${y}"/>`}
  let c=0;for(let k=1;k<=Math.min(cols,rows);k++)c+=(cols-k+1)*(rows-k+1);
  const w=[...new Set([cols*rows,c-1,c+1,cols*rows+cols,c+3,c-2].filter(x=>x!==c&&x>0))].slice(0,3);
  const terms=[];for(let k=1;k<=Math.min(cols,rows);k++)terms.push(`${cols-k+1}×${rows-k+1}`);
  return {g:'fcnt',t:'वर्ग गिनना',q:B('दी गई आकृति में कुल कितने वर्ग हैं?','How many squares are there in the given figure?'),fig:one(s),c:String(c),w:w.map(String),e:`${cols}×${rows} जाली में वर्ग = ${terms.join(' + ')} = ${c}. (छोटे, बड़े सभी वर्ग गिनें)`};
}

/* ---------- आकृति सादृश्य ---------- */
function analogyFig(rng,d){
  const ops=[['r90','घड़ी की दिशा में 90° घुमाया'],['r180','180° घुमाया'],['mV','बाएँ-दाएँ पलटा'],['mH','ऊपर-नीचे पलटा']];
  const [op,desc]=rng.pick(ops);
  const A=randFig(rng,{strict:true}),C=randFig(rng,{strict:true});
  if(canon(A)===canon(C))return analogyFig(rng,d);
  const Bf=TF(A,T100[op]),Cv=variants(C,T100),ans=Cv[op];
  const others=['id','r90','r180','r270','mV','mH'].map(k=>Cv[k]).filter(x=>canon(x)!==canon(ans));
  const wrong=rng.sample(others,3);
  const cell=(x,i,off)=>`<g transform="translate(${off} 0)">${fr()}${x}</g>`;
  const fig=svg(500,100,cell(draw(A),0,0)+T(115,50,':',30)+cell(draw(Bf),1,130)+T(245,50,'::',30)+cell(draw(C),2,260)+T(375,50,':',30)+cell(T(50,50,'?',36),3,390));
  return {g:'fana',t:'आकृति सादृश्य',q:B('पहली आकृति दूसरी से जिस प्रकार संबंधित है, उसी प्रकार तीसरी आकृति किस विकल्प से संबंधित होगी?','As the first figure is related to the second, the third figure is related to which option?'),fig,fo:1,
    c:one(draw(ans)),w:wrong.map(x=>one(draw(x))),e:`पहली आकृति को ${desc}, तो दूसरी बनी। इसी नियम से तीसरी आकृति को ${desc} तो उत्तर मिलेगा।`};
}

module.exports={mirrorFig,waterFig,mirrorWord,clockMirror,seriesQ,patternQ,oddFig,hiddenQ,countQ,analogyFig,randFig};
