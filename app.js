/* Health Companion prototype: makes tabs and key buttons work. Sample data only. */
(function(){
var K='hc-proto-v1';
function load(){try{return JSON.parse(localStorage.getItem(K))||{}}catch(e){return {}}}
function save(s){try{localStorage.setItem(K,JSON.stringify(s))}catch(e){}}
var S=load();
var phone=document.querySelector('.phone'); if(!phone) return;
var page=(location.pathname.split('/').pop()||'index').replace('.html','')||'index';
var css=document.createElement('style');
css.textContent='.hc-sheetbg{position:absolute;inset:0;background:rgba(15,42,36,.45);display:flex;align-items:flex-end;z-index:20}'+
'.hc-sheet{background:#fff;width:100%;border-radius:22px 22px 0 0;padding:18px 20px 26px;font-family:Inter,system-ui,sans-serif;color:#14211D;box-shadow:0 -8px 30px rgba(0,0,0,.2);max-height:80%;overflow:auto}'+
'.hc-sheet h3{margin:0 0 4px;font-size:19px}.hc-sheet p{margin:0 0 12px;font-size:14px;color:#4A5A55;line-height:1.45}'+
'.hc-opt{display:block;width:100%;text-align:left;border:1px solid #DDE5E2;background:#fff;border-radius:12px;padding:12px 14px;margin:0 0 8px;font-size:14px;font-family:inherit;color:#14211D;cursor:pointer}'+
'.hc-opt.on{border:2px solid #0B7A64;background:#E6F3EF}'+
'.hc-btn{display:block;width:100%;border:0;border-radius:12px;padding:13px;margin-top:6px;font-size:15px;font-weight:600;font-family:inherit;cursor:pointer;background:#0B7A64;color:#fff}'+
'.hc-btn.ghost{background:#fff;color:#14211D;border:1px solid #C9D3CF}'+
'.hc-handle{width:40px;height:4px;border-radius:2px;background:#C9D3CF;margin:0 auto 12px}'+
'.hc-ok{display:flex;gap:10px;align-items:center;background:#DDF1EB;color:#075B4A;border-radius:12px;padding:10px 12px;font-size:13px;font-weight:600}';
document.head.appendChild(css);
function toast(t){var el=document.getElementById('toast');if(!el)return;el.textContent=t;el.classList.add('on');clearTimeout(window._tt);window._tt=setTimeout(function(){el.classList.remove('on')},1800)}
function sheet(title,text,opts,onPick,cta){
  var bg=document.createElement('div');bg.className='hc-sheetbg';
  var sh=document.createElement('div');sh.className='hc-sheet';bg.appendChild(sh);
  sh.innerHTML='<div class="hc-handle"></div><h3></h3><p></p>';
  sh.querySelector('h3').textContent=title;sh.querySelector('p').textContent=text||'';
  var picked=null;
  (opts||[]).forEach(function(o,i){var b=document.createElement('button');b.className='hc-opt';b.textContent=o;
    b.onclick=function(){sh.querySelectorAll('.hc-opt').forEach(function(x){x.classList.remove('on')});b.classList.add('on');picked=o;if(!cta){close();onPick&&onPick(o,i)}};sh.appendChild(b)});
  if(cta){var c=document.createElement('button');c.className='hc-btn';c.textContent=cta;c.onclick=function(){if(opts&&opts.length&&!picked){toast('Choose an option first');return}close();onPick&&onPick(picked)};sh.appendChild(c)}
  var x=document.createElement('button');x.className='hc-btn ghost';x.textContent='Close';x.onclick=close;sh.appendChild(x);
  bg.onclick=function(e){if(e.target===bg)close()};
  function close(){bg.remove()}
  phone.appendChild(bg);
}
function els(label){return Array.prototype.filter.call(document.querySelectorAll('.phone a, .phone div'),function(a){return a.children.length<3&&a.textContent.replace(/\s+/g,' ').trim()===label})}
function on(label,fn){els(label).forEach(function(a){a.style.cursor='pointer';a.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();fn(a,e)})})}
function cardOf(a){var c=a;while(c&&c.parentElement&&!(c.style&&c.style.borderRadius==='16px'&&c.style.background.indexOf('255')>-1||/#FFFFFF/i.test(c.getAttribute('style')||'')&&/border-radius: ?16px/.test(c.getAttribute('style')||'')))c=c.parentElement;return c}
function okline(t){var d=document.createElement('div');d.className='hc-ok';d.innerHTML='<span>✓</span><span></span>';d.lastChild.textContent=t;return d}
/* Coverage tab everywhere */
Array.prototype.forEach.call(document.querySelectorAll('.phone a'),function(a){if(/Coverage\s*&\s*ID/.test(a.textContent)&&a.getAttribute('href')==='#')a.setAttribute('href','coverage.html')});
on('ID card',function(){location.href='coverage.html'});

if(page==='home'||page==='index'&&document.title.indexOf('My Health Plan')>-1){
  var ringTxt=Array.prototype.find.call(document.querySelectorAll('.phone div'),function(d){return d.children.length===0&&/^\d\/5$/.test(d.textContent.trim())});
  var ringLbl=Array.prototype.find.call(document.querySelectorAll('.phone div'),function(d){return /health actions done this year$/.test(d.textContent.trim())&&d.children.length===0});
  var doneBox=Array.prototype.find.call(document.querySelectorAll('.phone div'),function(d){return d.textContent.trim()==='Done'});
  doneBox=doneBox&&doneBox.nextElementSibling;
  function setRing(){var n=3+(S.fluDone?1:0)+(S.kitDone?1:0);if(ringTxt)ringTxt.textContent=n+'/5';if(ringLbl)ringLbl.textContent=n+' of 5 health actions done this year';var r=ringTxt&&ringTxt.parentElement;if(r)r.style.background='conic-gradient(#0B7A64 0 '+(n*20)+'%, #E1E7E4 '+(n*20)+'% 100%)'}
  function addDone(t,src){if(!doneBox)return;var row=document.createElement('div');row.style.cssText='padding:12px 16px;display:flex;align-items:center;gap:12px;border-bottom:1px solid #EEF2F0';row.innerHTML='<span style="color:#0B7A64;font-weight:700">✓</span><div style="flex:1;font-size:14px"></div><div style="font-size:12px;color:#4A5A55"></div>';row.children[1].textContent=t;row.children[2].textContent=src;doneBox.insertBefore(row,doneBox.firstChild)}
  function cardByTitle(t){var d=Array.prototype.find.call(document.querySelectorAll('.phone div'),function(x){return x.textContent.trim()===t&&x.children.length===0});var c=d;while(c&&!/border-radius: 16px; padding/.test(c.getAttribute('style')||''))c=c.parentElement;return c}
  var flu=cardByTitle('Flu shot'), crc=cardByTitle('Colorectal cancer screening');
  function btnRow(card){return card&&card.lastElementChild}
  function fluBooked(){var r=btnRow(flu);if(!r)return;r.innerHTML='';var o=okline('Booked: '+S.flu+' · Main St pharmacy');r.appendChild(o);var ch=document.createElement('a');ch.href='#';ch.textContent='Change';ch.style.cssText='margin-left:auto;font-size:13px;font-weight:600;text-decoration:none';o.appendChild(ch);ch.onclick=function(e){e.preventDefault();e.stopPropagation();pickFlu()}}
  function kitSent(){var r=btnRow(crc);if(!r)return;r.innerHTML='';r.appendChild(okline('Kit on its way · arrives Thu · tracked'))}
  function pickFlu(){sheet('Flu shot at Main St pharmacy','$0 in-network. A dose is held for you. Pick a time:',['Thu 5 Dec · 4:30 pm','Sat 7 Dec · 10:30 am','Mon 9 Dec · 9:00 am'],function(o){S.flu=o.replace(' · ',', ');save(S);fluBooked();toast('Booked. Added to Get care → Coming up')},'Book this time')}
  on('Pick a time',pickFlu);
  on('Already had it',function(){sheet('Where did you get it?','We will mark it done and stop reminding you.',['At a pharmacy','At my doctor','Somewhere else'],function(){S.fluDone=1;save(S);if(flu)flu.remove();addDone('Flu shot','You told us');setRing();toast('Thanks. Marked as done')},'Mark as done')});
  on('Not for me',function(){sheet('Not for you?','Tell us why, so we get it right next time.',['I already had it elsewhere','It is not right for me','Remind me later'],function(o){if(flu)flu.style.opacity=.4;toast('Got it. We will not nudge you about this for now')})});
  on('Send me a home kit',function(){sheet('Send a free home kit?','To: 12 Elm St (your address on file). It takes 10 minutes, and you mail it back in the prepaid envelope.',[],function(){S.kit=1;save(S);kitSent();toast('Kit ordered. We will track it for you')},'Send the kit')});
  on('Other options',function(){location.href='why.html'});
  if(S.flu)fluBooked(); if(S.kit)kitSent(); if(S.fluDone){if(flu)flu.remove();addDone('Flu shot','You told us')} setRing();
}

if(page==='care'){
  var cu=Array.prototype.find.call(document.querySelectorAll('.phone div'),function(d){return d.textContent.trim()==='Coming up'});
  var first=cu&&cu.nextElementSibling;
  function setC(card,a,b){var f=card.querySelector('div[style*="flex:1"]');if(!f)return;f.children[0].textContent=a;f.children[1].textContent=b}
  if(S.flu&&first)setC(first,'Flu shot · '+S.flu,'Your pharmacy, Main St · $0');
  if(S.lab&&first){var c=first.cloneNode(true);setC(c,'Blood test · '+S.lab.when,S.lab.where+' · $0 · fast first');first.parentNode.insertBefore(c,first)}
  if(S.doc&&first){var c2=first.cloneNode(true);setC(c2,'Dr. Lee · '+S.doc,'Wellness visit · $0');first.parentNode.insertBefore(c2,first)}
  if(S.lab||S.doc){var gap=first.previousElementSibling;Array.prototype.forEach.call(first.parentNode.children,function(x){if(x!==cu&&x.querySelector&&x.querySelector('div[style*="flex:1"]')&&x.previousElementSibling&&x.previousElementSibling.querySelector&&x.previousElementSibling.querySelector('div[style*="flex:1"]'))x.style.marginTop='8px'})}
  function bookDoc(){sheet('Book with Dr. Lee','Primary care · wellness visit · $0 in-network',['Mon 9 Dec · 9:00 am','Mon 9 Dec · 11:30 am','Wed 11 Dec · 2:00 pm'],function(o){S.doc=o.replace(' · ',', ');save(S);toast('Booked with Dr. Lee');setTimeout(function(){location.reload()},700)},'Book this time')}
  on('Book',bookDoc);
  els('Doctor visit').forEach(function(x){var a=x.closest('a');a&&a.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();bookDoc()})});
  els('Shots').forEach(function(x){var a=x.closest('a');a&&a.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();location.href='home.html'})});
  els('Home kits').forEach(function(x){var a=x.closest('a');a&&a.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();location.href='home.html'})});
  Array.prototype.forEach.call(document.querySelectorAll('.phone a'),function(a){var t=a.textContent.replace(/\s+/g,' ').trim();
    if(/^Video visit/.test(t))a.onclick=function(e){e.preventDefault();e.stopPropagation();sheet('Start a video visit','$0 for you. About 8 minutes to see a clinician. Have your medicines nearby.',[],function(){toast('You are in the queue (demo)')},'Join the queue')};
    if(/^Nurse line/.test(t))a.onclick=function(e){e.preventDefault();e.stopPropagation();sheet('Call the nurse line','Free, 24/7. A nurse can help you decide where to go.',[],function(){toast('Calling 1-800-555-0100 (demo number)')},'Call now')};
    if(t==='Change')a.onclick=function(e){e.preventDefault();e.stopPropagation();location.href='home.html'};
    if(/^Not sure where to go/.test(t))a.onclick=function(e){e.preventDefault();e.stopPropagation();sheet('Where should I go?','Question 1 of 3: is this an emergency, like chest pain or trouble breathing?',['Yes','No'],function(o){if(o==='Yes')sheet('Call 911 now','Do not wait for an appointment.',[]);else toast('A nurse will check your answers (release 2)')})};
  });
  var search=Array.prototype.find.call(document.querySelectorAll('.phone div'),function(d){return /^What do you need\?/.test(d.textContent.trim())&&d.children.length<3});
  if(search){search.style.cursor='pointer';search.onclick=function(){sheet('What do you need?','Popular right now:',['Blood test','Flu shot','See my doctor','Talk to someone'],function(o){location.href={'Blood test':'book.html','Flu shot':'home.html','See my doctor':'care.html','Talk to someone':'mind.html'}[o]})}}
}

if(page==='book'){
  var where='Lab near you · Oak St', day='Thu 5', time='8:00';
  var rows=Array.prototype.filter.call(document.querySelectorAll('.phone > div > div'),function(d){return /border-radius: ?16px/.test(d.getAttribute('style')||'')&&/(At home|Lab near you|Dr. Lee's office)/.test(d.textContent)});
  var btn=els('Book Thu 5 Dec, 8:00 AM')[0];
  function upd(){if(btn)btn.textContent='Book '+day.replace(/(\w+) (\d+)/,'$1 $2 Dec')+', '+time+' AM'}
  rows.forEach(function(r){r.style.cursor='pointer';r.onclick=function(){rows.forEach(function(x){x.style.border='1px solid #E1E7E4';var c=x.firstElementChild;c.style.border='2px solid #C9D3CF'});r.style.border='2px solid #0B7A64';r.firstElementChild.style.border='6px solid #0B7A64';
    var t=r.textContent.replace(/\s+/g,' ').trim();where=/At home/.test(t)?'At home · nurse visit':/Lab near/.test(t)?'Lab near you · Oak St':"Dr. Lee's office";
    if(/Dr. Lee/.test(t))sheet("Dr. Lee's office books by phone",'We can call them for you and confirm the time by text.',[],function(){toast('We will call the office and text you (demo)')},'Call them for me')}});
  function chips(re,setter){var cs=Array.prototype.filter.call(document.querySelectorAll('.phone div'),function(d){return re.test(d.textContent.replace(/\s+/g,' ').trim())&&/border-radius: ?1[02]px/.test(d.getAttribute('style')||'')});
    cs.forEach(function(c){c.style.cursor='pointer';c.onclick=function(){cs.forEach(function(x){x.style.background='#fff';x.style.color='#14211D';x.style.border='1px solid #E1E7E4'});c.style.background='#0B7A64';c.style.color='#fff';c.style.border='0';setter(c.textContent.replace(/\s+/g,' ').trim());upd()}})}
  chips(/^(Tue|Wed|Thu|Fri)\s*\d$/,function(v){day=v.replace(/^(\w{3})\s*(\d)$/,'$1 $2')}); chips(/^\d{1,2}:\d\d$/,function(v){time=v});
  if(btn)btn.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();var when=day.replace(/(\w+) (\d+)/,'$1 $2 Dec')+', '+time;S.lab={where:where,when:when};save(S);
    sheet('Booked ✓',when+' · '+where+'. $0. We will remind you to fast the evening before, and the result comes back here and to Dr. Lee.',['See it in Get care','Back to My Health Plan'],function(o){location.href=o==='See it in Get care'?'care.html':'home.html'})});
  on('6 more labs nearby',function(){sheet('In-network labs near you','All $0 for this test.',['Oak St · 0.8 mi · opens 7:00','Pine Ave · 1.4 mi · opens 6:30','Mercy Clinic lab · 2.0 mi · opens 8:00'],function(o){where='Lab near you · '+o.split(' · ')[0];toast('Lab changed to '+o.split(' · ')[0])})});
  on('Add to calendar',function(){toast('Added to your calendar (demo)')});
  on('Need a ride or help?',function(){sheet('Need a ride or help?','Your plan includes rides to covered care.',['Book a free ride','Call me to help book'],function(){toast('We will text you to confirm (demo)')})});
}

if(page==='meds'){
  on('Refill now',function(a){sheet('Refill metformin 500 mg','90 tablets at Main St pharmacy. $5 copay. Ready Thursday.',[],function(){a.textContent='Ordered ✓';a.style.background='#DDF1EB';a.style.color='#075B4A';toast('Refill ordered. Ready Thursday')},'Order refill')});
  on('Switch to 90-day',function(){sheet('Switch to a 90-day supply?','Now: $5 a month ($15 for 90 days). 90-day: $10 for 90 days. You save $20 a year and visit the pharmacy less.',[],function(){toast('Switched. Your doctor will be asked for a 90-day prescription')},'Switch and save')});
  on('Set up',function(){sheet('Align my refills','Pick one day a month. We ask the pharmacy to line up all 3 medicines.',['1st of the month','15th of the month','Last Thursday'],function(o){toast('Done: refills aligned to the '+o.toLowerCase())},'Align them')});
  on('Alert settings',function(){sheet('How should we remind you?','You can change this any time.',['App notification','Text message','Phone call'],function(o){toast('Reminders by '+o.toLowerCase())},'Save')});
}

if(page==='mind'){
  on('Start check-in',function(){sheet('Over the last 2 weeks…','How often have you felt down or hopeless?',['Not at all','Several days','More than half the days','Nearly every day'],function(){sheet('…and one more','How often have you had little interest in doing things?',['Not at all','Several days','More than half the days','Nearly every day'],function(){sheet('Thank you','A therapist could help. Ana Ruiz has an opening Thursday, by video, in English or Spanish. Your answers stay private.',['Book with Ana Ruiz','Not now'],function(o){toast(o==='Not now'?'Saved privately. You can come back any time':'Request sent. Ana’s office will confirm (demo)')})})})});
}

if(page==='why'){
  on('Send me a home kit',function(){sheet('Send a free home kit?','To: 12 Elm St (your address on file).',[],function(){S.kit=1;save(S);toast('Kit ordered. Back on your plan it shows as on its way');setTimeout(function(){location.href='home.html'},900)},'Send the kit')});
  on('Ask a nurse a question',function(){sheet('Ask a nurse','A nurse replies within 1 business day, or call now.',['Send a message','Call now'],function(o){toast(o==='Call now'?'Calling the nurse line (demo)':'Message sent (demo)')})});
}

if(page==='coverage'){
  var s=document.getElementById('covsearch');
  if(s){s.style.cursor='pointer';s.onclick=function(){sheet('Is it covered?','Try one:',['Colonoscopy','Flu shot','Therapy visit','MRI'],function(o){var a={'Colonoscopy':'Screening colonoscopy: $0 in-network. If something is removed during it, a share may apply.','Flu shot':'$0 at in-network pharmacies and doctors.','Therapy visit':'In-network therapist: $25 copay. Private from caregivers.','MRI':'Covered after prior approval. About $150 at an in-network imaging centre, more at a hospital.'}[o];sheet(o,a,[])})}}
  on('Add to Wallet',function(){toast('Added to your phone wallet (demo)')});
  on('Share with a doctor',function(){toast('A secure link to your card was created (demo)')});
  on('All claims, in plain words',function(){sheet('Claims, in plain words','Each claim shows what was billed, what the plan paid and what you owe. 3 claims this year, nothing to pay.',[])});
  on('Use it',function(){sheet('Your gym benefit','Free membership at in-network gyms near you. Show your member ID at the desk.',[])});
  on('Shop',function(){sheet('Over-the-counter allowance','$50 left this quarter for things like vitamins and pain relief, at in-network pharmacies.',[])});
}
})();
