#!/usr/bin/env node
/* EMRS मॉक टेस्ट · सेट जाँच उपकरण:  node tools/validate.js
   त्रुटि होने पर exit code 1। */
const fs=require('fs'),path=require('path'),vm=require('vm');
const ROOT=path.join(__dirname,'..');
const ctx={window:{},Math,String,Number,Array,Object,JSON,console};vm.createContext(ctx);
for(const f of ['figs.js','dirs.js','sets/manifest.js'])vm.runInContext(fs.readFileSync(path.join(ROOT,f),'utf8'),ctx);
const manifest=ctx.window.EMRS_SETS,DIRS=ctx.window.EMRS_DIRS;
const errors=[],warnings=[];
const norm=s=>String(s).replace(/<[^>]+>/g,' ').replace(/[\s।?!.,:;“”"'‘’()-]+/g,' ').trim().toLowerCase();
const seen=new Map(),seenStem=new Map();
const SECS=[['mat',0,49],['ari',50,74],['lan',75,99]];
if(!Array.isArray(manifest)||!manifest.length){console.error('manifest खाली है');process.exit(1)}
manifest.forEach((m,i)=>{if(m.id!=='SET '+String(i+1).padStart(2,'0'))errors.push(`manifest क्रम: ${m.id}`)});
for(const m of manifest){
 ctx.window.EMRS_SET=undefined;
 try{vm.runInContext(fs.readFileSync(path.join(ROOT,'sets',m.file),'utf8'),ctx)}catch(e){errors.push(`${m.file}: ${e.message}`);continue}
 const S=ctx.window.EMRS_SET,tag=m.id,Q=S.questions;
 if(S.id!==m.id||S.live!==m.live)errors.push(`${tag}: id/live manifest से अलग`);
 const key=Buffer.from(S.key||'','base64').toString('binary').split('').reverse().join('');
 if(Q.length!==100)errors.push(`${tag}: 100 प्रश्न चाहिए, मिले ${Q.length}`);
 if(!/^[ABCD]{100}$/.test(key))errors.push(`${tag}: उत्तर-कुंजी 100 अक्षर (A–D) की नहीं`);
 const diff={E:0,M:0,D:0},dist={A:0,B:0,C:0,D:0};
 Q.forEach((q,i)=>{
  const n=i+1,sec=SECS.find(s=>i>=s[1]&&i<=s[2])[0];
  if(q.s!==sec)errors.push(`${tag} Q${n}: भाग ${q.s} → ${sec} होना चाहिए`);
  if(!DIRS[q.g])errors.push(`${tag} Q${n}: g (${q.g}) के निर्देश नहीं`);
  if(!Array.isArray(q.o)||q.o.length!==4)errors.push(`${tag} Q${n}: 4 विकल्प चाहिए`);
  else if(new Set(q.o.map(o=>norm(o)||String(o).trim())).size!==4&&!q.fo)errors.push(`${tag} Q${n}: विकल्प दोहराए`);
  else if(q.fo&&new Set(q.o).size!==4)errors.push(`${tag} Q${n}: आकृति-विकल्प दोहराए`);
  if(!q.q||!q.e||!q.t)errors.push(`${tag} Q${n}: q/e/t खाली`);
  if(!['E','M','D'].includes(q.d))errors.push(`${tag} Q${n}: कठिनाई अमान्य`);else diff[q.d]++;
  if(q.p&&!(S.passages&&S.passages[q.p]))errors.push(`${tag} Q${n}: गद्यांश ${q.p} नहीं मिला`);
  if(key[i])dist[key[i]]++;
  if('c' in q||'w' in q||'a' in q)errors.push(`${tag} Q${n}: उत्तर प्रश्न में छूट गया`);
 });
 const g=i=>Q[i]&&Q[i].g,rng=(a,b,x)=>{for(let i=a;i<=b;i++)if(g(i)!==x)errors.push(`${tag} Q${i+1}: ${x} होना चाहिए, है ${g(i)}`)};
 rng(75,84,'l_en');rng(85,94,'l_hi');rng(95,99,'l_cg');rng(50,74,'ari');
 const pq=(a,b)=>Q.slice(a,b+1).filter(q=>q.p).length;
 if(pq(75,84)!==5||pq(85,94)!==5)errors.push(`${tag}: हर गद्यांश के 5 प्रश्न चाहिए`);
 for(const s of SECS){const secKey=key.slice(s[1],s[2]+1),c={A:0,B:0,C:0,D:0};[...secKey].forEach(x=>c[x]++);if(Math.max(...Object.values(c))-Math.min(...Object.values(c))>1)warnings.push(`${tag} भाग ${s[0]}: उत्तर असंतुलित ${JSON.stringify(c)}`)}
 console.log(`${tag}: ${Q.length} प्रश्न · कठिनाई ${diff.E}/${diff.M}/${diff.D} · उत्तर A${dist.A} B${dist.B} C${dist.C} D${dist.D}`);
 Q.forEach((q,i)=>{
  const raw=s=>String(s).replace(/\s+/g,' ').trim();
  const full=norm(q.q)+'|'+raw(q.fig||'')+'|'+q.o.map(raw).sort().join('|'),where=`${m.id} Q${i+1}`;
  if(seen.has(full)){(q.g==='fcnt'?warnings:errors).push(`दोहराव: ${where} = ${seen.get(full)}`)}else seen.set(full,where);
  if(!q.fig&&!q.p&&!q.fo&&q.g!=='odd'){const st=norm(q.q);if(seenStem.has(st))warnings.push(`समान प्रश्न-पाठ: ${where} = ${seenStem.get(st)}`);else seenStem.set(st,where)}
 });
 Object.values(S.passages||{}).forEach(p=>{const st='P:'+norm(p.x).slice(0,120);if(seenStem.has(st))errors.push(`दोहराया गद्यांश ${m.id}`);else seenStem.set(st,1)});
}
warnings.forEach(w=>console.log('चेतावनी: '+w));
if(errors.length){errors.forEach(e=>console.log('त्रुटि: '+e));console.log(`\n${errors.length} त्रुटि।`);process.exit(1)}
console.log('\nसब ठीक: कोई त्रुटि नहीं।');
