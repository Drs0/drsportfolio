export type Language = "en" | "fr" | "ar";

export interface Translations {
  // Navigation
  nav: {
    home: string;
    skills: string;
    experience: string;
    projects: string;
    cv: string;
    contact: string;
    downloadCv: string;
  };
  // Hero
  hero: {
    availableForHire: string;
    openToRemote: string;
    rolePill: string;
    headlinePart1: string;
    headlineHighlight: string;
    headlinePart2: string;
    description: string;
    contactMe: string;
    viewWork: string;
    location: string;
  };
  // Professional Summary
  summary: {
    title: string;
    body: string;
    connectTitle: string;
    connectDesc: string;
    contactMe: string;
  };
  // Skills
  skills: {
    title: string;
    languages: string;
    frameworks: string;
    tools: string;
  };
  // Experience
  experience: {
    title: string;
    wpDev: {
      title: string;
      company: string;
      period: string;
      bullets: string[];
    };
    mailer: {
      title: string;
      company: string;
      period: string;
      bullets: string[];
    };
  };
  // Projects
  projects: {
    title: string;
    subtitle: string;
    carLoan: {
      title: string;
      tag: string;
      bullets: string[];
    };
    clinic: {
      title: string;
      tag: string;
      bullets: string[];
    };
    biba: {
      title: string;
      tag: string;
      bullets: string[];
    };
    telestar: {
      title: string;
      tag: string;
      bullets: string[];
    };
    psychologies: {
      title: string;
      tag: string;
      bullets: string[];
    };
    scienceVie: {
      title: string;
      tag: string;
      bullets: string[];
    };
    zdnet: {
      title: string;
      tag: string;
      bullets: string[];
    };
  };
  // Education & Location
  education: {
    title: string;
    certTitle: string;
    certIssuer: string;
    certPeriod: string;
    certDetails: string;
    certVerify: string;
    certUrl: string;
    diplomaTitle: string;
    diplomaSchool: string;
    diplomaPeriod: string;
    bacTitle: string;
    bacSchool: string;
    bacPeriod: string;
    locationTitle: string;
    mapTitle: string;
  };
  // Contact
  contact: {
    title: string;
    subtitle: string;
    name: string;
    email: string;
    subject: string;
    message: string;
    send: string;
    sending: string;
  };
  // Footer
  footer: {
    copyright: string;
    github: string;
    linkedin: string;
    contact: string;
  };
  // CV Modal
  cvModal: {
    title: string;
    subtitle: string;
    englishTitle: string;
    arabicTitle: string;
    frenchTitle: string;
    resumeSubtitle: string;
    badgeAvailable: string;
    note: string;
  };
}

export const translations: Record<Language, Translations> = {
  en: {
    nav: {
      home: "Home",
      skills: "Skills",
      experience: "Experience",
      projects: "Projects",
      cv: "CV",
      contact: "Contact",
      downloadCv: "Download CV",
    },
    hero: {
      availableForHire: "Available for hire",
      openToRemote: "Open to Remote Opportunities",
      rolePill: "Full-Stack Developer | Freelancer",
      headlinePart1: "Building Scalable ",
      headlineHighlight: "Digital Solutions",
      headlinePart2: " with Technical Precision",
      description:
        "Results-driven Full-Stack Developer specializing in robust architectures, custom WordPress systems, Laravel backends, email deliverability, SEO, and high-performance applications. Based in Marrakech, Morocco.",
      contactMe: "Contact Me",
      viewWork: "View Work",
      location: "Marrakech, Morocco",
    },
    summary: {
      title: "Professional Summary",
      body: "Results-driven Full-Stack Developer with experience in PHP, WordPress, Laravel, Java, Docker, and email deliverability technologies (SPF, DKIM, DMARC). Skilled in developing WordPress themes and plugins, creating marketing email campaigns, mentoring interns, and implementing SEO and performance optimizations.",
      connectTitle: "Let's Connect",
      connectDesc: "Ready to bring your next project to life.",
      contactMe: "Contact Me",
    },
    skills: {
      title: "Technical Skills",
      languages: "Languages",
      frameworks: "Frameworks & Libraries",
      tools: "Tools & Environment",
    },
    experience: {
      title: "Professional Experience",
      wpDev: {
        title: "WordPress Developer",
        company: "WEBPICK, Marrakech",
        period: "May 2023 - December 2025",
        bullets: [
          "Developed 10+ custom WordPress themes and plugins.",
          "Resolved PHP and JavaScript issues.",
          "Applied on-site SEO recommendations and performance optimizations.",
          "Created 2+ Chrome extensions.",
          "Collaborated with clients and cross-functional teams to meet tight deadlines.",
          "Mentored and supervised 2 interns.",
        ],
      },
      mailer: {
        title: "Email Deliverability Specialist (Mailer)",
        company: "DMS, Marrakech",
        period: "November 2022 - April 2023",
        bullets: [
          "Managed email deliverability using SPF, DKIM, and DMARC.",
          "Designed marketing email templates.",
          "Performed server warming and reputation management.",
          "Improved campaign performance and inbox placement rates.",
        ],
      },
    },
    projects: {
      title: "Selected Work & Contributions",
      subtitle: "Personal projects and production WordPress contributions.",
      carLoan: {
        title: "Car Loan Management System",
        tag: "WordPress",
        bullets: [
          "Developed a custom WordPress plugin for vehicle financing.",
          "Implemented Custom Post Types, Meta Boxes, business workflows, and user data management.",
          "Centralized vehicle and loan request management.",
          "Automated financing application tracking.",
        ],
      },
      clinic: {
        title: "Clinic Management Application",
        tag: "Full-Stack",
        bullets: [
          "Designed and developed a management dashboard for a small clinic.",
          "Managed patients, consultations, prescriptions, staff, payments, and analytics.",
          "Implemented object-oriented architecture and medical workflow management.",
        ],
      },
      biba: {
        title: "Biba Magazine",
        tag: "WordPress Contribution",
        bullets: [
          "Contributed to a production WordPress media site built on a shared Reworld Media theme system.",
          "Worked on theme maintenance, layout adjustments, SEO-oriented updates, and production bug fixes.",
        ],
      },
      telestar: {
        title: "Telestar",
        tag: "WordPress Contribution",
        bullets: [
          "Supported a high-content WordPress publication with theme-level fixes and front-end refinements.",
          "Helped maintain responsive templates and resolve production issues within an existing parent theme.",
        ],
      },
      psychologies: {
        title: "Psychologies",
        tag: "WordPress Contribution",
        bullets: [
          "Worked on a large WordPress editorial website using a shared production theme architecture.",
          "Handled content-template updates, styling fixes, and quality improvements for live pages.",
        ],
      },
      scienceVie: {
        title: "Science & Vie",
        tag: "WordPress Contribution",
        bullets: [
          "Contributed to WordPress maintenance for a public science media site with heavy editorial content.",
          "Worked on bug fixes, layout polish, and technical updates inside an inherited theme codebase.",
        ],
      },
      zdnet: {
        title: "ZDNET France",
        tag: "WordPress Contribution",
        bullets: [
          "Supported a technology publication running on WordPress through theme and front-end maintenance.",
          "Worked on production refinements, compatibility fixes, and content presentation improvements.",
        ],
      },
    },
    education: {
      title: "Education & Certifications",
      certTitle: "EF SET English Certificate — B2 Upper Intermediate (60/100)",
      certIssuer: "EF Standard English Test (EF SET)",
      certPeriod: "July 2026",
      certDetails: "CEFR B2 Level • Reading: C2 Proficient (78/100) | Listening: C1 Advanced (64/100) | Writing: B2 (52/100) | Speaking: B1 (45/100)",
      certVerify: "Verify Certificate",
      certUrl: "https://cert.efset.org/fRioFk",
      diplomaTitle: "Professional Diploma in Software Development",
      diplomaSchool: "OFPPT - ISGI",
      diplomaPeriod: "September 2020 - July 2022",
      bacTitle: "Baccalaureate in Life and Earth Sciences (SVT)",
      bacSchool: "El Maghreb El Arabi High School",
      bacPeriod: "June 2019",
      locationTitle: "Location",
      mapTitle: "Map showing Marrakech, Morocco",
    },
    contact: {
      title: "Let's Connect",
      subtitle:
        "Ready to bring your next digital project to life with precision and expertise.",
      name: "Name",
      email: "Email",
      subject: "Subject",
      message: "Message",
      send: "Send Message",
      sending: "Sending...",
    },
    footer: {
      copyright: "© 2026 Abderrahman Ait Taleb. Built with Technical Precision.",
      github: "GitHub",
      linkedin: "LinkedIn",
      contact: "Contact",
    },
    cvModal: {
      title: "Download Resume / CV",
      subtitle: "Select your preferred language version below:",
      englishTitle: "English Version",
      arabicTitle: "النسخة العربية",
      frenchTitle: "Version Française",
      resumeSubtitle: "Full-Stack Developer Resume",
      badgeAvailable: "Available",
      note: "Arabic & French versions currently download the English CV placeholder.",
    },
  },
  fr: {
    nav: {
      home: "Accueil",
      skills: "Compétences",
      experience: "Expérience",
      projects: "Projets",
      cv: "CV",
      contact: "Contact",
      downloadCv: "Télécharger le CV",
    },
    hero: {
      availableForHire: "Disponible pour recrutement",
      openToRemote: "Ouvert au travail à distance",
      rolePill: "Développeur Full-Stack | Freelance",
      headlinePart1: "Développement de ",
      headlineHighlight: "Solutions Numériques",
      headlinePart2: " avec Précision Technique",
      description:
        "Développeur Full-Stack orienté résultats, spécialisé dans les architectures solides, les systèmes WordPress sur mesure, les backends Laravel, la délivrabilité e-mail, le SEO et les applications haute performance. Basé à Marrakech, Maroc.",
      contactMe: "Me contacter",
      viewWork: "Voir mes travaux",
      location: "Marrakech, Maroc",
    },
    summary: {
      title: "Résumé Professionnel",
      body: "Développeur Full-Stack expérimenté en PHP, WordPress, Laravel, Java, Docker et technologies de délivrabilité email (SPF, DKIM, DMARC). Expert dans le développement de thèmes et d'extensions WordPress sur mesure, la gestion de campagnes d'email marketing, le mentorat et l'optimisation des performances web et du SEO.",
      connectTitle: "Restons en Contact",
      connectDesc: "Prêt à donner vie à votre prochain projet.",
      contactMe: "Me contacter",
    },
    skills: {
      title: "Compétences Techniques",
      languages: "Langages de Programmation",
      frameworks: "Frameworks & Bibliothèques",
      tools: "Outils & Environnement",
    },
    experience: {
      title: "Expérience Professionnelle",
      wpDev: {
        title: "Développeur WordPress",
        company: "WEBPICK, Marrakech",
        period: "Mai 2023 - Décembre 2025",
        bullets: [
          "Développement de plus de 10 thèmes et extensions WordPress sur mesure.",
          "Résolution de problèmes complexes en PHP et JavaScript.",
          "Application des recommandations SEO on-site et optimisations de performance.",
          "Création de 2+ extensions Chrome.",
          "Collaboration directe avec les clients et équipes pluridisciplinaires pour respecter les délais.",
          "Mentorat et encadrement de 2 stagiaires.",
        ],
      },
      mailer: {
        title: "Spécialiste Délivrabilité E-mail (Mailer)",
        company: "DMS, Marrakech",
        period: "Novembre 2022 - Avril 2023",
        bullets: [
          "Gestion de la délivrabilité e-mail via la configuration de SPF, DKIM et DMARC.",
          "Conception et intégration de modèles d'emails marketing.",
          "Réchauffement de serveurs et gestion de la réputation IP/domaine.",
          "Amélioration des taux de livraison en boîte de réception.",
        ],
      },
    },
    projects: {
      title: "Projets & Contributions",
      subtitle: "Projets personnels et contributions WordPress en production.",
      carLoan: {
        title: "Système de Gestion de Crédit Auto",
        tag: "WordPress",
        bullets: [
          "Développement d'un plugin WordPress sur mesure pour le financement de véhicules.",
          "Mise en œuvre de Custom Post Types, Meta Boxes, workflows métier et gestion des demandes.",
          "Centralisation des demandes de prêt et véhicules.",
          "Automatisation du suivi des dossiers de financement.",
        ],
      },
      clinic: {
        title: "Application de Gestion de Clinique",
        tag: "Full-Stack",
        bullets: [
          "Conception et développement d'un tableau de bord pour une clinique médicale.",
          "Gestion des patients, consultations, ordonnances, personnel, paiements et statistiques.",
          "Architecture orientée objet et gestion des flux médicaux.",
        ],
      },
      biba: {
        title: "Biba Magazine",
        tag: "Contribution WordPress",
        bullets: [
          "Contribution sur un grand média WordPress basé sur le système de thèmes Reworld Media.",
          "Maintenance du thème, ajustements de mise en page, mises à jour SEO et corrections en production.",
        ],
      },
      telestar: {
        title: "Telestar",
        tag: "Contribution WordPress",
        bullets: [
          "Support technique et intégration front-end sur un site média à fort trafic.",
          "Maintenance des modèles responsive et résolution de bugs en production.",
        ],
      },
      psychologies: {
        title: "Psychologies",
        tag: "Contribution WordPress",
        bullets: [
          "Travail sur un site éditorial WordPress d'envergure nationale.",
          "Mises à jour de templates, corrections CSS et améliorations de la qualité visuelle.",
        ],
      },
      scienceVie: {
        title: "Science & Vie",
        tag: "Contribution WordPress",
        bullets: [
          "Maintenance technique WordPress pour un média scientifique de premier plan.",
          "Corrections de bugs, finitions de mise en page et mises à jour techniques.",
        ],
      },
      zdnet: {
        title: "ZDNET France",
        tag: "Contribution WordPress",
        bullets: [
          "Support sur la publication technologique ZDNET via la maintenance front-end et thèmes.",
          "Optimisations de présentation des contenus et corrections de compatibilité.",
        ],
      },
    },
    education: {
      title: "Formation & Certifications",
      certTitle: "Certificat d'Anglais EF SET — B2 Intermédiaire Supérieur (60/100)",
      certIssuer: "EF Standard English Test (EF SET)",
      certPeriod: "Juillet 2026",
      certDetails: "Niveau CECRL B2 • Lecture : C2 (78/100) | Écoute : C1 (64/100) | Écriture : B2 (52/100) | Expression : B1 (45/100)",
      certVerify: "Vérifier le certificat",
      certUrl: "https://cert.efset.org/fRioFk",
      diplomaTitle: "Diplôme Technicien Spécialisé en Développement Informatique",
      diplomaSchool: "OFPPT - ISGI",
      diplomaPeriod: "Septembre 2020 - Juillet 2022",
      bacTitle: "Baccalauréat en Sciences de la Vie et de la Terre (SVT)",
      bacSchool: "Lycée El Maghreb El Arabi",
      bacPeriod: "Juin 2019",
      locationTitle: "Localisation",
      mapTitle: "Carte de Marrakech, Maroc",
    },
    contact: {
      title: "Prenez Contact",
      subtitle:
        "Prêt à concrétiser votre projet numérique avec précision et expertise.",
      name: "Nom",
      email: "E-mail",
      subject: "Sujet",
      message: "Message",
      send: "Envoyer le message",
      sending: "Envoi en cours...",
    },
    footer: {
      copyright: "© 2026 Abderrahman Ait Taleb. Conçu avec précision technique.",
      github: "GitHub",
      linkedin: "LinkedIn",
      contact: "Contact",
    },
    cvModal: {
      title: "Télécharger le CV",
      subtitle: "Choisissez la version linguistique souhaitée :",
      englishTitle: "Version Anglaise",
      arabicTitle: "النسخة العربية",
      frenchTitle: "Version Française",
      resumeSubtitle: "CV Développeur Full-Stack",
      badgeAvailable: "Disponible",
      note: "Les versions française et arabe téléchargent actuellement la version anglaise.",
    },
  },
  ar: {
    nav: {
      home: "الرئيسية",
      skills: "المهارات",
      experience: "الخبرات",
      projects: "المشاريع",
      cv: "السيرة الذاتية",
      contact: "تواصل معي",
      downloadCv: "تحميل السيرة الذاتية",
    },
    hero: {
      availableForHire: "متاح للعمل والتوظيف",
      openToRemote: "متاح للعمل عن بُعد",
      rolePill: "مطور فول ستاك | مستقل",
      headlinePart1: "بناء ",
      headlineHighlight: "حلول رقمية",
      headlinePart2: " قابلة للتوسع بدقة تقنية عاليه",
      description:
        "مطور فول ستاك موجه نحو النتائج، متخصص في الهياكل البرمجية القوية، أنظمة ووردبريس المخصصة، واجهات لارافيل، تسليم البريد الإلكتروني، تحسين محركات البحث والتطبيقات عالية الأداء. مقيم في مراكش، المغرب.",
      contactMe: "تواصل معي",
      viewWork: "استعرض أعمالي",
      location: "مراكش، المغرب",
    },
    summary: {
      title: "الملخص المهني",
      body: "مطور فول ستاك ذو خبرة متقدمة في PHP وWordPress وLaravel وJava وDocker وتقنيات تسليم البريد الإلكتروني (SPF, DKIM, DMARC). خبير في بناء قوالب وإضافات ووردبريس المخصصة، إدارة حملات التسويق البرمجي، توجيه المتدربين، وتطبيق تحسينات محركات البحث والأداء.",
      connectTitle: "لنترابط معاً",
      connectDesc: "جاهز لتحويل مشروعك القادم إلى واقع رقمي مبهر.",
      contactMe: "تواصل معي",
    },
    skills: {
      title: "المهارات التقنية",
      languages: "لغات البرمجة",
      frameworks: "أطر العمل والمكتبات",
      tools: "الأدوات وبيئة العمل",
    },
    experience: {
      title: "الخبرات المهنية",
      wpDev: {
        title: "مطور ووردبريس",
        company: "WEBPICK، مراكش",
        period: "مايو 2023 - ديسمبر 2025",
        bullets: [
          "تطوير أكثر من 10 قوالب وإضافات ووردبريس مخصصة.",
          "حل المشكلات التقنية المعقدة في PHP وJavaScript.",
          "تطبيق توصيات تحسين محركات البحث (SEO) وتحسين سرعة الأداء.",
          "إنشاء إضافتين للبرامج المساعدة في متصفح جوجل كروم.",
          "التعاون مع العملاء وفرق العمل متعددة التخصصات للوفاء بالمواعيد النهائية.",
          "توجيه وإشراف على متدربين اثنين.",
        ],
      },
      mailer: {
        title: "أخصائي تسليم البريد الإلكتروني (Mailer)",
        company: "DMS، مراكش",
        period: "نوفمبر 2022 - أبريل 2023",
        bullets: [
          "إدارة وتأمين تسليم البريد الإلكتروني باستخدام SPF وDKIM وDMARC.",
          "تصميم وقالبة رسائل التسويق عبر البريد الإلكتروني.",
          "إدارة سمعة خوادم البريد وتدفئتها (Server Warming).",
          "تحسين معدلات وصول الرسائل إلى صندوق الوارد الرئيسي.",
        ],
      },
    },
    projects: {
      title: "أبرز الأعمال والمساهمات",
      subtitle: "مشاريع شخصية ومساهمات حية في مواقع ووردبريس عالمية.",
      carLoan: {
        title: "نظام إدارة قروض السيارات",
        tag: "ووردبريس",
        bullets: [
          "تطوير إضافة ووردبريس مخصصة لتمويل السيارات.",
          "إنشاء أنواع منشورات مخصصة (Custom Post Types) وخانات معلومات وWorkflow آلي.",
          "مركزة إدارة طلبات السيارات والقروض.",
          "أتمتة تتبع ملفات التمويل.",
        ],
      },
      clinic: {
        title: "تطبيق إدارة العيادات الطبية",
        tag: "فول ستاك",
        bullets: [
          "تصميم وتطوير لوحة تحكم متكاملة لإدارة عيادة طبية.",
          "إدارة المرضى، الاستشارات، الوصفات الطبية، الموظفين، المدفوعات والتقارير.",
          "تطبيق هندسة برمجية كائنية التوجه (OOP) وإدارة سير العمل الطبي.",
        ],
      },
      biba: {
        title: "مجلة Biba",
        tag: "مساهمة ووردبريس",
        bullets: [
          "المساهمة في تطوير وتحسين موقع إعلامي ضخم يعتمد على نظام ثيمات Reworld Media.",
          "صيانة القالب، تعديل التصميم، تحسينات SEO وإصلاح الأخطاء البرمجية.",
        ],
      },
      telestar: {
        title: "مجلة Telestar",
        tag: "مساهمة ووردبريس",
        bullets: [
          "دعم موقع إعلامي عالي الزيارات بتعديلات على مستوى القالب وتحسين الواجهات.",
          "الحفاظ على استجابة القوالب وحل المشاكل التقنية على الموقع الحي.",
        ],
      },
      psychologies: {
        title: "مجلة Psychologies",
        tag: "مساهمة ووردبريس",
        bullets: [
          "العمل على موقع تحريري ضخم في ووردبريس يتبع بنية قوالب الإنتاج المشتركة.",
          "تحديث نماذج المحتوى، إصلاح وتعديل CSS، وتحسين جودة العرض.",
        ],
      },
      scienceVie: {
        title: "مجلة Science & Vie",
        tag: "مساهمة ووردبريس",
        bullets: [
          "المساهمة في صيانة موقع علمي بارز يعتمد على محتوى تحريري مكثف.",
          "معالجة الثغرات والتعديلات التقنية لتحسين تجربة المستخدم.",
        ],
      },
      zdnet: {
        title: "موقع ZDNET فرنسا",
        tag: "مساهمة ووردبريس",
        bullets: [
          "دعم منصة تقنية متخصصة تعمل بنظام ووردبريس عبر صيانة الواجهة الأمامية.",
          "تحسين طريقة عرض المقالات والمحتوى وضمان التوافقية.",
        ],
      },
    },
    education: {
      title: "التعليم والشهادات",
      certTitle: "شهادة اللغة الإنجليزية EF SET — مستوى B2 فوق المتوسط (60/100)",
      certIssuer: "اختبار إي إف القياسي للغة الإنجليزية (EF SET)",
      certPeriod: "يوليو 2026",
      certDetails: "المستوى الأوروبي الموحد B2 • القراءة: C2 ممتاز (78/100) | الاستماع: C1 متقدم (64/100) | الكتابة: B2 (52/100) | المحادثة: B1 (45/100)",
      certVerify: "التحقق من الشهادة",
      certUrl: "https://cert.efset.org/fRioFk",
      diplomaTitle: "دبلوم تقني متخصص في تطوير البرمجيات",
      diplomaSchool: "OFPPT - ISGI",
      diplomaPeriod: "سبتمبر 2020 - يوليو 2022",
      bacTitle: "شهادة البكالوريا في علوم الحياة والأرض (SVT)",
      bacSchool: "ثانوية المغرب العربي التأهيلية",
      bacPeriod: "يونيو 2019",
      locationTitle: "الموقع الجغرافي",
      mapTitle: "خريطة مراكش، المغرب",
    },
    contact: {
      title: "تواصل معي",
      subtitle:
        "جاهز لتنفيذ مشروعك الرقمي القادم بدقة واحترافية عالية.",
      name: "الاسم الكامل",
      email: "البريد الإلكتروني",
      subject: "الموضوع",
      message: "نص الرسالة",
      send: "إرسال الرسالة",
      sending: "جاري الإرسال...",
    },
    footer: {
      copyright: "© 2026 عبد الرحمن أيت طالب. صُمم بدقة تقنية عالية.",
      github: "جيت هاب",
      linkedin: "لينكد إن",
      contact: "اتصل بي",
    },
    cvModal: {
      title: "تحميل السيرة الذاتية",
      subtitle: "اختر النسخة واللغة المطلوبة أدناه:",
      englishTitle: "English Version",
      arabicTitle: "النسخة العربية",
      frenchTitle: "Version Française",
      resumeSubtitle: "سيرة ذاتية لمطور فول ستاك",
      badgeAvailable: "متاحة",
      note: "النسختان الفرنسية والعربية تقومان حالياً بتحميل السيرة الذاتية الإنجليزية.",
    },
  },
};
