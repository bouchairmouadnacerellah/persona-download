export type Lang = 'ar' | 'fr' | 'en'
export const LANGS: { code: Lang; label: string }[] = [
  { code: 'ar', label: 'العربية' },
  { code: 'fr', label: 'Français' },
  { code: 'en', label: 'English' },
]
const KEY = 'persona-download-lang'

export function detectLang(): Lang {
  try {
    const saved = localStorage.getItem(KEY)
    if (saved === 'ar' || saved === 'fr' || saved === 'en') return saved
  } catch { /* stockage indisponible */ }
  const nav = (navigator.language || 'en').toLowerCase()
  if (nav.startsWith('ar')) return 'ar'
  if (nav.startsWith('fr')) return 'fr'
  return 'en'
}
export function saveLang(l: Lang) {
  try { localStorage.setItem(KEY, l) } catch { /* ignore */ }
}

type Steps = { t: string; steps: string[] }
export type Dict = {
  meta: { title: string; desc: string }
  skip: string
  nav: { home: string; about: string; features: string; download: string; help: string }
  cta: { download: string; install: string; visit: string }
  hero: { badge: string; title: string; desc: string; installHint: string }
  about: { title: string; intro: string; blocks: { h: string; p: string }[] }
  features: { title: string; intro: string; items: { icon: string; t: string; d: string }[] }
  qr: { title: string; instruction: string; open: string; copy: string; copied: string; hint: string; unavailable: string }
  install: { title: string; intro: string; android: Steps; ios: Steps; desktop: Steps; note: string }
  official: { title: string; desc: string }
  help: { title: string; intro: string; faqs: { q: string; a: string }[] }
  support: string
  footer: { desc: string; note: string; rights: string; care: string }
  ui: { language: string; openMenu: string; closeMenu: string }
}

export const dict: Record<Lang, Dict> = {
  en: {
    meta: { title: 'PERSONA - About and installation', desc: 'Discover PERSONA, a psychology platform in Arabic, French and English, and install it on your phone or computer.' },
    skip: 'Skip to content',
    nav: { home: 'Home', about: 'About', features: 'Features', download: 'Download', help: 'Help' },
    cta: { download: 'Download PERSONA', install: 'Download PERSONA', visit: 'Visit official website' },
    hero: {
      badge: 'Available as a Progressive Web App',
      title: 'Understand yourself, one small step at a time.',
      desc: 'PERSONA is a psychology platform in Arabic, French and English. Follow lessons, talk with an AI companion, join a community and see your own progress.',
      installHint: 'Scan to open the official app, then install it from your browser.',
    },
    about: {
      title: 'What is PERSONA?',
      intro: 'PERSONA is a psychology web platform available in Arabic, French and English, with full right-to-left support.',
      blocks: [
        { h: 'The idea', p: 'Psychology content is not always easy to find in your own language, in a form you can use every day. PERSONA brings lessons, conversation and progress tracking into one place.' },
        { h: 'What it offers', p: 'Lessons you complete step by step, an AI companion, a community space, and a progress page that shows the activity recorded in your account.' },
        { h: 'Who it is for', p: 'Anyone curious about how attention, emotions, habits and decisions work, in Arabic, French or English.' },
        { h: 'What makes it different', p: 'Three languages with real right-to-left support, and goals and progress that stay private to your account.' },
      ],
    },
    features: {
      title: 'What you can do in PERSONA',
      intro: 'These are the parts of the application that exist today.',
      items: [
        { icon: 'book', t: 'Lessons', d: 'Follow lessons on attention, emotions, habits, decisions, connection and resilience. Your progress is saved to your account.' },
        { icon: 'users', t: 'Community', d: 'Read and share posts with other members. Posts can be reported and are reviewed by moderators.' },
        { icon: 'spark', t: 'AI companion', d: 'A conversation space inside the app.' },
        { icon: 'chart', t: 'Progress', d: 'See the activity recorded in your account. Points reflect completed activities, not a productivity score.' },
        { icon: 'globe', t: 'Arabic, French, English', d: 'Switch language at any time. Arabic uses a true right-to-left layout.' },
        { icon: 'lock', t: 'Private progress', d: 'Your goals and progress are private to your account.' },
      ],
    },
    qr: {
      title: 'Scan to open PERSONA',
      instruction: 'Scan this QR code with your phone to access PERSONA.',
      open: 'Open the website', copy: 'Copy link', copied: 'Link copied',
      hint: 'Then install it from your phone browser by following the steps below.',
      unavailable: 'The QR code is unavailable: the official address is not configured.',
    },
    install: {
      title: 'Install PERSONA on your device',
      intro: 'PERSONA installs from your browser, with no app store. Installation always happens on the official website, not on this page.',
      android: { t: 'Android (Chrome)', steps: ['Open the official PERSONA website in Chrome.', 'Tap Install app or Add to Home screen.', 'Confirm the installation.'] },
      ios: { t: 'iPhone and iPad (Safari)', steps: ['Open PERSONA in Safari.', 'Tap the Share icon.', 'Choose Add to Home Screen.', 'Confirm.'] },
      desktop: { t: 'Computer (Chrome or Edge)', steps: ['Open PERSONA in a supported browser.', 'Click the install icon in the address bar, or open the browser menu and choose Install.', 'Confirm the installation.'] },
      note: 'If you do not see an install option, your browser may not support it. You can still use PERSONA in the browser.',
    },
    official: { title: 'Visit the official website', desc: 'The full application lives at this address.' },
    help: {
      title: 'Help', intro: 'Answers to common questions.',
      faqs: [
        { q: 'How do I install PERSONA?', a: 'Open the official website on your phone or computer, then follow the steps for your device in the installation section.' },
        { q: 'How do I open PERSONA?', a: 'Scan the QR code or use the Visit official website button. You need an account to use the application.' },
        { q: 'I do not see an install option. What can I do?', a: 'Update your browser, or try Chrome on Android, Safari on iPhone, and Chrome or Edge on a computer. You can always use PERSONA in the browser without installing it.' },
        { q: 'How do I update the installed app?', a: 'Close the app completely, then open it again while connected to the internet. The update is applied once no other PERSONA window is open.' },
        { q: 'It is slow to open the first time. Is something wrong?', a: 'After a period of inactivity the server can take up to a minute to wake up. Wait a moment, then try again.' },
        { q: 'Something does not load.', a: 'Check your connection and reload the page. If the problem continues, try again a few minutes later.' },
      ],
    },
    support: 'Contact support',
    footer: { desc: 'A psychology platform in Arabic, French and English.', note: 'PERSONA does not replace professional medical or psychological care.', rights: 'All rights reserved.', care: 'Made with care.' },
    ui: { language: 'Language', openMenu: 'Open menu', closeMenu: 'Close menu' },
  },
  fr: {
    meta: { title: 'PERSONA - Presentation et installation', desc: 'Decouvrez PERSONA, une plateforme de psychologie en arabe, francais et anglais, et installez-la sur votre telephone ou votre ordinateur.' },
    skip: 'Aller au contenu',
    nav: { home: 'Accueil', about: 'A propos', features: 'Fonctionnalités', download: 'Télécharger', help: 'Aide' },
    cta: { download: 'Télécharger PERSONA', install: 'Télécharger PERSONA', visit: 'Visiter le site officiel' },
    hero: {
      badge: 'Disponible en application web progressive',
      title: 'Mieux vous comprendre, un petit pas à la fois.',
      desc: "PERSONA est une plateforme de psychologie en arabe, français et anglais. Suivez des leçons, échangez avec un compagnon IA, rejoignez une communauté et visualisez votre progression.",
      installHint: "Scannez pour ouvrir l'application officielle, puis installez-la depuis votre navigateur.",
    },
    about: {
      title: "Qu'est-ce que PERSONA ?",
      intro: "PERSONA est une plateforme web de psychologie disponible en arabe, français et anglais, avec une vraie prise en charge de l'écriture de droite à gauche.",
      blocks: [
        { h: "L'idée", p: "Les contenus de psychologie ne sont pas toujours faciles à trouver dans sa langue, sous une forme utilisable au quotidien. PERSONA réunit leçons, conversation et suivi de progression au même endroit." },
        { h: 'Ce qu\u2019elle propose', p: "Des leçons à suivre pas à pas, un compagnon IA, un espace communautaire et une page de progression qui montre l'activité enregistrée dans votre compte." },
        { h: 'Pour qui', p: "Toute personne curieuse de savoir comment fonctionnent l'attention, les émotions, les habitudes et les décisions, en arabe, français ou anglais." },
        { h: 'Ce qui la distingue', p: "Trois langues avec un vrai affichage de droite à gauche, et des objectifs et une progression qui restent privés à votre compte." },
      ],
    },
    features: {
      title: 'Ce que vous pouvez faire dans PERSONA',
      intro: "Voici les parties de l'application qui existent aujourd'hui.",
      items: [
        { icon: 'book', t: 'Leçons', d: "Suivez des leçons sur l'attention, les émotions, les habitudes, les décisions, le lien aux autres et la résilience. Votre progression est enregistrée dans votre compte." },
        { icon: 'users', t: 'Communauté', d: 'Lisez et partagez des messages avec les autres membres. Les messages peuvent être signalés et sont examinés par des modérateurs.' },
        { icon: 'spark', t: 'Compagnon IA', d: "Un espace de conversation dans l'application." },
        { icon: 'chart', t: 'Progression', d: "Consultez l'activité enregistrée dans votre compte. Les points reflètent les activités terminées, pas une note de productivité." },
        { icon: 'globe', t: 'Arabe, français, anglais', d: "Changez de langue à tout moment. L'arabe utilise une vraie mise en page de droite à gauche." },
        { icon: 'lock', t: 'Progression privée', d: 'Vos objectifs et votre progression sont privés à votre compte.' },
      ],
    },
    qr: {
      title: 'Scannez pour ouvrir PERSONA',
      instruction: 'Scannez ce code QR avec votre téléphone pour accéder à PERSONA.',
      open: 'Ouvrir le site', copy: 'Copier le lien', copied: 'Lien copié',
      hint: "Installez-la ensuite depuis le navigateur de votre téléphone en suivant les étapes ci-dessous.",
      unavailable: "Le code QR est indisponible : l'adresse officielle n'est pas configurée.",
    },
    install: {
      title: 'Installer PERSONA sur votre appareil',
      intro: "PERSONA s'installe depuis votre navigateur, sans magasin d'applications. L'installation se fait toujours sur le site officiel, pas sur cette page.",
      android: { t: 'Android (Chrome)', steps: ['Ouvrez le site officiel de PERSONA dans Chrome.', "Touchez Installer l'application ou Ajouter à l'écran d'accueil.", "Confirmez l'installation."] },
      ios: { t: 'iPhone et iPad (Safari)', steps: ['Ouvrez PERSONA dans Safari.', "Touchez l'icône Partager.", "Choisissez Sur l'écran d'accueil.", 'Confirmez.'] },
      desktop: { t: 'Ordinateur (Chrome ou Edge)', steps: ['Ouvrez PERSONA dans un navigateur compatible.', "Cliquez sur l'icône d'installation dans la barre d'adresse, ou ouvrez le menu du navigateur et choisissez Installer.", "Confirmez l'installation."] },
      note: "Si aucune option d'installation n'apparaît, votre navigateur ne la prend peut-être pas en charge. Vous pouvez toujours utiliser PERSONA dans le navigateur.",
    },
    official: { title: 'Visitez le site officiel', desc: "L'application complète se trouve à cette adresse." },
    help: {
      title: 'Aide', intro: 'Réponses aux questions courantes.',
      faqs: [
        { q: 'Comment installer PERSONA ?', a: "Ouvrez le site officiel sur votre téléphone ou votre ordinateur, puis suivez les étapes de votre appareil dans la section d'installation." },
        { q: 'Comment ouvrir PERSONA ?', a: "Scannez le code QR ou utilisez le bouton Visiter le site officiel. Un compte est nécessaire pour utiliser l'application." },
        { q: "Je ne vois pas d'option d'installation. Que faire ?", a: "Mettez à jour votre navigateur, ou essayez Chrome sur Android, Safari sur iPhone, et Chrome ou Edge sur ordinateur. Vous pouvez toujours utiliser PERSONA dans le navigateur sans l'installer." },
        { q: "Comment mettre à jour l'application installée ?", a: "Fermez complètement l'application, puis rouvrez-la en étant connecté à Internet. La mise à jour s'applique lorsqu'aucune autre fenêtre PERSONA n'est ouverte." },
        { q: "L'ouverture est lente la première fois. Y a-t-il un problème ?", a: "Après une période d'inactivité, le serveur peut mettre jusqu'à une minute à se réveiller. Patientez un instant, puis réessayez." },
        { q: 'Quelque chose ne se charge pas.', a: "Vérifiez votre connexion et rechargez la page. Si le problème persiste, réessayez quelques minutes plus tard." },
      ],
    },
    support: 'Contacter le support',
    footer: { desc: 'Une plateforme de psychologie en arabe, français et anglais.', note: 'PERSONA ne remplace pas un suivi médical ou psychologique professionnel.', rights: 'Tous droits réservés.', care: 'Fait avec soin.' },
    ui: { language: 'Langue', openMenu: 'Ouvrir le menu', closeMenu: 'Fermer le menu' },
  },
  ar: {
    meta: { title: 'PERSONA - تعريف وتثبيت', desc: 'اكتشف PERSONA، منصة علم النفس بالعربية والفرنسية والإنجليزية، وثبّتها على هاتفك أو حاسوبك.' },
    skip: 'انتقل إلى المحتوى',
    nav: { home: 'الرئيسية', about: 'عن المنصة', features: 'المزايا', download: 'التحميل', help: 'المساعدة' },
    cta: { download: 'حمّل PERSONA', install: 'حمّل PERSONA', visit: 'زيارة الموقع الرسمي' },
    hero: {
      badge: 'متوفر كتطبيق ويب تقدمي',
      title: 'افهم نفسك، خطوة صغيرة بعد خطوة.',
      desc: 'PERSONA منصة لعلم النفس بالعربية والفرنسية والإنجليزية. تابع الدروس، وتحدث مع مرافق ذكي، وانضم إلى مجتمع، وشاهد تقدمك الخاص.',
      installHint: 'امسح الرمز لفتح التطبيق الرسمي، ثم ثبّته من متصفحك.',
    },
    about: {
      title: 'ما هي PERSONA؟',
      intro: 'PERSONA منصة ويب لعلم النفس متاحة بالعربية والفرنسية والإنجليزية، مع دعم كامل للكتابة من اليمين إلى اليسار.',
      blocks: [
        { h: 'الفكرة', p: 'ليس من السهل دائمًا العثور على محتوى نفسي بلغتك وبشكل يمكن استخدامه يوميًا. تجمع PERSONA الدروس والمحادثة ومتابعة التقدم في مكان واحد.' },
        { h: 'ماذا تقدم', p: 'دروس تتابعها خطوة بخطوة، ومرافق ذكي، ومساحة للمجتمع، وصفحة تقدم تعرض النشاط المسجل في حسابك.' },
        { h: 'لمن هي', p: 'لكل من يهتم بفهم كيف تعمل الانتباه والمشاعر والعادات والقرارات، بالعربية أو الفرنسية أو الإنجليزية.' },
        { h: 'ما يميزها', p: 'ثلاث لغات مع عرض حقيقي من اليمين إلى اليسار، وأهداف وتقدم يبقيان خاصين بحسابك.' },
      ],
    },
    features: {
      title: 'ماذا يمكنك أن تفعل في PERSONA',
      intro: 'هذه هي أجزاء التطبيق الموجودة اليوم.',
      items: [
        { icon: 'book', t: 'الدروس', d: 'تابع دروسًا عن الانتباه والمشاعر والعادات والقرارات والتواصل والمرونة النفسية. يُحفظ تقدمك في حسابك.' },
        { icon: 'users', t: 'المجتمع', d: 'اقرأ وشارك المنشورات مع الأعضاء الآخرين. يمكن الإبلاغ عن المنشورات، ويراجعها المشرفون.' },
        { icon: 'spark', t: 'المرافق الذكي', d: 'مساحة للمحادثة داخل التطبيق.' },
        { icon: 'chart', t: 'التقدم', d: 'اطّلع على النشاط المسجل في حسابك. تعكس النقاط الأنشطة المكتملة، وليست تقييمًا للإنتاجية.' },
        { icon: 'globe', t: 'العربية والفرنسية والإنجليزية', d: 'غيّر اللغة في أي وقت. تستخدم العربية تخطيطًا حقيقيًا من اليمين إلى اليسار.' },
        { icon: 'lock', t: 'تقدم خاص', d: 'أهدافك وتقدمك خاصان بحسابك.' },
      ],
    },
    qr: {
      title: 'امسح الرمز لفتح PERSONA',
      instruction: 'امسح رمز QR هذا بهاتفك للوصول إلى PERSONA.',
      open: 'افتح الموقع', copy: 'انسخ الرابط', copied: 'تم نسخ الرابط',
      hint: 'ثم ثبّتها من متصفح هاتفك باتباع الخطوات أدناه.',
      unavailable: 'رمز QR غير متاح: العنوان الرسمي غير مُعدّ.',
    },
    install: {
      title: 'ثبّت PERSONA على جهازك',
      intro: 'تُثبَّت PERSONA من المتصفح، دون متجر تطبيقات. يتم التثبيت دائمًا من الموقع الرسمي، وليس من هذه الصفحة.',
      android: { t: 'أندرويد (Chrome)', steps: ['افتح موقع PERSONA الرسمي في Chrome.', 'اضغط على «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».', 'أكّد التثبيت.'] },
      ios: { t: 'آيفون وآيباد (Safari)', steps: ['افتح PERSONA في Safari.', 'اضغط على أيقونة المشاركة.', 'اختر «إضافة إلى الشاشة الرئيسية».', 'أكّد.'] },
      desktop: { t: 'الحاسوب (Chrome أو Edge)', steps: ['افتح PERSONA في متصفح مدعوم.', 'اضغط على أيقونة التثبيت في شريط العنوان، أو افتح قائمة المتصفح واختر «تثبيت».', 'أكّد التثبيت.'] },
      note: 'إذا لم يظهر خيار التثبيت، فقد لا يدعمه متصفحك. يمكنك مع ذلك استخدام PERSONA في المتصفح.',
    },
    official: { title: 'زر الموقع الرسمي', desc: 'التطبيق الكامل موجود في هذا العنوان.' },
    help: {
      title: 'المساعدة', intro: 'إجابات عن الأسئلة الشائعة.',
      faqs: [
        { q: 'كيف أثبّت PERSONA؟', a: 'افتح الموقع الرسمي على هاتفك أو حاسوبك، ثم اتبع خطوات جهازك في قسم التثبيت.' },
        { q: 'كيف أفتح PERSONA؟', a: 'امسح رمز QR أو استخدم زر «زيارة الموقع الرسمي». تحتاج إلى حساب لاستخدام التطبيق.' },
        { q: 'لا يظهر لي خيار التثبيت. ماذا أفعل؟', a: 'حدّث متصفحك، أو جرّب Chrome على أندرويد وSafari على آيفون وChrome أو Edge على الحاسوب. يمكنك دائمًا استخدام PERSONA في المتصفح دون تثبيتها.' },
        { q: 'كيف أحدّث التطبيق المثبّت؟', a: 'أغلق التطبيق تمامًا ثم افتحه من جديد وأنت متصل بالإنترنت. يُطبَّق التحديث عندما لا تكون أي نافذة أخرى من PERSONA مفتوحة.' },
        { q: 'يتأخر الفتح في المرة الأولى. هل هناك مشكلة؟', a: 'بعد فترة من عدم النشاط قد يحتاج الخادم إلى دقيقة ليستيقظ. انتظر قليلًا ثم أعد المحاولة.' },
        { q: 'شيء ما لا يُحمَّل.', a: 'تحقق من اتصالك وأعد تحميل الصفحة. إذا استمرت المشكلة، أعد المحاولة بعد بضع دقائق.' },
      ],
    },
    support: 'تواصل مع الدعم',
    footer: { desc: 'منصة لعلم النفس بالعربية والفرنسية والإنجليزية.', note: 'PERSONA لا تغني عن الرعاية الطبية أو النفسية المتخصصة.', rights: 'جميع الحقوق محفوظة.', care: 'صُنع بعناية.' },
    ui: { language: 'اللغة', openMenu: 'افتح القائمة', closeMenu: 'أغلق القائمة' },
  },
}
