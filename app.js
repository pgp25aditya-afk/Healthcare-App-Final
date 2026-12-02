/* Health Companion prototype v3: interactions. Sample data only. */
(function(){
var K='hc3';
function load(){try{return JSON.parse(localStorage.getItem(K))||{}}catch(e){return {}}}
function save(){try{localStorage.setItem(K,JSON.stringify(S))}catch(e){}}
var S=load();
var phone=document.querySelector('.phone');
var page=(location.pathname.split('/').pop()||'index').replace('.html','')||'index';
function $(s,r){return (r||document).querySelector(s)}
function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}
function toast(t){var el=$('#toast');if(!el)return;el.textContent=tr(t);el.classList.add('on');clearTimeout(window._tt);window._tt=setTimeout(function(){el.classList.remove('on')},2000)}
window.hcReset=function(){try{localStorage.removeItem(K)}catch(e){}};
function sheet(o){ // o:{title,text,opts,cta,onPick,html,multi}
  var bg=document.createElement('div');bg.className='hc-sheetbg';
  var sh=document.createElement('div');sh.className='hc-sheet';bg.appendChild(sh);
  sh.innerHTML='<div class="hc-handle"></div><h3></h3><p></p>';
  $('h3',sh).textContent=o.title;$('p',sh).textContent=o.text||'';if(!o.text)$('p',sh).remove();
  if(o.html){var d=document.createElement('div');d.innerHTML=o.html;sh.appendChild(d)}
  var picked=null;
  (o.opts||[]).forEach(function(t){var b=document.createElement('button');b.className='hc-opt';b.textContent=t;
    b.onclick=function(){$$('.hc-opt',sh).forEach(function(x){x.classList.remove('on')});b.classList.add('on');picked=t;if(!o.cta){close();o.onPick&&o.onPick(t)}};sh.appendChild(b)});
  if(o.cta){var c=document.createElement('button');c.className='hc-btn';c.textContent=o.cta;c.onclick=function(){if(o.opts&&o.opts.length&&!picked){toast('Choose one first');return}close();o.onPick&&o.onPick(picked,sh)};sh.appendChild(c)}
  var x=document.createElement('button');x.className='hc-btn ghost';x.textContent=o.cta?'Cancel':'Close';x.onclick=close;sh.appendChild(x);
  bg.onclick=function(e){if(e.target===bg)close()};
  function close(){bg.remove()}
  $$('[data-toggle]',sh).forEach(function(t){t.onclick=function(){t.classList.toggle('on')}});
  phone.appendChild(bg);translate(sh);return sh;
}
function ok(t){var d=document.createElement('div');d.className='hc-ok';d.innerHTML='<span>✓</span><span></span>';d.lastChild.textContent=t;setTimeout(function(){translate(d)},0);return d}
function costHTML(status,cls,plan,you,warn,extra){var t=plan+you,pw=t?Math.round(100*plan/t):100;
  return '<div class="cost" style="margin:0 0 10px"><div class="row" style="justify-content:space-between"><span class="t1" style="font-size:14px">What you’ll pay</span><span class="st '+cls+'">'+status+'</span></div>'+
  (t?'<div class="split"><i class="p" style="width:'+pw+'%"></i><i class="y" style="width:'+(100-pw)+'%"></i></div><div class="lg"><span>Plan pays <b>$'+plan.toLocaleString()+'</b></span><span>You pay <b style="color:'+(you?'#8A4A08':'#075B4A')+'">$'+you.toLocaleString()+'</b></span></div>':'')+
  (warn?'<div class="warn"><span>⚠</span><span>'+warn+'</span></div>':'')+(extra||'')+'</div>'}
function tr(s){return (S.lang==='es'&&window.HC_ES&&HC_ES[s])||s}
function translate(root){if(S.lang!=='es'||!window.HC_ES)return;var w=document.createTreeWalker(root||phone,NodeFilter.SHOW_TEXT);var n,list=[];while(n=w.nextNode())list.push(n);list.forEach(function(n){var t=n.nodeValue.trim();if(!t)return;if(HC_ES[t]){n.nodeValue=n.nodeValue.replace(t,HC_ES[t]);return}(window.HC_ES_RX||[]).forEach(function(r){if(r[0].test(t))n.nodeValue=n.nodeValue.replace(t,t.replace(r[0],r[1]))})})}
var A={};
function act(name,fn){A[name]=fn}
document.addEventListener('click',function(e){
  var a=e.target.closest('[data-act]');
  if(a){e.preventDefault();var f=A[a.getAttribute('data-act')];if(f)f(a);else toast('Not part of this prototype');return}
  var h=e.target.closest('a');if(h&&h.getAttribute('href')==='#'){e.preventDefault();toast('Not part of this prototype')}
});
$$('[data-toggle]').forEach(function(t){t.addEventListener('click',function(){t.classList.toggle('on');toast(t.classList.contains('on')?'Sharing on':'Sharing off')})});

/* shared */
act('person',function(){sheet({title:'Switch person',text:'Caregivers see only what the member shares.',opts:['Maria (you)','See the caregiver view (demo)'],onPick:function(o){if(/caregiver/.test(o)){sheet({title:'Maria invited you as her caregiver',text:'Denise, Maria chose what you can see. She can change or end this any time.',html:'<div class="t2" style="line-height:1.8;margin-bottom:8px"><b style="color:#0B7A64">You can see:</b> medicines, refills, bookings, her ID card<br><b style="color:#8E2438">You can’t see:</b> mood check-ins, therapy, claims, bills, test results</div><div class="t2">You sign in with your own login, never hers.</div>',cta:'Accept and continue',onPick:function(){S.cg=1;save();location.href='home.html'}})}else{S.cg=0;save();location.reload()}}})});
act('cgoff',function(){S.cg=0;save();location.reload()});
act('lang',function(){S.lang=S.lang==='es'?'en':'es';save();location.reload()});
act('nurse',function(){sheet({title:'Nurse line',text:'Free, 24/7. A nurse helps you decide where to go.',cta:'Call now',onPick:function(){toast('Calling the nurse line (demo)')}})});
act('nurse2',A.nurse);
act('talk',function(){sheet({title:'Talk to a person',text:'Free. Mon–Sun, 8 am to 8 pm. In English, Spanish and 200+ languages with an interpreter.',opts:['Call us: 1-800-555-0100','TTY: 711','Text us','Call me back'],onPick:function(o){toast(/back/.test(o)?'We’ll call you within 1 working day (demo)':/Text/.test(o)?'Opening a text chat (demo)':'Calling (demo)')},html:'<a href="#" class="hc-btn ghost" style="display:block;text-align:center;text-decoration:none;margin-bottom:8px" data-act="big">'+(S.big?'Normal text size':'Larger text')+'</a>'})});
act('big',function(){S.big=S.big?0:1;save();location.reload()});
if(S.big)phone.classList.add('big');

/* shared: records, voice */
act('dl',function(){toast('Your records are being prepared (demo)')});
act('voice',function(){
  var A2={'When is my flu shot?':function(){return S.flu?'Your flu shot is booked for '+S.flu+' at Main St pharmacy. It’s $0.':'Your flu shot isn’t booked yet. It’s $0 at Main St pharmacy, and it’s in stock. Want me to find a time?'},
   'Refill my metformin':function(){return 'I can order 90 tablets at Main St pharmacy for $5, ready Thursday. Say “yes” to confirm.'},
   'What would a knee MRI cost me?':function(){return 'Between $150 and $350, depending on where. Oak Imaging is $150 and 1.2 miles away. It needs Dr. Lee to ask for approval first.'},
   'What was my last A1c?':function(){return 'Your A1c was 7.2% in September, down from 7.6% in March. Your goal with Dr. Lee is under 7.0.'}};
  sheet({title:'Ask by voice',text:'Later release · English and Spanish. Tap a question to hear how it answers.',opts:Object.keys(A2),onPick:function(q){sheet({title:'“'+q+'”',text:A2[q](),html:'<div class="t2" style="margin-bottom:8px">Personal answers need Face ID. It never diagnoses: health worries go to a nurse. Anything it books, you confirm first.</div>'})}});
});
var RES={
 a1c:{t:'Blood sugar (A1c)',u:'%',v:[['Mar',7.6],['Jun',7.4],['Sep',7.2]],lo:7.0,hi:7.7,goal:7.0,mean:'A1c shows your average blood sugar over about 3 months. Yours is coming down, and is a little above the goal you set with Dr. Lee.',help:['Keep taking metformin as prescribed','A 20-minute walk most days','Swap one sweet drink a day for water'],next:'Next test due February · $0'},
 bili:{t:'Bilirubin (liver)',u:'mg/dL',v:[['Jun',1.6],['Aug',1.4],['Oct',1.1]],lo:1.0,hi:1.7,goal:1.2,mean:'Bilirubin is made when old red blood cells break down; the liver clears it. Yours was a little high in June and is now back in the lab’s range (up to 1.2).',help:['Follow Dr. Lee’s plan for repeat tests','Avoid alcohol until Dr. Lee says otherwise','Tell him about yellow skin or eyes, or dark urine'],next:'Dr. Lee will tell you if another test is needed'},
 ldl:{t:'LDL cholesterol',u:'mg/dL',v:[['Mar',142],['Jul',118],['Dec',96]],lo:90,hi:150,goal:100,mean:'LDL is the cholesterol that can build up in arteries. Yours has come down since starting the statin and is now in range.',help:['Keep taking the statin every day','Refills on time: My Meds reminds you','Less fried and processed food'],next:'Next test due in 12 months'},
 egfr:{t:'Kidney function (eGFR)',u:'',v:[['2024',68],['2025',67],['2026',66]],lo:60,hi:72,goal:60,mean:'eGFR shows how well your kidneys filter. Yours is steady. It is checked each year because metformin is cleared by the kidneys.',help:['Drink water through the day','Ask before taking pain relievers like ibuprofen','Keep blood pressure near goal'],next:'Next test due September'},
 bp:{t:'Blood pressure',u:'home average',v:[['Oct',138],['Nov',136],['Dec',132]],lo:128,hi:140,goal:130,mean:'Top number, weekly average from your cuff. It is coming down toward your goal of under 130/80.',help:['Take lisinopril every day','Less salt; check labels','Measure at the same time each day'],next:'Readings go to Dr. Lee only with your OK'}};
act('res',function(a){var r=RES[a.getAttribute('data-k')];var W=300,H=110,lo=r.lo,hi=r.hi,n=r.v.length;
  var P=r.v.map(function(p,i){return [24+i*(W-48)/(n-1),H-18-(p[1]-lo)/(hi-lo)*(H-40)]});
  var gy=H-18-(r.goal-lo)/(hi-lo)*(H-40);
  var svg='<svg width="100%" viewBox="0 0 '+W+' '+H+'" style="display:block;margin:4px 0 8px"><line x1="10" x2="'+(W-10)+'" y1="'+gy.toFixed(0)+'" y2="'+gy.toFixed(0)+'" stroke="#0B7A64" stroke-dasharray="4 4"/><polyline points="'+P.map(function(p){return p[0].toFixed(0)+','+p[1].toFixed(0)}).join(' ')+'" fill="none" stroke="#0F2A24" stroke-width="3"/>'+P.map(function(p,i){return '<circle cx="'+p[0].toFixed(0)+'" cy="'+p[1].toFixed(0)+'" r="5" fill="#0F2A24"/><text x="'+p[0].toFixed(0)+'" y="'+(p[1]-10).toFixed(0)+'" text-anchor="middle" font-size="12" font-weight="700" font-family="Inter">'+r.v[i][1]+'</text><text x="'+p[0].toFixed(0)+'" y="'+(H-2)+'" text-anchor="middle" font-size="11" fill="#4A5A55" font-family="Inter">'+r.v[i][0]+'</text>'}).join('')+'</svg>';
  sheet({title:r.t,html:svg+'<div class="t1" style="font-size:14px">What it means</div><p style="margin:2px 0 8px">'+r.mean+'</p><div class="t1" style="font-size:14px">What can help</div><div class="t2" style="line-height:1.7;margin-bottom:6px">'+r.help.map(function(x){return '• '+x}).join('<br>')+'</div><div class="t2" style="margin-bottom:8px">'+r.next+'. General advice checked by our clinical team; not a diagnosis.</div>',opts:['Ask Dr. Lee a question','Talk to a nurse'],onPick:function(o){toast(/Lee/.test(o)?'Message sent to Dr. Lee’s office (demo)':'A nurse will call you (demo)')}})});
act('rails',function(){sheet({title:'How your records reach us',text:'Your consent first. Then public rails do the work:',html:'<div style="display:flex;flex-direction:column;gap:8px;margin-bottom:6px">'+
   [['#0B7A64','Identity','Login.gov · ID.me · CLEAR'],['#2F64B0','Records','National exchange (TEFCA) and CMS-aligned networks'],['#5B47B5','Your copy','Take your data to any app you choose'],['#B0600E','Prescriptions','E-prescribing network: sent, approved, filled']].map(function(r){return '<div style="border-left:6px solid '+r[0]+';background:#F4F6F5;border-radius:10px;padding:8px 12px"><div style="font-weight:700;font-size:14px;color:'+r[0]+'">'+r[1]+'</div><div class="t2" style="margin:0">'+r[2]+'</div></div>'}).join('')+'</div><div class="t2" style="margin-bottom:8px">Protected by HIPAA. Every partner signs a business associate agreement.</div>',cta:'Download my records',onPick:function(){toast('Your records are being prepared (demo)')}})});

/* HOME */
if(page==='home'){
  function setRing(){var n=3+(S.fluDone?1:0);var arc=$('[data-arc]');if(arc){var c=+arc.getAttribute('data-c');arc.setAttribute('stroke-dasharray',(c*n/5).toFixed(1)+' '+c)}var t=$('[data-rt]');if(t)t.textContent=n+'/5';var l=$('[data-ringlbl]');if(l)l.textContent=n+' of 5 done this year';var due=$('[data-due]');if(due){var open=(S.fluDone?0:1)+1,bk=(S.flu&&!S.fluDone?1:0)+(S.kit?1:0),left=open-bk;due.textContent=left>0?left+' due':bk+' booked'}}
  function slot(card){return $('[data-card="'+card+'"] [data-slot]')}
  function fluBooked(){var s=slot('flu');if(!s)return;s.innerHTML='';var o=ok('Booked '+S.flu);var c=document.createElement('a');c.href='#';c.textContent='Change';c.className='link';c.style.marginLeft='auto';c.setAttribute('data-act','flu');o.appendChild(c);s.appendChild(o)}
  function kitSent(){var s=slot('crc');if(!s)return;s.innerHTML='';s.appendChild(ok('Kit on its way · arrives Thursday'))}
  act('flu',function(){sheet({title:'Flu shot at Main St pharmacy',text:'$0. In stock now.',opts:['Thu 5 Dec, 4:30 pm','Sat 7 Dec, 10:30 am','Mon 9 Dec, 9:00 am'],cta:'Book this time',onPick:function(o){S.flu=o;save();fluBooked();setRing();toast('Booked. It’s in Get care too')}})});
  act('hadflu',function(){sheet({title:'Where did you get it?',text:'We’ll mark it done and stop reminding you.',opts:['At a pharmacy','At my doctor','Somewhere else'],cta:'Mark as done',onPick:function(){S.fluDone=1;save();var c=$('[data-card="flu"]');c.style.transition='opacity .3s';c.style.opacity=0;setTimeout(function(){c.remove()},300);addDone('Flu shot','Today · you told us');setRing();toast('Thanks, marked as done')}})});
  act('kit',function(){sheet({title:'Send a free home kit?',text:'To 12 Elm St. It takes 10 minutes; mail it back in the prepaid envelope.',cta:'Send the kit',onPick:function(){S.kit=1;save();kitSent();setRing();toast('Kit ordered')}})});
  function addDone(t,s){var d=$('[data-done]');var li=document.createElement('div');li.className='li';li.innerHTML='<span style="color:#0B7A64">✓</span><div class="grow t1" style="font-weight:500"></div><div class="t2"></div>';li.children[1].textContent=t;li.children[2].textContent=s;d.insertBefore(li,d.firstChild)}
  if(S.flu)fluBooked();if(S.kit)kitSent();if(S.fluDone){var c=$('[data-card="flu"]');c&&c.remove();addDone('Flu shot','You told us')}setRing();
}
/* MEDS */
if(page==='meds'){
  act('refill',function(a){sheet({title:'Refill metformin',text:'90 tablets at Main St pharmacy. $5. Ready Thursday.',cta:'Order refill',onPick:function(){var s=a.parentNode;s.innerHTML='';s.appendChild(ok('Ordered · ready Thursday'));toast('Refill ordered')}})});
  act('ninety',function(){sheet({title:'Switch to a 90-day supply?',html:'<div class="row" style="gap:8px;margin-bottom:10px"><div class="card" style="margin:0;flex:1;box-shadow:none;border:1px solid #E1E7E4;text-align:center"><div class="t2" style="margin:0">Now</div><div style="font-size:22px;font-weight:700">$15</div><div class="t2" style="margin:0">per 90 days</div></div><div class="card" style="margin:0;flex:1;box-shadow:none;border:2px solid #0B7A64;text-align:center;background:#F1FAF7"><div class="t2" style="margin:0">90-day</div><div style="font-size:22px;font-weight:700;color:#0B7A64">$10</div><div class="t2" style="margin:0">per 90 days</div></div></div><p>Save $20 a year and visit the pharmacy less.</p>',cta:'Switch and save',onPick:function(){toast('Done. We’ll ask Dr. Lee for a 90-day prescription')}})});
  act('align',function(){sheet({title:'Line up your refills',text:'Pick one day a month. We ask the pharmacy to line up all 3.',opts:['1st of the month','15th of the month','Last Thursday'],cta:'Line them up',onPick:function(o){toast('Refills lined up: '+o.toLowerCase())}})});
  act('alerts',function(){sheet({title:'How should we remind you?',opts:['App notification','Text message','Phone call'],cta:'Save',onPick:function(o){toast('Reminders by '+o.toLowerCase())}})});
}
/* CARE */
if(page==='care'){
  var up=$('[data-upcoming]');
  function addUp(t,s){var li=document.createElement('div');li.className='li';li.innerHTML='<div class="ic">✓</div><div class="grow"><div class="t1"></div><div class="t2"></div></div>';li.querySelector('.t1').textContent=t;li.querySelector('.t2').textContent=s;up.insertBefore(li,up.firstChild)}
  function clearEmpty(){var e=$('[data-empty]');if(e)e.remove()}
  var _add=addUp;addUp=function(a,b){clearEmpty();_add(a,b)};
  if(S.kit)addUp('Home kit · arrives Thursday','Colon screening · $0 · tracked');
  if(S.flu)addUp('Flu shot · '+S.flu,'Main St pharmacy · $0');
  if(S.lab)addUp('Blood test · '+S.lab.when,S.lab.where+' · fast first');
  if(S.doc)addUp('Dr. Lee · '+S.doc,'Wellness visit · $0');
  act('shots',function(){sheet({title:'Flu shot at Main St pharmacy',text:'$0. In stock now.',opts:['Thu 5 Dec, 4:30 pm','Sat 7 Dec, 10:30 am','Mon 9 Dec, 9:00 am'],cta:'Book this time',onPick:function(o){S.flu=o;save();addUp('Flu shot · '+o,'Main St pharmacy · $0');toast('Booked')}})});
  act('kits',function(){sheet({title:'Send a free home kit?',text:'Colon cancer screening kit, to 12 Elm St. Takes 10 minutes.',cta:'Send the kit',onPick:function(){S.kit=1;save();addUp('Home kit · arrives Thursday','Colon screening · $0 · tracked');toast('Kit ordered')}})});
  act('doc',function(){sheet({title:'Book with Dr. Lee',text:'Wellness visit · $0',opts:['Mon 9 Dec, 9:00 am','Mon 9 Dec, 11:30 am','Wed 11 Dec, 2:00 pm'],cta:'Book this time',onPick:function(o){S.doc=o;save();addUp('Dr. Lee · '+o,'Wellness visit · $0');toast('Booked with Dr. Lee')}})});
  act('video',function(){sheet({title:'Start a video visit',text:'$0. About 8 minutes to see a clinician.',cta:'Join the queue',onPick:function(){toast('You’re in the queue (demo)')}})});
  act('search',function(){sheet({title:'What do you need?',opts:['Blood test','Flu shot','See my doctor','Someone to talk to'],onPick:function(o){location.href={'Blood test':'book.html','Flu shot':'home.html','See my doctor':'care.html','Someone to talk to':'mind.html'}[o]}})});
  act('callback',function(){sheet({title:'A pharmacist calls you back',text:'About your medicines, side effects or costs. We call within 1 working day.',opts:['Morning','Afternoon','Evening'],cta:'Request a call',onPick:function(o){addUp('Pharmacist call · '+o.toLowerCase(),'Within 1 working day · free');toast('Requested. We’ll call within 1 working day')}})});
  act('triage',function(){sheet({title:'Is it an emergency?',text:'Chest pain, trouble breathing, or a sudden severe headache?',opts:['Yes','No'],onPick:function(o){if(o==='Yes')sheet({title:'Call 911 now',text:'Don’t wait for an appointment.',html:'<a href="tel:911" class="hc-btn" style="display:block;text-align:center;text-decoration:none;background:#B3364C;margin-bottom:8px">Call 911</a>'});else sheet({title:'How long has it bothered you?',opts:['Today','A few days','Longer'],onPick:function(){sheet({title:'A video visit fits best',text:'$0, about 8 minutes. A nurse can also call you.',cta:'Start a video visit',onPick:function(){toast('You’re in the queue (demo)')}})}})}})});
}
/* BOOK */
if(page==='book'){
  var where='Lab near you · Oak St',day='Thu 5',time='8:00',btn=$('#bookbtn');
  function upd(){btn.textContent='Book '+day+' Dec, '+time;translate(btn.parentNode)}
  $$('.opt').forEach(function(o){o.onclick=function(){$$('.opt').forEach(function(x){x.classList.remove('on')});o.classList.add('on');where=o.getAttribute('data-where');if(/Dr. Lee/.test(where))sheet({title:"Dr. Lee's office books by phone",text:'We can call them for you and text you the time.',cta:'Call them for me',onPick:function(){toast('We’ll call and text you (demo)')}})}});
  $$('[data-day]').forEach(function(d){d.onclick=function(){$$('[data-day]').forEach(function(x){x.classList.remove('on')});d.classList.add('on');day=d.getAttribute('data-day');upd()}});
  $$('[data-time]').forEach(function(d){d.onclick=function(){$$('[data-time]').forEach(function(x){x.classList.remove('on')});d.classList.add('on');time=d.getAttribute('data-time');upd()}});
  btn.onclick=function(e){e.preventDefault();var when=day+' Dec, '+time;S.lab={where:where,when:when};save();
    sheet({title:'You’re booked ✓',text:when+' · '+where+' · $0. We’ll remind you to fast the night before. When the result is back, your plan shows what’s next.',opts:['See it in Get care','Back to my plan'],onPick:function(o){location.href=o==='See it in Get care'?'care.html':'home.html'}})};
  act('labs',function(){sheet({title:'Other labs near you',text:'Out-of-network labs cost more.',opts:['Oak St · 0.8 mi · $0','Pine Ave · 1.4 mi · $0','QuickDraw Lab · 0.5 mi · about $180, out of network'],onPick:function(o){
    var name=o.split(' · ')[0];
    if(/out of network/.test(o)){sheet({title:'This lab is out of network',html:costHTML('Out of network','no',0,180,'The same test is $0 at Oak St, 0.8 mi away.'),opts:['Keep Oak St ($0)','Use QuickDraw anyway'],onPick:function(p){if(/QuickDraw/.test(p)){where='QuickDraw Lab · out of network';setCost(0,180,'Out of network','no')}toast(/QuickDraw/.test(p)?'Lab changed. You’ll pay about $180':'Kept Oak St, $0')}});return}
    where='Lab near you · '+name;setCost(48,0,'Covered · $0','ok');toast('Lab: '+name)}})});
  function setCost(plan,you,st,cls){var c=$('[data-cost]');if(!c)return;var d=document.createElement('div');d.innerHTML=costHTML(st,cls,plan,you,you?'Out-of-network price. The same test is $0 in network.':'');var n=d.firstChild;n.style.margin='0 16px 10px';n.setAttribute('data-cost','');c.replaceWith(n)}
  act('cal',function(){toast('Added to your calendar (demo)')});
  act('ride',function(){sheet({title:'Need a ride?',text:'Your plan includes rides to covered care.',opts:['Book a free ride','Call me to help'],onPick:function(){toast('We’ll text to confirm (demo)')}})});
}
/* WHY */
if(page==='why'){
  act('kit',function(a){sheet({title:'Send a free home kit?',text:'To 12 Elm St. Takes 10 minutes.',cta:'Send the kit',onPick:function(){S.kit=1;save();var s=a.parentNode;s.innerHTML='';s.appendChild(ok('Kit on its way · arrives Thursday'));toast('Kit ordered. Your plan is updated')}})});
  act('hadcrc',function(){sheet({title:'Where were you screened?',opts:['Colonoscopy, last 10 years','Home kit, last year','Not sure'],cta:'Update my plan',onPick:function(){toast('Thanks. We’ll check and update your plan')}})});
}
/* DEVICES: guided permission flow */
if(page==='devices'){
  function tg(on){return '<div class="toggle '+(on?'on':'')+'" data-toggle></div>'}
  function row(t,s,on){return '<div class="li" style="display:flex;gap:12px;align-items:center;padding:9px 0;border-bottom:1px solid #EEF2F0"><div style="flex:1"><div class="t1" style="font-size:14px">'+t+'</div><div class="t2" style="margin:0">'+s+'</div></div>'+tg(on)+'</div>'}
  act('connect',function(){
    sheet({title:'Connect a device or app',text:'Step 1 of 3 · Choose a source',opts:['Apple Health (iPhone)','Health Connect (Android)','Fitbit','Omron blood pressure cuff','MyFitnessPal'],cta:'Next',onPick:function(src){
      var sh=sheet({title:'What can we read?',text:'Step 2 of 3 · Turn on only what helps your plan',
        html:row('Blood pressure','Spots high readings early',true)+row('Heart rate and alerts','Lets a nurse follow up',true)+row('Steps and activity','Shows trends; optional',false)+row('Sleep','Optional',false),
        cta:'Next',onPick:function(_,s2){
          var n=$$('[data-toggle].on',s2).length;
          sheet({title:'Check and allow',text:'Step 3 of 3',
            html:'<div class="card" style="margin:0 0 10px;box-shadow:none;border:1px solid #E1E7E4"><div class="t1" style="font-size:14px">From '+src.replace(/ \(.*/,'')+' we read '+n+' kind'+(n===1?'':'s')+' of data</div><div class="t2">Used for your plan and your care team.</div></div><div class="t2" style="line-height:1.7">✓ Read-only<br>✓ Never used for price, coverage or ads<br>✓ Unlink any time in Connected health</div><p style="margin-top:10px">Next, your phone asks you to confirm.</p>',
            cta:'Allow',onPick:function(){var l=$('[data-conn]');var li=document.createElement('div');li.className='li';li.innerHTML='<div class="ic">✓</div><div class="grow"><div class="t1"></div><div class="t2" style="margin:0">Connected just now</div></div>';li.querySelector('.t1').textContent=src.replace(/ \(.*/,'');l.appendChild(li);toast('Connected. You can change this any time')}})}});
    }});
  });
  act('manage',function(){sheet({title:'Apple Health',text:'What we read',html:row('Blood pressure','',true)+row('Heart rate and alerts','',true)+row('Steps and activity','',false),cta:'Save',onPick:function(){toast('Saved')}})});
  act('fix',function(){sheet({title:'Cuff not syncing',text:'Turn on Bluetooth, then press the cuff’s start button near your phone.',opts:['Try again','Call me to help'],onPick:function(o){toast(/Call/.test(o)?'Someone will call you to help (demo)':'Reading received: 138/86')}})});
}
/* MIND */
if(page==='mind'){
  var q=['Feeling nervous, anxious or on edge?','Not being able to stop or control worrying?','Little interest or pleasure in doing things?','Feeling down, depressed or hopeless?'];
  var CR='<a href="tel:988" class="hc-btn" style="display:block;text-align:center;text-decoration:none;background:#B3364C;margin-bottom:8px">Call 988 now</a><a href="sms:988" class="hc-btn ghost" style="display:block;text-align:center;text-decoration:none;margin-bottom:8px">Text 988</a>';
  act('checkin',function(){var i=0,score=0;var O=['Not at all','Several days','More than half the days','Nearly every day'];(function ask(){sheet({title:'Question '+(i+1)+' of 5',text:'Over the last 2 weeks: '+q[i],opts:O,onPick:function(o){score+=O.indexOf(o);i++;if(i<4)ask();else safety()}})})();
    function safety(){sheet({title:'Question 5 of 5',text:'In the last 2 weeks, have you had thoughts that you would be better off dead, or of hurting yourself?',opts:['No','Yes'],onPick:function(o){if(o==='Yes')urgent();else done()}})}
    function urgent(){sheet({title:'Let’s get you support right now',text:'You don’t have to handle this alone. A trained counsellor can talk with you now, free, any time.',html:CR,opts:['Connect me to a counsellor now','Stay with me while I call'],onPick:function(){toast('Connecting you now (demo). Stay on this screen.')}})}
    function done(){if(score>=9){sheet({title:'Please talk to someone today',text:'Your answers suggest things are hard right now. You don’t have to wait.',html:CR,opts:['A nurse calls me today','Book Ana Ruiz for tomorrow'],onPick:function(o){toast(/nurse/.test(o)?'A nurse will call you today (demo)':'Request sent to Ana (demo)')}});return}
      sheet({title:'Thanks for checking in',text:'Talking to someone could help. Ana Ruiz has a video slot Thursday, in English or Spanish. This stays private.',opts:['Book with Ana','Ask my pharmacist about my medicines','Not now'],onPick:function(o){toast(o==='Not now'?'Saved privately. Come back any time':o==='Book with Ana'?'Request sent to Ana (demo)':'A pharmacist will call you (demo)')}})}
  });
  act('ther',function(){sheet({title:'Book a first session',text:'$25 copay. Video or in person.',opts:['Ana Ruiz · Thu 6 pm','James Kim · Mon 9 am'],cta:'Request',onPick:function(o){toast('Request sent: '+o.split(' · ')[0])}})});
  act('sleep',function(){sheet({title:'Sleep and stress sessions',text:'Short guided audio, included in your plan. Opens our partner’s app with your sign-in.',cta:'Open',onPick:function(){toast('Opening partner app (demo)')}})});
}
/* COVERAGE */
if(page==='coverage'){
  act('kyc',function(){sheet({title:'Your identity',text:'Checked once, so nobody else can open your health plan.',html:'<div class="t2" style="line-height:1.8">✓ Verified with ID.me, a government-grade check (NIST 800-63-4)<br>✓ Signs in with Face ID or a passkey<br>✓ Asked again only for risky changes, like a new phone number<br>✓ A family caregiver gets their own login, never yours<br>✓ Protected by HIPAA; every partner signs a business associate agreement</div>'})});
  act('wallet',function(){toast('Added to your phone wallet (demo)')});
  act('share',function(){toast('Secure link to your card created (demo)')});
  act('covered',function(){sheet({title:'Is it covered?',text:'Pick one to see what you’d pay.',opts:['Colonoscopy (screening)','Knee MRI','Therapy visit','Teeth whitening'],onPick:function(o){
    var C={'Colonoscopy (screening)':['Covered · $0','ok',1200,0,'If a growth is removed, it’s billed as a procedure: you may pay about $150.','',''],
      'Knee MRI':['Needs approval first','ap',450,150,'Dr. Lee asks the plan first (usually 2–3 days). Without approval you could pay the full $600.','<b>Your cost at our partners: $150 – $350</b><br>Oak Imaging · 1.2 mi · $150<br>Valley Imaging · 3.0 mi · $175<br>City Hospital · 2.4 mi · $350','Ask Dr. Lee to request it'],
      'Therapy visit':['Covered · you pay $25','pay',95,25,'','Your cost at our partners: $25 – $40. Private: hidden from caregivers.',''],
      'Teeth whitening':['Not covered','no',0,0,'Cosmetic, so your plan doesn’t pay. Typical cash price: about $400.','','']}[o];
    var extra=C[5]?'<div class="yr">'+C[5]+'</div>':'';
    sheet({title:o,html:costHTML(C[0],C[1],C[2],C[3],C[4],extra)+'<div class="yr" style="margin-bottom:6px">You’ve paid $640 this year. The most you’ll pay is $3,900.</div>',cta:C[6]||null,onPick:function(){toast('Request sent to Dr. Lee. We’ll text you when it’s approved')}})}})});
  act('gym',function(){sheet({title:'Your gym benefit',text:'Free at in-network gyms. Show your member ID at the desk.'})});
}
/* ALERT */
if(page==='alert'){
  act('havecuff',function(){sheet({title:'Great, use your cuff',text:'Twice a day for 7 days. We remind you, and readings go to a nurse.',opts:['Remind me at 8 am and 8 pm','Choose other times'],onPick:function(){toast('Reminders set for 7 days')}})});
  act('pharmcuff',function(){sheet({title:'Use a pharmacy cuff',text:'Free at Main St pharmacy, 0.4 mi. Readings are added to your plan when you scan your card.',cta:'Get directions',onPick:function(){toast('Directions opened (demo)')}})});
}

/* caregiver view */
if(S.cg){
  $$('[data-cgbar]').forEach(function(b){b.remove()});
  var bar=document.createElement('div');bar.className='cgbar2';bar.innerHTML='Caregiver view · Maria shares medicines and bookings. Mood, therapy, claims and test results stay private. <a href="#" data-act="cgoff">End demo</a>';
  var hdr=$('.hero')||$('.hdr');if(hdr)hdr.parentNode.insertBefore(bar,hdr.nextSibling);
  if(page==='home'){var t=$$('.hero .sub')[0];if(t)t.firstChild.nodeValue='Caring for Maria ';var h1=$('.hero h1');if(h1)h1.textContent='Maria’s health plan'}
  $$('a[href="mind.html"]').forEach(function(a){if(a.closest('.tile')||a.hasAttribute('data-mindlink')||a.classList.contains('tile')){a.style.display='none'}else{a.style.opacity=.35;a.removeAttribute('href');a.setAttribute('data-act','cgmind')}});
  var cl=$('[data-claims]');if(cl){cl.innerHTML='<div class="li"><div class="grow t2" style="margin:0">🔒 Claims and bills are private to Maria.</div></div>'}
  if(page==='results'){var rb=$('.body');if(rb)rb.innerHTML='<div class="card" style="margin-top:16px;text-align:center;padding:28px 18px"><div style="font-size:30px">🔒</div><div class="t1" style="margin-top:6px">Maria hasn’t shared her results</div><div class="t2">She can share them from Connected health.</div></div>'}
  if(page==='mind'){var bd=$('.body');if(bd)bd.innerHTML='<div class="card" style="margin-top:16px;text-align:center;padding:28px 18px"><div style="font-size:30px">🔒</div><div class="t1" style="margin-top:6px">Only Maria can open this</div><div class="t2">Caregivers never see check-ins, therapists or crisis support.</div></div>'}
}
act('cgmind',function(){toast('Private to Maria. Caregivers can’t see this.')});
translate(phone);
var lb=$('[data-langbtn]');if(lb)lb.textContent=S.lang==='es'?'English':'Español';
})();
