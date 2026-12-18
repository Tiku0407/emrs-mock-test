/* EMRS मॉक टेस्ट · निर्माण सहायक (केवल build के समय चलता है) */
function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
class RNG{
  constructor(seed){this.f=mulberry32(seed>>>0)}
  next(){return this.f()}
  int(a,b){return a+Math.floor(this.f()*(b-a+1))}
  pick(arr){return arr[this.int(0,arr.length-1)]}
  shuffle(arr){const a=arr.slice();for(let i=a.length-1;i>0;i--){const j=this.int(0,i);[a[i],a[j]]=[a[j],a[i]]}return a}
  sample(arr,n){return this.shuffle(arr).slice(0,n)}
  chance(p){return this.f()<p}
}

/* द्विभाषी पाठ: हिंदी पहले, English नीचे */
const B=(hi,en)=>`${hi}<span class="en">${en}</span>`;
const O=(hi,en)=>`${hi}<span class="en">${en}</span>`;

/* ---------- SVG सहायक (figs.js जैसे) ---------- */
const svg=(w,h,inner,lab)=>`<svg viewBox="0 0 ${w} ${h}" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="${lab||'आकृति'}">${inner}</svg>`;
const fr=(s=100)=>`<rect x="3" y="3" width="${s-6}" height="${s-6}" stroke-width="1.4" opacity=".5"/>`;
const T=(x,y,t,s=17)=>`<text x="${x}" y="${y}" fill="currentColor" stroke="none" font-size="${s}" font-family="Mukta,sans-serif" font-weight="700" text-anchor="middle" dominant-baseline="central">${t}</text>`;
const one=inner=>svg(100,100,fr()+inner);
const tile=(inner)=>svg(50,50,`<g stroke-width="1.4">${fr(50)}${inner}</g>`);
const seqSvg=list=>svg(list.length*100,100,list.map((x,i)=>`<g transform="translate(${i*100} 0)">${fr()}${x}</g>`).join(''));

/* ---------- आदिम आकृतियाँ ---------- */
const Ln=(x1,y1,x2,y2)=>({k:'l',x1,y1,x2,y2});
const Ci=(x,y,r,f=0)=>({k:'c',x,y,r,f});
const Po=(pts,f=0)=>({k:'p',pts,f});
const Re=(x,y,w,h,f=0)=>Po([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],f);
const mapItem=(it,fn)=>{
  if(it.k==='l'){const a=fn(it.x1,it.y1),b=fn(it.x2,it.y2);return {...it,x1:a[0],y1:a[1],x2:b[0],y2:b[1]}}
  if(it.k==='c'){const a=fn(it.x,it.y);return {...it,x:a[0],y:a[1]}}
  return {...it,pts:it.pts.map(p=>fn(p[0],p[1]))};
};
const TF=(items,fn)=>items.map(it=>mapItem(it,fn));
/* n × n बॉक्स में रूपांतरण */
const tr=(n)=>({
  id:(x,y)=>[x,y],
  mV:(x,y)=>[n-x,y],            // बाएँ-दाएँ दर्पण (ऊर्ध्वाधर दर्पण)
  mH:(x,y)=>[x,n-y],            // ऊपर-नीचे (जल प्रतिबिंब)
  r180:(x,y)=>[n-x,n-y],
  r90:(x,y)=>[n-y,x],           // घड़ी की दिशा में 90°
  r270:(x,y)=>[y,n-x],          // घड़ी की उल्टी दिशा में 90°
  tp:(x,y)=>[y,x],              // विकर्ण पर परावर्तन
  atp:(x,y)=>[n-y,n-x]
});
const rn=v=>Math.round(v*10)/10;
const keyOf=it=>{
  if(it.k==='l'){const s=[rn(it.x1)+','+rn(it.y1),rn(it.x2)+','+rn(it.y2)].sort();return 'l'+s.join('|')}
  if(it.k==='c')return 'c'+rn(it.x)+','+rn(it.y)+','+rn(it.r)+','+it.f;
  return 'p'+it.f+it.pts.map(p=>rn(p[0])+','+rn(p[1])).sort().join('|');
};
const canon=items=>items.map(keyOf).sort().join(';');
const draw=items=>items.map(it=>{
  if(it.k==='l')return `<line x1="${rn(it.x1)}" y1="${rn(it.y1)}" x2="${rn(it.x2)}" y2="${rn(it.y2)}"/>`;
  if(it.k==='c')return `<circle cx="${rn(it.x)}" cy="${rn(it.y)}" r="${it.r}"${it.f?' fill="currentColor" stroke="none"':''}/>`;
  return `<polygon points="${it.pts.map(p=>rn(p[0])+','+rn(p[1])).join(' ')}"${it.f===1?' fill="currentColor"':it.f===2?' fill="currentColor" fill-opacity=".16"':''}/>`;
}).join('');
const allDistinct=arr=>new Set(arr).size===arr.length;

/* तीर: shaft + दो सिर-रेखाएँ (रूपांतरण में दिशा सुरक्षित रहती है) */
function arrow(cx,cy,ang,len=40,head=9){
  const a=ang*Math.PI/180,dx=Math.sin(a),dy=-Math.cos(a); // ang=0 → ऊपर
  const tx=cx+dx*len/2,ty=cy+dy*len/2,bx=cx-dx*len/2,by=cy-dy*len/2;
  const px=-dy,py=dx;
  const h1=[tx-dx*head+px*head*.7,ty-dy*head+py*head*.7],h2=[tx-dx*head-px*head*.7,ty-dy*head-py*head*.7];
  return [Ln(bx,by,tx,ty),Ln(tx,ty,h1[0],h1[1]),Ln(tx,ty,h2[0],h2[1])];
}

/* ---------- विकल्प रखना ---------- */
function dedupe(c,w,keyFn=x=>String(x).replace(/<[^>]+>/g,'').trim()){
  const seen=new Set([keyFn(c)]),out=[];
  for(const x of w){const k=keyFn(x);if(!seen.has(k)){seen.add(k);out.push(x)}}
  return out;
}
/* संख्यात्मक distractors: दिए गए उम्मीदवारों से 3 अलग मान, सही उत्तर से भिन्न */
function numWrong(c,cands,rng,positive=true){
  let w=[];
  for(const x of cands){if(x!==c&&!w.includes(x)&&(!positive||x>0))w.push(x)}
  w=w.slice(0,3);
  let k=1;
  while(w.length<3){const x=c+k*(rng.chance(.5)?1:-1)*rng.int(1,3);if(x!==c&&!w.includes(x)&&(!positive||x>0))w.push(x);k++;if(k>50)break}
  return w.slice(0,3);
}
const strip=s=>String(s).replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
const gcd=(a,b)=>b?gcd(b,a%b):a;
const lcm=(a,b)=>a/gcd(a,b)*b;
const NAMES=[['राम','Ram'],['श्याम','Shyam'],['मोहन','Mohan'],['सुरेश','Suresh'],['रमेश','Ramesh'],['अमित','Amit'],['दीपक','Deepak'],['रोहित','Rohit'],['किशन','Kishan'],['महेश','Mahesh'],['सीता','Sita'],['गीता','Geeta'],['रीता','Rita'],['मीना','Meena'],['सुनीता','Sunita'],['कविता','Kavita'],['पूजा','Pooja'],['राधा','Radha'],['अनिता','Anita'],['निशा','Nisha']];
const MALE=NAMES.slice(0,10),FEMALE=NAMES.slice(10);

module.exports={RNG,B,O,svg,fr,T,one,tile,seqSvg,Ln,Ci,Po,Re,TF,tr,canon,keyOf,draw,allDistinct,arrow,dedupe,numWrong,strip,gcd,lcm,NAMES,MALE,FEMALE,rn};
