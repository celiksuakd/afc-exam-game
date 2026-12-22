/* node tools/check.js : loads every level and checks answers, texts and arithmetic. */
const fs=require('fs'),path=require('path'),vm=require('vm');
const R=path.join(__dirname,'..');
const w={addEventListener(){},};w.window=w;w.document={documentElement:{dataset:{}},querySelector(){return null}};w.localStorage={getItem(){return null},setItem(){}};w.matchMedia=()=>({matches:false});w.console=console;
const ctx=vm.createContext(w);
const files=fs.readdirSync(R+'/levels').filter(f=>/^w\d/.test(f)).sort();
for(const f of ['shared/core.js','levels/worlds.js','levels/lib.js',...files.map(f=>'levels/'+f)])vm.runInContext(fs.readFileSync(path.join(R,f),'utf8'),ctx,{filename:f});
const LM=w.LM,F=LM.fmt;let err=0,off=0,offBad=0,steps=0,lint=0,lintBad=0,keys=0;const pos={},byW={},offLv=new Set();
const E=(l,i,m)=>{err++;console.log('✗',l.id,'#'+(i+1),m)};
const ids=new Set();
/* arithmetic lint: every "expr = expr = number" in calc is recomputed */
function num(s){return s.replace(/\d[\d.,]*/g,t=>{t=t.replace(/[.,]$/,'');if(t.includes(','))t=t.replace(/\./g,'').replace(',','.');else if(/^\d{1,3}(\.\d{3})+$/.test(t))t=t.replace(/\./g,'');return t})}
function ev(s){
  s=s.replace(/<[^>]+>/g,'').replace(/\b(k€|M€|mln|gün|adet|saat|ay|yıl)(\/[a-zçğıöşü]+)?/g,'').replace(/[€$x]/g,'').trim();
  s=s.replace(/^[^=:]*:\s/,'');
  s=num(s).replace(/−/g,'-').replace(/[·×]/g,'*').replace(/÷/g,'/').replace(/%\s?(-?[\d.]+)/g,'($1/100)').replace(/([\d.]+)\s?%/g,'($1/100)').replace(/²/g,'**2').replace(/³/g,'**3').replace(/⁴/g,'**4').replace(/⁵/g,'**5').replace(/\bmax\(/g,'Math.max(').replace(/;/g,',').replace(/√/g,'Math.sqrt');
  if(!/^[-+*/().,\d\s]*(Math\.(max|sqrt)[-+*/().,\d\s]*)*$/.test(s)||!/\d/.test(s))return null;
  try{const v=eval(s);return typeof v==='number'&&isFinite(v)?v:null}catch(e){return null}}
for(const l of LM.levels){
  if(ids.has(l.id))E(l,-1,'duplicate id');ids.add(l.id);if(!LM.worlds.some(x=>x.id===l.world))E(l,-1,'no world');
  const b=byW[l.world]=byW[l.world]||{n:0,off:0,un:0,les:0,st:0};b.n++;b.st+=l.steps.length;l.official==='lesson'?b.les++:l.official===false?b.un++:b.off++;
  l.steps.forEach((s,i)=>{steps++;
    if(s.info||s.write)return;
    if(!s.q||!s.hint||!s.why||!s.trap)E(l,i,'missing '+['q','hint','why','trap'].filter(k=>!s[k]));
    if(/undefined|NaN|Infinity|\{(=|\d)/.test(JSON.stringify(s)))E(l,i,'bad text');
    if(s.mcq){if(!(s.a>=0&&s.a<s.mcq.length))E(l,i,'mcq index');if(new Set(s.mcq).size!==s.mcq.length)E(l,i,'dup options');pos[s.mcq.length+':'+s.a]=(pos[s.mcq.length+':'+s.a]||0)+1;if(s.key&&l.official===true){keys++;offLv.add(l.id)}return}
    if(!s.calc)E(l,i,'no calc');
    const fs=s.table?s.table.rows.flat().filter(v=>v&&typeof v==='object'):s.fields||[s];if(!fs.length)E(l,i,'no blanks');
    for(const f of fs){if(typeof f.a!=='number'||!isFinite(f.a)){E(l,i,'answer '+f.a);continue}
      for(const t of [F(f.a,f.d),String(f.a),F(f.a,f.d).replace(/[.,]/g,c=>c==='.'?',':'.')])if(!LM.good(f,t))E(l,i,'shown answer rejected '+t+' for '+f.a);
      if(f.off!=null){off++;const d=Math.abs(f.a-f.off)/Math.max(Math.abs(f.off),1e-9);if(d>(f.offTol||f.tol||.006)){offBad++;console.log('  ≠ official',l.id,'#'+(i+1),(f.label||''),f.a,'vs',f.off)}else offLv.add(l.id)}}
    for(const line of (s.calc||'').split('<br>')){const parts=line.split('=').map(ev);
      for(let k=1;k<parts.length;k++)if(parts[k]!=null&&parts[k-1]!=null){lint++;const a=parts[k-1],c=parts[k];if(Math.abs(a-c)>Math.max(Math.abs(c)*.006,.0051)){lintBad++;console.log('  calc?',l.id,'#'+(i+1),line,'→',+a.toPrecision(7),'≠',c)}}}
  })}
console.log(byW);console.log({levels:LM.levels.length,steps,err,official_numbers:off,offBad,officialKeys:keys,levels_with_official_check:offLv.size,lint,lintBad});console.log('correct option position',pos);
const noOff=LM.levels.filter(l=>l.official===true&&!offLv.has(l.id)).map(l=>l.id);if(noOff.length)console.log('official without check:',noOff.join(' '));
const txt=LM.levels.map(l=>JSON.stringify([l.title,l.story,l.data,l.extra,l.steps])).join(' ').replace(/<[^>]+>/g,' ');const un={};for(const t of txt.match(/\b[A-Z][A-Z&]{1,6}\b/g)||[])if(!LM.gloss[t])un[t]=(un[t]||0)+1;
if(process.argv.includes('-a'))console.log('not in glossary:',Object.entries(un).sort((a,b)=>b[1]-a[1]).slice(0,60).map(x=>x.join(' ')).join(', '));
process.exitCode=err||offBad||lintBad?1:0;
