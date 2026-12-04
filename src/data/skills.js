/**
 * Categorized technical skills and tooling.
 * Keeps both structured category data (for Stage 4 Capability Matrix)
 * and a flat export for backwards compatibility.
 */

export const skillCategories = [
  {
    id: "frontend",
    label: {
      en: "Frontend",
      am: "Frontend",
    },
    description: {
      en: "Responsive interfaces, component architecture, and accessible state management.",
      am: "Responsive የድር ገጾች፣ component architecture እና ተደራሽ UI።",
    },
    items: [
      { name: "React", level: "Core" },
      { name: "JavaScript (ES6+)", level: "Core" },
      { name: "TypeScript", level: "Working" },
      { name: "Tailwind CSS", level: "Core" },
      { name: "HTML5 & CSS3", level: "Core" },
      { name: "Framer Motion", level: "Working" },
    ],
  },
  {
    id: "backend",
    label: {
      en: "Backend & APIs",
      am: "Backend እና APIs",
    },
    description: {
      en: "Server-side business logic, authentication, PDF generation, and bot/API workflows.",
      am: "የሰርቨር ሎጂክ፣ ማረጋገጫ፣ የPDF ማመንጨት እና የAPI/Bot ስርዓቶች።",
    },
    items: [
      { name: "Node.js / Express", level: "Core" },
      { name: "PHP", level: "Core" },
      { name: "Laravel", level: "Core" },
      { name: "Python", level: "Core" },
      { name: "REST APIs", level: "Core" },
      { name: "pdfmake / Puppeteer", level: "Working" },
      { name: "Nodemailer & Crypto", level: "Working" },
      { name: "Telegram Bot API", level: "Working" },
    ],
  },
  {
    id: "database",
    label: {
      en: "Databases",
      am: "ዳታቤዞች",
    },
    description: {
      en: "Relational schema design, query optimization, and cloud-backed data persistence.",
      am: "የተደራጀ relational schema ንድፍ እና የመረጃ ማከማቻ።",
    },
    items: [
      { name: "MySQL", level: "Core" },
      { name: "SQL / Schema Design", level: "Core" },
      { name: "Firebase", level: "Working" },
    ],
  },
  {
    id: "tools",
    label: {
      en: "Tools & Deployment",
      am: "መሳሪያዎች እና Deployment",
    },
    description: {
      en: "Version control, build tooling, serverless hosting, and Linux fundamentals.",
      am: "Version control፣ build tools፣ serverless hosting እና Linux።",
    },
    items: [
      { name: "Git & GitHub", level: "Core" },
      { name: "Vite", level: "Core" },
      { name: "Vercel Serverless", level: "Working" },
      { name: "Linux", level: "Working" },
      { name: "Postman", level: "Working" },
    ],
  },
  {
    id: "ai",
    label: {
      en: "AI & Automation",
      am: "AI እና አውቶሜሽን",
    },
    description: {
      en: "Integrating LLM inference APIs, prompt guardrails, and applied ML prototypes.",
      am: "የLLM APIs፣ prompt engineering እና ተግባራዊ የAI መተግበሪያዎች።",
    },
    items: [
      { name: "Groq / LLM APIs", level: "Working" },
      { name: "Prompt Engineering", level: "Working" },
      { name: "Streamlit", level: "Working" },
      { name: "Python Data Analytics", level: "Working" },
    ],
  },
];

export const skills = [
  "React",
  "JavaScript",
  "Laravel",
  "PHP",
  "Python",
  "MySQL",
  "Tailwind CSS",
  "Git & GitHub",
];

export default skillCategories;
