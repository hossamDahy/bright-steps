// فصل المحتوى عن شكل المكوّنات: النصوص هنا، والمكوّنات بتعمل map عليها.
// فايدتها: إضافة كارت جديد = سطر واحد هنا، ومفيش تكرار JSX.
// الصور في public/images، والمسارات بتبدأ بـ / (لو الصورة ناقصة بتظهر مكسورة بس ومفيش خطأ في البناء).

export const services = [
  { title: 'Speech Therapy',            img: '/images/speech-therapy.png',  tint: 'blue'  },
  { title: 'Speech Sessions',           img: '/images/speech-sessions.png', tint: 'peach' },
  { title: 'Therapeutic Games',         img: '/images/games.png',           tint: 'mint'  },
  { title: 'Child Tests',               img: '/images/child-tests.png',     tint: 'mint'  },
  { title: 'Speech Therapist',          img: '/images/therapist.png',       tint: 'lilac' },
  { title: 'Parent Progress & Reports', img: '/images/reports.png',         tint: 'cream' },
];

export const features = [
  { title: 'Speech Therapist',  img: '/images/therapist.png',       tint: 'lilac',
    text: 'Connect with professional speech therapists. Get personalized guidance and expert support to help improve communication skills every step of the way.' },
  { title: 'Therapeutic Games', img: '/images/games.png',           tint: 'mint',
    text: 'Engage in fun, interactive activities designed for therapy. Play-based learning helps children build speech and cognitive skills naturally.' },
  { title: 'Parent Progress',   img: '/images/reports.png',         tint: 'blue',
    text: "Track your child's daily improvement and milestones easily. Stay updated with performance reports and guidance to support their journey at home." },
  { title: 'Speech Sessions',   img: '/images/speech-sessions.png', tint: 'peach',
    text: 'Join interactive and structured speech sessions. Experience engaging exercises and practice techniques that make learning effective and enjoyable.' },
];

// الأرقام ثابتة دلوقتي، وبعدين نجيبها من الـ API.
export const stats = [
  { value: '500+', label: 'Registered Children',    img: '/images/stat-children.png',   tint: 'peach' },
  { value: '50+',  label: 'Speech Therapists',      img: '/images/speech-therapy.png',  tint: 'blue'  },
  { value: '100+', label: 'Educational Activities', img: '/images/stat-activities.png', tint: 'mint'  },
  { value: '100%', label: 'Personalized Plan',      img: '/images/stat-plan.png',       tint: 'blue'  },
];

// لينكات الـ Footer: كل لينك بيروح لقسم id في نفس الصفحة.
export const footerLinks = [
  { label: 'About Us', href: '#about' },
  { label: 'Our Mission', href: '#mission' },
  { label: 'Our Services', href: '#services' },
  { label: 'Why Bright Steps?', href: '#why' },
  { label: 'FAQs', href: '#faqs' },
  { label: 'Contact Us', href: '#contact' },
];
