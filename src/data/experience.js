/**
 * Education, internship, and development timeline data.
 * Aligned with profile.js and projects.js.
 */
const experience = [
  {
    id: 1,
    type: "education",
    title: {
      en: "BSc in Information Technology (Final Year)",
      am: "BSc በኢንፎርሜሽን ቴክኖሎጂ (የመጨረሻ ዓመት)",
    },
    organization: {
      en: "Wollo University, KIOT",
      am: "ወሎ ዩኒቨርሲቲ፣ KIOT",
    },
    location: {
      en: "Ethiopia",
      am: "ኢትዮጵያ",
    },
    period: {
      en: "2023 — Expected June 2027 GC",
      am: "2023 — የሚጠበቅበት ምረቃ ሰኔ 2027 GC",
    },
    description: {
      en: "Final-year Information Technology undergraduate focusing on software engineering, relational databases, web systems architecture, and practical full-stack application development.",
      am: "በሶፍትዌር ኢንጂነሪንግ፣ በዳታቤዝ ስርዓቶች፣ በድር አርክቴክቸር እና በተግባራዊ full-stack መተግበሪያ ግንባታ ላይ ያተኮረ የመጨረሻ ዓመት የኢንፎርሜሽን ቴክኖሎጂ ትምህርት።",
    },
    highlights: {
      en: [
        "Core coursework in Data Structures, Database Management Systems, Web Programming, and Software Engineering.",
        "Built real-world academic and independent full-stack systems alongside coursework.",
      ],
      am: [
        "በData Structures፣ Database Management Systems፣ Web Programming እና Software Engineering ዋና ትምህርቶች።",
        "ከትምህርቱ ጎን ለጎን ተግባራዊ የሆኑ full-stack ስርዓቶችን መገንባት።",
      ],
    },
  },
  {
    id: 2,
    type: "experience",
    title: {
      en: "Software Development Intern — DocuVault",
      am: "Software Development Intern — DocuVault",
    },
    organization: {
      en: "Internship Project",
      am: "የInternship ፕሮጀክት",
    },
    location: {
      en: "Ethiopia",
      am: "ኢትዮጵያ",
    },
    period: {
      en: "2026",
      am: "2026",
    },
    description: {
      en: "Engineered DocuVault (v1.0), an automated dynamic PDF and report generation engine with React.js, Node.js/Express, MySQL (XAMPP), pdfmake/Puppeteer, Nodemailer, and Crypto-based E-Sign hashing.",
      am: "በReact.js፣ Node.js/Express፣ MySQL (XAMPP)፣ pdfmake/Puppeteer፣ Nodemailer እና Crypto E-Sign hashing አውቶሜትድ የPDF ሪፖርት ማመንጫ ስርዓት (DocuVault v1.0) ገንብቻለሁ።",
    },
    highlights: {
      en: [
        "Built dynamic multi-page PDF rendering pipelines using pdfmake and Puppeteer backed by MySQL.",
        "Implemented Crypto-based E-Sign hashing and automated document email dispatch with Nodemailer.",
      ],
      am: [
        "በMySQL ላይ የተመሰረተ ተለዋዋጭ የpdfmake እና Puppeteer PDF ማመንጫ መስመር መገንባት።",
        "በCrypto hash የተደገፈ E-Sign ማረጋገጫ እና በNodemailer ራስ-ሰር የኢሜይል መላኪያ መተግበር።",
      ],
    },
  },
  {
    id: 3,
    type: "experience",
    title: {
      en: "Full Stack Web & Bot Developer",
      am: "Full Stack Web & Bot Developer",
    },
    organization: {
      en: "Independent & University Projects",
      am: "የግል እና የዩኒቨርሲቲ ፕሮጀክቶች",
    },
    location: {
      en: "Ethiopia",
      am: "ኢትዮጵያ",
    },
    period: {
      en: "2025 — Present",
      am: "2025 — አሁን",
    },
    description: {
      en: "Designing and shipping end-to-end applications across Laravel, PHP, React, JavaScript, Python, MySQL, and Telegram Bot APIs — including the Online Exam Certification System and Telegram Bot App.",
      am: "Laravel፣ PHP፣ React፣ JavaScript፣ Python፣ MySQL እና Telegram Bot APIs በመጠቀም የOnline Exam Certification System እና የTelegram Bot App ጨምሮ ሙሉ መተግበሪያዎችን እየገነባሁ ነው።",
    },
    highlights: {
      en: [
        "Built timed assessment workflows with automated grading and verifiable certificate IDs.",
        "Developed conversational Telegram bot routing and AI-assisted web prototypes.",
      ],
      am: [
        "በሰዓት የተገደበ የፈተና ስርዓት፣ ራስ-ሰር እርማት እና የሚረጋገጥ የሰርተፊኬት መለያ መገንባት።",
        "የTelegram bot ትእዛዝ ስርዓቶችን እና በAI የታገዙ የድር መተግበሪያዎችን መገንባት።",
      ],
    },
  },
  {
    id: 4,
    type: "certification",
    title: {
      en: "Technical Certifications & AI Programs",
      am: "የቴክኒክ ሰርተፊኬቶች እና AI ፕሮግራሞች",
    },
    organization: {
      en: "freeCodeCamp, Udacity / Accenture, DataCamp, INFNOVA & More",
      am: "freeCodeCamp፣ Udacity / Accenture፣ DataCamp፣ INFNOVA እና ሌሎች",
    },
    location: {
      en: "Online / Global Chapters",
      am: "Online / Global Chapters",
    },
    period: {
      en: "2026",
      am: "2026",
    },
    description: {
      en: "Completed verified programs across front-end libraries, Python data analytics, programming fundamentals, generative AI literacy, and AI community leadership.",
      am: "በfront-end libraries፣ በPython ዳታ ትንተና፣ በprogramming fundamentals፣ በgenerative AI እና በAI የማህበረሰብ አመራር የተረጋገጡ ፕሮግራሞችን አጠናቅቄያለሁ።",
    },
    highlights: {
      en: [],
      am: [],
    },
  },
];

export default experience;
