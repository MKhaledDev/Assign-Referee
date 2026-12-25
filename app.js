(()=>{
"use strict";
if(window.top!==window.self){try{window.top.location=window.self.location}catch{document.documentElement.textContent=''}}
const CFG=window.CFG||{};
const S={sb:null,admin:false,refs:[],assigns:[],slots:[],me:null,tab:'refs',aFilter:'all',rQ:'',pick:new Set(),pArea:'all',pQ:'',I:null,cardTab:{},lQ:'',open:{},arQ:'',arM:null,statOpen:false,rtab:'up',rOpen:{},tpls:[],tplOk:true,teams:{},autoDl:null,push:''};
const AREAS=['أكتوبر','المهندسين'];
const $=(s,r=document)=>r.querySelector(s);
function h(tag,at,...kids){const e=document.createElement(tag);for(const[k,v]of Object.entries(at||{})){if(v==null||v===false)continue;if(k==='class')e.className=v;else if(k==='value'||k==='checked'||k==='disabled'||k==='selected')e[k]=v;else if(k.startsWith('on'))e.addEventListener(k.slice(2),v);else e.setAttribute(k,v===true?'':v)}if(at&&typeof at.onclick==='function'&&!/^(button|a|input|select|textarea|label|summary)$/.test(tag)){if(!e.hasAttribute('role'))e.setAttribute('role','button');if(!e.hasAttribute('tabindex'))e.setAttribute('tabindex','0')}for(const c of kids.flat(9)){if(c==null||c===false)continue;e.append(c.nodeType?c:document.createTextNode(String(c)))}return e}
function toast(m){const t=h('div',{class:'toast',role:'status','aria-live':'polite'},m);document.body.append(t);setTimeout(()=>t.remove(),3200)}
function modal(title,body,acts){const ov=h('div',{class:'ov'});const prev=document.activeElement;const hid='md'+Math.random().toString(36).slice(2,8);
 const key=e=>{if($('#layer').lastElementChild!==ov)return;if(e.key==='Escape'){e.stopPropagation();close();return}
  if(e.key==='Tab'){const f=[...box.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),select,textarea,[tabindex]:not([tabindex="-1"])')].filter(x=>x.offsetParent!==null);if(!f.length){e.preventDefault();return}const a=f[0],z=f[f.length-1];if(e.shiftKey&&(document.activeElement===a||document.activeElement===box)){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}};
 const close=()=>{document.removeEventListener('keydown',key,true);ov.remove();if(!$('#layer').children.length)document.body.classList.remove('lock');if(prev&&prev.focus&&document.contains(prev))prev.focus({preventScroll:true})};
 ov.addEventListener('mousedown',e=>{if(e.target===ov)close()});
 const box=h('div',{class:'md',role:'dialog','aria-modal':'true','aria-labelledby':hid,tabindex:'-1'},h('h2',{id:hid},title),body,acts?h('div',{class:'mact'},acts(close)):null);
 ov.append(box);document.addEventListener('keydown',key,true);document.body.classList.add('lock');$('#layer').append(ov);setTimeout(()=>box.focus({preventScroll:true}),30);return close}
function confirmBox(msg,onYes,label='تأكيد'){modal('متأكد؟',h('p',{},msg),c=>[h('button',{class:'btn red',onclick:()=>{c();onYes()}},label),h('button',{class:'btn gh',onclick:c},'إلغاء')])}
const fmtDate=d=>{try{return new Date(d+'T12:00:00').toLocaleDateString('ar-EG',{weekday:'long',day:'numeric',month:'long'})}catch{return d||''}};
const fmtTime=t=>{if(!t)return'';const[a,b]=t.split(':').map(Number);return new Date(2000,0,1,a,b).toLocaleTimeString('ar-EG',{hour:'numeric',minute:'2-digit',hour12:true})};
const dtOf=a=>new Date((a.date||'2000-01-01')+'T'+(a.time||'00:00'));
const url=()=>location.origin+location.pathname;
const pad2=n=>String(n).padStart(2,'0');
const toLocalInput=iso=>{if(!iso)return'';const d=new Date(iso);return `${d.getFullYear()}-${pad2(d.getMonth()+1)}-${pad2(d.getDate())}T${pad2(d.getHours())}:${pad2(d.getMinutes())}`};
const fromLocalInput=v=>v?new Date(v).toISOString():null;
const fmtDT=iso=>iso?new Date(iso).toLocaleString('ar-EG',{weekday:'long',day:'numeric',month:'long',hour:'numeric',minute:'2-digit',hour12:true}):'';
const isLocked=a=>!!a.deadline&&new Date(a.deadline)<new Date();
const areasList=()=>[...new Set([...AREAS,...S.refs.map(r=>r.area).filter(Boolean)])];
function stats(rid){const m=S.slots.filter(s=>s.refId===rid);return{total:m.length,acc:m.filter(s=>s.status==='accepted').length,pen:m.filter(s=>s.status==='pending').length,dec:m.filter(s=>s.status==='declined').length}}
const wa=(phone,msg)=>{let p=(phone||'').replace(/\D/g,'');if(p.startsWith('00'))p=p.slice(2);else if(p.startsWith('0'))p='2'+p;return'https://wa.me/'+p+'?text='+encodeURIComponent(msg)};
const inviteMsg=r=>`أهلاً ${r.name} 👋\nاتسجّلت في Assign Refers (تحكيم سلة الجيزة).\nالرابط: ${url()}\nللتسجيل أول مرة اختار "أول مرة؟ سجّل" واكتب:\n• إيميلك\n• كود الحكم: ${r.code}\n• وباسورد من اختيارك (٨ حروف على الأقل).\nالكود بيشتغل مرة واحدة بس، فما تبعتوش لحد.`;
const assignMsg=(a,r)=>`أهلاً ${r.name} 🏀\nاتعيّنت في ماتش:\n• النوع: ${a.type}\n• اليوم: ${fmtDate(a.date)}\n• المكان: ${a.venue}\n• الساعة: ${fmtTime(a.time)}\n${a.deadline?`• آخر ميعاد للرد: ${fmtDT(a.deadline)} (بعده بيتسجّل رفض تلقائي)\n`:''}ادخل على ${url()} وأكّد: موافق ولا رفض.`;
async function copy(t){try{await navigator.clipboard.writeText(t);toast('اتنسخ ✓')}catch{toast('انسخ الرسالة يدوي من المربع')}}
const slotRef=s=>S.refs.find(r=>r.id===s.refId);
const iso=()=>new Date().toISOString();
const ICO={users:'<circle cx="8.5" cy="14.5" r="5.5"/><circle cx="8.5" cy="14.5" r="1.4"/><path d="M12.4 10.6H21v3H13.9"/><circle cx="8.5" cy="5.8" r="2"/>',add:'<path d="M12 5v14M5 12h14"/>',list:'<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',cal:'<rect x="3.5" y="4.5" width="17" height="16" rx="2.5"/><path d="M8 2.5v4M16 2.5v4M3.5 9.5h17"/><circle cx="12" cy="15" r="1.8" fill="currentColor" stroke="none"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5.2l3.2 1.8"/>',pin:'<rect x="4" y="2.8" width="16" height="9.2" rx="1.6"/><path d="M9 12V8.2h6V12"/><path d="M7 14.5h10"/><path d="M8 14.5 9.6 21M12 14.5V21M16 14.5 14.4 21"/>',alarm:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M5 3 2 6M22 6l-3-3"/>',upl:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>',send:'<path d="m22 2-7 20-4-9-9-4zM22 2 11 13"/>',out:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',chev:'<path d="m6 9 6 6 6-6"/>',eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',eyeoff:'<path d="M17.9 17.9A10.9 10.9 0 0 1 12 19c-6.4 0-10-7-10-7a18 18 0 0 1 5.1-5.9M9.9 4.2A9.7 9.7 0 0 1 12 4c6.4 0 10 7 10 7a18 18 0 0 1-2.2 3.2M14.1 14.1a3 3 0 1 1-4.2-4.2M2 2l20 20"/>',bell:'<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0"/>',belloff:'<path d="M13.7 21a2 2 0 0 1-3.4 0M18.6 13a17 17 0 0 1-.6-5 6 6 0 0 0-9.3-5M6.3 6.3A6 6 0 0 0 6 8c0 7-3 9-3 9h14M2 2l20 20"/>',chk:'<path d="M20 6 9 17l-5-5"/>',x:'<path d="M18 6 6 18M6 6l12 12"/>',alert:'<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0zM12 9v4M12 17h.01"/>',arch:'<rect x="2" y="3" width="20" height="5" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8M10 12h4"/>',tpl:'<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M3 9h18M9 21V9"/>',dl:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',wa:'<path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 8.5 8.5 0 0 1-3.8-.9L3 21l1.9-5.1A8.4 8.4 0 1 1 21 11.5z"/>'};
const todayStr=()=>{const d=new Date();return `${d.getFullYear()}-${pad2(d.getMonth()+1)}-${pad2(d.getDate())}`};
const dayDiff=ds=>Math.round((new Date(ds+'T12:00:00')-new Date(todayStr()+'T12:00:00'))/864e5);
const monthKey=a=>a.date.slice(0,7);
const fmtMonth=k=>{try{return new Date(k+'-15T12:00:00').toLocaleDateString('ar-EG',{month:'long',year:'numeric'})}catch{return k}};
const fmtShort=d=>{try{return new Date(d+'T12:00:00').toLocaleDateString('ar-EG',{weekday:'short',day:'numeric',month:'short'})}catch{return d}};
const ST={accepted:'وافق',declined:'رفض',pending:'لسه'};
const ic=(n,z=16)=>{const e=document.createElement('span');e.className='ic';e.innerHTML=`<svg width="${z}" height="${z}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICO[n]||''}</svg>`;return e};

/* ---- mapping DB rows ---- */
const mRef=r=>({id:r.id,name:r.name,area:r.area||'',phone:r.phone||'',email:r.email||'',code:r.code,userId:r.user_id});
const mA=a=>({id:a.id,type:a.type,date:a.game_date,time:(a.game_time||'').slice(0,5),venue:a.venue,note:a.note||'',editedAt:a.edited_at,deadline:a.response_deadline||null});
const mS=s=>({id:s.id,assignId:s.assignment_id,refId:s.referee_id,status:s.status,note:s.note||'',by:s.changed_by||''});

/* ---- data ---- */
async function fetchAll(table){let out=[],from=0;const step=1000;for(;;){const r=await S.sb.from(table).select('*').order('id').range(from,from+step-1);if(r.error)return r;out=out.concat(r.data);if(r.data.length<step)return{data:out,error:null};from+=step}}
async function load(){try{await S.sb.rpc('expire_slots')}catch{}
 const[r,a,s2,t,tm]=await Promise.all([fetchAll('referees'),fetchAll('assignments'),fetchAll('slots'),S.admin?S.sb.from('templates').select('*'):null,S.admin?null:S.sb.rpc('my_teams')]);
 if(r.error||a.error||s2.error){console.warn(r.error,a.error,s2.error);toast('مشكلة في تحميل البيانات');return false}
 S.refs=r.data.map(mRef);S.assigns=a.data.map(mA);S.slots=s2.data.map(mS);
 S.tplOk=!t||!t.error;S.tpls=(t&&!t.error&&t.data?t.data:[]).map(x=>({id:x.id,name:x.name,type:x.type,venue:x.venue,time:(x.game_time||'').slice(0,5),note:x.note||'',dh:x.deadline_hours})).sort((x,y)=>x.name.localeCompare(y.name,'ar'));
 S.teams={};if(tm&&!tm.error&&tm.data)tm.data.forEach(x=>(S.teams[x.assignment_id]=S.teams[x.assignment_id]||[]).push({name:x.name,status:x.status,me:x.me}));
 return true}
let sig='',lastSync=0;
const stamp=()=>JSON.stringify([S.refs,S.assigns,S.slots,S.tpls,S.teams,todayStr()]);
async function sync(force){if(await load()){lastSync=Date.now();const n=stamp();if(force||n!==sig){sig=n;refresh()}}}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&(S.admin||S.me)&&Date.now()-lastSync>15000)sync()});
async function db(q,ok){document.body.classList.add('busy');try{return await db0(q,ok)}finally{document.body.classList.remove('busy')}}
async function db0(q,ok){const list=[].concat(q);const res=await Promise.all(list);const bad=res.find(x=>x.error);if(bad){console.warn(bad.error);toast('حصلت مشكلة: '+(bad.error.message||'جرّب تاني'));return null}if(ok)toast(ok);await sync();return res}
let tm;const reload=()=>{clearTimeout(tm);tm=setTimeout(sync,400)};
let live=false;function goLive(){if(live)return;live=true;try{S.sb.channel('ar').on('postgres_changes',{event:'*',schema:'public'},reload).subscribe()}catch{}setInterval(()=>{if(!document.hidden&&(S.admin||S.me))sync()},60000)}

/* ---- header / routing ---- */
function drawHdr(){const x=$('#hdr');x.replaceChildren();const out=h('button',{class:'btn sm hbtn',onclick:logout},ic('out',15),'خروج');
 const bell=['on','off','blocked','ios'].includes(S.push)?h('button',{class:'btn sm hbtn bell'+(S.push==='on'?' on':''),title:S.push==='on'?'الإشعارات شغّالة':'فعّل الإشعارات',onclick:S.push==='on'?()=>confirmBox('تقفل الإشعارات على الجهاز ده؟',disablePush,'قفل'):enablePush},ic(S.push==='on'?'bell':'belloff',15),h('span',{class:'btxt'},S.push==='on'?'الإشعارات شغّالة':'فعّل الإشعارات')):new Text('');
 if(S.admin)x.append(h('span',{class:'pill'},'وضع المسؤول'),' ',bell,' ',out);else if(S.me){const r=S.refs.find(r=>r.id===S.me);x.append(h('span',{class:'pill'},r?r.name:''),' ',bell,' ',out)}}
async function logout(){try{if(PUSH_OK&&CFG.vapid){const reg=await navigator.serviceWorker.getRegistration();const sub=reg&&await reg.pushManager.getSubscription();if(sub)await S.sb.rpc('drop_push_sub',{p_endpoint:sub.endpoint})}}catch{}S.push='';await S.sb.auth.signOut();S.admin=false;S.me=null;S.refs=[];S.assigns=[];S.slots=[];S.tpls=[];S.teams={};S.open={};S.rOpen={};drawHdr();mountLogin()}
function route(){if(S.admin)return mountAdmin();if(S.me)return drawReferee();$('#app').replaceChildren(h('div',{class:'empty card'},h('h2',{},'حسابك مش مربوط بحكم'),'تواصل مع المسؤول.',h('div',{style:'margin-top:10px'},h('button',{class:'btn gh',onclick:logout},'خروج'))))}
function refresh(){if(S.admin)updAdmin();else if(S.me)drawReferee();drawHdr()}
async function enter(){const{data:{session}}=await S.sb.auth.getSession();if(!session){drawHdr();mountLogin();return}
 const a=await S.sb.rpc('am_i_admin');S.admin=!!a.data;if(!await load()){$('#app').replaceChildren(h('p',{class:'err',style:'text-align:center;margin-top:40px'},'مش قادر أوصل للسيرفر دلوقتي.'),h('div',{style:'text-align:center'},h('button',{class:'btn',onclick:enter},'جرّب تاني')));return}
 S.me=S.admin?null:(S.refs[0]?.id||null);sig=stamp();lastSync=Date.now();drawHdr();route();goLive();syncPush()}

/* ---- login / register ---- */
function mountLogin(mode='login'){const reg=mode==='reg';const em=h('input',{type:'email',placeholder:'الإيميل',autocomplete:'email',dir:'ltr'});const pw=h('input',{type:'password',placeholder:reg?'اختار باسورد (٨ حروف على الأقل)':'الباسورد',autocomplete:reg?'new-password':'current-password'});const cd=h('input',{placeholder:'كود الحكم',autocomplete:'off',style:'text-align:center;letter-spacing:3px;font-weight:800;text-transform:uppercase'});const err=h('div',{class:'err'});const eye=h('button',{type:'button',class:'eye',tabindex:'-1',title:'اظهار / اخفاء الباسورد',onclick:()=>{const sh=pw.type==='password';pw.type=sh?'text':'password';eye.replaceChildren(ic(sh?'eyeoff':'eye',19))}},ic('eye',19));
 const btn=h('button',{class:'btn',onclick:go},reg?'تسجيل':'دخول');
 async function go(){err.textContent='';const email=em.value.trim().toLowerCase();if(!email||!pw.value){err.textContent='اكتب الإيميل والباسورد.';return}if(reg&&pw.value.length<8){err.textContent='الباسورد لازم يكون ٨ حروف على الأقل.';return}btn.disabled=true;
  if(reg){const r=await S.sb.auth.signUp({email,password:pw.value,options:{data:{code:cd.value.trim().toUpperCase()}}});
   if(r.error){err.textContent='التسجيل مرفضش: اتأكد إن الكود صح ولسه ما اتستخدمش (وإن الإيميل هو اللي المسؤول سجّله، لو سجّل إيميل).';btn.disabled=false;return}
   if(!r.data.session){const l=await S.sb.auth.signInWithPassword({email,password:pw.value});if(l.error){err.textContent='الحساب اتعمل بس محتاج تأكيد إيميل — المسؤول لازم يقفل "Confirm email" في Supabase.';btn.disabled=false;return}}}
  else{const l=await S.sb.auth.signInWithPassword({email,password:pw.value});if(l.error){err.textContent='الإيميل أو الباسورد غلط.';btn.disabled=false;return}}
  await enter()}
 [em,pw,cd].forEach(i=>i.addEventListener('keydown',e=>{if(e.key==='Enter')go()}));
 const ball='<svg class="ball" width="64" height="64" viewBox="0 0 48 48"><circle cx="24" cy="24" r="22" fill="#F77F00"/><g fill="none" stroke="#14213D" stroke-width="2.2"><path d="M2 24h44M24 2v44"/><path d="M8 8c10 8 10 24 0 32M40 8c-10 8-10 24 0 32"/></g></svg>';
 const card=h('div',{class:'card login'},h('h2',{style:'text-align:center'},reg?'تسجيل أول مرة':'تسجيل الدخول'),h('p',{class:'muted',style:'text-align:center'},reg?'اكتب الإيميل والكود اللي المسؤول بعتهولك.':'للحكام والمسؤول.'),h('div',{class:'fld'},em),reg?h('div',{class:'fld'},cd):null,h('div',{class:'fld'},h('div',{class:'pwrap'},pw,eye)),err,btn,h('div',{style:'margin-top:12px;text-align:center'},h('button',{class:'btn sm gh',onclick:()=>mountLogin(reg?'login':'reg')},reg?'عندي حساب — دخول':'أول مرة؟ سجّل')));
 $('#app').replaceChildren(card);card.insertAdjacentHTML('afterbegin',ball)}

/* ---- referee view ---- */
const stTag=s=>h('span',{class:'tag '+(s==='accepted'?'ok':s==='declined'?'no':'wt')},s==='accepted'?'وافق ✓':s==='declined'?'رفض ✕':'مستني الرد');
function drawReferee(){const A=$('#app');const r=S.refs.find(r=>r.id===S.me);if(!r)return;const td=todayStr();
 const mine=S.slots.filter(s=>s.refId===r.id).map(s=>({s,a:S.assigns.find(x=>x.id===s.assignId)})).filter(x=>x.a);
 const up=mine.filter(x=>x.a.date>=td),old=mine.filter(x=>x.a.date<td);
 const cn={acc:0,pen:0,dec:0};up.forEach(x=>cn[x.s.status==='accepted'?'acc':x.s.status==='declined'?'dec':'pen']++);
 const mo=mine.filter(x=>x.s.status==='accepted'&&monthKey(x.a)===td.slice(0,7)).length;
 const card=({s,a},arch)=>{const past=dtOf(a)<new Date(Date.now()-3*3600e3);const tm=S.teams[a.id]?S.teams[a.id].filter(t=>!t.me):null;const op=!!S.rOpen[a.id];const can=!!(tm&&tm.length);
  return h('div',{class:'card gm st-'+s.status+(can?' tmc':''),onclick:can?(e=>{if(e.target.closest('button,a,textarea'))return;S.rOpen[a.id]=!S.rOpen[a.id];drawReferee()}):null},
   h('div',{class:'hd'},h('div',{class:'big'},a.type),h('div',{style:'flex:1'}),stTag(s.status),a.editedAt&&s.status==='pending'&&!arch?h('span',{class:'tag'},'اتعدّلت'):null),
   h('div',{class:'det'},h('span',{},ic('cal'),fmtDate(a.date)),h('span',{},ic('clock'),fmtTime(a.time)),h('span',{},ic('pin'),a.venue)),
   a.note?h('div',{class:'muted'},a.note):null,
   a.deadline&&!arch?h('div',{class:'muted dl'},ic('alarm',15),(isLocked(a)?'انتهت مهلة الرد: ':'آخر ميعاد للرد: ')+fmtDT(a.deadline)):null,
   s.by==='auto'?h('div',{class:'muted'},'اتسجّل رفض تلقائي لانتهاء المهلة.'):null,
   s.by==='admin'&&s.status!=='pending'?h('div',{class:'muted'},'(الرد ده اتعدّل من المسؤول)'):null,
   s.note&&s.by!=='auto'?h('div',{class:'muted'},'ملاحظتك: '+s.note):null,
   tm?h('div',{class:'tmrow'},ic('users',15),can?`مين معايا؟ (${tm.length})`:'انت الحكم الوحيد في التعيينة دي',can?h('span',{class:'chev'+(op?' up':'')},ic('chev',16)):null):null,
   op&&can?h('div',{class:'tms'},tm.map(t=>h('span',{class:'tm '+t.status},t.name,t.status==='declined'?' (رفض)':t.status==='pending'?' (لسه)':''))):null,
   arch?null:(past||isLocked(a)?h('div',{class:'muted'},past?'الماتش ده خلص.':'انتهت مهلة الرد — أي تعديل من المسؤول بس.'):h('div',{class:'acts',style:'margin-top:8px'},s.status!=='accepted'?h('button',{class:'btn grn',onclick:()=>respond(s,'accepted')},'موافق ✓'):null,s.status!=='declined'?h('button',{class:'btn red',onclick:()=>decline(s)},'مش هقدر ✕'):null)))};
 const byDt=(x,y)=>dtOf(x.a)-dtOf(y.a);const sec=(t,l)=>l.length?[h('h3',{},t,h('span',{class:'cnt'},l.length)),...l.map(x=>card(x))]:[];
 let body;
 if(S.rtab==='up'){body=up.length?[...sec('محتاجة ردك',up.filter(x=>x.s.status==='pending').sort(byDt)),...sec('مؤكدة',up.filter(x=>x.s.status==='accepted').sort(byDt)),...sec('مرفوضة',up.filter(x=>x.s.status==='declined').sort(byDt))]:[h('div',{class:'empty card'},'مفيش تعيينات قادمة. أول ما المسؤول يعيّنك هتظهر هنا.')]}
 else{const o=old.sort((x,y)=>dtOf(y.a)-dtOf(x.a));body=[];let mk='';o.forEach(x=>{const k=monthKey(x.a);if(k!==mk){mk=k;const n=o.filter(y=>monthKey(y.a)===k&&y.s.status==='accepted').length;body.push(h('h3',{},fmtMonth(k),h('span',{class:'cnt'},'نزلت '+n)))}body.push(card(x,true))});if(!o.length)body=[h('div',{class:'empty card'},'سجلّك فاضي. الماتشات بتتنقل هنا أول ما يومها يخلص.')]}
 A.replaceChildren(h('div',{class:'card hero'},h('div',{class:'person'},h('div',{class:'av'},r.name[0]),h('div',{class:'pi'},h('b',{style:'font-size:18px'},r.name),h('span',{class:'muted'},'منطقة '+(r.area||'—')),h('span',{class:'muted'},'نزلت '+mo+' ماتش الشهر ده')))),
  h('div',{class:'stats'},h('div',{},h('div',{class:'big-n'},cn.acc),h('span',{},'ماتشات مؤكدة')),h('div',{},h('div',{class:'big-n'},cn.pen),h('span',{},'مستنية ردك')),h('div',{},h('div',{class:'big-n'},cn.dec),h('span',{},'رفضتها'))),
  h('div',{class:'seg'},[['up','القادمة',up.length],['past','سجلّي',old.length]].map(([k,l,n])=>h('button',{class:S.rtab===k?'on':'',onclick:()=>{S.rtab=k;drawReferee()}},l,h('span',{class:'n'},n)))),
  ...body)}
const respond=async(s,status,note='')=>{const prev={status:s.status,note:s.note,by:s.by};s.status=status;s.note=note;s.by='ref';drawReferee();const r=await S.sb.rpc('respond',{p_slot:s.id,p_status:status,p_note:note});if(r.error){Object.assign(s,prev);drawReferee();toast(/deadline/.test(r.error.message||'')?'انتهت مهلة الرد — التعديل من المسؤول بس':/game passed/.test(r.error.message||'')?'الماتش ده عدّى':'مقدرتش أسجّل الرد — جرّب تاني');sync();return}toast(status==='accepted'?'تم التأكيد ✓':'تم تسجيل الرفض');sync()};
function decline(s){const n=h('textarea',{rows:2,placeholder:'السبب (اختياري)'});modal('مش هتقدر تنزل الماتش؟',h('div',{class:'fld'},n),c=>[h('button',{class:'btn red',onclick:()=>{c();respond(s,'declined',n.value.trim())}},'تأكيد الرفض'),h('button',{class:'btn gh',onclick:c},'رجوع')])}

/* ---- admin shell ---- */
function mountAdmin(){$('#app').replaceChildren(h('nav',{class:'tabs',id:'tabs','aria-label':'الأقسام'}),h('div',{id:'pane'}));drawTabs();mountTab()}
function drawTabs(){const t=$('#tabs');if(!t)return;const td=todayStr();const decl=S.slots.filter(x=>{if(x.status!=='declined')return false;const a=S.assigns.find(y=>y.id===x.assignId);return a&&a.date>=td}).length;
 t.replaceChildren(...[['refs','users','الحكام'],['new','add','تعيين جديد'],['list','list','التعيينات'],['arch','arch','الأرشيف']].map(([k,i,l])=>h('button',{class:'tab'+(S.tab===k?' on':''),onclick:()=>{S.tab=k;drawTabs();mountTab()}},ic(i,20),h('span',{},l),k==='list'&&decl?h('span',{class:'bdg'},decl):null)))}
function mountTab(){({refs:mountRefs,new:mountNew,list:mountList,arch:mountArch})[S.tab]()}
function updAdmin(){drawTabs();({refs:updRefs,new:updNew,list:updList,arch:updArch})[S.tab]()}

/* ---- admin: referees ---- */
function mountRefs(){const p=$('#pane');const q=h('input',{placeholder:'ابحث بالاسم…',value:S.rQ,oninput:e=>{S.rQ=e.target.value;updRefs()}});
 p.replaceChildren(h('div',{class:'row',style:'align-items:center;margin-bottom:4px'},h('div',{style:'flex:2'},q),h('div',{style:'flex:1;min-width:120px'},h('button',{class:'btn',style:'width:100%;justify-content:center',onclick:()=>editRef()},ic('add',16),'إضافة حكم')),h('div',{style:'flex:1;min-width:120px'},h('button',{class:'btn sec',style:'width:100%;justify-content:center',onclick:importXlsx},ic('upl',16),'استيراد Excel')),h('div',{style:'flex:1;min-width:120px'},h('button',{class:'btn sec',style:'width:100%;justify-content:center',onclick:inviteAll},ic('send',16),'دعوة الكل'))),h('div',{class:'chips',id:'rchips'}),h('div',{id:'rlist'}));updRefs()}
function updRefs(){const ch=$('#rchips'),ls=$('#rlist');if(!ch)return;const areas=areasList();ch.replaceChildren(...['all',...areas].map(a=>h('button',{class:'chip'+(S.aFilter===a?' on':''),onclick:()=>{S.aFilter=a;updRefs()}},a==='all'?`الكل (${S.refs.length})`:`${a} (${S.refs.filter(r=>r.area===a).length})`)));
 const q=S.rQ.trim();const list=S.refs.filter(r=>(S.aFilter==='all'||r.area===S.aFilter)&&(!q||r.name.includes(q)));
 if(!S.refs.length){ls.replaceChildren(h('div',{class:'empty card'},h('h2',{},'ابدأ بإضافة الحكام'),'دوس "+ إضافة حكم" أو "استيراد Excel". كل حكم بيتعمله كود تبعته له.'));return}
 if(!list.length){ls.replaceChildren(h('div',{class:'empty'},'مفيش نتايج.'));return}
 const out=[];const grp=(t,l)=>{out.push(h('h3',{class:'gh3'},t,h('span',{class:'cnt'},l.length)));l.sort((a,b)=>a.name.localeCompare(b.name,'ar')).forEach(r=>out.push(refRow(r)))};
 areasList().filter(a=>list.some(r=>r.area===a)).forEach(a=>grp('منطقة '+a,list.filter(r=>r.area===a)));const noA=list.filter(r=>!r.area);if(noA.length)grp('من غير منطقة',noA);ls.replaceChildren(...out)}
function refRow(r){const st=stats(r.id);const act=!!r.userId;return h('div',{class:'card'},h('div',{class:'person'},h('div',{class:'av'},r.name[0]),h('div',{class:'pi'},h('b',{},r.name),h('span',{class:'muted'},[r.phone,r.email].filter(Boolean).join(' · ')||'—'),h('div',{},h('span',{class:'tag '+(act?'ok':'wt')},act?'الحساب مفعّل':'لسه ما سجّلش'),h('span',{class:'tag'},'نزل '+st.acc+' ماتش'),st.pen?h('span',{class:'tag wt'},st.pen+' مستني'):null,st.dec?h('span',{class:'tag no'},st.dec+' رفض'):null)),
  h('div',{class:'acts'},h('button',{class:'btn sm sec',onclick:()=>inviteBox(r)},'دعوة'),h('button',{class:'btn sm gh',onclick:()=>editRef(r)},'تعديل'),h('button',{class:'btn sm red',onclick:()=>confirmBox(`هتمسح ${r.name} وكل تعييناته؟`,()=>db(S.sb.from('referees').delete().eq('id',r.id),'اتمسح'),'مسح')},'مسح'))))}
function editRef(r){const e=!!r;const f={name:h('input',{value:r?.name||'',placeholder:'اسم الحكم'}),area:h('input',{value:r?.area||'',list:'arl',placeholder:'أكتوبر / المهندسين / …'}),phone:h('input',{value:r?.phone||'',type:'tel',placeholder:'01xxxxxxxxx (للواتساب)'}),email:h('input',{value:r?.email||'',type:'email',dir:'ltr',placeholder:'اختياري — لو كتبته لازم الحكم يسجّل بيه'})};
 const dl=h('datalist',{id:'arl'},areasList().map(a=>h('option',{value:a})));const fl=(l,i)=>h('div',{class:'fld'},h('label',{},l),i);
 modal(e?'تعديل بيانات الحكم':'إضافة حكم',h('div',{},fl('الاسم',f.name),fl('المنطقة (جروب)',f.area),dl,fl('رقم الموبايل',f.phone),fl('الإيميل',f.email)),c=>[h('button',{class:'btn',onclick:async()=>{const d={name:f.name.value.trim(),area:f.area.value.trim(),phone:f.phone.value.trim(),email:f.email.value.trim().toLowerCase()||null};if(!d.name){toast('اكتب الاسم');return}
  if(e){if(await db(S.sb.from('referees').update(d).eq('id',r.id),'اتحفظ ✓'))c()}else{const x=await S.sb.from('referees').insert(d).select().single();if(x.error){toast('مقدرتش أضيفه: '+(x.error.message.includes('duplicate')?'الإيميل ده مستخدم':x.error.message));return}toast('اتضاف ✓');await sync();c();inviteBox(mRef(x.data))}}},'حفظ'),h('button',{class:'btn gh',onclick:c},'إلغاء')])}
function inviteAll(){const list=S.refs.filter(r=>!r.userId).sort((x,y)=>(x.area||'').localeCompare(y.area||'','ar')||x.name.localeCompare(y.name,'ar'));
 if(!list.length){toast('كل الحكام سجّلوا خلاص ✓');return}
 const done=new Set();const body=h('div',{},h('p',{class:'muted'},`${list.length} حكم لسه ما سجّلش. دوس واتساب جنب كل اسم، هيفتح الرسالة جاهزة وانت تدوس Send. ابعت كل كود لصاحبه بس.`),...list.map(r=>{const w=h('a',{class:'btn sm grn',href:wa(r.phone,inviteMsg(r)),target:'_blank',rel:'noopener',onclick:()=>{done.add(r.id);w.textContent='اتفتح ✓';w.style.opacity='.55'}},'واتساب');
  return h('div',{class:'slot'},h('div',{class:'nm'},r.name,h('span',{class:'muted'},' · '+(r.area||'من غير منطقة'))),r.phone?null:h('span',{class:'tag wt'},'مفيش موبايل'),w,h('button',{class:'btn sm gh',onclick:()=>copy(inviteMsg(r))},'نسخ'))}));
 modal('دعوة الحكام اللي لسه ما سجّلوش',body,c=>[h('button',{class:'btn',onclick:c},'قفل')])}
function inviteBox(r){const m=inviteMsg(r);modal('دعوة '+r.name,h('div',{},h('p',{class:'muted'},'كود الحكم: ',h('b',{style:'font-size:20px;letter-spacing:3px;color:var(--ord)'},r.code)),h('div',{class:'msgbox'},m),h('p',{class:'muted'},'ابعتها له واتساب. هو بيسجّل بالإيميل والكود ويختار الباسورد.')),c=>[h('a',{class:'btn grn',href:wa(r.phone,m),target:'_blank',rel:'noopener'},'واتساب'),r.email?h('a',{class:'btn sec',href:'mailto:'+r.email+'?subject='+encodeURIComponent('دعوة Assign Refers')+'&body='+encodeURIComponent(m)},'إيميل'):null,h('button',{class:'btn gh',onclick:()=>copy(m)},'نسخ'),h('button',{class:'btn gh',onclick:c},'قفل')])}

/* ---- Excel import ---- */
function loadXLSX(){return window.XLSX?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement('script');s.src='vendor/xlsx.full.min.js?v=11';s.onload=ok;s.onerror=no;document.head.append(s)})}
function importXlsx(){const fi=h('input',{type:'file',accept:'.xlsx,.xls,.csv'});const out=h('div',{});let closeM;const key=(o,re)=>Object.keys(o).find(k=>re.test(String(k).trim()));
 fi.onchange=async()=>{const f=fi.files[0];if(!f)return;if(f.size>2*1024*1024){out.replaceChildren(h('p',{class:'err'},'الملف كبير (أقصى حجم ٢ ميجا).'));return}if(!/\.(xlsx|xls|csv)$/i.test(f.name)){out.replaceChildren(h('p',{class:'err'},'نوع الملف مش مدعوم. استخدم Excel أو CSV.'));return}out.replaceChildren(h('p',{class:'muted'},'بقرا الملف…'));
  try{await loadXLSX();const wb=XLSX.read(await f.arrayBuffer(),{type:'array'});const raw=XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]],{defval:'',raw:true});if(!raw.length){out.replaceChildren(h('p',{class:'err'},'الملف فاضي.'));return}if(raw.length>1000){out.replaceChildren(h('p',{class:'err'},'الملف فيه أكتر من ١٠٠٠ صف. قسّمه لملفات أصغر.'));return}
   const k0=Object.keys(raw[0]);const kn=key(raw[0],/اسم|name/i)||k0[0],ka=key(raw[0],/منطقة|جروب|مجموعة|area|group/i),kp=key(raw[0],/موبايل|تليفون|هاتف|رقم|phone|mobile|tel/i),ke=key(raw[0],/ميل|email|mail/i);
   const ph=v=>{let s=String(v??'').trim();if(/^\d{10}$/.test(s)&&s[0]==='1')s='0'+s;return s};
   const rows=raw.map(r=>({name:String(r[kn]??'').trim(),area:ka?String(r[ka]??'').trim():'',phone:kp?ph(r[kp]):'',email:ke?String(r[ke]??'').trim().toLowerCase():''})).filter(r=>r.name);
   rows.forEach(r=>r.dup=S.refs.some(x=>x.name===r.name&&(!r.phone||!x.phone||x.phone===r.phone)));const fresh=rows.filter(r=>!r.dup);
   out.replaceChildren(...[h('p',{},`لقيت ${rows.length} اسم — الجداد: ${fresh.length}${rows.length-fresh.length?` (اتجاهل ${rows.length-fresh.length} موجودين قبل كده)`:''}`),h('div',{style:'max-height:220px;overflow:auto'},...rows.slice(0,60).map(r=>h('div',{class:'slot'},h('div',{class:'nm'},r.name),h('span',{class:'tag '+(r.dup?'gr':'')},r.dup?'موجود':(r.area||'من غير منطقة')),h('span',{class:'muted'},r.phone)))),rows.length>60?h('p',{class:'muted'},'… والباقي'):null,
    h('button',{class:'btn',style:'margin-top:8px',disabled:!fresh.length,onclick:async()=>{if(await db(S.sb.from('referees').insert(fresh.map(r=>({name:r.name,area:r.area,phone:r.phone,email:r.email||null}))),`اتضاف ${fresh.length} حكم ✓`))closeM()}},`استيراد ${fresh.length} حكم`)].filter(Boolean))}
  catch(e){console.warn(e);out.replaceChildren(h('p',{class:'err'},'مقدرتش أقرا الملف. اتأكد إنه Excel أو CSV.'))}};
 closeM=modal('استيراد الحكام من Excel',h('div',{},h('p',{class:'muted'},'الشيت الأول بس. الأعمدة (العناوين في أول صف): الاسم، المنطقة، الموبايل، والإيميل (اختياري). لو مفيش عنوان للاسم بياخد أول عمود. الأسماء الموجودة بتتجاهل.'),h('div',{class:'fld'},fi),out),c=>[h('button',{class:'btn gh',onclick:c},'قفل')])}

/* ---- admin: new assignment ---- */
const dstr=off=>{const d=new Date();d.setDate(d.getDate()+off);return `${d.getFullYear()}-${pad2(d.getMonth()+1)}-${pad2(d.getDate())}`};
function dlFrom(hrs){const I=S.I;if(!I||!I.when.value)return false;I.deadline.value=toLocalInput(new Date(new Date(I.when.value).getTime()-hrs*3600e3).toISOString());return true}
function whenChanged(){const I=S.I;const pv=$('#dprev');if(pv)pv.textContent=I.when.value?fmtDate(I.when.value.slice(0,10))+' — '+fmtTime(I.when.value.slice(11,16)):'';if(S.autoDl!=null)dlFrom(S.autoDl)}
function setWhen(date,time){const I=S.I;const cur=I.when.value||'';I.when.value=(date||cur.slice(0,10)||dstr(1))+'T'+(time||cur.slice(11,16)||'18:00');whenChanged()}
function applyTpl(t){const I=S.I;I.type.value=t.type;I.venue.value=t.venue;I.note.value=t.note||'';
 if(t.time)setWhen(null,t.time);
 if(t.dh){S.autoDl=t.dh;dlFrom(t.dh)}else{S.autoDl=null;I.deadline.value=''}
 whenChanged();toast('اتحمّل قالب «'+t.name+'» — اختار اليوم والحكام')}
function updTpl(){const t=$('#tchips');if(!t)return;
 t.replaceChildren(...[...S.tpls.map(x=>h('button',{class:'chip tp',onclick:()=>applyTpl(x)},x.name)),h('button',{class:'chip add',onclick:saveTpl},ic('add',13),'حفظ الحالي كقالب'),S.tpls.length?h('button',{class:'chip',onclick:manageTpl},'تعديل القوالب'):null].filter(Boolean));
 const th=$('#thint');if(th)th.textContent=!S.tplOk?'⚠ القوالب محتاجة تشغّل ملف update3.sql في Supabase مرة واحدة.':S.tpls.length?'دوس على قالب يملّي النوع والمكان والساعة، وانت تختار اليوم والحكام.':'املا النوع والمكان والساعة تحت، وبعدين "حفظ الحالي كقالب" عشان تستخدمه بضغطة بعد كده.'}
function saveTpl(){const I=S.I;const type=I.type.value.trim(),venue=I.venue.value.trim();if(!type||!venue){toast('اكتب النوع والمكان الأول');return}
 if(!S.tplOk){toast('شغّل update3.sql في Supabase الأول');return}
 const nm=h('input',{value:type+' – '+venue});const hasT=!!I.when.value;const wt=h('input',{type:'checkbox',checked:hasT,disabled:!hasT,style:'width:18px;height:18px;accent-color:var(--or)'});
 modal('حفظ كقالب',h('div',{},h('div',{class:'fld'},h('label',{},'اسم القالب'),nm),h('label',{style:'display:flex;gap:8px;align-items:center;font-size:14px'},wt,'احفظ الساعة كمان'+(hasT?' ('+fmtTime(I.when.value.slice(11,16))+')':' (اختار موعد الأول)')),h('p',{class:'muted'},'الملاحظة وميعاد الرد (قبل الماتش بكام ساعة) بيتحفظوا مع القالب لو موجودين.')),c=>[h('button',{class:'btn',onclick:async()=>{const name=nm.value.trim();if(!name){toast('اكتب اسم للقالب');return}
  let dh=null;if(I.deadline.value&&I.when.value){const x=Math.round((new Date(I.when.value)-new Date(I.deadline.value))/3600e3);if(x>0)dh=x}
  if(await db(S.sb.from('templates').insert({name,type,venue,game_time:wt.checked&&hasT?I.when.value.slice(11,16):null,note:I.note.value.trim(),deadline_hours:dh}),'اتحفظ القالب ✓'))c()}},'حفظ'),h('button',{class:'btn gh',onclick:c},'إلغاء')])}
function manageTpl(){modal('تعديل القوالب',h('div',{},...S.tpls.map(t=>h('div',{class:'slot'},h('div',{class:'nm'},t.name,h('div',{class:'muted',style:'font-size:12px'},[t.type,t.venue,t.time&&fmtTime(t.time)].filter(Boolean).join(' · '))),h('button',{class:'btn sm red',onclick:()=>confirmBox(`هتمسح قالب «${t.name}»؟`,()=>db(S.sb.from('templates').delete().eq('id',t.id),'اتمسح'),'مسح')},'مسح')))),c=>[h('button',{class:'btn',onclick:c},'تمام')])}
function mountNew(){const p=$('#pane');S.autoDl=null;const I={type:h('input',{list:'tpl',placeholder:'دوري / كأس / ودية…'}),when:h('input',{type:'datetime-local'}),venue:h('input',{placeholder:'اسم النادي أو الصالة'}),note:h('input',{placeholder:'ملاحظة (اختياري)'}),deadline:h('input',{type:'datetime-local'})};S.I=I;
 I.when.addEventListener('input',whenChanged);I.deadline.addEventListener('input',()=>{S.autoDl=null});
 const quick=hrs=>{if(!I.when.value){toast('اختار موعد الماتش الأول');return}S.autoDl=hrs;dlFrom(hrs)};
 const fl=(l,i)=>h('div',{class:'fld'},h('label',{},l),i);const q=h('input',{placeholder:'ابحث عن حكم…',value:S.pQ,oninput:e=>{S.pQ=e.target.value;updNew()}});
 const ch=(l,f)=>h('button',{class:'chip',onclick:f},l);
 p.replaceChildren(h('div',{class:'card tplbar'},h('div',{class:'tt'},ic('tpl',16),'قوالب جاهزة'),h('div',{class:'chips',id:'tchips'}),h('div',{class:'muted',id:'thint'})),
  h('div',{class:'gcols'},
   h('div',{},h('h2',{},'١. اختار الحكام'),h('p',{class:'muted'},'علّم على اللي هيتعيّنوا.'),q,h('div',{class:'chips',id:'pchips'}),h('div',{id:'plist'})),
   h('div',{},h('h2',{},'٢. تفاصيل التعيينة'),h('datalist',{id:'tpl'},['دوري','كأس','ودية','دور مجموعات','نصف نهائي','نهائي'].map(t=>h('option',{value:t}))),fl('نوع التعيينة',I.type),fl('النادي / الصالة',I.venue),fl('موعد الماتش (اليوم والساعة)',I.when),
    h('div',{class:'chips',style:'margin-top:-4px'},ch('النهارده',()=>setWhen(dstr(0))),ch('بكرة',()=>setWhen(dstr(1))),...[[16,'٤'],[17,'٥'],[18,'٦'],[19,'٧'],[20,'٨'],[21,'٩']].map(([hh,l])=>ch(l+' م',()=>setWhen(null,pad2(hh)+':00')))),
    h('div',{class:'when',id:'dprev'}),fl('ملاحظة',I.note),fl('آخر ميعاد للرد (اختياري)',I.deadline),
    h('div',{class:'chips',style:'margin-top:-4px'},ch('قبل الماتش بـ ٢٤ ساعة',()=>quick(24)),ch('قبل بـ ٤٨ ساعة',()=>quick(48)),ch('مسح',()=>{S.autoDl=null;I.deadline.value=''})),
    h('p',{class:'muted'},'بعد الميعاد ده، اللي ماردّش بيتسجّل رفض تلقائي، ومحدش يقدر يغيّر رده غيرك.'))),
  h('div',{class:'bar'},h('div',{id:'pcount',style:'flex:1;font-weight:700'}),h('button',{class:'btn',onclick:submitNew},'تعيين وإرسال')));updNew()}
function updNew(){const pc=$('#pchips');if(!pc)return;updTpl();pc.replaceChildren(...['all',...areasList()].map(a=>h('button',{class:'chip'+(S.pArea===a?' on':''),onclick:()=>{S.pArea=a;updNew()}},a==='all'?'الكل':a)));
 S.pick.forEach(id=>{if(!S.refs.some(r=>r.id===id))S.pick.delete(id)});const q=S.pQ.trim();const list=S.refs.filter(r=>(S.pArea==='all'||r.area===S.pArea)&&(!q||r.name.includes(q))).sort((a,b)=>a.name.localeCompare(b.name,'ar'));
 const pl=$('#plist');if(!S.refs.length)pl.replaceChildren(h('div',{class:'empty card'},'ضيف حكام الأول من تبويب "الحكام".'));else pl.replaceChildren(...list.map(r=>{const on=S.pick.has(r.id);const st=stats(r.id);return h('label',{class:'pk'+(on?' on':'')},h('input',{type:'checkbox',checked:on,onchange:e=>{e.target.checked?S.pick.add(r.id):S.pick.delete(r.id);updNew()}}),h('div',{style:'flex:1'},h('b',{},r.name),h('div',{class:'muted',style:'font-size:12px'},(r.area||'—')+' · نزل '+st.acc)))}));
 $('#pcount').textContent=S.pick.size?`اخترت ${S.pick.size} حكم`:'لسه ماختارتش حد'}
async function submitNew(){const I=S.I;const w=I.when.value;const d={type:I.type.value.trim(),game_date:w.slice(0,10),game_time:w.slice(11,16),venue:I.venue.value.trim(),note:I.note.value.trim(),response_deadline:fromLocalInput(I.deadline.value)};
 if(!d.type||!w||!d.venue)return toast('كمّل: النوع والمكان وموعد الماتش');if(!S.pick.size)return toast('اختار حكم واحد على الأقل');
 if(d.response_deadline&&new Date(d.response_deadline)<new Date())return toast('ميعاد الرد فات خلاص — اختار ميعاد جاي');if(d.response_deadline&&new Date(d.response_deadline)>new Date(w))return toast('ميعاد الرد لازم يكون قبل الماتش');
 const ids=[...S.pick];const x=await S.sb.from('assignments').insert(d).select().single();if(x.error){toast('حصلت مشكلة: '+x.error.message);return}
 const y=await S.sb.from('slots').insert(ids.map(rid=>({assignment_id:x.data.id,referee_id:rid})));if(y.error){toast('حصلت مشكلة: '+y.error.message);return}
 toast('اتعمل التعيين ✓');S.pick=new Set();S.tab='list';S.open[x.data.id]=true;await sync();drawTabs();mountTab();setTimeout(()=>notifyBox(mA(x.data),ids),300)}
function notifyBox(a,ids){const rs=ids.map(i=>S.refs.find(r=>r.id===i)).filter(Boolean);modal('ابعت التعيينة للحكام',h('div',{},h('p',{class:'muted'},'دوس واتساب جنب كل حكم (الرسالة جاهزة). الحكم بيدخل ويرد موافق أو رفض.'),...rs.map(r=>h('div',{class:'slot'},h('div',{class:'nm'},r.name),h('a',{class:'btn sm grn',href:wa(r.phone,assignMsg(a,r)),target:'_blank',rel:'noopener'},'واتساب'),r.email?h('a',{class:'btn sm sec',href:'mailto:'+r.email+'?subject='+encodeURIComponent('تعيين جديد — '+a.type)+'&body='+encodeURIComponent(assignMsg(a,r))},'إيميل'):null,h('button',{class:'btn sm gh',onclick:()=>copy(assignMsg(a,r))},'نسخ')))),c=>[h('button',{class:'btn',onclick:c},'تمام')])}

/* ---- admin: assignments list ---- */
const cntOf=a=>{const sl=S.slots.filter(s=>s.assignId===a.id&&slotRef(s));const c={accepted:0,declined:0,pending:0};sl.forEach(s=>c[s.status]++);return{sl,c}};
const needs=a=>{const{c}=cntOf(a);return c.declined>0||(c.pending>0&&dayDiff(a.date)<=2)};
const matchQ=(a,q)=>[a.type,a.venue].some(t=>t.includes(q))||S.slots.some(s=>s.assignId===a.id&&slotRef(s)&&slotRef(s).name.includes(q));
const pills=(c,n)=>h('div',{class:'mini'},n?[['accepted','chk'],['declined','x'],['pending','clock']].map(([k,i])=>h('span',{class:'mp '+k+(c[k]?'':' z'),title:ST[k]},ic(i,12),c[k])):h('span',{class:'muted',style:'font-size:12px'},'مفيش حكام'));
const stCls=(c,n)=>c.declined?'declined':n&&c.accepted===n?'accepted':n?'pending':'';
function cardHead(a,c,n,open){const t=()=>{S.open[a.id]=!open;S.tab==='arch'?updArch():updList()};return h('div',{class:'ch',role:'button',tabindex:'0',onclick:t,onkeydown:e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();t()}}},h('div',{class:'cd'},h('div',{class:'big'},a.type),h('div',{class:'sub'},fmtShort(a.date)+' · '+fmtTime(a.time)+' · '+a.venue)),pills(c,n),h('span',{class:'chev'+(open?' up':'')},ic('chev',18)))}
function aCard(a){const{sl,c}=cntOf(a);const open=!!S.open[a.id];const card=h('div',{class:'card gm cm st-'+stCls(c,sl.length)+(open?' open':'')},cardHead(a,c,sl.length,open));if(open)card.append(aBody(a,sl,c));return card}
function aBody(a,sl,c){const free=S.refs.filter(r=>!sl.some(s=>s.refId===r.id));
 const tab=S.cardTab[a.id]||(c.pending?'pending':c.accepted?'accepted':'declined');
 const T=[['accepted','وافقوا'],['declined','رفضوا'],['pending','لسه ماردوش']];
 const add=h('select',{class:'addsel'},h('option',{value:''},'+ إضافة حكم'),free.map(r=>h('option',{value:r.id},r.name)));add.onchange=async()=>{if(!add.value)return;const rid=add.value;if(await db(S.sb.from('slots').insert({assignment_id:a.id,referee_id:rid}),'اتضاف'))notifyBox(a,[rid])};
 const rows=sl.filter(s=>s.status===tab).sort((x,y)=>slotRef(x).name.localeCompare(slotRef(y).name,'ar')).map(s=>{const r=slotRef(s);const sel=h('select',{},[['pending','لسه'],['accepted','وافق'],['declined','رفض']].map(([v,l])=>h('option',{value:v,selected:s.status===v},l)));sel.onchange=()=>db(S.sb.from('slots').update({status:sel.value,changed_by:'admin',updated_at:iso()}).eq('id',s.id));
  return h('div',{class:'slot'},h('div',{class:'nm'},r.name,h('span',{class:'muted'},' · '+(r.area||'')),s.note?h('div',{class:'muted',style:'font-size:12px'},'«'+s.note+'»'):null,s.by==='admin'&&s.status!=='pending'?h('div',{class:'muted',style:'font-size:12px'},'(اتعدّل من المسؤول)'):null,s.by==='auto'?h('div',{class:'muted',style:'font-size:12px'},'(رفض تلقائي — انتهت المهلة)'):null),sel,h('a',{class:'btn sm sec',href:wa(r.phone,assignMsg(a,r)),target:'_blank',rel:'noopener',title:'واتساب'},ic('wa',16)),h('button',{class:'btn sm red',title:'شيل من التعيينة',onclick:()=>{if(confirm('تشيل '+r.name+' من التعيينة دي؟'))db(S.sb.from('slots').delete().eq('id',s.id),'اتشال')}},ic('x',15)))});
 return h('div',{class:'cb'},h('div',{class:'det'},h('span',{},ic('cal'),fmtDate(a.date)),a.deadline?h('span',{},ic('alarm'),'آخر رد: '+fmtDT(a.deadline)+(isLocked(a)?' (انتهت)':'')):null),a.note?h('div',{class:'muted'},a.note):null,
  h('div',{class:'cnts'},T.map(([k,l])=>h('button',{class:'cnt '+k+(tab===k?' on':''),onclick:()=>{S.cardTab[a.id]=k;updList()}},h('b',{},c[k]),h('span',{},l)))),
  rows.length?rows:h('div',{class:'muted',style:'padding:8px 0'},sl.length?'مفيش حد في القسم ده.':'لسه ماضفتش حكام للتعيينة دي.'),
  free.length?h('div',{class:'slot'},add):null,
  h('div',{class:'acts',style:'margin-top:10px'},h('button',{class:'btn sm gh',onclick:()=>editAssign(a)},'تعديل التعيينة'),h('button',{class:'btn sm red',onclick:()=>confirmBox('هتمسح التعيينة دي وردود الحكام؟',()=>db(S.sb.from('assignments').delete().eq('id',a.id),'اتمسحت'),'مسح')},'مسح')))}
function mountList(){$('#pane').replaceChildren(h('input',{placeholder:'ابحث بالنوع أو المكان أو اسم حكم…',value:S.lQ,oninput:e=>{S.lQ=e.target.value;updList()}}),h('div',{id:'alist',style:'margin-top:6px'}));updList()}
function updList(){const L=$('#alist');if(!L)return;const td=todayStr();const q=S.lQ.trim();
 if(!S.assigns.length){L.replaceChildren(h('div',{class:'empty card'},h('h2',{},'لسه معملتش أي تعيينة'),'دوس "تعيين جديد" وابدأ.'));return}
 const as=S.assigns.filter(a=>a.date>=td&&(!q||matchQ(a,q)));
 if(!as.length){L.replaceChildren(h('div',{class:'empty card'},q?'مفيش نتايج.':'مفيش تعيينات قادمة. اللي خلصوا في تاب "الأرشيف".'));return}
 const byDt=(x,y)=>dtOf(x)-dtOf(y);const at=as.filter(needs).sort(byDt),rest=as.filter(a=>!needs(a)).sort(byDt);
 const out=[];if(at.length)out.push(h('h3',{class:'att'},ic('alert',16),'محتاج تدخل',h('span',{class:'cnt'},at.length)),...at.map(aCard));
 [['النهارده',d=>d===0],['بكرة',d=>d===1],['الأسبوع ده',d=>d>=2&&d<=7],['بعد كده',d=>d>7]].forEach(([t,f])=>{const l=rest.filter(a=>f(dayDiff(a.date)));if(l.length)out.push(h('h3',{},t,h('span',{class:'cnt'},l.length)),...l.map(aCard))});
 L.replaceChildren(...out)}

/* ---- admin: archive ---- */
function mountArch(){$('#pane').replaceChildren(h('div',{id:'arhead'}),h('div',{id:'arlist'}));updArch()}
function archData(){const td=todayStr();const past=S.assigns.filter(a=>a.date<td);const months=[...new Set(past.map(monthKey))].sort().reverse();
 if(!S.arM||(S.arM!=='all'&&!months.includes(S.arM)))S.arM=months[0]||'all';const q=S.arQ.trim();
 const as=past.filter(a=>(S.arM==='all'||monthKey(a)===S.arM)&&(!q||matchQ(a,q))).sort((x,y)=>dtOf(y)-dtOf(x));
 const per={};as.forEach(a=>S.slots.filter(s=>s.assignId===a.id&&slotRef(s)).forEach(s=>{const r=slotRef(s);const o=per[r.id]||(per[r.id]={r,acc:0,dec:0,pen:0});o[s.status==='accepted'?'acc':s.status==='declined'?'dec':'pen']++}));
 return{past,months,as,per}}
function updArch(){const hd=$('#arhead'),L=$('#arlist');if(!hd)return;const{past,months,as,per}=archData();
 if(!past.length){hd.replaceChildren();L.replaceChildren(h('div',{class:'empty card'},h('h2',{},'الأرشيف فاضي'),'الماتشات بتتنقل هنا أول ما يومها يخلص.'));return}
 const rank=Object.values(per).filter(o=>o.acc).sort((x,y)=>y.acc-x.acc||x.r.name.localeCompare(y.r.name,'ar'));const mx=rank[0]?rank[0].acc:1;
 hd.replaceChildren(h('div',{class:'chips'},...[...months.map(m=>[m,fmtMonth(m)]),['all','كل الشهور']].map(([k,l])=>h('button',{class:'chip'+(S.arM===k?' on':''),onclick:()=>{S.arM=k;updArch()}},l))),
  h('div',{class:'row',style:'align-items:center;margin-bottom:10px'},h('div',{style:'flex:2'},h('input',{placeholder:'ابحث بالنوع أو المكان أو اسم حكم…',value:S.arQ,oninput:e=>{S.arQ=e.target.value;updArch()}})),h('div',{style:'flex:1;min-width:140px'},h('button',{class:'btn sec',style:'width:100%',onclick:()=>exportArch(as,per)},ic('dl',16),'تصدير Excel'))),
  h('div',{class:'card sbox'},h('div',{class:'ch',role:'button',tabindex:'0',onclick:()=>{S.statOpen=!S.statOpen;updArch()}},h('div',{class:'cd'},h('div',{class:'big'},'إحصائية الحكام'),h('div',{class:'sub'},as.length+' ماتش · '+rank.length+' حكم نزلوا')),h('span',{class:'chev'+(S.statOpen?' up':'')},ic('chev',18))),
   S.statOpen?h('div',{class:'cb'},rank.length?rank.map(o=>h('div',{class:'sr'},h('div',{class:'sn'},o.r.name,h('span',{class:'muted'},' · '+(o.r.area||''))),h('div',{class:'sbar'},h('i',{style:'width:'+Math.max(6,o.acc/mx*100)+'%'})),h('b',{},o.acc))):h('div',{class:'muted'},'مفيش بيانات.')):null));
 if(!as.length){L.replaceChildren(h('div',{class:'empty card'},'مفيش نتايج.'));return}
 const out=[];let mk='';as.forEach(a=>{if(S.arM==='all'&&monthKey(a)!==mk){mk=monthKey(a);out.push(h('h3',{},fmtMonth(mk)))}out.push(archCard(a))});L.replaceChildren(...out)}
function archCard(a){const{sl,c}=cntOf(a);const open=!!S.open[a.id];const card=h('div',{class:'card gm cm st-'+stCls(c,sl.length)+(open?' open':'')},cardHead(a,c,sl.length,open));
 if(open){const ord={accepted:0,declined:1,pending:2};const rows=sl.slice().sort((x,y)=>ord[x.status]-ord[y.status]||slotRef(x).name.localeCompare(slotRef(y).name,'ar')).map(s=>{const r=slotRef(s);return h('div',{class:'slot'},h('div',{class:'nm'},r.name,h('span',{class:'muted'},' · '+(r.area||'')),s.note?h('div',{class:'muted',style:'font-size:12px'},'«'+s.note+'»'):null),stTag(s.status))});
  card.append(h('div',{class:'cb'},h('div',{class:'det'},h('span',{},ic('cal'),fmtDate(a.date))),a.note?h('div',{class:'muted'},a.note):null,rows.length?rows:h('div',{class:'muted'},'مفيش حكام متسجلين.'),h('div',{class:'acts',style:'margin-top:10px'},h('button',{class:'btn sm red',onclick:()=>confirmBox('هتمسح الماتش ده من الأرشيف نهائي؟',()=>db(S.sb.from('assignments').delete().eq('id',a.id),'اتمسح'),'مسح')},'مسح'))))}
 return card}
async function exportArch(as,per){if(!as.length){toast('مفيش بيانات للتصدير');return}try{await loadXLSX()}catch{toast('مقدرتش أحمّل مكتبة Excel — اتأكد من النت');return}
 const rows=[];as.slice().sort((x,y)=>dtOf(x)-dtOf(y)).forEach(a=>S.slots.filter(s=>s.assignId===a.id&&slotRef(s)).forEach(s=>{const r=slotRef(s);rows.push({'التاريخ':a.date,'اليوم':new Date(a.date+'T12:00:00').toLocaleDateString('ar-EG',{weekday:'long'}),'الساعة':fmtTime(a.time),'النوع':a.type,'المكان':a.venue,'الحكم':r.name,'المنطقة':r.area,'الحالة':ST[s.status],'ملاحظة':s.note||''})}));
 const sum=Object.values(per).sort((x,y)=>y.acc-x.acc||x.r.name.localeCompare(y.r.name,'ar')).map(o=>({'الحكم':o.r.name,'المنطقة':o.r.area,'نزل':o.acc,'رفض':o.dec,'ماردّش':o.pen}));
 const wb=XLSX.utils.book_new();wb.Workbook={Views:[{RTL:true}]};XLSX.utils.book_append_sheet(wb,XLSX.utils.json_to_sheet(rows.length?rows:[{}]),'الماتشات');XLSX.utils.book_append_sheet(wb,XLSX.utils.json_to_sheet(sum.length?sum:[{}]),'ملخص الحكام');
 XLSX.writeFile(wb,'ماتشات-'+(S.arM==='all'?'الكل':S.arM)+'.xlsx');toast('اتصدّر ✓')}

function editAssign(a){const I={type:h('input',{value:a.type,list:'tpl'}),when:h('input',{type:'datetime-local',value:a.date+'T'+a.time}),venue:h('input',{value:a.venue}),note:h('input',{value:a.note||''}),deadline:h('input',{type:'datetime-local',value:toLocalInput(a.deadline)})};const reset=h('input',{type:'checkbox',checked:true,style:'width:18px;height:18px;accent-color:var(--or)'});const fl=(l,i)=>h('div',{class:'fld'},h('label',{},l),i);
 modal('تعديل التعيينة',h('div',{},h('datalist',{id:'tpl'},['دوري','كأس','ودية','دور مجموعات','نصف نهائي','نهائي'].map(t=>h('option',{value:t}))),fl('النوع',I.type),fl('موعد الماتش (اليوم والساعة)',I.when),fl('النادي / الصالة',I.venue),fl('ملاحظة',I.note),fl('آخر ميعاد للرد (اختياري)',I.deadline),h('p',{class:'muted'},'لو رجّعت حد "لسه" بعد انتهاء الميعاد هيتسجّل رفض تلقائي تاني — حدّث الميعاد الأول.'),h('label',{style:'display:flex;gap:8px;align-items:center;font-size:14px'},reset,'لو غيّرت اليوم/الساعة/المكان: اطلب من الحكام التأكيد من جديد')),c=>[h('button',{class:'btn',onclick:async()=>{const w=I.when.value;const d={type:I.type.value.trim(),game_date:w.slice(0,10),game_time:w.slice(11,16),venue:I.venue.value.trim(),note:I.note.value.trim(),response_deadline:fromLocalInput(I.deadline.value)};if(!d.type||!w||!d.venue)return toast('كمّل البيانات');const changed=d.game_date!==a.date||d.game_time!==a.time||d.venue!==a.venue;if(changed)d.edited_at=iso();
  const ops=[S.sb.from('assignments').update(d).eq('id',a.id)];if(changed&&reset.checked)ops.push(S.sb.from('slots').update({status:'pending',changed_by:'admin',updated_at:iso()}).eq('assignment_id',a.id).neq('status','pending'));
  if(await db(ops,'اتعدّلت ✓'))c()}},'حفظ'),h('button',{class:'btn gh',onclick:c},'إلغاء')])}

/* ---- push notifications ---- */
const PUSH_OK='serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window;
const isIOS=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const isStandalone=()=>window.matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const b64u=t=>{const r=atob((t+'='.repeat((4-t.length%4)%4)).replace(/-/g,'+').replace(/_/g,'/'));return Uint8Array.from([...r].map(c=>c.charCodeAt(0)))};
const pushReg=()=>navigator.serviceWorker.register('sw.js').then(()=>navigator.serviceWorker.ready);
async function pushState(){if(!CFG.vapid)return'none';if(!PUSH_OK)return isIOS&&!isStandalone()?'ios':'unsupported';if(Notification.permission==='denied')return'blocked';if(Notification.permission!=='granted')return'off';
 try{const reg=await pushReg();return(await reg.pushManager.getSubscription())?'on':'off'}catch{return'off'}}
async function refreshPush(){S.push=await pushState();drawHdr()}
async function savePushSub(sub){const j=sub.toJSON();const r=await S.sb.rpc('save_push_sub',{p_endpoint:j.endpoint,p_p256dh:j.keys.p256dh,p_auth:j.keys.auth});if(r.error)throw r.error}
const sameKey=sub=>{try{const k=sub.options&&sub.options.applicationServerKey;if(!k)return true;const a=new Uint8Array(k),b=b64u(CFG.vapid);return a.length===b.length&&a.every((v,i)=>v===b[i])}catch{return true}};
async function ensureSub(reg){let sub=await reg.pushManager.getSubscription();
 if(sub&&!sameKey(sub)){try{await sub.unsubscribe()}catch{}sub=null}
 if(!sub){const mk=()=>reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64u(CFG.vapid)});
  try{sub=await mk()}catch(e){if(e&&e.name==='InvalidStateError'){const old=await reg.pushManager.getSubscription();if(old){try{await old.unsubscribe()}catch{}}sub=await mk()}else throw e}}
 return sub}
const pushWhy=e=>{const n=(e&&(e.name&&e.name!=='Error'?e.name:(e.message||e.code)))||'';return n?' ('+String(n).slice(0,40)+')':''};
async function enablePush(){
 if(S.push==='ios'){modal('الإشعارات على الآيفون',h('div',{},h('p',{},'على iPhone الإشعارات بتشتغل بس لما التطبيق يكون متثبّت على الشاشة الرئيسية:'),h('p',{class:'muted'},'١) دوس زر المشاركة (Share) في Safari.'),h('p',{class:'muted'},'٢) اختار "Add to Home Screen".'),h('p',{class:'muted'},'٣) افتح التطبيق من الأيقونة وفعّل الإشعارات من جوّه.')),c=>[h('button',{class:'btn',onclick:c},'تمام')]);return}
 if(S.push==='blocked'){toast('الإشعارات متقفلة للموقع — فعّلها من إعدادات المتصفح');return}
 try{if(await Notification.requestPermission()!=='granted'){await refreshPush();return}
  const reg=await pushReg();const sub=await ensureSub(reg);
  await savePushSub(sub);toast('الإشعارات اشتغلت ✓')}catch(e){console.warn(e);toast('مقدرتش أفعّل الإشعارات'+pushWhy(e))}
 await refreshPush()}
async function disablePush(){try{const reg=await pushReg();const sub=await reg.pushManager.getSubscription();if(sub){await S.sb.rpc('drop_push_sub',{p_endpoint:sub.endpoint});await sub.unsubscribe()}toast('اتقفلت الإشعارات')}catch(e){console.warn(e)}await refreshPush()}
async function syncPush(){try{if(CFG.vapid&&PUSH_OK&&Notification.permission==='granted'){const reg=await pushReg();const sub=await ensureSub(reg);await savePushSub(sub)}}catch(e){console.warn(e)}await refreshPush()}
if('serviceWorker' in navigator)navigator.serviceWorker.addEventListener('message',e=>{if(e.data&&e.data.type==='resub'&&S.sb)syncPush()});

/* ---- accessibility: labels, pressed/expanded state, current tab (runs after every render) ---- */
let a11yQ=false;const a11yId=()=>'f'+Math.random().toString(36).slice(2,8);
function a11yFix(){a11yQ=false;
 document.querySelectorAll('.fld > label:not([for])').forEach(l=>{const c=l.parentElement.querySelector('input,select,textarea');if(c){if(!c.id)c.id=a11yId();l.htmlFor=c.id}});
 document.querySelectorAll('input:not([aria-label]):not([id]),select:not([aria-label]):not([id]),textarea:not([aria-label]):not([id])').forEach(c=>{const t=c.getAttribute('placeholder')||c.title||(c.closest('.pk')&&c.closest('.pk').textContent.trim());if(t)c.setAttribute('aria-label',t)});
 document.querySelectorAll('button:not([aria-label])').forEach(b=>{if(b.textContent.trim()===''||b.classList.contains('bell')){const t=b.title||(b.querySelector('.btxt')&&b.querySelector('.btxt').textContent.trim());if(t)b.setAttribute('aria-label',t)}});
 document.querySelectorAll('.seg button,.chip:not(.add),.cnt').forEach(b=>b.setAttribute('aria-pressed',b.classList.contains('on')?'true':'false'));
 document.querySelectorAll('.tab').forEach(b=>{if(b.classList.contains('on'))b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});
 document.querySelectorAll('.ch[role=button]').forEach(b=>{const c=b.querySelector('.chev');if(c)b.setAttribute('aria-expanded',c.classList.contains('up')?'true':'false')})}
new MutationObserver(()=>{if(!a11yQ){a11yQ=true;queueMicrotask(a11yFix)}}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
document.addEventListener('keydown',e=>{if(e.defaultPrevented||(e.key!=='Enter'&&e.key!==' '))return;const t=e.target;if(t&&t.getAttribute&&t.getAttribute('role')==='button'&&!/^(BUTTON|A|INPUT|SELECT|TEXTAREA)$/.test(t.tagName)){e.preventDefault();t.click()}});

/* ---- boot ---- */
async function boot(){
 if(!CFG.url||!CFG.anon||CFG.url.includes('PROJECT')){$('#app').replaceChildren(h('div',{class:'card empty'},h('h2',{},'لسه الإعداد ناقص'),'افتح ملف config.js وحط رابط Supabase والمفتاح (انظر README).'));return}
 if(!window.supabase){$('#app').replaceChildren(h('div',{class:'card empty'},'مقدرتش أحمّل مكتبة Supabase — اتأكد من النت.'));return}
 S.sb=window.supabase.createClient(CFG.url,CFG.anon);
 await enter();
}
boot();
})();
