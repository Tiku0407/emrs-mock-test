/* अंकगणित: 25 प्रकार, हर उत्तर कोड से निकाला जाता है */
const L=require('./lib.js');
const {B,svg,T,numWrong,gcd,lcm,MALE,FEMALE}=L;
const S=(c,w,rng,extra)=>numWrong(c,w,rng).map(String);
const f2=x=>String(+x.toFixed(2));
const R=(rng,a,b)=>rng.int(a,b);
const ari=(t,q,c,w,e,fig)=>({g:'ari',t,q,c:String(c),w,e,...(fig?{fig}:{})});

const gens={
 diff(rng){const a=R(rng,5000,9999),b=R(rng,1000,4999),c=a-b;
  return ari('चार मूल संक्रियाएँ',B(`${a} और ${b} का अंतर कितना है?`,`What is the difference between ${a} and ${b}?`),c,S(c,[c+10,c-10,c+100,c-100,a+b],rng),`${a} − ${b} = ${c}.`)},
 place(rng){const n=R(rng,10000,99999),pos=R(rng,0,4),dg=String(n).split('').reverse(),d=+dg[pos];
  if(d===0)return gens.place(rng);
  const names=['इकाई|ones','दहाई|tens','सैकड़ा|hundreds','हज़ार|thousands','दस हज़ार|ten thousands'][pos].split('|');
  const c=d*Math.pow(10,pos);
  return ari('स्थानीय मान',B(`संख्या ${n} में अंक ${d} का स्थानीय मान क्या है?`,`What is the place value of the digit ${d} in ${n}?`),c,S(c,[d,d*Math.pow(10,pos+1),d*Math.pow(10,Math.max(pos-1,0)),d*10,d*100],rng),`अंक ${d} ${names[0]} के स्थान पर है, इसलिए उसका मान ${d} × ${Math.pow(10,pos)} = ${c}.`)},
 bodmas(rng){const a=R(rng,20,60),b=R(rng,2,9),c0=R(rng,2,9),d=R(rng,2,9);
  const ans=a+b*c0-d;const w=[(a+b)*c0-d,a+b*(c0-d),a+b*c0+d,a-b*c0-d,(a+b)*(c0-d)];
  return ari('BODMAS',B(`सरल कीजिए: ${a} + ${b} × ${c0} − ${d}`,`Simplify: ${a} + ${b} × ${c0} − ${d}`),ans,S(ans,w,rng),`पहले गुणा: ${b}×${c0}=${b*c0}. फिर ${a} + ${b*c0} − ${d} = ${ans}.`)},
 hcf(rng){const g=rng.pick([4,6,7,8,9,12]),m=rng.sample([2,3,4,5,6,7],2).sort((a,b)=>a-b);const a=g*m[0],b=g*m[1],c=gcd(a,b);
  return ari('म.स. (HCF)',B(`${a} और ${b} का महत्तम समापवर्तक (म.स.) ज्ञात कीजिए।`,`Find the HCF of ${a} and ${b}.`),c,S(c,[lcm(a,b),c*2,Math.floor(c/2),c+2,c-1],rng),`${a} = ${c} × ${a/c} और ${b} = ${c} × ${b/c}; इनमें ${a/c}, ${b/c} का कोई उभयनिष्ठ गुणनखंड नहीं। म.स. = ${c}.`)},
 lcm(rng){const [a,b]=rng.sample([4,6,8,9,10,12,15],2),c=lcm(a,b);
  return ari('ल.स. (LCM)',B(`${a} और ${b} का लघुत्तम समापवर्त्य (ल.स.) ज्ञात कीजिए।`,`Find the LCM of ${a} and ${b}.`),c,S(c,[a*b,c+a,c-a,gcd(a,b),c*2],rng),`ल.स. = (${a} × ${b}) ÷ म.स. = ${a*b} ÷ ${gcd(a,b)} = ${c}.`)},
 frac(rng){const d=rng.pick([4,5,6,8,10]),n1=R(rng,1,d-1),n2=R(rng,1,d-1);const s=n1+n2,g=gcd(s,d);
  const c=s%d===0?String(s/d):`${s/g}/${d/g}`;
  const w=[`${n1+n2}/${d*2}`,`${Math.abs(n1-n2)||1}/${d}`,`${n1*n2}/${d}`,`${s+1}/${d}`,`${s}/${d+1}`].filter(x=>x!==c&&x!==`${s}/${d}`||(x===`${s}/${d}`&&g===1&&false));
  const ww=[...new Set(w)].filter(x=>x!==c).slice(0,3);
  if(ww.length<3||g===1&&s>=d)return gens.frac(rng);
  return ari('भिन्न',B(`${n1}/${d} + ${n2}/${d} का मान ज्ञात कीजिए।`,`Find the value of ${n1}/${d} + ${n2}/${d}.`),c,ww,`समान हर होने पर अंश जोड़ें: (${n1}+${n2})/${d} = ${s}/${d}${g>1?` = ${c}`:''}.`)},
 percent(rng){const p=rng.pick([10,20,25,40,50,5,15]),n=rng.pick([40,60,80,120,200,300,400,500]),c=p*n/100;
  if(c%1)return gens.percent(rng);
  return ari('प्रतिशत',B(`${n} का ${p}% कितना होता है?`,`What is ${p}% of ${n}?`),c,S(c,[c*2,c/2,n-c,c+p,p*n/10],rng),`${n} × ${p}/100 = ${c}.`)},
 fracorder(rng){const opts=[[1,2],[1,3],[2,3],[3,4],[1,4],[2,5],[3,5]];const fs=rng.sample(opts,3);const v=f=>f[0]/f[1];
  const sorted=[...fs].sort((a,b)=>v(a)-v(b));if(new Set(fs.map(v)).size<3)return gens.fracorder(rng);
  const sh=f=>`${f[0]}/${f[1]}`,c=sorted.map(sh).join(' < ');
  const perms=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]].map(p=>p.map(i=>sorted[i]));
  const w=perms.map(p=>p.map(sh).join(' < ')).filter(x=>x!==c);
  const ws=rng.sample(w,3);
  return ari('भिन्नों का क्रम',B(`भिन्नों ${fs.map(sh).join(', ')} को छोटे से बड़े क्रम में लिखिए।`,`Arrange the fractions ${fs.map(sh).join(', ')} in ascending order.`),c,ws,`दशमलव में: ${sorted.map(f=>`${sh(f)}=${f2(v(f))}`).join(', ')}. इसलिए ${c}.`)},
 decimal(rng){const p=rng.pick([12.5,7.5,15.25,22.5,18.75,9.5]),n=rng.pick([2,3,4,6,8]),c=+(p*n).toFixed(2);
  return ari('दशमलव',B(`एक पेन का मूल्य ₹ ${p} है। ${n} पेन का कुल मूल्य कितना होगा?`,`The price of one pen is ₹ ${p}. What is the total price of ${n} pens?`),'₹ '+f2(c),numWrong(c,[c+p,c-p,c*10,c/10,c+1],rng).map(x=>'₹ '+f2(x)),`${p} × ${n} = ${f2(c)}.`)},
 profit(rng){const cp=rng.pick([200,250,400,500,600,800,1000]),pr=rng.pick([10,20,25,30,5,15]);const g=cp*pr/100;if(g%1)return gens.profit(rng);
  const sp=cp+g;
  return ari('लाभ-हानि',B(`एक वस्तु ₹ ${cp} में खरीदी गई और ${pr}% लाभ पर बेची गई। विक्रय मूल्य कितना है?`,`An article bought for ₹ ${cp} is sold at a profit of ${pr}%. What is the selling price?`),'₹ '+sp,numWrong(sp,[cp-g,cp+2*g,sp+10,sp-10,g],rng).map(x=>'₹ '+x),`लाभ = ${cp} का ${pr}% = ${g}. विक्रय मूल्य = ${cp} + ${g} = ${sp}.`)},
 loss(rng){const cp=rng.pick([300,400,500,800,1200,2000]),sp=cp-rng.pick([30,40,50,60,80,100,120,150]);const l=cp-sp,pr=l*100/cp;if(pr%1)return gens.loss(rng);
  return ari('लाभ-हानि',B(`एक साइकिल ₹ ${cp} में खरीदकर ₹ ${sp} में बेची गई। हानि प्रतिशत कितना है?`,`A bicycle bought for ₹ ${cp} is sold for ₹ ${sp}. Find the loss percent.`),pr+'%',numWrong(pr,[pr*2,pr/2,l,pr+5,pr-2],rng).map(x=>x+'%'),`हानि = ${cp} − ${sp} = ${l}. हानि % = (${l} ÷ ${cp}) × 100 = ${pr}%.`)},
 unitary(rng){const n=rng.pick([4,5,6,8]),p=n*rng.pick([6,8,9,12,15]),m=rng.pick([2,3,7,9,10,11].filter(x=>x!==n)),c=p/n*m;
  return ari('ऐकिक नियम',B(`${n} कलमों का मूल्य ₹ ${p} है। ${m} कलमों का मूल्य कितना होगा?`,`${n} pencils cost ₹ ${p}. What will be the cost of ${m} pencils?`),'₹ '+c,numWrong(c,[c+p/n,c-p/n,p*m,c*2,p+m],rng).map(x=>'₹ '+x),`1 कलम = ${p} ÷ ${n} = ₹ ${p/n}. ${m} कलम = ${p/n} × ${m} = ₹ ${c}.`)},
 average(rng){const n=rng.pick([4,5,6]),avg=R(rng,12,40);const arr=[];let t=avg*n;for(let i=0;i<n-1;i++){const x=R(rng,avg-8,avg+8);arr.push(x);t-=x}arr.push(t);
  if(t<=0)return gens.average(rng);
  return ari('औसत',B(`संख्याओं ${arr.join(', ')} का औसत ज्ञात कीजिए।`,`Find the average of the numbers ${arr.join(', ')}.`),avg,S(avg,[avg+1,avg-1,avg+2,avg-2,avg+5],rng),`योग = ${arr.reduce((a,b)=>a+b,0)}, संख्याएँ ${n}. औसत = ${avg*n} ÷ ${n} = ${avg}.`)},
 speed(rng){const s=rng.pick([30,40,45,50,60,72,80]),t=rng.pick([2,3,4,5]),d=s*t;
  return ari('चाल-दूरी-समय',B(`एक बस ${s} किमी/घंटा की चाल से ${t} घंटे चलती है। वह कितनी दूरी तय करेगी?`,`A bus runs at ${s} km/h for ${t} hours. How much distance will it cover?`),d+' किमी',numWrong(d,[d+s,d-s,s+t,d*2,d/2],rng).map(x=>x+' किमी'),`दूरी = चाल × समय = ${s} × ${t} = ${d} किमी.`)},
 time(rng){const d=rng.pick([120,150,180,240,300,360]),s=rng.pick([30,40,50,60].filter(x=>d%x===0)),t=d/s;
  return ari('चाल-दूरी-समय',B(`एक ट्रेन ${d} किमी की दूरी ${s} किमी/घंटा की चाल से तय करती है। कितना समय लगेगा?`,`A train covers ${d} km at ${s} km/h. How much time will it take?`),t+' घंटे',numWrong(t,[t+1,t-1,t*2,d/10,s/10],rng).map(x=>x+' घंटे'),`समय = दूरी ÷ चाल = ${d} ÷ ${s} = ${t} घंटे.`)},
 work(rng){const [a,b]=rng.pick([[12,6],[10,15],[20,30],[15,10],[6,3],[12,4],[6,12],[30,20],[20,5],[30,15],[24,8],[40,10],[36,12],[18,9],[60,20],[60,30],[9,18],[8,8],[18,18],[10,40],[15,30],[12,12],[16,16],[25,100],[8,24],[40,60],[45,90],[28,84]]);const t=a*b/(a+b);if(t%1)return gens.work(rng);const [nmA,nmB]=rng.pick([[['अमित','Amit'],['सुमित','Sumit']],[['राम','Ram'],['श्याम','Shyam']],[['मोहन','Mohan'],['सोहन','Sohan']],[['रमेश','Ramesh'],['सुरेश','Suresh']],[['दीपक','Deepak'],['रोहित','Rohit']]]);
  return ari('समय और कार्य',B(`${nmA[0]} एक काम को ${a} दिन में और ${nmB[0]} उसी काम को ${b} दिन में कर सकता है। दोनों मिलकर उसे कितने दिन में करेंगे?`,`${nmA[1]} can do a piece of work in ${a} days and ${nmB[1]} can do it in ${b} days. In how many days will they finish it working together?`),t+' दिन',numWrong(t,[t+1,t-1,(a+b)/2,a+b,t*2],rng).map(x=>x+' दिन'),`एक दिन का काम = 1/${a} + 1/${b} = ${(a+b)}/${a*b}. पूरा काम = ${a*b}/${a+b} = ${t} दिन.`)},
 area(rng){const l=R(rng,8,25),b=R(rng,4,l-1),mode=rng.pick(['A','P']);
  const c=mode==='A'?l*b:2*(l+b);
  return ari('क्षेत्रफल/परिमाप',B(`एक आयत की लंबाई ${l} मी और चौड़ाई ${b} मी है। उसका ${mode==='A'?'क्षेत्रफल':'परिमाप'} कितना है?`,`The length of a rectangle is ${l} m and its breadth is ${b} m. Find its ${mode==='A'?'area':'perimeter'}.`),c+(mode==='A'?' वर्ग मी':' मी'),numWrong(c,mode==='A'?[2*(l+b),l+b,c+l,c-b,l*b*2]:[l*b,l+b,c+4,c-4,2*l*b],rng).map(x=>x+(mode==='A'?' वर्ग मी':' मी')),mode==='A'?`क्षेत्रफल = ${l} × ${b} = ${c} वर्ग मी.`:`परिमाप = 2 × (${l} + ${b}) = ${c} मी.`)},
 square(rng){const s=R(rng,5,20),mode=rng.pick(['A','P']);const c=mode==='A'?s*s:4*s;
  return ari('वर्ग',B(`एक वर्ग की भुजा ${s} सेमी है। उसका ${mode==='A'?'क्षेत्रफल':'परिमाप'} कितना होगा?`,`The side of a square is ${s} cm. What is its ${mode==='A'?'area':'perimeter'}?`),c+(mode==='A'?' वर्ग सेमी':' सेमी'),numWrong(c,mode==='A'?[4*s,2*s,s*s+s,c-s]:[s*s,2*s,c+s,c-s],rng).map(x=>x+(mode==='A'?' वर्ग सेमी':' सेमी')),mode==='A'?`क्षेत्रफल = भुजा × भुजा = ${s} × ${s} = ${c}.`:`परिमाप = 4 × भुजा = 4 × ${s} = ${c}.`)},
 duration(rng){const h1=R(rng,6,11),m1=rng.pick([0,10,20,30,40,45]),dur=R(rng,95,230);
  const tot=h1*60+m1+dur,h2=Math.floor(tot/60),m2=tot%60;const h12=x=>((x-1)%12)+1;
  const fmt=(h,m)=>`${h12(h)}:${String(m).padStart(2,'0')}`;
  const dh=Math.floor(dur/60),dm=dur%60;const c=`${dh} घंटे ${dm} मिनट`;
  const w=[[dh,(dm+10)%60],[dh+1,dm],[dh-1,dm+20>59?dm-20:dm+20],[dh,(dm+30)%60],[dh+1,(dm+15)%60]].map(([a,b])=>`${a} घंटे ${b} मिनट`).filter(x=>x!==c);
  const ww=[...new Set(w)].slice(0,3);
  return ari('समय',B(`एक कार्यक्रम ${fmt(h1,m1)} बजे शुरू होकर ${fmt(h2,m2)} बजे समाप्त हुआ। यह कितनी देर चला?`,`A programme started at ${fmt(h1,m1)} and ended at ${fmt(h2,m2)}. How long did it last?`),c,ww,`समाप्ति − आरंभ = ${dur} मिनट = ${dh} घंटे ${dm} मिनट.`)},
 units(rng){const k=rng.pick([['किलोग्राम|kg','ग्राम|g',1000,[1.5,2.5,3.2,0.75,4.5]],['मीटर|m','सेमी|cm',100,[2.5,3.4,1.2,0.6,5.5]],['लीटर|L','मिली|mL',1000,[1.2,2.5,0.5,3.4,0.75]],['किमी|km','मीटर|m',1000,[2.5,0.8,3.2,1.5,4.6]]]);
  const x=rng.pick(k[3]),c=Math.round(x*k[2]);
  const [uh,ue]=k[0].split('|'),[vh,ve]=k[1].split('|');
  return ari('मात्रक परिवर्तन',B(`${x} ${uh} में कितने ${vh} होते हैं?`,`How many ${ve} are there in ${x} ${ue}?`),c,S(c,[c*10,c/10,c+k[2]/10,c-k[2]/10,x*10],rng),`1 ${uh} = ${k[2]} ${vh}, इसलिए ${x} × ${k[2]} = ${c} ${vh}.`)},
 ratio(rng){const a=R(rng,2,5),b=R(rng,a+1,8),k=R(rng,3,9),tot=(a+b)*k;if(gcd(a,b)>1)return gens.ratio(rng);
  const c=a*k;
  return ari('अनुपात',B(`₹ ${tot} को राम और श्याम में ${a} : ${b} के अनुपात में बाँटा गया। राम को कितने रुपये मिले?`,`₹ ${tot} is divided between Ram and Shyam in the ratio ${a} : ${b}. How much does Ram get?`),'₹ '+c,numWrong(c,[b*k,tot/2,c+k,c-k,(a+b)*k/a],rng).map(x=>'₹ '+x),`कुल भाग = ${a}+${b} = ${a+b}. एक भाग = ${tot} ÷ ${a+b} = ${k}. राम = ${a} × ${k} = ₹ ${c}.`)},
 age(rng){const [n1]=rng.pick(MALE),f=R(rng,30,42),s=R(rng,6,12),y=R(rng,3,8);
  const c=f+y;
  return ari('आयु',B(`रमेश की आयु अभी ${f} वर्ष है। ${y} वर्ष बाद उसकी आयु कितनी होगी?`,`Ramesh is ${f} years old now. What will be his age after ${y} years?`),c+' वर्ष',numWrong(c,[f-y,c+1,c-1,f+2*y,f*y],rng).map(x=>x+' वर्ष'),`${f} + ${y} = ${c} वर्ष.`)},
 numsys(rng){const kind=rng.pick(['big','small']);
  const ds=rng.sample([1,2,3,4,5,6,7,8,9],4).sort((a,b)=>kind==='big'?b-a:a-b);
  let c;if(kind==='small'){if(ds[0]===0)return gens.numsys(rng);c=+ds.join('')}else c=+ds.join('');
  const given=rng.shuffle([...ds]).join(', ');
  const w=[+[...ds].reverse().join(''),+[ds[1],ds[0],ds[2],ds[3]].join(''),+[ds[0],ds[1],ds[3],ds[2]].join('')].filter(x=>x!==c);
  return ari('संख्या पद्धति',B(`अंक ${given} से बनने वाली (प्रत्येक अंक एक बार) सबसे ${kind==='big'?'बड़ी':'छोटी'} चार अंकों की संख्या कौन-सी है?`,`Which is the ${kind==='big'?'greatest':'smallest'} four-digit number formed using the digits ${given} (each once)?`),c,[...new Set(w)].slice(0,3).map(String),kind==='big'?'सबसे बड़ी संख्या के लिए अंक घटते क्रम में रखें।':'सबसे छोटी संख्या के लिए अंक बढ़ते क्रम में रखें।'+` उत्तर ${c}.`)},
 divis(rng){const d=rng.pick([3,9,4,5,6]),opts=[];const mk=()=>R(rng,200,990);let c;
  // वह संख्या जो d से विभाज्य है, बाकी नहीं
  const pool=[];for(let n=100;n<1000;n++)pool.push(n);
  const yes=rng.sample(pool.filter(n=>n%d===0),1)[0],no=rng.sample(pool.filter(n=>n%d!==0),3);
  const lbl=d===3?'3':d===9?'9':d===4?'4':d===5?'5':'6';
  if(d===5||d===4)return gens.rem(rng);
  return ari('विभाज्यता',B(`इनमें से कौन-सी संख्या ${lbl} से पूर्णतः विभाज्य है?`,`Which of these numbers is exactly divisible by ${lbl}?`),yes,no.map(String),`${yes} ÷ ${lbl} = ${yes/d}, शेष 0. अन्य संख्याओं में शेष बचता है।`)},
 rem(rng){const d=rng.pick([4,5,6,7,8,9]),q=R(rng,12,40),r=R(rng,1,d-1),n=d*q+r;
  return ari('भाग और शेषफल',B(`${n} को ${d} से भाग देने पर शेषफल क्या बचेगा?`,`What is the remainder when ${n} is divided by ${d}?`),r,S(r,[r+1,r-1,0,d-1,d-r,q%d],rng).filter(x=>true),`${n} = ${d} × ${q} + ${r}, इसलिए शेषफल ${r}.`)},
 money(rng){const items=[['कॉपी|notebook',R(rng,12,30)],['पेंसिल|pencil',R(rng,3,9)]];const a=items[0][1],b=items[1][1],n1=R(rng,3,6),n2=R(rng,4,10),pay=Math.ceil((n1*a+n2*b)/50)*50;
  const tot=n1*a+n2*b,c=pay-tot;if(c===0)return gens.money(rng);
  return ari('मुद्रा',B(`सीता ने ${n1} कॉपियाँ (₹ ${a} प्रति कॉपी) और ${n2} पेंसिलें (₹ ${b} प्रति पेंसिल) खरीदीं और दुकानदार को ₹ ${pay} दिए। दुकानदार ने कितने रुपये वापस किए?`,`Sita bought ${n1} notebooks (₹ ${a} each) and ${n2} pencils (₹ ${b} each) and gave ₹ ${pay} to the shopkeeper. How much money did the shopkeeper return?`),'₹ '+c,numWrong(c,[c+b,c-b,tot,c+a,pay-n1*a],rng).map(x=>'₹ '+x),`कुल खर्च = ${n1}×${a} + ${n2}×${b} = ${tot}. वापसी = ${pay} − ${tot} = ₹ ${c}.`)},
 angle(rng){const kind=rng.pick(['tri','sup','comp']);
  if(kind==='tri'){const a=R(rng,30,80),b=R(rng,30,90-0),c=180-a-b;if(c<=10)return gens.angle(rng);
   return ari('कोण',B(`एक त्रिभुज के दो कोण ${a}° और ${b}° हैं। तीसरा कोण कितना है?`,`Two angles of a triangle are ${a}° and ${b}°. Find the third angle.`),c+'°',numWrong(c,[a+b,180-a,c+10,c-10,90-a],rng).map(x=>x+'°'),`त्रिभुज के तीनों कोणों का योग 180° होता है। 180 − ${a} − ${b} = ${c}°.`)}
  if(kind==='sup'){const a=R(rng,30,150),c=180-a;if(a%5)return gens.angle(rng);
   return ari('कोण',B(`${a}° के कोण का संपूरक कोण (supplementary angle) कितना है?`,`What is the supplementary angle of ${a}°?`),c+'°',numWrong(c,[90-a,360-a,c+10,c-10,a],rng).map(x=>x+'°'),`संपूरक कोणों का योग 180° होता है: 180 − ${a} = ${c}°.`)}
  const a=R(rng,10,80);if(a%5)return gens.angle(rng);const c=90-a;
  return ari('कोण',B(`${a}° के कोण का पूरक कोण (complementary angle) कितना है?`,`What is the complementary angle of ${a}°?`),c+'°',numWrong(c,[180-a,c+10,c-5,a,360-a],rng).map(x=>x+'°'),`पूरक कोणों का योग 90° होता है: 90 − ${a} = ${c}°.`)},
 graph(rng){const labs=['सोम|Mon','मंगल|Tue','बुध|Wed','गुरु|Thu','शुक्र|Fri'],v=Array.from({length:5},()=>R(rng,2,9)*10);
  if(new Set(v).size<5)return gens.graph(rng);
  const mx=Math.max(...v),mn=Math.min(...v);
  let s=`<line x1="20" y1="10" x2="20" y2="80" stroke-width="1.2"/><line x1="20" y1="80" x2="112" y2="80" stroke-width="1.2"/>`;
  v.forEach((x,i)=>{const h=x*0.7,xx=26+i*17;s+=`<rect x="${xx}" y="${80-h}" width="12" height="${h}" fill="#7aa7d9" stroke-width="1"/>`+T(xx+6,86,labs[i].split('|')[1][0]+labs[i].split('|')[1][1],6)+T(xx+6,80-h-4,x,6)});
  const dayH=i=>labs[i].split('|')[0],dayE=i=>labs[i].split('|')[1];
  const kind=rng.pick(['max','diff']);
  if(kind==='max'){const i=v.indexOf(mx);
   const w=[0,1,2,3,4].filter(x=>x!==i).slice(0,3).map(x=>dayH(x));
   return ari('आलेख (बार ग्राफ़)',B('बार ग्राफ़ में एक दुकान पर पाँच दिनों में बिकी कॉपियों की संख्या दिखाई गई है। किस दिन सबसे अधिक कॉपियाँ बिकीं?','The bar graph shows the number of notebooks sold in a shop over five days. On which day were the most notebooks sold?'),dayH(i),w,`सबसे ऊँचा बार ${dayH(i)} (${dayE(i)}) का है: ${mx} कॉपियाँ.`,svg(120,92,s))}
  const c=mx-mn;
  return ari('आलेख (बार ग्राफ़)',B('बार ग्राफ़ में पाँच दिनों में बिकी कॉपियों की संख्या दिखाई गई है। सबसे अधिक और सबसे कम बिक्री वाले दिनों की बिक्री का अंतर कितना है?','The bar graph shows the number of notebooks sold over five days. What is the difference between the highest and the lowest sales?'),c,S(c,[mx+mn,c+10,c-10,mx,c+20],rng),`सबसे अधिक = ${mx}, सबसे कम = ${mn}. अंतर = ${mx} − ${mn} = ${c}.`,svg(120,92,s))}
};
/* 25 स्लॉट: हर प्रकार का पर्याप्त विविधता के साथ */
const PLAN=['diff','place','bodmas','hcf','lcm','frac','percent','fracorder','decimal','profit','unitary','average','speed','work','area','square','duration','units','ratio','age','numsys','rem','money','angle','graph'];
module.exports={gens,PLAN};
