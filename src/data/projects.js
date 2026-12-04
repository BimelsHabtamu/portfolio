/**
 * Canonical project & case-study data layer.
 * Priority order:
 * 1. DocuVault (Internship Project)
 * 2. Online Exam Certification System
 * 3. Telegram Bot App
 * 4. EthioFarmer Advisor (Secondary / Live AI Prototype)
 */

const projects = [
  {
    id: 1,
    slug: "docuvault",
    featured: true,
    category: {
      en: "Internship Project · Document Automation",
      am: "የInternship ፕሮጀክት · የሰነድ አውቶሜሽን",
    },
    period: {
      en: "2026 · Internship",
      am: "2026 · Internship",
    },
    title: {
      en: "DocuVault — Automated Dynamic PDF & Report Generation Engine (with E-Sign)",
      am: "DocuVault — አውቶሜትድ የPDF እና ሪፖርት ማመንጫ ስርዓት (ከE-Sign ጋር)",
    },
    shortTitle: {
      en: "DocuVault (PDF Engine & E-Sign)",
      am: "DocuVault (PDF Engine እና E-Sign)",
    },
    shortDescription: {
      en: "An internship-built document automation engine that turns structured data into dynamic PDF reports with integrated electronic signature workflows.",
      am: "በinternship ወቅት የተገነባ፣ የተዋቀረ መረጃን ወደ ተለዋዋጭ የPDF ሪፖርቶች የሚቀይር እና የኤሌክትሮኒክ ፊርማ (E-Sign) ሂደት ያለው የሰነድ አውቶሜሽን ስርዓት።",
    },
    longDescription: {
      en: "Built as an internship engineering project (v1.0), DocuVault streamlines how teams generate, sign, email, and verify multi-page operational reports. Instead of manually assembling Word/Excel exports and chasing physical signatures, users bind structured MySQL datasets to reusable templates, render PDFs via pdfmake/Puppeteer, dispatch documents with Nodemailer, and seal approvals with cryptographic E-Sign hashing.",
      am: "በinternship ፕሮጀክትነት የተገነባው DocuVault (v1.0) ቡድኖች ባለብዙ ገጽ ሪፖርቶችን በፍጥነት እንዲያመነጩ፣ በዲጂታል ፊርማ እንዲያረጋግጡ፣ በኢሜይል እንዲልኩ እና እንዲያስቀምጡ ያስችላል። ከMySQL የሚገኙ መረጃዎችን በpdfmake/Puppeteer ወደ PDF በመቀየር፣ በNodemailer በመላክ እና በCrypto hash የE-Sign ደህንነትን በመጠበቅ የተሟላ ሂደት ያቀርባል።",
    },
    problem: {
      en: "Manual report creation across teams required repetitive copy-pasting, caused inconsistent formatting, and delayed approvals while waiting for printed or scanned signatures.",
      am: "ሪፖርቶችን በእጅ ማዘጋጀት ተደጋጋሚ ስራን፣ የፎርማት አለመመሳሰልን እና ለፊርማ ረጅም መዘግየትን ያስከትል ነበር።",
    },
    solution: {
      en: "Built a React.js + Node.js/Express automation platform backed by MySQL, pdfmake/Puppeteer for PDF rendering, Nodemailer for automated delivery, and Node Crypto hashing for tamper-evident E-Sign verification.",
      am: "በReact.js እና Node.js/Express የተገነባ፣ MySQL ዳታቤዝ፣ pdfmake/Puppeteer ለPDF ማመንጨት፣ Nodemailer ለኢሜይል መላኪያ እና Node Crypto hashing ለE-Sign ማረጋገጫ የሚጠቀም አውቶሜሽን ስርዓት ተገንብቷል።",
    },
    architecture: {
      en: "React.js frontend communicating with a Node.js/Express REST API and MySQL (XAMPP) database, orchestrating pdfmake/Puppeteer rendering pipelines, Nodemailer email dispatch, and SHA-based Crypto hashing to bind e-signatures to document state.",
      am: "ከNode.js/Express REST API እና MySQL (XAMPP) ጋር የሚገናኝ የReact.js frontend ሲሆን የpdfmake/Puppeteer PDF ማመንጨትን፣ የNodemailer ኢሜይል መላኪያን እና የCrypto E-Sign hash ማረጋገጫን ያቀናጃል።",
    },
    challenges: {
      en: [
        "Handling dynamic table pagination and variable-length report layouts cleanly across pdfmake and Puppeteer renders.",
        "Generating deterministic cryptographic hashes (Node Crypto) for e-signed documents so any post-sign modification invalidates verification.",
        "Coordinating asynchronous PDF generation, database persistence in MySQL, and reliable email dispatch via Nodemailer.",
      ],
      am: [
        "በpdfmake እና Puppeteer ውስጥ ተለዋዋጭ ሠንጠረዦችን እና ባለብዙ ገጽ ሪፖርቶችን ያለ መቆራረጥ ማመንጨት።",
        "ከE-Sign በኋላ ሰነዱ አለመቀየሩን ለማረጋገጥ በNode Crypto ትክክለኛ hash ማመንጨት።",
        "የPDF ማመንጨትን፣ የMySQL መረጃ ማስቀመጥን እና የNodemailer ኢሜይል መላኪያን በተቀናጀ async ሂደት ማስኬድ።",
      ],
    },
    technologies: [
      "React.js",
      "Node.js / Express",
      "MySQL (XAMPP)",
      "pdfmake / Puppeteer",
      "Nodemailer",
      "Crypto (E-Sign Hashing)",
    ],
    role: {
      en: "Full Stack Intern · Core Engine & E-Sign Workflow",
      am: "Full Stack Intern · ዋና ስርዓት እና E-Sign ገንቢ",
    },
    github: "https://github.com/BimelsHabtamu/DocuVault",
    live: null,
    image: "/images/projects/docuvault.png",
  },
  {
    id: 2,
    slug: "online-exam-certification-system",
    featured: true,
    category: {
      en: "Full Stack Web Platform · EdTech",
      am: "Full Stack የድር መድረክ · EdTech",
    },
    period: {
      en: "2026",
      am: "2026",
    },
    title: {
      en: "Online Exam & Certification System",
      am: "የመስመር ላይ የፈተና እና ሰርተፊኬት ስርዓት",
    },
    shortTitle: {
      en: "Online Exam Certification System",
      am: "Online Exam Certification System",
    },
    shortDescription: {
      en: "A role-based web assessment platform featuring timed exams, automated grading, and instant verifiable digital certificate issuance.",
      am: "በጊዜ የተገደቡ ፈተናዎችን፣ ራስ-ሰር ውጤት ስሌትን እና በቀጥታ የሚረጋገጡ ዲጂታል ሰርተፊኬቶችን የሚያቀርብ የመስመር ላይ መድረክ።",
    },
    longDescription: {
      en: "An end-to-end examination and credentialing platform built to manage question banks, enforce timed test sessions, evaluate submissions automatically, and generate unique, verifiable certificates for passing candidates.",
      am: "የጥያቄ ባንኮችን ለማስተዳደር፣ በጊዜ የተገደቡ ፈተናዎችን ለመስጠት፣ ውጤቶችን በራስ-ሰር ለማረም እና ለተሳካላቸው ተፈታኞች ልዩ የማረጋገጫ ኮድ ያለው ሰርተፊኬት ለማዘጋጀት የተገነባ ሙሉ ስርዓት።",
    },
    problem: {
      en: "Paper-based or manual online quizzes create grading bottlenecks, lack consistent timing controls, and make certificate verification slow for institutions and employers.",
      am: "በወረቀት ወይም በተበታተኑ መንገዶች የሚሰጡ ፈተናዎች የማረም ስራን ያከብዳሉ እንዲሁም የሰርተፊኬት ማረጋገጥን ያዘገያሉ።",
    },
    solution: {
      en: "Built a unified platform with separate Admin/Instructor and Candidate portals, server-validated exam timers, automated scoring, and unique certificate verification IDs.",
      am: "ለአስተዳዳሪዎች እና ለተፈታኞች የተለየ ፖርታል፣ በሰርቨር የሚቆጣጠር የፈተና ሰዓት፣ ራስ-ሰር እርማት እና ልዩ የሰርተፊኬት መለያ ቁጥር ያለው ስርዓት ተገንብቷል።",
    },
    architecture: {
      en: "Role-based MVC application with normalized relational tables for users, exams, randomized question pools, attempt logs, and certificate verification records.",
      am: "ለተጠቃሚዎች፣ ለፈተናዎች፣ ለጥያቄዎች፣ ለሙከራ መዝገቦች እና ለሰርተፊኬት ማረጋገጫ የተደራጀ የዳታቤዝ ንድፍ ያለው role-based MVC አርክቴክቸር።",
    },
    challenges: {
      en: [
        "Preventing timer tampering on the client by validating submission windows against server-side attempt timestamps.",
        "Preventing duplicate submissions and handling accidental page refreshes gracefully during active exam sessions.",
        "Ensuring issued certificates remain immutable and verifiable via a public lookup ID.",
      ],
      am: [
        "የፈተና ሰዓት እንዳይጭበረበር በሰርቨር በኩል የመጀመሪያና የማስረከቢያ ጊዜን ማረጋገጥ።",
        "በፈተና ወቅት ድንገተኛ የገጽ refresh ቢኖር መረጃ እንዳይጠፋና ተደጋጋሚ ማስረከብ እንዳይኖር መቆጣጠር።",
        "የሚሰጡ ሰርተፊኬቶች በልዩ መለያ ቁጥር በቀላሉ እንዲረጋገጡ ማድረግ።",
      ],
    },
    technologies: ["PHP", "Laravel", "MySQL", "JavaScript", "Tailwind CSS", "REST API"],
    role: {
      en: "Full Stack Developer · Architecture, Auth & Exam Engine",
      am: "Full Stack Developer · አርክቴክቸር፣ Auth እና የፈተና ስርዓት",
    },
    github: "https://github.com/BimelsHabtamu/Online_Exam_Certification_System",
    live: null,
    image: "/images/projects/online-exam.png",
  },
  {
    id: 3,
    slug: "telegram-bot-app",
    featured: true,
    category: {
      en: "Bot Engineering · Automation & Messaging",
      am: "Bot Engineering · አውቶሜሽን",
    },
    period: {
      en: "2026",
      am: "2026",
    },
    title: {
      en: "Telegram Bot App",
      am: "የTelegram Bot መተግበሪያ",
    },
    shortTitle: {
      en: "Telegram Bot App",
      am: "Telegram Bot App",
    },
    shortDescription: {
      en: "An interactive Telegram bot application engineered with structured command routing, inline keyboard workflows, and reliable backend state handling.",
      am: "የተደራጀ የትእዛዝ አቅጣጫ (command routing)፣ inline keyboard እና አስተማማኝ የbackend state አያያዝ ያለው የTelegram bot መተግበሪያ።",
    },
    longDescription: {
      en: "A custom Telegram bot application built to deliver fast, mobile-first automation directly inside Telegram—handling user commands, multi-step conversational flows, inline callbacks, and external API integrations without requiring users to install a separate app.",
      am: "ተጠቃሚዎች ተጨማሪ መተግበሪያ መጫን ሳያስፈልጋቸው በቀጥታ በTelegram ውስጥ ትእዛዞችን፣ ባለብዙ ደረጃ የውይይት ሂደቶችን እና የAPI ግንኙነቶችን እንዲጠቀሙ የተገነባ ብልጥ bot ስርዓት።",
    },
    problem: {
      en: "Many users in low-bandwidth mobile environments prefer lightweight messaging interfaces over heavy web portals for quick tasks, alerts, and interactive queries.",
      am: "በዝቅተኛ ኢንተርኔት አካባቢ ብዙ ተጠቃሚዎች ከባድ ድረ-ገጾችን ከመጠቀም ይልቅ በቀላል የመልእክት መተግበሪያ ፈጣን አገልግሎት ማግኘትን ይመርጣሉ።",
    },
    solution: {
      en: "Engineered a modular bot backend with clean command handlers, callback query routers, input validation, and session state management.",
      am: "ንጹህ የትእዛዝ አስተናጋጆች፣ የcallback query መስመሮች፣ የግብዓት ማረጋገጫ እና የsession state አስተዳደር ያለው ሞዱላር bot backend ተገንብቷል።",
    },
    architecture: {
      en: "Event-driven update pipeline supporting webhook/polling dispatch, command middleware, stateful user conversation steps, and structured error recovery.",
      am: "Webhook/polling መቀበያ፣ የትእዛዝ middleware እና የተጠቃሚ የውይይት ደረጃዎችን የሚያስተዳድር event-driven አርክቴክቸር።",
    },
    challenges: {
      en: [
        "Managing multi-step conversational state cleanly across concurrent users without mixing session contexts.",
        "Handling malformed user inputs, rapid button clicks, and Telegram API rate/timeout edge cases gracefully.",
        "Structuring command and callback handlers modularly so new bot workflows plug in cleanly.",
      ],
      am: [
        "በተመሳሳይ ጊዜ የሚጠቀሙ ተጠቃሚዎችን የውይይት ደረጃ (state) ሳይደባለቅ ማስተዳደር።",
        "የተሳሳቱ ግብዓቶችን፣ ተደጋጋሚ ጠቅታዎችን እና የAPI መዘግየቶችን በአግባቡ ማስተናገድ።",
        "አዳዲስ የbot አገልግሎቶችን በቀላሉ ለመጨመር የሚያስችል ሞዱላር መዋቅር መገንባት።",
      ],
    },
    technologies: ["Python / Node.js", "Telegram Bot API", "Webhooks", "REST APIs", "JSON State"],
    role: {
      en: "Solo Developer · Bot Architecture & API Integration",
      am: "Solo Developer · የBot አርክቴክቸር እና API ውህደት",
    },
    github: "https://github.com/BimelsHabtamu/telegram-bot-app",
    live: null,
    image: "/images/projects/telegram-bot.png",
  },
  {
    id: 4,
    slug: "ethiofarmer-advisor",
    featured: false,
    category: {
      en: "Applied AI · AgriTech Prototype",
      am: "Applied AI · AgriTech",
    },
    period: {
      en: "2026",
      am: "2026",
    },
    title: {
      en: "EthioFarmer Advisor",
      am: "EthioFarmer Advisor",
    },
    shortTitle: {
      en: "EthioFarmer Advisor",
      am: "EthioFarmer Advisor",
    },
    shortDescription: {
      en: "An AI-powered agricultural advisory app helping Ethiopian farmers access crop recommendations, weather context, and practical farming guidance.",
      am: "የኢትዮጵያ ገበሬዎች የሰብል ምክሮችን፣ የአየር ሁኔታ መረጃን እና ተግባራዊ የእርሻ መመሪያዎችን እንዲያገኙ የሚያግዝ AI-powered መተግበሪያ።",
    },
    longDescription: {
      en: "A deployed Streamlit web application combining agricultural heuristics and AI guidance to give localized crop selection and seasonal farming recommendations tailored for Ethiopian growing conditions.",
      am: "ለኢትዮጵያ የአየር ንብረት እና የእርሻ ሁኔታ ተስማሚ የሰብል ምርጫ እና ወቅታዊ የእርሻ ምክሮችን የሚሰጥ በStreamlit ላይ የተሰራ የAI መተግበሪያ።",
    },
    problem: {
      en: "Smallholder farmers often lack accessible, localized guidance on matching crops to regional soil and seasonal conditions.",
      am: "አነስተኛ ገበሬዎች ከአካባቢያቸው የአየር ንብረትና የአፈር ሁኔታ ጋር የሚስማሙ የሰብል ምክሮችን በቀላሉ አያገኙም።",
    },
    solution: {
      en: "Built an interactive web advisor in Python & Streamlit that delivers structured crop and seasonal advice with a simple, accessible UI.",
      am: "በPython እና Streamlit የተገነባ ቀላል እና ተግባራዊ የምክር መድረክ ተዘጋጅቷል።",
    },
    architecture: {
      en: "Python + Streamlit application layer connecting structured agricultural prompts/rules with interactive advisory outputs.",
      am: "የእርሻ ህጎችን እና AI ምላሾችን የሚያገናኝ የPython እና Streamlit አርክቴክቸር።",
    },
    challenges: {
      en: [
        "Keeping recommendations practical, structured, and easy to understand in local contexts.",
        "Designing a fast, low-friction interface suitable for quick mobile browsing.",
      ],
      am: [
        "ምክሮቹ ግልጽ፣ ተግባራዊ እና ከአካባቢው ሁኔታ ጋር የሚጣጣሙ እንዲሆኑ ማድረግ።",
        "በሞባይል ላይ በፍጥነት የሚከፈት ቀላል ገጽታ መንደፍ።",
      ],
    },
    technologies: ["Python", "Streamlit", "AI/ML"],
    role: {
      en: "Creator · End-to-End Python & Streamlit Build",
      am: "ፈጣሪ · Python እና Streamlit ገንቢ",
    },
    github: "https://github.com/BimelsHabtamu/ethiofarmer-advisor",
    live: "https://ethiofarmer-advisor.streamlit.app/",
    image: "/images/projects/ethiofarmer.png",
  },
];

export const featuredProjects = projects.filter((project) => project.featured);
export default projects;
