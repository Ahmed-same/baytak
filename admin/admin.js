const $ = id => document.getElementById(id);
let S = JSON.parse(sessionStorage.getItem('bk_sess') || 'null');
let PROPS = [], INQ = [], editing = null, curImgs = [], origImgs = [], busy = false;
const saveSess = s => { S = s; if(s) sessionStorage.setItem('bk_sess', JSON.stringify(s)); else sessionStorage.removeItem('bk_sess'); };
const banner = t => { const b = $('banner'); b.textContent = t || ''; b.style.display = t ? 'block' : 'none'; };
class AuthErr extends Error {}
async function auth(path, body){
  const r = await fetch(CFG.url + '/auth/v1/' + path, {method:'POST', headers:{apikey:CFG.key,'Content-Type':'application/json'}, body: JSON.stringify(body)});
  const d = await r.json().catch(() => ({})); if(!r.ok) throw new Error(d.msg || d.error_description || 'error'); return d;
}
const fromAuth = d => ({access:d.access_token, refresh:d.refresh_token, exp: Date.now() + (d.expires_in - 60) * 1000});
async function token(){
  if(!S) throw new AuthErr();
  if(Date.now() > S.exp){
    try{ saveSess(fromAuth(await auth('token?grant_type=refresh_token', {refresh_token: S.refresh}))); }
    catch(e){ saveSess(null); throw new AuthErr(); }
  }
  return S.access;
}
async function api(path, opt = {}){
  const t = await token();
  const r = await fetch(CFG.url + '/rest/v1/' + path, {...opt, headers: {...sbHeaders(t), ...(opt.headers || {})}});
  if(r.status === 401 || r.status === 403) throw new AuthErr();
  if(!r.ok) throw new Error(await r.text());
  return r.status === 204 ? null : r.json().catch(() => null);
}
function guard(fn){ return async (...a) => { try{ banner(''); await fn(...a); }catch(e){ if(e instanceof AuthErr){ saveSess(null); start('انتهت الجلسة، سجّل دخولك تاني.'); } else banner('حصلت مشكلة. جرّب تاني. لو استمرت اتأكد من الإنترنت.'); } }; }
$('lf').addEventListener('submit', async e => {
  e.preventDefault(); const d = Object.fromEntries(new FormData(e.target)); const m = $('lmsg'); m.className = 'msg';
  try{ saveSess(fromAuth(await auth('token?grant_type=password', {email: d.email.trim(), password: d.password}))); e.target.reset(); start(); }
  catch(err){ m.className = 'msg err'; m.textContent = 'الإيميل أو كلمة السر غلط'; }
});
$('out').onclick = async () => { try{ await fetch(CFG.url + '/auth/v1/logout', {method:'POST', headers: sbHeaders(S && S.access)}); }catch(e){} saveSess(null); location.reload(); };
function show(tab){ $('pv').style.display = tab === 1 ? '' : 'none'; $('iv').style.display = tab === 2 ? '' : 'none'; $('sv').style.display = tab === 3 ? '' : 'none'; [1,2,3].forEach(i => $('t' + i).className = tab === i ? 'on' : ''); if(tab === 2) guard(loadInq)(); if(tab === 3) guard(loadSet)(); }
$('t1').onclick = () => show(1); $('t2').onclick = () => show(2); $('t3').onclick = () => show(3);
const STAT = {available:'متاح', sold:'تم', draft:'مسودة'};
function drawProps(){
  const q = norm($('psearch').value), l = PROPS.filter(p => !q || norm(p.title + ' ' + p.area_name).includes(q));
  $('pcount').textContent = num(PROPS.length) + ' عقار';
  $('rows').innerHTML = l.map(p => `<tr><td><img src="${esc(img((p.images||[])[0]))}" alt=""></td><td>${esc(p.title)}<br><small style="color:var(--muted)">${esc(p.area_name)}</small></td><td>${p.purpose==='rent'?'إيجار':'بيع'} - ${esc(TYPES[p.type]||p.type)}</td><td>${num(p.price)}</td><td>${esc(STAT[p.status]||p.status)}${p.featured?' ⭐':''}</td><td style="white-space:nowrap"><button class="btn sm ghost" data-e="${esc(p.id)}" type="button">تعديل</button> <button class="btn sm ghost" data-c="${esc(p.id)}" type="button">نسخ</button> <button class="btn sm danger" data-d="${esc(p.id)}" type="button">حذف</button></td></tr>`).join('') || '<tr><td colspan="6" style="text-align:center;color:var(--muted)">مفيش عقارات. اضغط "إضافة عقار".</td></tr>';
  const find = id => PROPS.find(p => String(p.id) === id);
  document.querySelectorAll('[data-e]').forEach(b => b.onclick = () => openForm(find(b.dataset.e)));
  document.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { const p = {...find(b.dataset.c)}; openForm(p, true); });
  document.querySelectorAll('[data-d]').forEach(b => b.onclick = guard(async () => { const p = find(b.dataset.d); if(!confirm('متأكد إنك عايز تحذف "' + p.title + '"؟ الحذف نهائي.')) return; await api('baytak_properties?id=eq.' + p.id, {method:'DELETE'}); await delImgs(p.images || [], p.id); await loadProps2(); }));
}
$('psearch').addEventListener('input', drawProps);
async function loadProps2(){ PROPS = await api('baytak_properties?select=*&order=created_at.desc'); drawProps(); }
async function loadInq(){
  INQ = await api('baytak_inquiries?select=*&order=created_at.desc'); drawInq();
}
function drawInq(){
  const n = INQ.filter(i => i.status === 'new').length; $('nmsg').textContent = n ? '(' + num(n) + ' جديد)' : '';
  const l = $('onlyNew').checked ? INQ.filter(i => i.status === 'new') : INQ;
  const ph = i => /^[0-9+ ()-]{7,20}$/.test(i.phone) ? `<a href="tel:${esc(i.phone)}" dir="ltr">${esc(i.phone)}</a>` : esc(i.phone);
  $('irows').innerHTML = l.map(i => `<tr><td>${esc(new Date(i.created_at).toLocaleString('ar-EG'))}</td><td>${esc(i.name)}</td><td>${ph(i)}</td><td>${esc(i.message)}</td><td>${i.property_id ? esc((PROPS.find(p => String(p.id) === i.property_id) || {}).title || '-') : '-'}</td><td><select class="st" data-s="${esc(i.id)}" aria-label="الحالة"><option value="new"${i.status==='new'?' selected':''}>جديد</option><option value="contacted"${i.status==='contacted'?' selected':''}>تم الرد</option><option value="closed"${i.status==='closed'?' selected':''}>مغلق</option></select></td><td><button class="btn sm danger" data-x="${esc(i.id)}" type="button">حذف</button></td></tr>`).join('') || '<tr><td colspan="7" style="text-align:center;color:var(--muted)">مفيش رسائل.</td></tr>';
  document.querySelectorAll('[data-s]').forEach(s => s.onchange = guard(async () => { await api('baytak_inquiries?id=eq.' + s.dataset.s, {method:'PATCH', body: JSON.stringify({status: s.value}), headers:{Prefer:'return=minimal'}}); await loadInq(); }));
  document.querySelectorAll('[data-x]').forEach(b => b.onclick = guard(async () => { if(!confirm('حذف الرسالة؟')) return; await api('baytak_inquiries?id=eq.' + b.dataset.x, {method:'DELETE'}); await loadInq(); }));
}
$('onlyNew').onchange = drawInq;
async function loadSet(){ const d = (await api('baytak_settings?select=*&id=eq.1'))[0] || {}; ['phone','whatsapp','email','address'].forEach(k => $('sf')[k].value = d[k] || ''); }
$('sf').addEventListener('submit', e => { e.preventDefault(); guard(async () => {
  const f = e.target, m = $('smsg'); const wa = f.whatsapp.value.replace(/\D/g, '');
  await api('baytak_settings?id=eq.1', {method:'PATCH', body: JSON.stringify({phone: f.phone.value.trim(), whatsapp: wa, email: f.email.value.trim(), address: f.address.value.trim()}), headers:{Prefer:'return=minimal'}});
  m.className = 'msg ok'; m.textContent = 'تم الحفظ. التغيير بيظهر في الموقع فوراً.'; })(); });
const stored = u => { const m = /\/storage\/v1\/object\/public\/baytak-images\/([^?]+)$/.exec(u || ''); return m && m[1]; };
$('pf').addEventListener('submit', e => { e.preventDefault(); guard(async () => {
  const f = e.target, m = $('pmsg'); const t = await token();
  const r = await fetch(CFG.url + '/auth/v1/user', {method:'PUT', headers: sbHeaders(t), body: JSON.stringify({password: f.np.value})});
  if(!r.ok){ m.className = 'msg err'; m.textContent = 'مقدرتش أغيّر كلمة السر. جرب كلمة أطول.'; return; }
  f.reset(); m.className = 'msg ok'; m.textContent = 'تم تغيير كلمة السر.'; })(); });
async function delImgs(urls, selfId){ const t = await token(); const used = new Set(PROPS.filter(p => String(p.id) !== String(selfId)).flatMap(p => p.images || [])); for(const u of urls){ if(used.has(u)) continue; const n = stored(u); if(n) await fetch(CFG.url + '/storage/v1/object/baytak-images/' + n, {method:'DELETE', headers:{apikey:CFG.key, Authorization:'Bearer ' + t}}).catch(() => {}); } }
function drawImgs(){
  $('imgs').innerHTML = curImgs.map((u, i) => `<div class="im"><img src="${esc(img(u))}" alt="صورة ${i + 1}" data-m="${i}" style="cursor:pointer">${i === 0 ? '<em>غلاف</em>' : ''}<button type="button" data-r="${i}" aria-label="حذف الصورة">×</button></div>`).join('');
  document.querySelectorAll('[data-r]').forEach(b => b.onclick = () => { curImgs.splice(+b.dataset.r, 1); drawImgs(); });
  document.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { const k = +b.dataset.m; if(k){ curImgs.unshift(curImgs.splice(k, 1)[0]); drawImgs(); } });
}
function openForm(p, dup){
  editing = p && !dup ? p.id : null; $('mt').textContent = editing ? 'تعديل عقار' : (dup ? 'نسخ عقار' : 'إضافة عقار');
  const f = $('pf'); f.reset(); $('pmsg').className = 'full msg'; $('up').textContent = '';
  const v = p || {purpose:'sale', type:'apartment', status:'available', bedrooms:2, bathrooms:1};
  ['title','purpose','type','price','area_name','address','bedrooms','bathrooms','size_sqm','floor','finishing','payment_terms','status','description'].forEach(k => { if(f[k]) f[k].value = v[k] ?? ''; });
  if(dup) f.title.value = v.title + ' (نسخة)';
  f.featured.checked = !!v.featured; curImgs = [...(v.images || [])]; origImgs = editing ? [...curImgs] : []; drawImgs(); $('mb').classList.add('open'); f.title.focus();
}
const closeForm = () => $('mb').classList.remove('open');
$('add').onclick = () => openForm(null); $('cancel').onclick = closeForm;
document.addEventListener('keydown', e => { if(e.key === 'Escape') closeForm(); });
function compress(file){
  return new Promise((res, rej) => { const u = URL.createObjectURL(file), im = new Image(); im.onload = () => {
    const k = Math.min(1, 1600 / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k);
    c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(u); c.toBlob(b => b ? res(b) : rej(new Error('compress')), 'image/jpeg', .82); }; im.onerror = () => { URL.revokeObjectURL(u); rej(new Error('format')); }; im.src = u; });
}
$('file').addEventListener('change', async e => {
  const up = $('up'); busy = true; $('save').disabled = true;
  try{
    for(const f of e.target.files){
      try{
        up.textContent = 'جاري رفع ' + f.name + '...'; const b = await compress(f), t = await token();
        const name = Date.now() + '-' + Math.random().toString(36).slice(2, 8) + '.jpg';
        const r = await fetch(CFG.url + '/storage/v1/object/baytak-images/' + name, {method:'POST', headers:{apikey:CFG.key, Authorization:'Bearer ' + t, 'Content-Type':'image/jpeg'}, body: b});
        if(!r.ok) throw new Error(await r.text());
        curImgs.push(CFG.url + '/storage/v1/object/public/baytak-images/' + name); drawImgs();
      }catch(err){ up.textContent = err.message === 'format' ? 'الصورة دي صيغتها مش مدعومة (استخدم JPG أو PNG أو WebP).' : 'فشل رفع ' + f.name; }
    }
    if(!up.textContent.startsWith('فشل') && !up.textContent.startsWith('الصورة')) up.textContent = '';
  } finally { busy = false; $('save').disabled = false; e.target.value = ''; }
});
$('pf').addEventListener('submit', e => { e.preventDefault(); if(busy) return; guard(async () => {
  const f = e.target, m = $('pmsg'); m.className = 'full msg';
  const price = +f.price.value, size = +f.size_sqm.value;
  if(!(price > 0) || !(size > 0)){ m.className = 'full msg err'; m.textContent = 'السعر والمساحة لازم يكونوا أكبر من صفر.'; return; }
  if(curImgs.length > 15){ m.className = 'full msg err'; m.textContent = 'أقصى عدد صور 15.'; return; }
  const body = {title: f.title.value.trim(), purpose: f.purpose.value, type: f.type.value, price, area_name: f.area_name.value.trim(), address: f.address.value.trim(), bedrooms: +f.bedrooms.value || 0, bathrooms: +f.bathrooms.value || 0, size_sqm: size, floor: f.floor.value.trim() || null, finishing: f.finishing.value.trim() || null, payment_terms: f.payment_terms.value.trim() || null, status: f.status.value, description: f.description.value.trim(), featured: f.featured.checked, images: curImgs};
  busy = true; $('save').disabled = true;
  try{
    if(editing) await api('baytak_properties?id=eq.' + editing, {method:'PATCH', body: JSON.stringify(body), headers:{Prefer:'return=minimal'}});
    else await api('baytak_properties', {method:'POST', body: JSON.stringify(body), headers:{Prefer:'return=minimal'}});
    await delImgs(origImgs.filter(u => !curImgs.includes(u)), editing);
    closeForm(); await loadProps2();
  } finally { busy = false; $('save').disabled = false; }
})(); });
async function start(note){
  if(!S){ $('login').style.display = ''; $('app').style.display = 'none'; if(note){ $('lmsg').className = 'msg err'; $('lmsg').textContent = note; } return; }
  $('login').style.display = 'none'; $('app').style.display = '';
  $('ftype').innerHTML = Object.entries(TYPES).map(([k, v]) => `<option value="${esc(k)}">${esc(v)}</option>`).join('');
  $('alist').innerHTML = AREAS.map(a => `<option value="${esc(a)}">`).join('');
  await guard(async () => { await loadProps2(); await loadInq(); })();
}
start();
