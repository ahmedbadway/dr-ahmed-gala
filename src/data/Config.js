/*
 * ─────────────────────────────────────────────────────────────────────────────
 *  Clinic settings. Everything the clinic may change lives in this one file.
 *  إعدادات العيادة. كل حاجة العيادة ممكن تغيّرها موجودة في الملف ده بس.
 *
 *  Edit only the text between the quotes '...'. Keep commas and brackets as they are.
 *  عدّل الكلام اللي بين العلامتين '...' بس، وسيب الفواصل والأقواس زي ما هي.
 *
 *  An empty value '' is hidden on the site until it is filled in.
 *  أي قيمة فاضية '' مش بتظهر في الموقع لحد ما تتكتب.
 *
 *  Texts with { en: ..., ar: ... } need both versions: English (en) and Arabic (ar).
 *  النصوص اللي فيها { en: ..., ar: ... } محتاجة النسختين: إنجليزي (en) وعربي (ar).
 * ─────────────────────────────────────────────────────────────────────────────
 */

/* ── Contact / بيانات التواصل ─────────────────────────────────────────────── */
export const CONTACT = {
  // WhatsApp number: country code + number, digits only (no +, no spaces). Empty = WhatsApp buttons hidden.
  // رقم الواتساب: كود الدولة + الرقم، أرقام بس (من غير + ومن غير مسافات). لو فاضي زراير الواتساب تختفي.
  whatsapp: '201113337472',

  // Phone number as visitors read it. Every call button dials this number. Empty = call buttons hidden.
  // رقم التليفون زي ما الزوار هيقروه. كل زراير الاتصال بتتصل بالرقم ده. لو فاضي زراير الاتصال تختفي.
  phone: '+20 111 333 7472',

  // Email shown in the contact section and the footer. Empty = hidden.
  // الإيميل اللي بيظهر في قسم التواصل وفي آخر الصفحة. لو فاضي مش هيظهر.
  email: 'galal.ahmedamer@gmail.com',

  // Instagram username, without @. Empty = Instagram links hidden.
  // اسم حساب إنستجرام من غير @. لو فاضي لينكات إنستجرام تختفي.
  instagram: 'drahmedgalal.g',

  // TikTok username, without @. Empty = TikTok links hidden.
  // اسم حساب تيك توك من غير @. لو فاضي لينكات تيك توك تختفي.
  tiktok: 'drahmedgalal_g',
}

/* ── Clinics / العيادات ─────────────────────────────────────────────────── */
// One block per clinic, shown in the contact section in this order.
// بلوك لكل عيادة، وبيظهروا في قسم التواصل بنفس الترتيب ده.
export const CLINICS = [
  {
    // Clinic name / اسم العيادة
    name: { en: 'Sheikh Zayed Clinic', ar: 'عيادة الشيخ زايد' },
    // Address, one line per item / العنوان، كل سطر لوحده
    address: {
      en: ['Izar Plaza Mall', 'Palm Hills, Sheikh Zayed, Cairo'],
      ar: ['إيزار بلازا مول', 'بالم هيلز، الشيخ زايد، القاهرة'],
    },
    // Working hours, one line per day / مواعيد العيادة، كل يوم في سطر
    hours: {
      en: ['Wednesday, 3 to 8 PM'],
      ar: ['الأربعاء، من 3 م إلى 8 م'],
    },
    // Google Maps link for this clinic. Empty = the Directions link is hidden.
    // لينك جوجل ماب للعيادة. لو فاضي لينك الاتجاهات مش هيظهر.
    mapUrl: '', // [PLACEHOLDER]
  },
  {
    name: { en: 'New Cairo Clinic', ar: 'عيادة القاهرة الجديدة' },
    address: {
      en: ['Concord Plaza Mall', '90th Street, New Cairo, Cairo'],
      ar: ['كونكورد بلازا مول', 'شارع التسعين، القاهرة الجديدة، القاهرة'],
    },
    hours: {
      en: ['Monday, 5 to 9 PM', 'Tuesday, 1 to 8 PM'],
      ar: ['الاثنين، من 5 م إلى 9 م', 'الثلاثاء، من 1 م إلى 8 م'],
    },
    mapUrl: '', // [PLACEHOLDER]
  },
]

/* ── Patient reviews / آراء المرضى ──────────────────────────────────────── */
export const REVIEWS = {
  // true = the reviews section is shown, false = it is hidden.
  // true = قسم الآراء بيظهر، false = بيختفي.
  show: true,

  // [UNCONFIRMED] These four reviews were in the first version of the site and are not confirmed as real.
  // Replace them with real reviews from real patients (with their permission), or set show to false.
  // [غير مؤكد] الأربع آراء دول كانوا في أول نسخة من الموقع ومش متأكدين إنهم حقيقيين.
  // بدّلهم بآراء حقيقية من مرضى حقيقيين (بموافقتهم)، أو خلّي show تبقى false.
  list: [
    {
      // Name as the patient agreed to show it (first name + initial). The circle shows its initials.
      // الاسم زي ما المريض وافق إنه يظهر (الاسم الأول + أول حرف). الدائرة بتعرض أول الحروف.
      name: { en: 'Sarah M.', ar: 'سارة م.' },
      // Treatment / نوع العلاج
      treatment: { en: 'Facial Aesthetics Patient', ar: 'مريضة تجميل الوجه' },
      // Stars out of 5 / عدد النجوم من 5
      stars: 5,
      // Review text / نص الرأي
      text: {
        en: 'Dr. Galal completely transformed my skin. The anti-aging treatment was virtually painless and the results were visible within days. Absolutely the most professional clinic I have ever visited.',
        ar: 'الدكتور جلال غيّر بشرتي تماماً. كان العلاج المضاد للشيخوخة غير مؤلم تقريباً والنتائج ظهرت في أيام. أكثر عيادة احترافية زرتها في حياتي.',
      },
    },
    {
      name: { en: 'Mona K.', ar: 'منى ك.' },
      treatment: { en: 'Skin Rejuvenation Patient', ar: 'مريضة تجديد البشرة' },
      stars: 5,
      text: {
        en: 'Best clinic in Cairo without question. The team is kind, the environment is pristine, and my results far exceeded my expectations. I finally feel confident in my skin again.',
        ar: 'أفضل عيادة في القاهرة بلا شك. الفريق لطيف والبيئة نظيفة ونتائجي تجاوزت توقعاتي. أشعر أخيراً بالثقة ببشرتي.',
      },
    },
    {
      name: { en: 'Omar R.', ar: 'عمر ر.' },
      treatment: { en: 'Hair Restoration Patient', ar: 'مريض زراعة الشعر' },
      stars: 5,
      text: {
        en: 'The hair restoration treatment has been life-changing. After just three PRP sessions my hair is noticeably thicker and fuller. I highly recommend Dr. Galal to anyone experiencing hair loss.',
        ar: 'علاج استعادة الشعر غيّر حياتي. بعد ثلاث جلسات PRP فقط أصبح شعري أكثر كثافة. أنصح بشدة بالدكتور جلال لكل من يعاني من تساقط الشعر.',
      },
    },
    {
      name: { en: 'Nadia S.', ar: 'نادية س.' },
      treatment: { en: 'Fillers & Botox Patient', ar: 'مريضة فيلر وبوتوكس' },
      stars: 5,
      text: {
        en: 'I was nervous about fillers but Dr. Galal put me completely at ease. The result looks incredibly natural, exactly what I wanted. I will not go anywhere else now.',
        ar: 'كنت قلقة من الفيلر لكن الدكتور جلال طمأنني تماماً. النتيجة تبدو طبيعية بشكل لا يصدق، تماماً ما أردته. لن أذهب إلى مكان آخر.',
      },
    },
  ],
}

/* ── Before & after gallery / معرض قبل وبعد ─────────────────────────────── */
// Photos live in public/images/before-after/<folder>/. Step-by-step guide: public/images/README.md
// الصور موجودة في public/images/before-after/<folder>/. الشرح خطوة بخطوة: public/images/README.md
//
// show: true only when the folder holds real before/after photos of Dr. Galal's own patients,
// published with their written consent. A category with show: false does not appear on the site.
// show: true بس لما الفولدر يبقى فيه صور قبل وبعد حقيقية لمرضى الدكتور جلال نفسه، متنشرة بموافقتهم المكتوبة.
// القسم اللي show بتاعه false مش بيظهر في الموقع خالص.
//
// photos: the exact file names in the folder, in the order they appear.
// photos: أسماء الصور في الفولدر بالظبط، بنفس الترتيب اللي هتظهر بيه.
export const GALLERY = [
  {
    title: { en: 'Lip Fillers', ar: 'فيلر الشفاه' },
    folder: 'lip-fillers',
    show: true,
    photos: ['lip_1.jpeg', 'lip_2.jpeg', 'lip_3.jpeg'],
  },
  {
    title: { en: 'Full Face', ar: 'الوجه الكامل' },
    folder: 'full-face',
    show: false, // [PLACEHOLDER] no photos yet / لسه مفيش صور
    photos: ['face_1.jpg', 'face_2.jpg', 'face_3.jpg'],
  },
  {
    title: { en: 'Skin Treatments', ar: 'علاجات البشرة' },
    folder: 'skin',
    show: false, // [PLACEHOLDER] no photos yet / لسه مفيش صور
    photos: ['skin_1.jpg', 'skin_2.jpg', 'skin_3.jpg'],
  },
  {
    title: { en: 'Hair & Scalp', ar: 'الشعر وفروة الرأس' },
    folder: 'hair',
    show: false, // [PLACEHOLDER] no photos yet / لسه مفيش صور
    photos: ['hair_1.jpg', 'hair_2.jpg', 'hair_3.jpg'],
  },
]
