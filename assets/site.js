/* Voxelbrief site. Visits are counted by GoatCounter and Google Analytics. A YouTube video loads only after a press on it. */
{
const V={site:'getvoxelbrief.com',count:'https://abacus.jasoncameron.dev',space:'voxelbrief-site',send:'',mike:'https://ask-mike.voxelbrief.workers.dev'}; /* send = address of our private question list; empty = not connected yet */
const d=document,$=s=>d.querySelector(s),$$=s=>[...d.querySelectorAll(s)],el=(t,c,x)=>{const e=d.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e};
const keep=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch{return null}};
const hit=k=>location.hostname==V.site&&fetch(`${V.count}/hit/${V.space}/${k}`,{credentials:'omit',referrerPolicy:'no-referrer'}).catch(()=>{});
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const link=(t,x)=>{const a=el('a','',x);a.href=t;if(/^https/.test(t)&&!t.includes(V.site)){a.target='_blank';a.rel='noopener'}return a};
/* menu */
const mb=$('.mb'),mn=$('.menu');if(mb)mb.onclick=()=>mb.setAttribute('aria-expanded',mn.classList.toggle('on'));
$$('.menu a').forEach(a=>a.addEventListener('click',()=>mn.classList.remove('on')));
const dd=$('.dd');if(dd){d.addEventListener('click',e=>{if(!dd.contains(e.target))dd.open=false});d.addEventListener('keydown',e=>{if(e.key=='Escape'&&dd.open){dd.open=false;dd.firstElementChild.focus()}})}
/* console filter on the gear and videos pages */
$$('.flt').forEach(f=>{const B=[...f.children];B.forEach(b=>b.onclick=()=>{const k=b.dataset.k;B.forEach(x=>x.setAttribute('aria-pressed',x==b));$$(f.dataset.f).forEach(c=>c.hidden=!!k&&!c.dataset.c.split(' ').includes(k));$$('.free').forEach(g=>{g.previousElementSibling.hidden=g.hidden=[...g.children].every(c=>c.hidden)})})});
/* a console page: remember which one, on this device only */
const CH=$('.ch');if(CH)keep('myc',(CH.className.match(/k-(\w+)/)||[])[1]||'');
/* deals: hide what has ended, count the days */
const DLS=$$('.dl');if(DLS.length){let on=0;DLS.forEach(x=>{const m=new Date(x.dataset.end)-Date.now();if(m<0){x.hidden=true;return}on++;const n=Math.ceil(m/864e5),s=x.querySelector('[data-left]');if(n<=14)s.textContent=n<2?' Last day.':` ${n} days left.`});$('#nd').hidden=!!on}
/* sliding banner */
const T=$('#track');if(T){
 const S=[...T.children],D=$$('.ctl .d'),pz=$('.pz');let n=0,run=!still,tm;
 const to=i=>{n=(i+S.length)%S.length;T.scrollTo({left:n*T.clientWidth,behavior:still?'auto':'smooth'})};
 const tick=()=>{clearInterval(tm);if(run)tm=setInterval(()=>d.hidden||to(n+1),7000);pz.setAttribute('aria-label',run?'Pause the banner':'Play the banner');pz.innerHTML=run?'<svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14"/></svg>':'<svg viewBox="0 0 24 24"><path d="M8 5l11 7-11 7z"/></svg>'};
 const stop=()=>{run=false;tick()};
 T.addEventListener('scroll',()=>{const i=Math.round(T.scrollLeft/T.clientWidth);n=i;D.forEach((b,j)=>b.setAttribute('aria-current',j==i))},{passive:true});
 T.addEventListener('pointerdown',stop);T.addEventListener('focusin',stop);
 D.forEach((b,i)=>b.onclick=()=>{stop();to(i)});$$('.ctl .ar').forEach((b,i)=>b.onclick=()=>{stop();to(n+(i?1:-1))});
 pz.onclick=()=>{run=!run;tick()};tick();
}
/* matching: how many typed words begin a known word */
const words=s=>s.toLowerCase().replace(/[^a-z0-9 ]/g,' ').split(/\s+/).filter(w=>w.length>2&&!/^(the|and|how|why|what|when|does|with|this|that|you|your|can|for|are|mine|its|has|ps5|ps4|xbox|slim|pro|have|not|will|from|there)$/.test(w));
const score=(q,t)=>{const T=words(t);return words(q).reduce((a,w)=>a+(T.some(x=>x.startsWith(w.slice(0,5))||w.startsWith(x)&&x.length>3)?1:0),0)};
const named=q=>{q=' '+q.toLowerCase()+' ';return /xbox|series [xs]/.test(q)?'xbox':/ps ?4/.test(q)?'ps4':/controller|dualsense|joystick| pad /.test(q)?'pad':/\bslim\b/.test(q)?'slim':/\bpro\b/.test(q)?'pro':/ps ?5/.test(q)?'ps5':''};
const DATA=window.VB||{fix:[],ask:[]};
/* problem finder */
const R=$('#res');if(R){let c='';const B=$$('#fc button'),I=$('#fq');
 const draw=()=>{const q=I.value.trim();let L=DATA.fix.filter(f=>!c||f.c.includes(c));
  if(q)L=L.map(f=>[score(q,f.t+' '+f.k),f]).filter(x=>x[0]).sort((a,b)=>b[0]-a[0]).map(x=>x[1]);
  R.textContent='';L.slice(0,c||q?6:3).forEach(f=>{const l=el('li'),a=link(f.u,''),i=el('img'),s=el('span','',f.t),m=el('small','',f.kind+(f.v?', '+f.v:''));i.src=DATA.img+f.i+'.jpg';i.alt='';s.append(m);a.append(i,s);l.append(a);R.append(l)});
  $('#fn').hidden=!!L.length};
 B.forEach(b=>b.onclick=()=>{c=c==b.dataset.k?'':b.dataset.k;keep('myc',c);B.forEach(x=>x.setAttribute('aria-pressed',x.dataset.k==c));draw()});
 const k0=keep('myc');if(k0&&B.some(b=>b.dataset.k==k0)){c=k0;B.forEach(x=>x.setAttribute('aria-pressed',x.dataset.k==c));draw()}
 I.oninput=draw;$('#ff').onsubmit=e=>{e.preventDefault();draw()};
}
/* ask Mike: our checked answers first; anything else goes to a web search (A.I., 18+, answer with sources) */
const Q=$('#qs');if(Q){let c='ps5',more=false;const B=$$('#ac button'),L=$('#log');
 const mike=(...k)=>{const r=el('div','mk'),i=el('img'),b=el('div','bub');i.src=DATA.img+'mike_face.jpg';i.alt='Mike';b.append(...k);const w=el('div');w.append(b);r.append(i,w);L.append(r);return[b,w]};
 const say=(q,a,near)=>{L.textContent='';L.append(el('div','me',q));
  if(!a){const F=$('.send'),b=F?el('button','','Send it to Mike'):link($('.nof a').href,'Ask under our video');if(F)b.onclick=()=>{F.open=true;$('#sq').value=q.slice(0,200);$('#sq').focus()};const t=el('span','',"I only answer console questions I have checked, and this one isn't on my list yet. ");const z=el('div','ln');z.append(b);mike(t,z);return}
  const z=el('div','ln');z.hidden=!a.l.length;a.l.forEach(([x,u])=>z.append(u?link(u,x):el('span','',x)));const[,w]=mike(...(near?[el('b','','Closest question: '+near),el('br')]:[]),el('span','',a.a),z,(()=>{const m=el('small','','Checked with: ');m.append(a.su?link(a.su,a.s):a.s);return m})());
  did(w,q)};
 const did=(w,q)=>{const v=el('div','did');v.append(el('span','','Did it work?'));['Yes','No'].forEach(k=>{const b=el('button','',k);b.onclick=()=>{v.querySelectorAll('button').forEach(x=>x.disabled=true);b.setAttribute('aria-pressed','true');hit('ask-'+k.toLowerCase());if(k=='No'&&q&&V.mike)fetch(V.mike+'/log',{method:'POST',credentials:'omit',headers:{'content-type':'application/json'},body:JSON.stringify({q,c,kind:'no'})}).catch(()=>{});v.append(el('span','',k=='Yes'?'Good to hear.':$('.send')?'Sorry. Send it to me below.':'Sorry. Ask us under the video, link below.'));if(k=='No'&&$('.send'))$('.send').open=true};v.append(b)});w.append(v)};
 const draw=()=>{const A=DATA.ask.filter(a=>a.c.includes(c));Q.textContent='';A.slice(0,more?99:5).forEach(a=>{const b=el('button','',a.q);b.onclick=()=>say(a.q,a);Q.append(b)});
  if(A.length>5&&!more){const b=el('button','','More questions');b.onclick=()=>{more=true;draw()};Q.append(b)}B.forEach(b=>b.setAttribute('aria-pressed',b.dataset.k==c))};
 B.forEach(b=>b.onclick=()=>{c=b.dataset.k;more=false;draw()});draw();
 $('#af').onsubmit=e=>{e.preventDefault();const q=$('#aq').value.trim();if(!q)return;const k=named(q);if(k&&k!=c){c=k;more=false;draw()}
  const A=DATA.ask.filter(a=>a.c.includes(c)).map(a=>[score(q,a.q+' '+a.k),a]).sort((x,y)=>y[0]-x[0]);const Z=DATA.ask.map(a=>[score(q,a.q+' '+a.k),a]).sort((x,y)=>y[0]-x[0]);const T=A[0]&&A[0][0]?A[0][1]:Z[0][0]?Z[0][1]:null,sc=A[0]&&A[0][0]?A[0][0]:Z[0]?Z[0][0]:0;$('#aq').value='';
  if(T&&(!V.mike||sc>=2&&sc>=0.6*words(q).length)){say(q,T,T.q);if(V.mike)fetch(V.mike+'/log',{method:'POST',credentials:'omit',headers:{'content-type':'application/json'},body:JSON.stringify({q,c})}).catch(()=>{});return}
  askLive(q,T&&sc>=2&&sc>=0.4*words(q).length?T:null)};
 /* live answer: web search + A.I. writer on our server; only the question leaves the page */
 const clean=t=>t.replace(/\s*\[(?:V|[\d,\s]+)\]/g,'').replace(/\s*,+\s*(?=[.,;:!?]|$)/g,'').trim();
 const vote=q=>{const w=el('div','vt'),CS=['PS5','PS5 Slim','PS5 Pro','PS4','Xbox Series','Xbox One','Other'],pick={ps5:'PS5',slim:'PS5 Slim',pro:'PS5 Pro',ps4:'PS4',xbox:'Xbox Series'};let cs=pick[c]||'',want='video';
  w.append(el('b','','Want a video or guide on this? Tell us below. The most asked problems become our next videos.'));
  const row=(opts,cur,set)=>{const z=el('div','ln');opts.forEach(([v,t])=>{const b=el('button','',t);b.type='button';b.setAttribute('aria-pressed',v==cur);b.onclick=()=>{set(v);z.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x==b))};z.append(b)});return z};
  const p=el('input');p.value=q.slice(0,200);p.maxLength=200;p.setAttribute('aria-label','Your problem in one line');
  const s=el('button','sendrq','Send');s.type='button';const m=el('small','','Only the console, the problem and your choice are saved. No name, no email.');
  s.onclick=()=>{const x=p.value.trim();if(x.length<4){p.focus();return}const k='vb-r-'+(cs||'x')+x.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim().slice(0,60);if(keep(k)!='y'){keep(k,'y');fetch(V.mike+'/vote',{method:'POST',credentials:'omit',headers:{'content-type':'application/json'},body:JSON.stringify({q:x,c,console:cs||'Other',want})}).catch(()=>{})}w.textContent='';w.append(el('b','','Thanks! It is on our list. The most asked problems become our next videos.'))};
  w.append(el('small','','Which console?'),row(CS.map(x=>[x,x]),cs,v=>cs=v),el('small','','The problem, in one line'),p,el('small','','Video or guide?'),row([['video','Video'],['guide','Guide']],want,v=>want=v),s,m);L.append(w)};
 const askLive=(q,T)=>{L.textContent='';L.append(el('div','me',q));
  if(keep('vb-18')!='y'){const t=el('span','',"That one isn't in my checked list, so I would search the web with A.I. This part is for ages 18 and up. "),z=el('div','ln'),y=el('button','',"I'm 18 or older"),n=el('button','','No, skip it');y.onclick=()=>{keep('vb-18','y');askLive(q,T)};n.onclick=()=>say(q,T,T&&T.q);z.append(y,n);mike(t,z);return}
  const[b0]=mike(el('span','','Searching Sony, Xbox and other guides for you…'));
  fetch(V.mike+'/ask',{method:'POST',credentials:'omit',headers:{'content-type':'application/json'},body:JSON.stringify({q,c,adult:true})}).then(r=>r.json()).then(d=>{L.lastChild.remove();
   if(d.mode=='ai'){const src=el('small','','Sources: ');(d.src||[]).forEach((x,i)=>{if(i)src.append(', ');src.append(link(x.u,x.t))});if(/\[V\]/.test(d.text)){if((d.src||[]).length)src.append(', ');src.append('Voxelbrief checked')}
    const f=DATA.fix.map(x=>[score(q,x.t+' '+x.k),x]).sort((a,b)=>b[0]-a[0])[0],z=el('div','ln');if(f&&f[0]>=2)z.append(link(f[1].u,'Ours: '+f[1].t));z.hidden=!z.children.length;
    const[,w]=mike(el('b','','A.I. answer from a web search. Check the source before you act.'),el('br'),el('span','',clean(d.text)),z,src);did(w,q);if(z.hidden)vote(q);return}
   const m={off:'I only help with consoles, controllers and gaming gear.',unsafe:"I can't help with that one. For official help, see PlayStation Support or Xbox Support.",limit:"You've used today's free questions. Ask more tomorrow.",full:"Mike's free web searches are used up for today. Ask more tomorrow.",eu:"Web answers aren't available where you are yet.",nosrc:"I couldn't find a sure answer, and I won't guess.",vague:"Tell me what it's doing, in a few words, and I'll look it up.",request:"Good idea! Add it to our list below."}[d.mode]||'I am busy right now. Try again in a minute.';
   say(q,null);const lt=d.mode=='limit'||d.mode=='full';L.querySelector('.mk span').textContent=lt?(T?'Closest checked answer: '+T.q+'. ':'')+m:m+(T?' Closest checked answer: '+T.q+'. ':' ');if(!/^(off|unsafe|vague)$/.test(d.mode))vote(q)}).catch(()=>{say(q,null);vote(q)})};
 /* send to Mike: spam filters before anything leaves the page */
 const t0=Date.now();if($('#sf'))$('#sf').onsubmit=e=>{e.preventDefault();const x=$('#sq').value.trim(),m=$('#sm'),day=new Date().toLocaleDateString('en-CA'),n=(keep('vb-sent')||'').split('|');const used=n[0]==day?+n[1]:0;
  const bad=x.length<15?'Tell me a little more, at least 15 letters.':x.length>200?'Please keep it under 200 letters.':/https?:|www\.|\.(com|net|ru|io)\b|@/i.test(x)?'No links or addresses, please.':/\b(f+u+c+k\w*|sh[i1]t\w*|b[i1]tch\w*|n[i1]gg\w*|porn\w*|casino|crypto|viagra)\b/i.test(x)?'Please keep it clean.':/(.)\1{5}/.test(x)?'That looks like a typo.':used>2?'Three a day is the limit. Come back tomorrow.':'';
  if(bad){m.textContent=bad;return}if($('#sh').value||Date.now()-t0<4000){m.textContent='Thank you.';return}
  if(!V.send){m.textContent='Draft page: the list is not connected yet, so nothing was sent.';return}
  fetch(V.send,{method:'POST',mode:'no-cors',credentials:'omit',body:new URLSearchParams({kind:$('#sk').value,text:x})}).then(()=>{keep('vb-sent',day+'|'+(used+1));m.textContent='On the list. The most asked ones get made first.';e.target.reset()}).catch(()=>m.textContent='That did not go through. Please try again.')};
}
/* vote */
const O=$$('.opt button');if(O.length){const K='vb-vote-1',show=v=>O.forEach(b=>{b.disabled=!!v;b.setAttribute('aria-pressed',b.dataset.k==v)});
 O.forEach(b=>b.onclick=()=>{keep(K,b.dataset.k);show(b.dataset.k);hit('vote1-'+b.dataset.k);$('#vt').hidden=false});show(keep(K))}
/* guide: ticks, worked or not, share, print */
$$('[data-print]').forEach(b=>b.onclick=()=>print());
$$('[data-share]').forEach(b=>b.onclick=async()=>{const u=location.href;try{await navigator.clipboard.writeText(u);b.textContent='Link copied'}catch{b.textContent=u}});
$$('[data-work]').forEach(b=>b.onclick=()=>{const p=b.closest('.end');p.querySelectorAll('[data-work]').forEach(x=>x.disabled=true);hit(b.dataset.work);p.querySelector('.after').textContent=b.dataset.say});
/* videos: the player comes in only when you press */
const tell=(p,t)=>{try{window.goatcounter?.count?.({path:p,title:t,event:true})}catch{}};
const play=a=>{tell('play-'+a.dataset.v,a.querySelector('b').textContent);const i=el('iframe');i.src=`https://www.youtube-nocookie.com/embed/${a.dataset.v}?autoplay=1&playsinline=1&rel=0`;i.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';i.allowFullscreen=true;i.referrerPolicy='strict-origin-when-cross-origin';i.title=a.querySelector('b').textContent;a.querySelector('.im').replaceWith(i);a.classList.add('on');a.removeAttribute('href')};
const film=k=>{const v=DATA.vid[k],a=link('https://www.youtube.com/watch?v='+k,''),m=el('span','im'),i=el('img');a.className='yt'+(v.s?' up':'');a.dataset.v=k;i.src=DATA.img+v.i+'.jpg';i.alt='Video: '+v.t;i.loading='lazy';m.append(i,el('span','play'));a.append(m,el('b','',v.t),el('small','','Plays here, from YouTube'));return a};
$$('.yt[data-late]').forEach(a=>{if(Date.now()>Date.parse(a.dataset.from)){a.replaceWith(film(a.dataset.late));$$('[data-before]').forEach(x=>x.remove())}});
d.addEventListener('click',e=>{const a=e.target.closest('.yt');if(a&&!a.classList.contains('on')&&!e.ctrlKey&&!e.metaKey){e.preventDefault();play(a)}});
/* care kit: one press per device, counted */
$$('[data-want]').forEach(b=>{const m=b.parentNode.querySelector('.after'),done=()=>{b.disabled=true;m.textContent=b.dataset.want},ev=b.dataset.ev||'kit-want',kk=b.dataset.ev?'vb-'+ev:'vb-kit';if(keep(kk))done();b.addEventListener('click',()=>{tell(ev,ev=='kit-want'?'Full kit, coming soon':'Cleaning set wanted');keep(kk,'1');done()})});
/* free quick check by mail: sent to Kit, the answer shows on our page; if that fails, the plain form opens Kit's page */
const QF=$('.qf');if(QF)QF.addEventListener('submit',async e=>{e.preventDefault();const m=QF.querySelector('.after'),b=QF.querySelector('button');b.disabled=true;m.textContent='Sending...';
 try{const r=await fetch(QF.action,{method:'POST',headers:{Accept:'application/json'},body:new FormData(QF),credentials:'omit'}),j=await r.json();
  if(j.status=='success'){tell('quick-check-send','Quick check asked for');m.textContent='Almost there. Open the mail from Voxelbrief and press “Confirm and get my PDF”. Nothing in your inbox? In Gmail it often lands under Promotions. Look in Spam too.';return}
  if(j.status=='quarantined'&&/^https:\/\/([\w-]+\.)*(kit|convertkit)\.com\//.test(j.url||'')){location.href=j.url;return}
  m.textContent='That didn’t work. Is the address right?';b.disabled=false}
 catch{m.textContent='';b.disabled=false;QF.submit()}});
/* which PS5: 3 questions */
const H=$('#wh');if(H){const P=DATA.ps,Q=$$('#wh .wq'),W=$('#wr'),bk=$('#wb');let a={};
 const show=n=>{Q.forEach((q,i)=>q.hidden=i!=n);W.hidden=n<3;bk.hidden=!n;if(n)H.scrollIntoView({block:'nearest'})};
 const G={dust:['The cleaning article',P.u.dust],signal:['The No Signal guide',P.u.signal],open:['How the cover comes off',P.u.dust],saves:['The saves checklist',P.u.saves]};
 const done=()=>{const m=P.m[a[1]],[t,u]=G[a[3]],l=el('div'),x=el('div','wv'),g=el('dl');W.textContent='';
  l.append(el('p','no','Your console'),el('h3','','You have '+(a[1]=='ps5'?'the first PS5':'a '+m.n)+(a[1]=='pro'?(a[2]=='disc'?', with the extra disc drive':''):a[2]=='disc'?', with a disc drive':', Digital Edition')+'.'));
  [['To be sure','The model number is on the bottom when it stands upright. Yours starts with '+m.no+'.'],['The cover',m.c],['Dust sits',m.d]].forEach(([k,v])=>g.append(el('dt','',k),el('dd','',v)));
  const b=link(u,t);b.className='b or';if(a[3]!='open')l.append(g,b);else l.append(g);
  x.append(film(a[3]=='open'?m.ov:a[3]=='dust'?m.dv:'BtUD2kGpwxM'));W.append(l,x);show(3)};
 Q.forEach((q,i)=>q.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{a[i+1]=b.dataset.a;i<2?show(i+1):done()}));bk.onclick=()=>{a={};show(0)}}
/* which one to buy: 3 questions, one pick */
const Y=$('#pk');if(Y){const Q=$$('#pk .wq'),W=$$('#pk .wr'),bk=$('#pk .bk');let a=[];const show=(n,k)=>{Q.forEach((q,i)=>q.hidden=i!=n);W.forEach(w=>w.hidden=w.dataset.r!=k);bk.hidden=!n;if(n)Y.scrollIntoView({block:'nearest'})};
 Q.forEach((q,i)=>q.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{a[i]=b.dataset.a;const k=a.slice(0,i+1).join('-');W.some(w=>w.dataset.r==k)?show(9,k):show(i+1)}));bk.onclick=()=>{a=[];show(0)}}
/* saves guide: your console */
const PK=$$('#pickc button');if(PK.length){const set=k=>{d.body.dataset.c=k;PK.forEach(b=>b.setAttribute('aria-pressed',b.dataset.k==k));$('#hc').textContent=k=='ps4'?'PS4':'PS5';keep('vb-console',k)};PK.forEach(b=>b.onclick=()=>set(b.dataset.k));const o=keep('vb-console');if(PK.some(b=>b.dataset.k==o))set(o)}
/* draft marks */
const N=$('#nb');if(N)N.onclick=()=>{N.textContent=d.body.classList.toggle('notes')?'Hide':'Kamai ki jagah dikhao'};
$$('.gal').forEach(g=>{const t=g.firstElementChild;let P=null,X,N;const n=()=>t.children.length,at=()=>Math.round(t.scrollLeft/(t.clientWidth||1));
const go=d=>{ld(at()+d);ld(at()+d+1);t.scrollTo({left:(at()+d)*t.clientWidth,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})};
const ld=i=>{const f=t.children[i],m=f&&f.querySelector('img[data-src]');if(m){m.src=m.dataset.src;m.removeAttribute('data-src')}};
const show=()=>{if(!P)return;const i=Math.min(at(),n()-1);if(i){ld(i);ld(i+1)}[P,X,N].forEach(b=>b.hidden=n()<2);P.disabled=i<1;X.disabled=i>n()-2;N.textContent=(i+1)+' / '+n()};
if(n()>1){const mk=(c,h,l,d)=>{const b=document.createElement('button');b.type='button';b.className='ar '+c;b.textContent=h;b.setAttribute('aria-label',l);b.onclick=()=>go(d);g.append(b);return b};
P=mk('pv','\u2039','Picture before',-1);X=mk('nx','\u203a','Next picture',1);N=document.createElement('span');N.className='no2';N.setAttribute('aria-hidden','true');g.append(N);
t.addEventListener('pointerdown',()=>{ld(at()+1);ld(at()+2)},{passive:true});t.addEventListener('scroll',()=>requestAnimationFrame(show),{passive:true});t.addEventListener('keydown',e=>{if(e.key=='ArrowRight'||e.key=='ArrowLeft'){e.preventDefault();go(e.key=='ArrowRight'?1:-1)}});show()}
const bad=i=>{if(n()>1&&i.closest('figure')){i.closest('figure').remove();show()}};
[...t.querySelectorAll('.of img')].forEach(i=>{i.addEventListener('error',()=>bad(i));if(i.complete&&i.src&&!i.naturalWidth&&i.loading!='lazy')bad(i)})});
}
