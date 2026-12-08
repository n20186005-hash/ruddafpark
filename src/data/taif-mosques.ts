import type { TopicContent } from './topics';

const mosques = [
  {
    slug: 'ibn-abbas-mosque', name: 'مسجد عبد الله بن عباس', area: 'وسط الطائف',
    file: 'مسجد عبدالله بن عباس.jpg',
    lead: 'ابدأ زيارة وسط الطائف من ساحة مسجد عبد الله بن عباس، ثم تابع مشيًا نحو سوق البلد للتعرف على النسيج التجاري للمدينة القديمة.',
    detail: 'يحمل المسجد اسم الصحابي عبد الله بن عباس، وتقع المقبرة بجوار المسجد. من الساحة الخارجية تظهر المآذن وعلاقة المبنى بالأحياء المحيطة.',
    route: 'اطلب النزول عند ساحة المسجد. شاهد الواجهة من الساحة، ثم استخدم معابر الشوارع واتجه إلى سوق البلد.',
    photo: 'صوّر الواجهة من طرف الساحة لتظهر المآذن كاملة، واترك الممر المباشر للداخلين.',
  },
  {
    slug: 'addas-mosque', name: 'مسجد عداس', area: 'المثناة، الطائف',
    file: 'مسجـد عداس.jpg', credit: 'Dall2611',
    lead: 'توقف في حي المثناة عند مسجد عداس لمشاهدة عمارة مسجد صغير في سياق الحي القديم.',
    detail: 'يرتبط اسم المسجد بعداس في الرواية المتداولة عن رحلة النبي إلى الطائف. تظهر في الصورة كتلة المسجد الصغيرة وأعمال البناء الحجرية حوله.',
    route: 'اضبط الوجهة على مسجد عداس في المثناة. اترك السيارة في موقف نظامي على الطريق القريب، وأكمل الجزء الأخير مشيًا عبر الحي.',
    photo: 'التقط الواجهة الحجرية من موضع عام مقابل المبنى، وتجنب تصوير مداخل البيوت المجاورة.',
  },
];

function photoSource(file: string) {
  return 'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(file.replaceAll(' ', '_'));
}

export const taifMosques: TopicContent[] = mosques.map((place) => ({
  slug: place.slug,
  group: 'routes',
  eyebrow: 'المساجد التاريخية في الطائف',
  title: place.name,
  metaTitle: place.name + ' في الطائف | الوصول والتصوير',
  metaDescription: place.lead,
  lead: place.lead,
  place: {
    area: place.area,
    kind: "مسجد",
    map: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(place.name + '، ' + place.area),
    photo: '/images/' + place.slug + '.jpg',
    source: photoSource(place.file),
    credit: place.credit,
  },
  blocks: [
    { heading: 'عن المسجد', paragraphs: [place.detail] },
    { heading: 'الوصول ومسار الزيارة', steps: [place.route, 'شاهد الواجهة من المسار العام واترك مدخل المسجد خاليًا.'] },
    { heading: 'زيارة المسجد', paragraphs: ['خطط لمشاهدة الواجهة من الخارج. عند الرغبة في الدخول، اتبع تعليمات المسجد وأوقات الصلاة؛ يظل المكان مخصصًا للعبادة.'] },
    { heading: 'موضع التصوير', paragraphs: [place.photo] },
  ],
  faq: [
    { q: 'أين يقع المسجد؟', a: place.area + '؛ افتح رابط الخريطة أعلى الصفحة لتحديد الوجهة.' },
    { q: 'ما الذي يستحق الانتباه عند الزيارة؟', a: place.detail },
    { q: 'كيف أصل إلى الواجهة؟', a: place.route },
    { q: 'من أين أصور المبنى؟', a: place.photo },
    { q: 'متى أختار زيارة قصيرة؟', a: 'اختر ساعات النهار لرؤية تفاصيل الواجهة، وتجنب الوقوف عند المدخل وقت الصلاة.' },
  ],
  related: [
    ...mosques.filter((other) => other.slug !== place.slug).map((other) => ({ name: other.name, url: '/' + other.slug + '/' })),
    { name: 'جولة سوق البلد والمثناة', url: '/old-taif-to-al-mathnah/' },
    { name: 'معالم الطائف', url: '/nearby/' },
  ],
}));
