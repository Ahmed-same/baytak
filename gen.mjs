// يولّد صفحات ثابتة لكل عقار + sitemap.xml من قاعدة البيانات (بيشتغل أوتوماتيك كل كام ساعة)
import fs from 'node:fs';
const CFG = {url: 'https://tnzudztygcdvixctosel.supabase.co', key: 'sb_publishable_zgQZIeS2igyn9w3LH62YkQ_I5CPAABF'};
const SITE = 'https://ahmed-same.github.io/baytak/';
const TYPES = {apartment:'شقة',villa:'فيلا',duplex:'دوبلكس',penthouse:'بنتهاوس',townhouse:'تاون هاوس',office:'مكتب إداري',land:'أرض'};
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const r = await fetch(CFG.url + '/rest/v1/baytak_properties?select=*&order=created_at.desc', {headers: {apikey: CFG.key, Authorization: 'Bearer ' + CFG.key}});
if(!r.ok) { console.error('fetch failed', r.status); process.exit(1); }
const props = (await r.json()).filter(p => p.status !== 'draft');
const tpl = fs.readFileSync('property.html', 'utf8');
fs.rmSync('p', {recursive: true, force: true}); fs.mkdirSync('p');
const abs = u => !u ? SITE + 'img/living1.jpg' : (/^https?:/.test(u) ? u : SITE + u);
for(const p of props){
  const url = SITE + 'p/' + p.id + '.html';
  const desc = String(p.description || p.title).replace(/\s+/g, ' ').slice(0, 155);
  const title = p.title + ' | بيتك اللي نفسك فيه';
  const imgs = (p.images && p.images.length ? p.images : [null]).map(abs);
  const price = Number(p.price).toLocaleString('ar-EG') + ' ج.م' + (p.purpose === 'rent' ? ' / شهر' : '');
  const ld = {'@context':'https://schema.org','@type':'RealEstateListing',name:p.title,description:p.description,url,image:imgs,offers:{'@type':'Offer',price:p.price,priceCurrency:'EGP',availability:p.status === 'available' ? 'https://schema.org/InStock' : 'https://schema.org/SoldOut'},address:{'@type':'PostalAddress',addressLocality:p.area_name,addressCountry:'EG'}};
  const head = `<meta property="og:type" content="website"><meta property="og:locale" content="ar_EG"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:image" content="${esc(imgs[0])}"><meta property="og:url" content="${url}"><meta name="twitter:card" content="summary_large_image">\n<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>`;
  const pre = `<article class="detail"><div><h1>${esc(p.title)}</h1><p>${esc(p.area_name)} - ${esc(p.address || '')}</p><p><strong>${esc(price)}</strong> | ${esc(TYPES[p.type] || p.type)} | ${p.bedrooms || 0} غرف | ${p.bathrooms || 0} حمام | ${p.size_sqm || 0} م²</p><p>${esc(p.description)}</p><img src="${esc(imgs[0])}" alt="${esc(p.title)}" width="800" height="500"></div></article>`;
  let h = tpl.replace(/<title>.*?<\/title>/, `<title>${esc(title)}</title>`)
    .replace(/<meta name="description" content=".*?">/, `<meta name="description" content="${esc(desc)}">`)
    .replace(/<link rel="canonical" href=".*?">/, `<link rel="canonical" href="${url}">`)
    .replace('<!--HEAD-->', head).replace('<!--PRE-->', pre)
    .replace('href="manifest.webmanifest"', 'href="../manifest.webmanifest"').replace('href="img/icon-192.png"', 'href="../img/icon-192.png"').replace('href="style.css"', 'href="../style.css"')
    .replace('<script src="config.js"></script><script src="data.js"></script><script src="app.js"></script>', `<script src="../config.js"></script><script src="../data.js"></script><script src="../app.js"></script><script>window.PROP_ID=${JSON.stringify(p.id)};</script>`);
  fs.writeFileSync(`p/${p.id}.html`, h);
}
const day = d => new Date(d || Date.now()).toISOString().slice(0, 10);
const urls = [[SITE, day()], [SITE + 'properties.html', day()], ...props.map(p => [SITE + 'p/' + p.id + '.html', day(p.created_at)])];
fs.writeFileSync('sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls.map(([u, d]) => `<url><loc>${u}</loc><lastmod>${d}</lastmod></url>`).join('\n') + '\n</urlset>\n');
console.log('pages:', props.length);
