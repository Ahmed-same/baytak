(function(){
var LANG=(function(){try{return localStorage.getItem('lang')==='en'?'en':'ar'}catch(_){return 'ar'}})();
window.LANG=LANG;
var de=document.documentElement;
if(LANG==='en'){de.lang='en';de.dir='ltr';de.classList.add('en');}
window.setLang=function(l){try{localStorage.setItem('lang',l)}catch(_){}location.reload()};
if(LANG!=='en')return;
var D={
"بيتك اللي نفسك فيه":"Baytak",
"عقارات للبيع والإيجار في القاهرة":"Properties for sale and rent in Cairo",
"مستنيك هنا":"Waiting for you",
"شقق وفيلات ودوبلكس للبيع والإيجار في أحسن مناطق القاهرة والساحل. بنختارلك بأمانة، ونمشي معاك لحد ما تستلم مفتاحك.":"Apartments, villas and duplexes for sale and rent in the best areas of Cairo and the North Coast. We choose honestly and stay with you until you get your keys.",
"تصفح العقارات":"Browse properties","كلمنا":"Contact us","النوع":"Type","الكل":"All","للبيع":"For sale","للإيجار":"For rent","نوع العقار":"Property type",
"شقة":"Apartment","فيلا":"Villa","دوبلكس":"Duplex","بنتهاوس":"Penthouse","تاون هاوس":"Townhouse","مكتب إداري":"Office","أرض":"Land",
"المنطقة":"Area","كل المناطق":"All areas","أقصى سعر (ج.م)":"Max price (EGP)","ابحث":"Search","عقارات مميزة":"Featured properties","اختيارات من أحدث ما عندنا":"Picks from our latest listings","شوف كل العقارات":"See all properties",
"عقار متاح":"Available","منطقة":"Areas","عندك عقار للبيع أو الإيجار؟":"Have a property to sell or rent?","اعرضه معانا. بنصوّره ونسوّقه ونتابع معاك لحد ما يتم الاتفاق.":"List it with us. We photograph it, market it and follow up until the deal is done.",
"كلمنا على واتساب":"Chat on WhatsApp","سيب بياناتك":"Leave your details","خدماتنا":"Our services","كل اللي تحتاجه في مكان واحد":"Everything you need in one place",
"بيع العقارات":"Property sales","نعرض عقارك ونسوقه لعملاء جادين بأعلى سعر عادل.":"We present and market your property to serious buyers at the best fair price.",
"تأجير وإدارة":"Rental and management","نلاقيلك المستأجر المناسب ونتابع العقد والتحصيل.":"We find the right tenant and follow up on the contract and collection.",
"تسويق وتصوير":"Marketing and photography","صور احترافية وإعلانات على السوشيال وجوجل.":"Professional photos and ads on social media and Google.",
"استشارات عقارية":"Real estate advice","رأي صريح في السعر والمنطقة والتمويل قبل ما تقرر.":"Straight advice on price, area and financing before you decide.",
"مناطقنا":"Our areas","اختار المنطقة اللي تناسب حياتك":"Pick the area that fits your life",
"التجمع الخامس":"Fifth Settlement","الشيخ زايد":"Sheikh Zayed","الزمالك":"Zamalek","المعادي":"Maadi","6 أكتوبر":"6th of October","مدينة نصر":"Nasr City","العاصمة الإدارية":"New Administrative Capital","الساحل الشمالي":"North Coast","مدينتي":"Madinaty",
"ليه تختارنا؟":"Why choose us?","إحنا فريق بيفهم السوق ويحترم وقتك وميزانيتك. هدفنا إنك تاخد قرار مرتاح فيه.":"We are a team that understands the market and respects your time and budget. Our goal is for you to make a decision you are comfortable with.",
"عقارات متراجعة ومعلوماتها واضحة":"Reviewed listings with clear information","أسعار شفافة من غير مفاجآت":"Transparent prices, no surprises","مرافقة كاملة لحد التسليم":"Full support until handover","نتواصل معاك بالطريقة اللي تناسبك":"We contact you the way that suits you",
"تواصل معنا":"Contact us","سيب بياناتك وهنرد عليك":"Leave your details and we will get back to you","الاسم":"Name","رقم الموبايل":"Mobile number","رسالتك":"Your message","رسالتك (اختياري)":"Your message (optional)","إرسال":"Send",
"بنخدم مين؟":"Who do we serve?","مشترين، مستأجرين، وأصحاب عقارات عايزين يبيعوا أو يأجروا.":"Buyers, tenants and owners who want to sell or rent.","القاهرة، مصر":"Cairo, Egypt","راسلنا على واتساب":"Message us on WhatsApp",
"الرئيسية":"Home","العقارات":"Properties","عن الشركة":"About","تخطي للمحتوى":"Skip to content","القائمة":"Menu","القائمة الرئيسية":"Main menu",
"روابط":"Links","كل العقارات":"All properties","تواصل":"Contact","م²":"m²","مثال: 5000000":"e.g. 5000000","واتساب":"WhatsApp","اتصل":"Call","اتصل بنا":"Call us",
"شركة عقارات بتساعدك تلاقي بيتك المناسب، بيع وإيجار وتسويق عقاري بأمانة ووضوح.":"A real estate company helping you find the right home: sales, rentals and marketing with honesty and clarity.",
"جميع الحقوق محفوظة.":"All rights reserved.",
"نسخة تجريبية من موقع عقارات جاهز للتخصيص باسم وبيانات شركتك":"A demo of a ready-made real estate website, customized with your company name and details",
"بحث":"Search","غرف نوم":"Bedrooms","أي عدد":"Any","أقصى سعر":"Max price","ترتيب":"Sort","الأحدث":"Newest","الأرخص":"Lowest price","الأغلى":"Highest price","اسم أو منطقة":"Name or area",
"مفيش عقارات مطابقة. جرّب تغيّر الفلاتر.":"No matching properties. Try changing the filters.","جاري التحميل...":"Loading...","قريباً":"Coming soon",
"تفاصيل العقار":"Property details","الوصف":"Description","حمامات":"Bathrooms","تفاصيل إضافية":"Extra details","الدور:":"Floor:","التشطيب:":"Finishing:","طريقة الدفع:":"Payment:",
"مهتم بالعقار؟":"Interested in this property?","ابعتلي تفاصيل أكتر":"Send me more details","حاسبة القسط":"Installment calculator","المقدم (%)":"Down payment (%)","المدة (سنين)":"Term (years)","القسط الشهري التقريبي:":"Approx. monthly installment:","تقدير بدون فوائد، للاسترشاد فقط.":"Estimate without interest, for guidance only.",
"شارك العقار":"Share property","تم نسخ الرابط":"Link copied","العقار ده مش موجود أو اتشال.":"This property does not exist or was removed.","رجوع للعقارات":"Back to properties",
"الصفحة مش موجودة":"Page not found","الصفحة اللي بتدور عليها مش موجودة.":"The page you are looking for does not exist.","الرجوع للرئيسية":"Back to home",
"تعذر تحميل العقارات دلوقتي. اتأكد من الإنترنت وحاول تاني.":"Could not load properties right now. Check your connection and try again.","إعادة المحاولة":"Try again","حصلت مشكلة في التحميل.":"Something went wrong while loading.",
"تم البيع":"Sold","تم التأجير":"Rented","/ شهر":"/ month",
"من فضلك اكتب الاسم":"Please enter your name","اكتب رقم موبايل مصري صحيح (مثال: 01012345678)":"Enter a valid Egyptian mobile number (e.g. 01012345678)","وصلتنا رسالتك، هنتواصل معاك في أقرب وقت.":"We received your message and will contact you soon.","وصلتنا رسالتك.":"We received your message.","حصلت مشكلة في الإرسال، جرّب تاني بعد شوية.":"Sending failed, please try again shortly.","استنى ثانيتين وجرّب تاني.":"Wait a couple of seconds and try again.",
"موقع عقارات جاهز لشركتك":"A ready-made real estate website for your company","موقع عقارات احترافي لشركتك":"A professional real estate website for your company","جاهز في أيام":"ready in days",
"موقع باسم شركتك وألوانك، فيه عقاراتك وصورك، ولوحة تحكم بسيطة تضيف وتعدل منها بنفسك من الموبايل. وبيتثبت على الموبايل زي تطبيق.":"A website with your company name and colors, your properties and photos, and a simple dashboard to add and edit from your phone. It installs on mobile like an app.",
"شوف العرض التجريبي":"See the demo","لوحة التحكم":"Dashboard","إيه اللي هتاخده":"What you get",
"صفحة رئيسية وصفحة عقارات وصفحة لكل عقار":"Home page, listings page and a page for each property","بحث وفلترة بالنوع والمنطقة والسعر والغرف":"Search and filter by type, area, price and rooms","لوحة تحكم: إضافة وتعديل وحذف العقارات والصور":"Dashboard: add, edit and delete properties and photos","استقبال رسائل العملاء مع حالة المتابعة":"Customer inquiries with follow-up status","أزرار اتصال وواتساب بأرقام شركتك":"Call and WhatsApp buttons with your numbers","حاسبة قسط ومشاركة العقار":"Installment calculator and property sharing","شكل عربي كامل يتظبط على الموبايل":"Full Arabic layout that fits mobile","قاعدة بيانات خاصة بشركتك":"A database just for your company","قابل للتثبيت على الموبايل كتطبيق":"Installable on mobile as an app","تجهيز للظهور في جوجل (عناوين ووصف وخريطة موقع)":"Google-ready (titles, descriptions, sitemap)",
"الباقات المقترحة":"Suggested packages","الأسعار دي مقترحة وتتعدل حسب الاتفاق":"Suggested prices, adjustable by agreement",
"أساسية":"Basic","٣٬٠٠٠ ج.م":"EGP 3,000","موقع باسمك وألوانك":"Site with your name and colors","حتى ٢٠ عقار تجهزهم لك":"Up to 20 listings set up for you","لوحة تحكم":"Dashboard","أسبوع دعم بعد التسليم":"One week of support after delivery",
"احترافية":"Professional","٥٬٥٠٠ ج.م":"EGP 5,500","كل الأساسية":"Everything in Basic","دومين خاص بشركتك":"Your own domain","تجهيز الظهور في جوجل":"Google setup","شهر دعم":"One month of support",
"متكاملة":"Complete","٨٬٠٠٠ ج.م":"EGP 8,000","كل الاحترافية":"Everything in Professional","تخصيص إضافي في التصميم والصفحات":"Extra design and page customization","تنبيه على الإيميل برسائل العملاء":"Email alert for customer inquiries","٣ شهور دعم":"Three months of support",
"إزاي نبدأ":"How to start","تبعت اسم الشركة واللوجو وبيانات التواصل":"You send the company name, logo and contact details","نضيف عقاراتك وصورك أو تضيفها إنت من لوحة التحكم":"We add your properties and photos, or you add them from the dashboard","تراجع الشكل قبل أي نشر":"You review the look before anything is published","ننشره وتسلم لوحة التحكم":"We publish it and hand over the dashboard",
"فيلا مستقلة بحديقة وحمام سباحة في التجمع الخامس":"Detached villa with garden and pool in Fifth Settlement","شقة فاخرة 3 غرف بإطلالة مفتوحة في الشيخ زايد":"Luxury 3-bedroom apartment with open view in Sheikh Zayed","شقة للإيجار بالمعادي قريبة من المترو":"Apartment for rent in Maadi near the metro","دوبلكس بحديقة خاصة في 6 أكتوبر":"Duplex with private garden in 6th of October","بنتهاوس بروف واسع على النيل في الزمالك":"Spacious Nile-view penthouse in Zamalek","شقة 2 غرفة تحت الإنشاء في العاصمة الإدارية":"2-bedroom apartment under construction in the New Capital","تاون هاوس ركنة في التجمع الخامس":"Corner townhouse in Fifth Settlement","شقة للإيجار مفروشة في مدينة نصر":"Furnished apartment for rent in Nasr City","شاليه على البحر في الساحل الشمالي":"Beachfront chalet on the North Coast","مكتب إداري بتشطيب كامل في مدينة نصر":"Fully finished office in Nasr City","شقة 3 غرف بتشطيب ألترا لوكس في مدينتي":"3-bedroom ultra-lux apartment in Madinaty","فيلا مودرن للبيع في الشيخ زايد":"Modern villa for sale in Sheikh Zayed","شقة للإيجار بإطلالة على النيل في المعادي":"Nile-view apartment for rent in Maadi","دوبلكس بروف في التجمع الخامس":"Duplex with roof in Fifth Settlement","استوديو للإيجار في العاصمة الإدارية":"Studio for rent in the New Capital","تاون هاوس للبيع في 6 أكتوبر":"Townhouse for sale in 6th of October","بنتهاوس بتراس كبير في الزمالك":"Penthouse with large terrace in Zamalek","شقة بحديقة خاصة في الساحل الشمالي":"Apartment with private garden on the North Coast","مكتب إداري للإيجار في الشيخ زايد":"Office for rent in Sheikh Zayed","شقة 2 غرفة للإيجار في مدينة نصر":"2-bedroom apartment for rent in Nasr City",
"كمبوند الياسمين، القاهرة الجديدة":"Al Yasmine Compound, New Cairo","بيفرلي هيلز، الشيخ زايد":"Beverly Hills, Sheikh Zayed","المعادي الجديدة، شارع 9":"New Maadi, Street 9","كمبوند الريف الأخضر":"Green Countryside Compound","شارع 26 يوليو، الزمالك":"26th of July St, Zamalek","الحي السكني R7":"Residential District R7","لافيستا، القاهرة الجديدة":"La Vista, New Cairo","الحي السابع، مدينة نصر":"7th District, Nasr City","الساحل الشمالي، كيلو 120":"North Coast, Km 120","شارع مصطفى النحاس":"Mostafa El Nahas St","مدينتي، القاهرة الجديدة":"Madinaty, New Cairo","كمبوند جرين فالي":"Green Valley Compound","كورنيش المعادي":"Maadi Corniche","الحي الثاني، القاهرة الجديدة":"2nd District, New Cairo","الحي السكني R3":"Residential District R3","كمبوند الأندلس":"Al Andalus Compound","شارع أحمد حشمت":"Ahmed Heshmat St","رأس الحكمة":"Ras El Hekma","الحي الثالث التجاري":"3rd District Commercial","عباس العقاد":"Abbas El Akkad",
"فيلا مستقلة على ناصية، تشطيب سوبر لوكس، حديقة خاصة وحمام سباحة، 5 غرف نوم و4 حمامات، جراج لعربيتين وغرفة خدمة. في كمبوند متكامل الخدمات وأمن 24 ساعة.":"Detached corner villa, super lux finishing, private garden and pool, 5 bedrooms and 4 bathrooms, two-car garage and maid's room. In a fully serviced compound with 24-hour security.",
"شقة بالدور الخامس بإطلالة على الحدائق، ريسبشن واسع، مطبخ مفتوح، 3 غرف نوم (ماستر)، تكييفات مركزية. قريبة من مول العرب والمدارس الدولية.":"Fifth-floor apartment overlooking the gardens, wide reception, open kitchen, 3 bedrooms (master), central air conditioning. Close to Mall of Arabia and international schools.",
"شقة هادية في شارع شجر بالمعادي، غرفتين وصالة كبيرة، مطبخ مجهز، عمارة بأسانسير وحارس. مناسبة لعائلة صغيرة أو للسكن المؤقت.":"Quiet apartment on a tree-lined street in Maadi, two bedrooms and a large living room, equipped kitchen, building with elevator and doorman. Suits a small family or temporary stay.",
"دوبلكس بحديقة 90 متر، 4 غرف نوم، روف خاص، تشطيب كامل بخامات ممتازة، في كمبوند هادي وبعيد عن الزحمة.":"Duplex with a 90 m garden, 4 bedrooms, private roof, fully finished with excellent materials, in a quiet compound away from the crowds.",
"بنتهاوس بإطلالة مفتوحة على النيل وتراس كبير، 3 غرف نوم، ريسبشن مزدوج، مبنى كلاسيك متجدد وخدمات كاملة.":"Penthouse with an open Nile view and large terrace, 3 bedrooms, double reception, renovated classic building with full services.",
"شقة بتسهيلات سداد حتى 8 سنوات، تسليم بعد 3 سنوات، في حي سكني متكامل بجوار الحي الحكومي والنهر الأخضر.":"Apartment with payment plans up to 8 years, delivery in 3 years, in a complete residential district next to the government district and the Green River.",
"تاون هاوس ركنة 3 أدوار، جاردن وروف، 4 غرف، قريب من الجامعة الأمريكية والخدمات.":"Corner townhouse, 3 floors, garden and roof, 4 bedrooms, close to the American University and services.",
"شقة مفروشة بالكامل بالحي السابع، غرفتين وريسبشن، قريبة من سيتي ستارز والمواصلات، متاحة للإيجار الشهري أو السنوي.":"Fully furnished apartment in the 7th District, two bedrooms and reception, close to City Stars and transport, available for monthly or yearly rent.",
"شاليه 3 غرف بإطلالة جزئية على البحر، تشطيب كامل مع أثاث، شاطئ خاص وحمامات سباحة في كمبوند ساحلي.":"3-bedroom chalet with partial sea view, fully finished with furniture, private beach and pools in a coastal compound.",
"مكتب بمساحة 90 متر على شارع رئيسي، تشطيب كامل وتكييف، مناسب لشركة ناشئة أو عيادة.":"90 m office on a main street, fully finished and air-conditioned, suits a startup or a clinic.",
"شقة بالدور الثالث على حديقة مركزية، 3 غرف وريسبشن واسع، تشطيب كامل، قريبة من الخدمات والنادي.":"Third-floor apartment on a central garden, 3 bedrooms and wide reception, fully finished, close to services and the club.",
"فيلا مودرن 4 غرف على 3 أدوار، حديقة وحمام سباحة، تشطيب حديث وأمن على مدار الساعة.":"Modern 4-bedroom villa on 3 floors, garden and pool, modern finishing and round-the-clock security.",
"شقة غرفتين وصالة بإطلالة على النيل، مطبخ مجهز، عمارة هادية بأسانسير.":"Two-bedroom apartment with living room and Nile view, equipped kitchen, quiet building with elevator.",
"دوبلكس بروف خاص 3 غرف، تراس واسع، تشطيب سوبر لوكس في موقع مميز قريب من الخدمات.":"Duplex with private roof, 3 bedrooms, wide terrace, super lux finishing in a prime location close to services.",
"استوديو مفروش بالكامل مناسب للشباب والمقيمين المؤقتين، قريب من الحي الحكومي.":"Fully furnished studio suited to young people and temporary residents, close to the government district.",
"تاون هاوس 3 أدوار بحديقة، 4 غرف، في كمبوند هادي به نادي وأمن.":"3-floor townhouse with garden, 4 bedrooms, in a quiet compound with a club and security.",
"بنتهاوس 4 غرف بتراس واسع وإطلالة مميزة، تشطيب راقي وخدمات كاملة.":"4-bedroom penthouse with wide terrace and great view, upscale finishing and full services.",
"شقة أرضية بحديقة خاصة، 2 غرفة، على بعد دقائق من الشاطئ، تشطيب كامل.":"Ground-floor apartment with private garden, 2 bedrooms, minutes from the beach, fully finished.",
"مكتب 70 متر بتشطيب كامل في مبنى إداري حديث، جراج وأمن.":"70 m fully finished office in a modern administrative building, garage and security.",
"شقة بتشطيب جيد في شارع حيوي، قريبة من المترو والمولات.":"Well-finished apartment on a lively street, close to the metro and malls."
};
var AR=/[\u0600-\u06FF]/, DIG=function(s){return s.replace(/[\u0660-\u0669]/g,function(c){return c.charCodeAt(0)-1632})};
function tr(s){
 var t=s.trim(); if(!t||!AR.test(t))return s;
 var lead=s.match(/^\s*/)[0], trail=s.match(/\s*$/)[0], r=D[t];
 if(r===undefined){
  var m;
  if(t.indexOf(' | ')>0){r=t.split(' | ').map(function(x){return D[x.trim()]||x}).join(' | ')}
  else if((m=t.match(/^© (\S+) .* جميع الحقوق محفوظة\.$/)))r='© '+m[1]+' Baytak. All rights reserved.';
  else if(t.indexOf(' - ')>0&&t.split(' - ').every(function(x){return D[x.trim()]!==undefined}))r=t.split(' - ').map(function(x){return D[x.trim()]}).join(' - ');
  else if((m=t.match(/^([\d,.\u0660-\u0669\u066C\u066B]+) غرف$/)))r=m[1]+(m[1]==='1'?' bed':' beds');
  else if((m=t.match(/^([\d,.\u0660-\u0669\u066C\u066B]+) حمام$/)))r=m[1]+(m[1]==='1'?' bath':' baths');
  else if((m=t.match(/^([\d,.\u0660-\u0669\u066C\u066B]+) م²$/)))r=m[1]+' m²';
  else if((m=t.match(/^([\d,.\u0660-\u0669\u066C\u066B]+) عقار$/)))r=m[1]+(m[1]==='1'?' property':' properties');
  else if((m=t.match(/^([\d,.\u0660-\u0669\u066C\u066B]+) ج\.م( \/ شهر)?$/)))r='EGP '+m[1]+(m[2]?' / month':'');
  else if((m=t.match(/^عرض صورة (\S+) من (\S+)$/)))r='View photo '+m[1]+' of '+m[2];
  else if((m=t.match(/^أنا مهتم بالعقار: (.*)$/)))r="I'm interested in the property: "+(D[m[1]]||m[1]);
  else return s;
 }
 return lead+r+trail;
}
window.trAr=tr;
var ATTRS=['alt','placeholder','aria-label','title','content'];
function walk(n){
 if(n.nodeType===3){var v=tr(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v;return}
 if(n.nodeType!==1)return;
 var tag=n.tagName; if(tag==='SCRIPT'||tag==='STYLE')return;
 if(tag==='OPTION'&&!n.hasAttribute('value')&&AR.test(n.textContent))n.setAttribute('value',n.textContent);
 for(var i=0;i<ATTRS.length;i++){var a=ATTRS[i];if(n.hasAttribute&&n.hasAttribute(a)){var o=n.getAttribute(a),v=tr(o);if(v!==o)n.setAttribute(a,v)}}
 for(var c=n.firstChild;c;c=c.nextSibling)walk(c);
}
function run(){
 document.title=tr(document.title);
 document.querySelectorAll('meta[name=description],meta[property="og:title"],meta[property="og:description"]').forEach(function(m){var o=m.getAttribute('content')||'',v=tr(o);if(v!==o)m.setAttribute('content',v)});
 walk(document.body);
 var busy=false;
 new MutationObserver(function(ms){ if(busy)return; busy=true;
  ms.forEach(function(m){ if(m.type==='characterData')walk(m.target); else if(m.type==='attributes')walk(m.target); else m.addedNodes.forEach(walk)});
  busy=false; }).observe(document.body,{childList:true,subtree:true,characterData:true});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(run,0)});else run();
})();
