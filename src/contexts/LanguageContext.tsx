import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'ar' | 'en';

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  t: (key: string) => string;
}

const translations: Record<string, Record<Language, string>> = {
  // Hero Section
  'hero.title': {
    ar: 'حيث يلتقي البرمجة بالإبداع',
    en: 'Where Code Meets Creativity'
  },
  'hero.subtitle': {
    ar: 'هنا يلتقي الإبداع الفني مع الذكاء الاصطناعي والتقنية الحديثة',
    en: 'Where artistic creativity meets artificial intelligence and modern technology'
  },
  'hero.cta': {
    ar: 'استكشف عالمي',
    en: 'Explore My World'
  },
  
  // Navigation
  'nav.home': { ar: 'الرئيسية', en: 'Home' },
  'nav.about': { ar: 'عني', en: 'About' },
  'nav.experience': { ar: 'الخبرات', en: 'Experience' },
  'nav.skills': { ar: 'المهارات', en: 'Skills' },
  'nav.achievements': { ar: 'الإنجازات', en: 'Achievements' },
  'nav.creative': { ar: 'الإبداع', en: 'Creative' },
  'nav.education': { ar: 'التعليم', en: 'Education' },
  'nav.contact': { ar: 'تواصل', en: 'Contact' },
  
  // About Section
  'about.title': { ar: 'عني', en: 'About Me' },
  'about.name': { ar: 'علي محمد عبدالله', en: 'Ali Mohammed Abdullah' },
  'about.role': {
    ar: 'مطور إبداعي | مبتكر في الذكاء الاصطناعي | مهندس صوت | مخرج متعدد الوسائط',
    en: 'Creative Developer | AI Innovator | Sound Engineer | Multimedia Director'
  },
  'about.degree': { ar: 'بكالوريوس في تقنيات هندسة الحاسوب', en: "Bachelor's Degree in Computer Engineering Technology" },
  'about.university': { ar: 'كلية المأمون الجامعة – بغداد', en: "Al-Ma'mon University College – Baghdad" },
  'about.year': { ar: '2024 – 2025', en: '2024 – 2025' },
  'about.description': {
    ar: 'مبدع شغوف يجمع بين البرمجة والتصميم والصوت. متخصص في تصميم الأنظمة الذكية وتجارب الويب التفاعلية والمشاريع السمعية البصرية الغامرة. خبرة في تطوير الويب (HTML، CSS، JS، PHP، MySQL)، أدوات تصميم الذكاء الاصطناعي، وإنتاج الوسائط المتعددة (FL Studio، Adobe Premiere، After Effects). منتج سابق للوسائط المتعددة ومحرر في وكالة بابل 24 الإخبارية. مزيج من الابتكار والعاطفة والدقة لصنع تجارب رقمية فريدة.',
    en: 'A passionate creative combining coding, design, and sound. Specialized in designing intelligent systems, interactive web experiences, and immersive audiovisual projects. Experienced in web development (HTML, CSS, JS, PHP, MySQL), AI design tools, and multimedia production (FL Studio, Adobe Premiere, After Effects). Former multimedia producer and editor at Babel 24 News Agency. Blending innovation, emotion, and precision to craft unique digital experiences.'
  },
  
  // Experience Section
  'experience.title': { ar: 'الخبرات العملية', en: 'Experience Timeline' },
  'experience.freelancer': {
    ar: 'مطور ويب ومصمم مستقل',
    en: 'Freelancer Web Developer & Designer'
  },
  'experience.freelancer.desc': {
    ar: 'بناء أكثر من 10 مواقع تجارية عراقية',
    en: 'Built 10+ Iraqi commercial websites'
  },
  'experience.babel': {
    ar: 'مهندس صوت / محرر وسائط متعددة',
    en: 'Sound Engineer / Multimedia Editor'
  },
  'experience.babel.company': {
    ar: 'وكالة بابل 24 الإخبارية',
    en: 'Babel 24 News Agency'
  },
  'experience.babel.desc': {
    ar: 'إنتاج المقاطع الصوتية، تحرير المرئيات الإخبارية، والإشراف على الإنتاج',
    en: 'Produced audio tracks, edited news visuals, and supervised post-production'
  },
  'experience.ai': {
    ar: 'فنان إبداعي بالذكاء الاصطناعي',
    en: 'AI Creative Artist'
  },
  'experience.ai.desc': {
    ar: 'تطوير تصاميم قائمة على الذكاء الاصطناعي ومشاريع مرئية توليدية',
    en: 'Developed AI-based designs and generative visual projects'
  },
  
  // Skills Section
  'skills.title': { ar: 'المهارات', en: 'Skills' },
  'skills.technical': { ar: 'تقنية', en: 'Technical' },
  'skills.creative': { ar: 'إبداعية', en: 'Creative' },
  'skills.soft': { ar: 'مهارات شخصية', en: 'Soft Skills' },
  'skills.technical.desc': {
    ar: 'HTML، CSS، JS، Python، PHP، WordPress، Figma، MySQL، أدوات الذكاء الاصطناعي',
    en: 'HTML, CSS, JS, Python, PHP, WordPress, Figma, MySQL, AI Tools'
  },
  'skills.creative.desc': {
    ar: 'FL Studio (المزج، الإتقان، التأليف)، Adobe Premiere، After Effects، DaVinci Resolve',
    en: 'FL Studio (mixing, mastering, composing), Adobe Premiere, After Effects, DaVinci Resolve'
  },
  'skills.soft.desc': {
    ar: 'القيادة، التوجيه الإبداعي، العمل الجماعي، التعاون مع العملاء',
    en: 'Leadership, creative direction, teamwork, client collaboration'
  },
  
  // Achievements Section
  'achievements.title': { ar: 'الإنجازات', en: 'Achievements' },
  'achievements.websites': {
    ar: 'بناء أكثر من 10 مواقع للعلامات التجارية العراقية',
    en: 'Built more than 10 brand websites for Iraqi businesses'
  },
  'achievements.ai': {
    ar: 'تصميم مرئيات محسنة بالذكاء الاصطناعي مع أكثر من 100 تكرار لتحسين تجربة المستخدم',
    en: 'Designed AI-enhanced visuals with 100+ iterations of UX improvement'
  },
  'achievements.music': {
    ar: 'تأليف مقاطع موسيقية أصلية مستخدمة في الإنتاجات الإعلامية',
    en: 'Composed original music tracks used in media productions'
  },
  'achievements.engagement': {
    ar: 'زيادة معدلات تفاعل العملاء بنسبة تصل إلى 60%',
    en: 'Increased client engagement rates by up to 60%'
  },
  'achievements.film': {
    ar: 'إخراج مقاطع أفلام قصيرة لأخبار بابل 24',
    en: 'Directed short film segments for Babel 24 News'
  },
  
  // Creative Section
  'creative.title': { ar: 'منطقة الإبداع والذكاء الاصطناعي', en: 'Creative AI & Sound Zone' },
  'creative.subtitle': {
    ar: 'حيث يلتقي الفن بالتقنية',
    en: 'Where Art Meets Technology'
  },
  
  // Education Section
  'education.title': { ar: 'التعليم', en: 'Education' },
  'education.degree': { ar: 'بكالوريوس في تقنيات هندسة الحاسوب', en: 'Bachelor of Computer Engineering Technology' },
  'education.university': { ar: 'كلية المأمون الجامعة – بغداد', en: "Al-Ma'mon University College – Baghdad" },
  'education.graduation': { ar: 'سنة التخرج: 2025', en: 'Graduation Year: 2025' },
  
  // Contact Section
  'contact.title': { ar: 'تواصل معي', en: 'Contact Me' },
  'contact.email': { ar: 'البريد الإلكتروني', en: 'Email' },
  'contact.phone': { ar: 'الهاتف', en: 'Phone' },
  'contact.location': { ar: 'الموقع', en: 'Location' },
  'contact.location.value': { ar: 'بغداد – الكرخ 3', en: 'Baghdad – Al Karkh 3' },
  'contact.cta': { ar: 'لنبدأ مشروعاً معاً', en: "Let's Start a Project Together" },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('ar');

  useEffect(() => {
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language]);

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'ar' ? 'en' : 'ar');
  };

  const t = (key: string): string => {
    return translations[key]?.[language] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
};