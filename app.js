const ROOT = (() => { const p = location.pathname; return p.includes('/admin/') ? '../' : (p.includes('/p/') ? '../' : ''); })();
const IC = {"bed": "<svg viewBox=\"0 0 24 24\" width=\"1em\" height=\"1em\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"vertical-align:-.15em\"><path d=\"M3 18V7M3 14h18v4M21 14v-3a3 3 0 0 0-3-3h-7v6\"/><circle cx=\"7\" cy=\"11\" r=\"1.5\"/></svg>", "bath": "<svg viewBox=\"0 0 24 24\" width=\"1em\" height=\"1em\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"vertical-align:-.15em\"><path d=\"M3 12h18v2a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5zM6 12V6a2 2 0 0 1 4 0M7 19l-1 2M17 19l1 2\"/></svg>", "sqm": "<svg viewBox=\"0 0 24 24\" width=\"1em\" height=\"1em\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"vertical-align:-.15em\"><path d=\"M4 4h16v16H4zM4 9h5M4 14h3M9 4v5M14 4v3\"/></svg>", "pin": "<svg viewBox=\"0 0 24 24\" width=\"1em\" height=\"1em\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"vertical-align:-.15em\"><path d=\"M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z\"/><circle cx=\"12\" cy=\"10\" r=\"2.5\"/></svg>", "home": "<svg viewBox=\"0 0 24 24\" width=\"1em\" height=\"1em\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"vertical-align:-.15em\"><path d=\"M3 11l9-8 9 8M5 10v10h14V10M10 20v-6h4v6\"/></svg>", "key": "<svg viewBox=\"0 0 24 24\" width=\"1em\" height=\"1em\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"vertical-align:-.15em\"><circle cx=\"8\" cy=\"15\" r=\"4\"/><path d=\"M11 12l9-9M16 7l3 3M14 9l2 2\"/></svg>", "cam": "<svg viewBox=\"0 0 24 24\" width=\"1em\" height=\"1em\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"vertical-align:-.15em\"><path d=\"M3 8h4l2-3h6l2 3h4v11H3z\"/><circle cx=\"12\" cy=\"13\" r=\"3.5\"/></svg>", "doc": "<svg viewBox=\"0 0 24 24\" width=\"1em\" height=\"1em\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"vertical-align:-.15em\"><path d=\"M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h7\"/></svg>"};
const COLS = 'id,title,purpose,type,price,area_name,address,bedrooms,bathrooms,size_sqm,floor,finishing,payment_terms,featured,status,images,created_at';
const img = p => !p ? ROOT + 'img/living1.jpg' : (/^https?:/.test(p) ? p : ROOT + p);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const num = n => Number(n).toLocaleString(window.LANG==='en'?'en-US':'ar-EG');
const norm = s => String(s || '').toLowerCase().replace(/[\u064B-\u0652\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/\s+/g, ' ').trim();
function priceHtml(p){ return p.purpose === 'rent' ? `${num(p.price)} ج.م <small>/ شهر</small>` : `${num(p.price)} ج.م`; }
function sbHeaders(token){ return {apikey: CFG.key, Authorization: 'Bearer ' + (token || CFG.key), 'Content-Type': 'application/json'}; }
async function loadProps(){
  const r = await fetch(CFG.url + '/rest/v1/baytak_properties?select=' + COLS + '&order=created_at.desc', {headers: sbHeaders()});
  if(!r.ok) throw new Error(r.status);
  return await r.json();
}
async function loadOne(id){
  if(!/^[0-9a-f-]{36}$/i.test(id || '')) return null;
  const r = await fetch(CFG.url + '/rest/v1/baytak_properties?select=*&id=eq.' + id, {headers: sbHeaders()});
  if(!r.ok) throw new Error(r.status);
  return (await r.json())[0] || null;
}
let _settings;
function loadSettings(){
  if(!_settings) _settings = fetch(CFG.url + '/rest/v1/baytak_settings?select=*&id=eq.1', {headers: sbHeaders()}).then(r => r.ok ? r.json() : []).then(d => { Object.assign(CFG, d[0] || {}); return CFG; }).catch(() => CFG);
  return _settings;
}
function errBox(el, retry){
  el.innerHTML = `<div class="empty" role="alert">تعذر تحميل العقارات دلوقتي. اتأكد من الإنترنت وحاول تاني.<br><br><button class="btn ghost" id="retryBtn">إعادة المحاولة</button></div>`;
  document.getElementById('retryBtn').onclick = retry;
}
function card(p){
  const off = p.status && p.status !== 'available' && p.status !== 'draft' ? `<span class="tag off">${p.purpose==='rent'?'تم التأجير':'تم البيع'}</span>` : '';
  return `<a class="card" href="${ROOT}property.html?id=${encodeURIComponent(p.id)}">
    <div class="ph"><img loading="lazy" decoding="async" width="640" height="480" src="${esc(img((p.images||[])[0]))}" alt="${esc(p.title)}"><span class="tag ${p.purpose==='rent'?'rent':''}">${p.purpose==='rent'?'للإيجار':'للبيع'}</span>${off}</div>
    <div class="body"><h3>${esc(p.title)}</h3><div class="loc">${IC.pin} ${esc(p.area_name)}${p.address?' - '+esc(p.address):''}</div>
    <div class="price">${priceHtml(p)}</div>
    <div class="specs"><span>${IC.bed} ${num(p.bedrooms||0)} غرف</span><span>${IC.bath} ${num(p.bathrooms||0)} حمام</span><span>${IC.sqm} ${num(p.size_sqm||0)} م²</span></div></div></a>`;
}
function applySettings(){
  document.querySelectorAll('[data-phone]').forEach(e => { if(CFG.phone){ e.textContent = CFG.phone; e.href = 'tel:' + CFG.phone; e.style.display = ''; } else e.style.display = 'none'; });
  document.querySelectorAll('[data-wa]').forEach(e => { if(CFG.whatsapp){ e.href = 'https://wa.me/' + CFG.whatsapp; e.style.display = ''; } else e.style.display = 'none'; });
  document.querySelectorAll('[data-email]').forEach(e => { if(CFG.email){ e.textContent = CFG.email; e.href = 'mailto:' + CFG.email; e.style.display = ''; } else e.style.display = 'none'; });
  document.querySelectorAll('[data-addr]').forEach(e => { e.textContent = CFG.address || 'القاهرة، مصر'; });
  if(!location.pathname.includes('/admin/') && !document.getElementById('fab') && (CFG.phone || CFG.whatsapp)){
    const f = document.createElement('div'); f.id = 'fab';
    f.innerHTML = (CFG.whatsapp ? `<a class="fab wa" href="https://wa.me/${esc(CFG.whatsapp)}" target="_blank" rel="noopener" aria-label="واتساب">واتساب</a>` : '') + (CFG.phone ? `<a class="fab" href="tel:${esc(CFG.phone)}" aria-label="اتصل بنا">اتصل</a>` : '');
    document.body.appendChild(f);
  }
}
function initNav(){
  const t = document.querySelector('.menu-toggle'), m = document.querySelector('.menu');
  if(t){ t.onclick = () => { const o = m.classList.toggle('open'); t.setAttribute('aria-expanded', o); }; m.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { m.classList.remove('open'); t.setAttribute('aria-expanded', false); })); document.addEventListener('keydown', e => { if(e.key === 'Escape'){ m.classList.remove('open'); t.setAttribute('aria-expanded', false); } }); }
  const here = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.menu a').forEach(a => { if(a.getAttribute('href').split('#')[0] === here && !a.getAttribute('href').includes('#')) a.classList.add('active'); });
}
async function sendInquiry(form, propertyId){
  await loadSettings(); const msg = form.querySelector('.msg'), btn = form.querySelector('button[type=submit], button:not([type])');
  const d = Object.fromEntries(new FormData(form));
  const show = (c, t) => { msg.className = 'msg ' + c; msg.textContent = t; };
  if(d.website){ show('ok', 'وصلتنا رسالتك.'); return; }
  if(Date.now() - (form._t || 0) < 2500){ show('err', 'استنى ثانيتين وجرّب تاني.'); return; }
  const phone = (d.phone || '').replace(/[\u0660-\u0669]/g, x => x.charCodeAt(0) - 1632).trim();
  if(!d.name || !d.name.trim()){ show('err', 'من فضلك اكتب الاسم'); return; }
  if(!/^(\+?20|0)?1[0125]\d{8}$/.test(phone.replace(/[ ()-]/g, ''))){ show('err', 'اكتب رقم موبايل مصري صحيح (مثال: 01012345678)'); return; }
  btn.disabled = true;
  try{
    const r = await fetch(CFG.url + '/rest/v1/baytak_inquiries', {method:'POST', headers:{...sbHeaders(), Prefer:'return=minimal'}, body: JSON.stringify({name:d.name.trim().slice(0,100), phone, message:(d.message||'').slice(0,1000), property_id: propertyId || null})});
    if(!r.ok) throw new Error(r.status);
    if(CFG.email){ try{ fetch('https://formsubmit.co/ajax/' + encodeURIComponent(CFG.email), {method:'POST', headers:{'Content-Type':'application/json', Accept:'application/json'}, body: JSON.stringify({_subject:'رسالة جديدة من موقع ' + CFG.brand, _template:'table', _captcha:'false', الاسم:d.name.trim().slice(0,100), الموبايل:phone, الرسالة:(d.message||'').slice(0,1000), العقار: propertyId ? CFG.site + 'property.html?id=' + propertyId : 'استفسار عام'})}).catch(()=>{}); }catch(_){} }
    show('ok', 'وصلتنا رسالتك، هنتواصل معاك في أقرب وقت.'); form.reset(); form._t = Date.now();
  }catch(e){ show('err', 'حصلت مشكلة في الإرسال، جرّب تاني بعد شوية.'); }
  btn.disabled = false;
}
function watchForms(){ document.querySelectorAll('form[data-inq]').forEach(f => { f._t = Date.now(); }); }
function headerHtml(){ return `<a class="skip" href="#main">تخطي للمحتوى</a><header class="nav"><div class="wrap"><a class="logo" href="${ROOT}index.html"><span class="mark">${IC.home}</span>${CFG.brand}</a>
<nav class="menu" id="menu" aria-label="القائمة الرئيسية"><a href="${ROOT}index.html">الرئيسية</a><a href="${ROOT}properties.html">العقارات</a><a href="${ROOT}index.html#services">خدماتنا</a><a href="${ROOT}index.html#about">عن الشركة</a><a href="${ROOT}index.html#contact">تواصل معنا</a></nav><button type="button" class="langbtn" onclick="setLang(window.LANG==='en'?'ar':'en')">${window.LANG==='en'?'عربي':'EN'}</button><button class="menu-toggle" aria-label="القائمة" aria-expanded="false" aria-controls="menu">☰</button></div></header>`; }
function footerHtml(){ return `<footer><div class="wrap"><div class="cols"><div><h4>${CFG.brand}</h4><p>شركة عقارات بتساعدك تلاقي بيتك المناسب، بيع وإيجار وتسويق عقاري بأمانة ووضوح.</p></div>
<div><h4>روابط</h4><a href="${ROOT}properties.html">كل العقارات</a><a href="${ROOT}index.html#services">خدماتنا</a><a href="${ROOT}index.html#contact">تواصل معنا</a></div>
<div><h4>تواصل</h4><a data-phone href="#" dir="ltr"></a><a data-wa href="#" target="_blank" rel="noopener">واتساب</a><a data-email href="#"></a><span data-addr>القاهرة، مصر</span></div></div>
<div class="copy">© ${new Date().getFullYear()} ${CFG.brand}. جميع الحقوق محفوظة.</div></div></footer>`; }
document.addEventListener('DOMContentLoaded', () => {
  const h = document.getElementById('site-header'); if(h) h.outerHTML = headerHtml();
  const f = document.getElementById('site-footer'); if(f) f.outerHTML = footerHtml();
  document.querySelectorAll('[data-ic]').forEach(e => e.innerHTML = IC[e.dataset.ic]);
  initNav(); watchForms(); applySettings();
  loadSettings().then(applySettings);
});

window.addEventListener('error', e => { try{ if(!document.querySelector('header.nav') && !document.getElementById('lg')){ const d=document.createElement('div'); d.id='lg'; d.style.cssText='padding:40px 20px;text-align:center;font-family:sans-serif'; d.innerHTML='<p>حصلت مشكلة في التحميل.</p><p><button onclick="(async()=>{try{const k=await caches.keys();await Promise.all(k.map(x=>caches.delete(x)));const r=await navigator.serviceWorker.getRegistrations();await Promise.all(r.map(x=>x.unregister()))}catch(_){}location.reload()})()" style="padding:10px 22px;border-radius:12px;border:0;background:#2f6b6a;color:#fff;font-size:1rem">إعادة المحاولة</button></p>'; document.body.appendChild(d);} }catch(_){} });

(function(){ if(location.pathname.includes('/admin/')) return; const b=document.createElement('div'); b.className='demobar'; b.textContent='نسخة تجريبية من موقع عقارات جاهز للتخصيص باسم وبيانات شركتك'; document.body.insertBefore(b, document.body.firstChild); })();
