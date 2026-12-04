/**
 * Single source of truth for Bimels Habtamu's personal, academic,
 * and contact profile across the portfolio, resume, and AI assistant.
 */
const profile = {
  name: "Bimels Habtamu",
  firstName: "Bimels",
  initials: "B.",

  role: {
    en: "Final Year Information Technology Student",
    am: "የመጨረሻ ዓመት የኢንፎርሜሽን ቴክኖሎጂ ተማሪ",
  },
  title: {
    en: "Full Stack Developer",
    am: "Full Stack Developer",
  },

  education: {
    degree: {
      en: "BSc in Information Technology",
      am: "BSc በኢንፎርሜሽን ቴክኖሎጂ",
    },
    standing: {
      en: "Final Year Student",
      am: "የመጨረሻ ዓመት ተማሪ",
    },
    university: {
      en: "Wollo University, KIOT",
      am: "ወሎ ዩኒቨርሲቲ፣ KIOT",
    },
    period: {
      en: "2023 — Expected June 2027 GC",
      am: "2023 — የሚጠበቅበት ምረቃ ሰኔ 2027 GC",
    },
    expectedGraduation: {
      en: "June 2027 GC",
      am: "ሰኔ 2027 GC",
    },
  },

  location: {
    en: "Ethiopia",
    am: "ኢትዮጵያ",
  },

  availability: {
    isAvailable: true,
    label: {
      en: "Open to Internships & Junior Full-Stack Roles",
      am: "ለInternship እና Junior Full-Stack ስራዎች ዝግጁ",
    },
  },

  bio: {
    hero: {
      en: "Final Year IT student at Wollo University (KIOT) building reliable full-stack web systems, automated document workflows, and practical AI-assisted tools.",
      am: "በወሎ ዩኒቨርሲቲ (KIOT) የመጨረሻ ዓመት የኢንፎርሜሽን ቴክኖሎጂ ተማሪ ሲሆን አስተማማኝ full-stack የድር ስርዓቶችን፣ አውቶሜትድ የሰነድ ስራዎችን እና ተግባራዊ የAI መፍትሄዎችን እገነባለሁ።",
    },
    aboutPrimary: {
      en: "I'm a Final Year Information Technology student at Wollo University (KIOT), graduating in June 2027 GC, focused on full-stack web engineering with Laravel, PHP, React, JavaScript, and Python.",
      am: "በወሎ ዩኒቨርሲቲ (KIOT) በሰኔ 2027 GC የምመረቅ የመጨረሻ ዓመት የኢንፎርሜሽን ቴክኖሎጂ ተማሪ ነኝ። በLaravel፣ PHP፣ React፣ JavaScript እና Python ላይ ያተኮረ full-stack web engineering እሰራለሁ።",
    },
    aboutSecondary: {
      en: "From building automated PDF & e-signature reporting engines during my internship to designing secure online exam certification platforms and Telegram bot applications, I enjoy turning messy operational workflows into clean, maintainable software.",
      am: "በinternship ወቅት ከሰራሁት አውቶሜትድ የPDF እና የe-signature ሪፖርት ስርዓት እስከ የመስመር ላይ የፈተና ሰርተፊኬት መድረኮች እና የTelegram bot መተግበሪያዎች ድረስ፣ ውስብስብ ሂደቶችን ወደ ንጹህ እና አስተማማኝ ሶፍትዌር መቀየር እወዳለሁ።",
    },
    approach: {
      en: "Clean architecture, relational data modeling, reusable components, responsive interfaces, and practical problem-solving.",
      am: "ንጹህ አርክቴክቸር፣ የተደራጀ የዳታቤዝ ንድፍ፣ እንደገና ሊጠቀሙ የሚችሉ components፣ responsive interfaces እና ተግባራዊ የችግር አፈታት።",
    },
  },

  stats: [
    {
      id: "projects",
      value: "4+",
      label: { en: "Core Systems Built", am: "ዋና ዋና ስርዓቶች" },
    },
    {
      id: "experience",
      value: "2027",
      label: { en: "Expected BSc (June GC)", am: "የምረቃ ዓመት (ሰኔ GC)" },
    },
    {
      id: "certificates",
      value: "14",
      label: { en: "Verified Certificates", am: "የተረጋገጡ ሰርተፊኬቶች" },
    },
    {
      id: "stack",
      value: "15+",
      label: { en: "Technologies Used", am: "የምጠቀምባቸው ቴክኖሎጂዎች" },
    },
  ],

  contact: {
    email: "bimelshabtamu152@gmail.com",
    phone: "+251929854361",
    telegramHandle: "@bimu21",
    telegramUrl: "https://t.me/bimu21",
    githubUrl: "https://github.com/BimelsHabtamu",
    linkedinUrl: "https://www.linkedin.com/in/bimels-habtamu-8873073b",
    portfolioUrl: "https://portfolio-one-livid-96.vercel.app/",
  },

  languages: [
    {
      name: { en: "English", am: "እንግሊዝኛ" },
      level: { en: "Professional", am: "ሙያዊ" },
    },
    {
      name: { en: "Amharic", am: "አማርኛ" },
      level: { en: "Native", am: "የአፍ መፍቻ" },
    },
  ],
};

export default profile;
