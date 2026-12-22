/* AFC Exam Quest engine: worlds + levels are data (levels/*.js), this renders and scores them. */
(function(){
'use strict';
const KEY='afcQuest:v1';
const LM=window.LM={worlds:[],levels:[]};
LM.world=w=>{LM.worlds.push(w)};
/* fixed shuffle per question, so the right option is not always in the same place; catch-all options stay last */
const KEEP=/^(Evet|Hayır|Doğru|Yanlış|Artar|Azalır|Kısmen doğru|[A-E])$/,LAST=/^(Hiçbiri|Yukarıdakilerin|None of|Cevaplanamaz|Veri yetersiz|Hepsi aynı|İkisi aynı|Fark etmez)/;
function shuffle(s,seed){
  if(!s.mcq||s.mcq.some(t=>KEEP.test(t)))return;
  let h=2166136261;for(const ch of seed)h=Math.imul(h^ch.charCodeAt(0),16777619)>>>0;
  const rnd=()=>{h=(Math.imul(h^(h>>>15),2246822519)+0x9e3779b9)>>>0;return h/4294967296};
  const free=s.mcq.map((t,i)=>i).filter(i=>!LAST.test(s.mcq[i])),last=s.mcq.map((t,i)=>i).filter(i=>LAST.test(s.mcq[i]));
  for(let i=free.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[free[i],free[j]]=[free[j],free[i]]}
  const ord=free.concat(last),w=s.wrong;
  s.a=ord.indexOf(s.a);s.mcq=ord.map(i=>s.mcq[i]);if(w){s.wrong={};ord.forEach((o,n)=>{if(w[o])s.wrong[n]=w[o]})}}
LM.level=l=>{l.steps.forEach((s,i)=>{s._i=i;shuffle(s,l.id+i)});LM.levels.push(l)};

/* ---------- storage ---------- */
let S={lv:{},theme:null};
try{const r=localStorage.getItem(KEY);if(r)S=Object.assign(S,JSON.parse(r))}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const st=id=>S.lv[id]||(S.lv[id]={pos:0,res:{},done:false,best:0});

/* ---------- helpers ---------- */
const $=(s,r=document)=>r.querySelector(s);
const el=(tag,attrs={},...kids)=>{const e=document.createElement(tag);
  for(const k in attrs){const v=attrs[k];if(v==null||v===false)continue;
    if(k==='html')e.innerHTML=v;else if(k==='class')e.className=v;
    else if(k.startsWith('on'))e.addEventListener(k.slice(2),v);
    else e.setAttribute(k,v===true?'':v)}
  kids.flat().forEach(k=>{if(k==null||k===false)return;e.append(k.nodeType?k:document.createTextNode(k))});return e};
const fmt=(n,d)=>{if(typeof n!=='number')return String(n);
  const dd=d!=null?d:(Math.abs(n)>=1000?0:Math.abs(n)>=100?1:Math.abs(n)>=1?2:3);
  return n.toLocaleString('tr-TR',{maximumFractionDigits:dd,minimumFractionDigits:0})};
LM.fmt=fmt;
/* all readings of what the user typed: "9.258", "9,258", "9258", "0,83", "5%" */
function readings(s){
  s=String(s).trim().replace(/[−–]/g,'-').replace(/(mln|mio|bin|milyon|gün|days?|[kKmM]?€|[kKmM]?\$|[%xX×\s'’_])/g,'').replace(/^\((.+)\)$/,'-$1').replace(/^\+/,'').replace(/[kM]$/,'');if(!s)return[];
  const frac=s.match(/^(-?[\d.,]+)\/([\d.,]+)$/);
  if(frac){const a=readings(frac[1]),b=readings(frac[2]);return a.length&&b.length&&b[0]?[a[0]/b[0]]:[]}
  if(!/^-?[\d.,]+$/.test(s))return[];
  const out=new Set();const add=x=>{const n=Number(x);if(isFinite(n))out.add(n)};
  const hasC=s.includes(','),hasD=s.includes('.');
  if(hasC&&hasD){const ld=Math.max(s.lastIndexOf(','),s.lastIndexOf('.'));
    add(s.slice(0,ld).replace(/[.,]/g,'')+'.'+s.slice(ld+1))}
  else if(hasC||hasD){const c=hasC?',':'.';const parts=s.split(c);
    if(parts.length===2)add(parts[0]+'.'+parts[1]);
    if(parts.slice(1).every(p=>p.length===3))add(parts.join(''))}
  else add(s);
  return[...out]}
const within=(f,r,a)=>Math.abs(r-a)<=(f.abs!=null?f.abs:Math.max(Math.abs(a)*(f.tol!=null?f.tol:0.005),1e-9))+1e-12;
function good(f,val){const rs=readings(val);if(!rs.length)return null;
  const targets=[f.a].concat(f.alt||[]);
  return rs.some(r=>targets.some(a=>within(f,r,a)||(f.cost&&within(f,-r,a))||(f.unit==='%'&&Math.abs(r)<=1.5&&Math.abs(a)>1.5&&within(f,r*100,a))))}
LM.good=good;LM.readings=readings;
/* why a wrong number is wrong: sign, unit, percent */
function nearMiss(f,val){const rs=readings(val);if(!rs.length)return'';const t=[f.a].concat(f.alt||[]),hit=k=>rs.some(r=>t.some(a=>a&&within(f,r*k,a)));
  if(hit(-1))return'Sayı doğru, <b>işaret ters</b>. Artı mı eksi mi olduğuna bak.';
  if(hit(1000)||hit(.001)||hit(1e6)||hit(1e-6))return'Rakamlar doğru, <b>birim yanlış</b>'+(f.unit?': cevap '+f.unit+' cinsinden isteniyor.':'.');
  if(hit(100)||hit(.01))return'Ondalık kaymış: <b>yüzde</b> mi, oran mı istendiğine bak.';return''}
function toast(t){let b=$('.toast');if(!b){b=el('div',{class:'toast',role:'status'});document.body.append(b)}
  b.textContent=t;b.classList.add('show');clearTimeout(b._t);b._t=setTimeout(()=>b.classList.remove('show'),1500)}
const starN=(xp,max)=>{const r=max?xp/max:1;return r>=.85?3:r>=.6?2:1};
const starS=n=>'★'.repeat(n)+'☆'.repeat(3-n);
const maxXP=l=>l.steps.filter(s=>!s.info&&!s.write).length*10;
const earned=id=>Object.values(st(id).res).reduce((a,r)=>a+(r.xp||0),0);
const total=()=>LM.levels.reduce((a,l)=>a+Math.max(st(l.id).best||0,earned(l.id)),0);

/* ---------- abbreviations: opened where they first appear in a level ---------- */
LM.gloss={};
function openAbbr(l){if(l._ab)return;l._ab=true;const seen=new Set();
  const run=h=>typeof h!=='string'?h:h.split(/(<[^>]+>)/).map(p=>p[0]==='<'?p:p.replace(/[A-Za-z&]+(?:\/[A-Za-z&]+)*/g,w=>{
    const fresh=w.split('/').concat(w).filter((x,i,a)=>a.indexOf(x)===i&&Object.hasOwn(LM.gloss,x)&&!seen.has(x));if(!fresh.length)return w;
    fresh.forEach(x=>seen.add(x));return w+' <span class="ab">('+(fresh.length===1&&fresh[0]===w?LM.gloss[w]:fresh.map(x=>x+': '+LM.gloss[x]).join('; '))+')</span>'})).join('');
  l.story=run(l.story);if(l.data)l.data=l.data.map(r=>r.map(run));l.extra=run(l.extra);
  l.steps.forEach(s=>{if(s.info)s.info=run(s.info);if(s.q)s.q=run(s.q)});
  const all=JSON.stringify([l.story,l.data,l.steps]).replace(/<[^>]+>/g,' ');
  l.abbr=Object.keys(LM.gloss).filter(k=>new RegExp('(^|[^A-Za-z&])'+k.replace(/[/&]/g,'.')+'($|[^A-Za-z&])').test(all))}

/* ---------- theme ---------- */
function applyTheme(){if(S.theme)document.documentElement.dataset.theme=S.theme;else delete document.documentElement.dataset.theme}
applyTheme();
const isDark=()=>S.theme?S.theme==='dark':matchMedia('(prefers-color-scheme: dark)').matches;
const themeBtn=()=>el('button',{class:'iconbtn',type:'button','aria-label':'Açık / koyu tema',onclick:e=>{S.theme=isDark()?'light':'dark';save();applyTheme();e.target.textContent=isDark()?'☀ Açık':'☾ Koyu'}},isDark()?'☀ Açık':'☾ Koyu');

const badge=(l,long)=>l.official==='lesson'?el('span',{class:'badge un'},'Konu anlatımı'):l.official===false?el('span',{class:'badge un'},long?'Resmi cevabı yok, varsayımlar içinde':'Resmi cevabı yok'):el('span',{class:'badge off'},long?'Resmi çözümle karşılaştırıldı':'Resmi çözüm');
/* ---------- hub ---------- */
function hub(){
  const app=$('#app');app.innerHTML='';document.title='AFC Exam Quest';
  const done=LM.levels.filter(l=>st(l.id).done).length;
  const stars=LM.levels.reduce((a,l)=>a+(st(l.id).done?starN(st(l.id).best,maxXP(l)):0),0);
  const exam=new Date(2027,0,16),now=new Date();now.setHours(0,0,0,0);
  const days=Math.round((exam-now)/864e5);
  const next=LM.levels.find(l=>{const s=st(l.id);return !s.done&&(s.pos>0||Object.keys(s.res).length)})||LM.levels.find(l=>!st(l.id).done);
  app.append(
    el('header',{class:'top'},
      el('div',{},el('div',{class:'eyebrow'},'Accounting, Finance & Control · PoliMi'),el('h1',{},'AFC Exam Quest')),
      el('div',{class:'tools'},themeBtn())),
    el('p',{class:'intro'},'Dersteki egzersizler ve çıkmış sınavlar, tek tek ve adım adım. Her adımda bir ara sonucu sen hesaplarsın; takılırsan ipucu alır, sonra neden öyle olduğunu ve en sık yapılan hatayı okursun. Her dünya “Sıfırdan” seviyesiyle başlar. “Resmi çözüm” etiketli bölümler dersin çözümüyle karşılaştırıldı; “Resmi cevabı yok” etiketliler ayrıca çözüldü, varsayımlar içinde yazıyor. Sayıları 1.234,5 ya da 1,234.5 diye yazabilirsin. Açıklamalardaki (A)–(D) harfleri resmi sınav kâğıdının şıklarıdır; burada şıkların sırası karıştırıldı.'),
    el('div',{class:'stats'},
      el('div',{class:'stat'},el('b',{},String(total())),'XP'),
      el('div',{class:'stat'},el('b',{},done+' / '+LM.levels.length),'seviye bitti'),
      el('div',{class:'stat'},el('b',{},String(stars)),'yıldız'),
      days>=0?el('div',{class:'stat'},el('b',{},String(days)),days===0?'sınav bugün':'gün kaldı (16 Ocak)'):null),
    next?el('div',{class:'row',style:'margin-bottom:22px'},el('a',{class:'btn',href:'#/'+next.id,style:'text-decoration:none'},(Object.keys(st(next.id).res).length?'Kaldığın yerden devam: ':'Sıradaki seviye: ')+next.title)):null,
    el('div',{class:'worlds'},LM.worlds.map(w=>{
      const ls=LM.levels.filter(l=>l.world===w.id);if(!ls.length)return null;
      const d=ls.filter(l=>st(l.id).done).length;
      return el('section',{class:'world',style:'--wc:var('+w.color+')'},
        el('div',{class:'world-head'},el('div',{},el('h2',{},w.title),el('p',{class:'muted small'},w.sub||'')),
          el('div',{class:'row',style:'min-width:200px;flex:0 1 260px'},el('div',{class:'bar'},el('i',{style:'width:'+Math.round(100*d/ls.length)+'%'})),el('span',{class:'mono small'},d+'/'+ls.length))),
        el('div',{class:'lvls'},ls.map(l=>{const s=st(l.id);
          return el('a',{class:'lvl'+(s.done?' done':''),href:'#/'+l.id},
            el('span',{class:'t'},l.title),
            el('span',{class:'m'},el('span',{},l.src||''),s.done?el('span',{class:'stars','aria-label':'yıldız'},starS(starN(s.best,maxXP(l)))):Object.keys(s.res).length?el('span',{},'%'+Math.round(100*Object.keys(s.res).length/l.steps.length)):null),
            el('span',{},badge(l)))})))})),
    el('footer',{},'İlerlemen sadece bu tarayıcıda saklanır. ',el('button',{class:'iconbtn',type:'button',onclick:()=>{if(confirm('Bütün ilerleme silinsin mi?')){S.lv={};save();hub()}}},'İlerlemeyi sıfırla')));
}

/* ---------- level ---------- */
function level(id){
  const l=LM.levels.find(x=>x.id===id);if(!l){location.hash='';return}
  const w=LM.worlds.find(x=>x.id===l.world)||{};const s=st(id);openAbbr(l);
  if(s.done&&s.pos>=l.steps.length&&!s.review){s.review=true}
  const app=$('#app');app.innerHTML='';document.title=l.title+' · AFC Exam Quest';
  app.style.setProperty('--wc','var('+(w.color||'--accent')+')');
  app.append(
    el('header',{class:'top'},
      el('div',{},el('div',{class:'crumbs'},el('a',{href:'#',class:'small'},'← Tüm seviyeler'),el('span',{class:'eyebrow'},w.title||'')),
        el('h1',{style:'font-size:clamp(1.5rem,4vw,2.2rem);margin-top:6px'},l.title)),
      el('div',{class:'tools'},el('span',{class:'pill'},el('span',{id:'xp'},earned(id)),' / '+maxXP(l)+' XP'),themeBtn())),
    el('div',{class:'row',style:'margin-bottom:12px'},
      badge(l,1),
      l.src?el('span',{class:'small muted'},'Kaynak: '+l.src):null,
      Object.keys(s.res).length?el('button',{class:'iconbtn',type:'button',onclick:()=>{const b=s.best;S.lv[id]={pos:0,res:{},done:s.done,best:b};save();level(id)}},'↻ Baştan oyna'):null));
  if(l.story||l.data)app.append(el('details',{class:'data',open:true},el('summary',{},'Problem ve veriler'),
    el('div',{class:'inner'},l.story?el('div',{class:'story',html:l.story}):null,
      l.data?el('table',{class:'kv'},el('tbody',{},l.data.map(r=>el('tr',{},r.map(c=>el('td',{html:c}))))) ):null,
      l.extra?el('div',{class:'extra',html:l.extra}):null,
      l.abbr.length?el('details',{class:'abbr'},el('summary',{},'Bu seviyedeki kısaltmalar ('+l.abbr.length+')'),el('ul',{},l.abbr.map(k=>el('li',{},el('b',{},k),' '+LM.gloss[k])))):null)));
  const prog=el('div',{class:'prog','aria-hidden':'true'});app.append(prog);
  const steps=el('div',{class:'steps'});app.append(steps);
  const drawProg=()=>{prog.innerHTML='';l.steps.forEach((x,i)=>{const r=s.res[i];prog.append(el('i',{class:r?(r.rev?'rev':'ok'):i===s.pos?'cur':''}))})};
  const upd=()=>{$('#xp').textContent=earned(id);drawProg();save()};
  const finish=()=>{s.done=true;s.pos=l.steps.length;s.best=Math.max(s.best||0,earned(id));upd();renderDone()};
  function renderDone(){
    const idx=LM.levels.indexOf(l),nx=LM.levels.slice(idx+1).concat(LM.levels.slice(0,idx)).find(x=>!st(x.id).done);
    const n=starN(earned(id),maxXP(l));
    const c=el('div',{class:'card done-card'},el('div',{class:'stars','aria-label':n+' yıldız'},starS(n)),
      el('div',{class:'big'},earned(id)+' / '+maxXP(l)+' XP'),
      el('p',{class:'muted',style:'margin:6px 0 14px'},n===3?'Tertemiz çözdün.':n===2?'İyi. Kırmızı ve sarı adımları bir daha çöz.':'Bu seviyeyi bir kez daha oyna; özellikle ipucu aldığın adımlar.'),
      l.outro?el('div',{class:'why',style:'text-align:left;margin-bottom:14px',html:l.outro}):null,
      el('div',{class:'row',style:'justify-content:center'},nx?el('a',{class:'btn',style:'text-decoration:none',href:'#/'+nx.id},'Sıradaki: '+nx.title):null,el('a',{class:'btn ghost',style:'text-decoration:none',href:'#'},'Tüm seviyeler')));
    steps.append(c);return c}
  function stepCard(i){
    const x=l.steps[i],r=s.res[i];
    const c=el('section',{class:'step '+(r?'solved':'active')});
    c.append(el('div',{class:'sh'},el('span',{class:'sec'},x.sec||''),el('span',{class:'sn'},(i+1)+' / '+l.steps.length)));
    if(x.fig)c.append(el('div',{class:'fig',html:x.fig}));
    c.append(el('div',{class:'q',html:x.info||x.q}));if(x.cap&&!r)c.append(el('p',{class:'small muted cap'},x.cap));
    const calc=(x.calc||'').split('<br>').filter(t=>{const p=t.split('=');return !(p.length===2&&p[0].trim()===p[1].trim())}).join('<br>');
    const whyBox=()=>{const d=el('div',{class:'why',html:(calc?'<div class="fblock">'+calc+'</div>':'')+(x.why?(calc?'<b>Neden böyle?</b> ':'')+x.why:'')});if(x.trap)d.append(el('div',{class:'trap',html:x.trap}));return d};
    const goNext=(auto)=>{s.pos=i+1;upd();if(s.pos>=l.steps.length){if(!s.done||!$('.done-card'))finish();return}
      const nc=stepCard(s.pos);steps.append(nc);if(!auto)nc.scrollIntoView({behavior:'smooth',block:'center'});const f=nc.querySelector('input,.opt');if(f)f.focus({preventScroll:true})};
    if(x.info){
      if(!r){const b=el('button',{class:'btn small',type:'button',onclick:()=>{s.res[i]={xp:0,info:1};b.remove();c.className='step solved';goNext()}},'Devam');c.append(b)}
      return c}
    if(x.write){
      const ta=el('textarea',{rows:'6','aria-label':'Cevabın',placeholder:'Cevabını İngilizce yaz (sınavdaki gibi, 5–8 cümle)…'});ta.value=(s.txt&&s.txt[i])||'';
      ta.addEventListener('input',()=>{(s.txt=s.txt||{})[i]=ta.value;save();b.disabled=ta.value.trim().length<40&&!r;b.textContent=b.disabled?'Önce birkaç cümle yaz':'Örnek cevabı aç'});
      const show=()=>c.append(el('div',{class:'why'},el('b',{},'Sample answer'),el('div',{html:x.write})));
      const b=el('button',{class:'btn small',type:'button',disabled:ta.value.trim().length<40,onclick:()=>{s.res[i]={xp:0,info:1};act.remove();c.className='step solved';show();goNext(true)}},ta.value.trim().length<40?'Önce birkaç cümle yaz':'Örnek cevabı aç');
      const act=el('div',{class:'actions'},b,el('button',{class:'iconbtn',type:'button',onclick:()=>{b.disabled=false;b.click()}},'Yazmadan aç'));
      c.append(ta);if(r)show();else c.append(act);return c}
    let tries=0,hinted=false,fs=[];
    const settle=(xp,rev)=>{s.res[i]={xp,rev:rev?1:0};c.className='step solved';upd();if(xp)toast('+'+xp+' XP')};
    const hintBox=el('div',{});
    const fb=el('div',{class:'fb',role:'status'});
    if(x.mcq){
      const box=el('div',{class:'opts'});
      x.mcq.forEach((t,k)=>{const b=el('button',{class:'opt',type:'button',html:t});
        b.onclick=()=>{if(s.res[i])return;
          if(k===x.a){b.classList.add('ok');box.querySelectorAll('.opt').forEach(o=>o.disabled=true);
            settle(tries===0?(hinted?6:10):tries===1?4:2);hintBox.innerHTML='';fb.textContent='';c.append(whyBox());act.remove();goNext()}
          else{tries++;b.classList.add('no');b.disabled=true;fb.className='fb no';fb.innerHTML=(x.wrong&&x.wrong[k])||'Bu değil. Bir daha düşün.'}};
        if(r){b.disabled=true;if(k===x.a)b.classList.add('ok')}
        box.append(b)});
      c.append(box)
    }else{
      fs=x.table?x.table.rows.flatMap(rw=>rw.filter(v=>v&&typeof v==='object')):x.fields||[{label:x.label||'',a:x.a,tol:x.tol,abs:x.abs,alt:x.alt,unit:x.unit,d:x.d,cost:x.cost}];
      const inputs=[];
      const mkInp=(f,k,lab)=>{const inp=el('input',{type:'text',inputmode:'text',autocomplete:'off',spellcheck:'false','aria-label':lab||'cevap'});
        if(r){inp.value=fmt(f.a,f.d);inp.disabled=true;inp.classList.add('ok')}inp.addEventListener('keydown',e=>{if(e.key==='Enter')check()});inputs.push(inp);return inp};
      const wrapF=x.table?el('div',{class:'stmt-wrap'},el('table',{class:'stmt'},x.table.head?el('thead',{},el('tr',{},x.table.head.map(h=>el('th',{html:h})))):null,
        el('tbody',{},x.table.rows.map(rw=>{const lab=String(rw[0]).replace(/<[^>]+>/g,''),tot=/^(<b>|=)/.test(rw[0]);return el('tr',{class:tot?'tot':''},rw.map((v,ci)=>v&&typeof v==='object'?el('td',{class:'num'},mkInp(v,0,lab+(x.table.head&&rw.length>2?' '+x.table.head[ci].replace(/<[^>]+>/g,''):''))):el('td',{class:ci?'num':'',html:ci&&typeof v==='number'?fmt(v):v==null?'':v})))}))))
      :el('div',{class:'fields'},fs.map((f,k)=>{
        const inp=el('input',{type:'text',inputmode:'text',autocomplete:'off',spellcheck:'false','aria-label':(f.label||'cevap')+(f.unit?' ('+f.unit+')':'')});
        if(r){inp.value=fmt(f.a,f.d);inp.disabled=true;inp.classList.add('ok')}
        inp.addEventListener('keydown',e=>{if(e.key==='Enter')check()});inputs.push(inp);
        return el('div',{class:'field'},f.label?el('label',{html:f.label}):null,el('div',{class:'inp'},inp,f.unit?el('span',{class:'u',html:f.unit}):null))}));
      c.append(wrapF);
      var check=()=>{if(s.res[i])return;let ok=true,blank=false;
        fs.forEach((f,k)=>{const g=good(f,inputs[k].value);if(g===null){blank=true;ok=false}inputs[k].className=g?'ok':g===false?'no':'';if(!g)ok=false});
        if(ok){inputs.forEach(n=>n.disabled=true);settle(tries===0?(hinted?6:10):tries===1?(hinted?3:4):2);fb.textContent='';hintBox.innerHTML='';act.remove();c.append(whyBox());goNext()}
        else if(blank){fb.className='fb no';fb.textContent='Bütün boşluklara bir sayı yaz (ör. 9258, 9.258 ya da 0,83).'}
        else{tries++;fb.className='fb no';{const k=fs.findIndex((f,k)=>good(f,inputs[k].value)===false),nm=k<0?'':nearMiss(fs[k],inputs[k].value);fb.innerHTML=nm||(tries>=2&&x.hint?'Olmadı. İpucuna bak ya da cevabı göster.':'Olmadı. Hangi veriyi kullandığını ve birimi kontrol et.')}if(tries>=2&&x.hint&&!hinted)showHint()}};
    }
    function showHint(){if(hinted)return;hinted=true;hintBox.innerHTML='';hintBox.append(el('div',{class:'hint',html:'<b>İpucu.</b> '+x.hint}))}
    const act=el('div',{class:'actions'},
      x.mcq?null:el('button',{class:'btn small',type:'button',onclick:()=>check()},'Kontrol et'),
      x.hint?el('button',{class:'iconbtn',type:'button',onclick:showHint},'💡 İpucu (−4 XP)'):null,
      el('button',{class:'iconbtn',type:'button',onclick:()=>{if(s.res[i])return;settle(0,true);
        if(x.mcq)c.querySelectorAll('.opt').forEach((o,k)=>{o.disabled=true;if(k===x.a)o.classList.add('ok')});
        else{c.querySelectorAll('.field input,.stmt input').forEach((n,k)=>{n.value=fmt(fs[k].a,fs[k].d);n.disabled=true;n.className='ok'})}
        fb.textContent='';hintBox.innerHTML='';act.remove();c.append(whyBox());goNext()}},'Cevabı göster'));
    if(!r)c.append(act);else c.append(whyBox());
    c.append(fb,hintBox);
    return c}
  const upto=Math.min(s.pos,l.steps.length-1);
  for(let i=0;i<=upto;i++){if(i<s.pos&&!s.res[i])s.res[i]={xp:0};steps.append(stepCard(i))}
  if(s.pos>=l.steps.length)renderDone();
  upd();const act0=s.pos>0&&s.pos<l.steps.length&&steps.lastElementChild;if(act0)act0.scrollIntoView({block:'center'});else window.scrollTo(0,0);
}
function route(){const h=location.hash.replace(/^#\/?/,'');h?level(decodeURIComponent(h)):hub()}
window.addEventListener('hashchange',route);
window.addEventListener('DOMContentLoaded',route);
})();
