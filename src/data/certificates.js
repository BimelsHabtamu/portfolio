/**
 * Verified certifications, associate credentials, and career programs.
 * Used by CertificateGrid (with Lightbox) and Gallery.
 */
const certificates = [
  {
    id: 12,
    category: "ai",
    featured: true,
    title: {
      en: "AI Engineer for Developers Associate",
      am: "AI Engineer for Developers Associate",
    },
    issuer: { en: "DataCamp", am: "DataCamp" },
    date: { en: "November 9, 2026", am: "ኅዳር 9, 2026" },
    image: "/images/certificates/AI%20Engineer%20for%20Developer%20Associate.png",
  },
  {
    id: 13,
    category: "python",
    featured: true,
    title: {
      en: "Python Developer Associate",
      am: "Python Developer Associate",
    },
    issuer: { en: "DataCamp", am: "DataCamp" },
    date: { en: "September 2, 2026", am: "ነሐሴ 27, 2026" },
    image: "/images/certificates/python%20developer.png",
  },
  {
    id: 16,
    category: "community",
    featured: true,
    title: {
      en: "8-Week Career Preparation Program",
      am: "የ8 ሳምንት የስራ ዝግጅት ፕሮግራም (OctoPrep)",
    },
    issuer: { en: "OctoPrep", am: "OctoPrep" },
    date: { en: "August 17 – October 9, 2026", am: "ነሐሴ 17 – ጥቅምት 9, 2026" },
    image: "/images/certificates/octprep.png",
  },
  {
    id: 15,
    category: "community",
    featured: true,
    title: {
      en: "One-Month Virtual Internship Program",
      am: "የአንድ ወር Virtual Internship ፕሮግራም",
    },
    issuer: { en: "Fempire Studio", am: "Fempire Studio" },
    date: { en: "July 20 – August 20, 2026", am: "ሐምሌ 20 – ነሐሴ 20, 2026" },
    image: "/images/certificates/internship.png",
  },
  {
    id: 1,
    category: "web",
    featured: true,
    title: {
      en: "Front-End Development Libraries V8",
      am: "Front-End Development Libraries V8",
    },
    issuer: { en: "freeCodeCamp", am: "freeCodeCamp" },
    date: { en: "March 24, 2026", am: "መጋቢት 24, 2026" },
    image: "/images/certificates/freecodecamp_frontend.jpg",
  },
  {
    id: 2,
    category: "web",
    featured: true,
    title: {
      en: "Global Chapters – Ethiopia – Programming Fundamentals",
      am: "Global Chapters – Ethiopia – Programming Fundamentals",
    },
    issuer: { en: "Udacity / Accenture", am: "Udacity / Accenture" },
    date: { en: "March 21, 2026", am: "መጋቢት 21, 2026" },
    image: "/images/certificates/udacity-programming.png",
  },
  {
    id: 3,
    category: "python",
    featured: true,
    title: {
      en: "Data Analytics & Visualization Using Python",
      am: "የማጠናቀቂያ ሰርተፊኬት — Data Analytics & Visualization Using Python",
    },
    issuer: { en: "INFNOVA Technologies", am: "INFNOVA Technologies" },
    date: { en: "July 6–10, 2026", am: "ሐምሌ 6–10, 2026" },
    image: "/images/certificates/infnova-data-analytics.png",
  },
  {
    id: 14,
    category: "community",
    featured: true,
    title: {
      en: "15-Day Skill Exchange Program (Engineering, Technology & Computing)",
      am: "የ15 ቀን የክህሎት ልውውጥ ፕሮግራም (Engineering, Technology & Computing)",
    },
    issuer: { en: "Rise East Africa", am: "Rise East Africa" },
    date: { en: "2026", am: "2026" },
    image: "/images/certificates/15%20day.png",
  },
  {
    id: 5,
    category: "ai",
    featured: false,
    title: {
      en: "SkillQuest — Generative AI Literacy",
      am: "SkillQuest — Generative AI Literacy",
    },
    issuer: { en: "Simplilearn SkillUp", am: "Simplilearn SkillUp" },
    date: { en: "August 11, 2026", am: "ነሐሴ 11, 2026" },
    image: "/images/certificates/simpllearn-skilluo.png",
  },
  {
    id: 7,
    category: "community",
    featured: false,
    title: {
      en: "Certificate of Participation — IDEEZA Builders Challenge",
      am: "የተሳትፎ ሰርተፊኬት — IDEEZA Builders Challenge",
    },
    issuer: { en: "IDEEZA Community", am: "IDEEZA Community" },
    date: { en: "May 12, 2026", am: "ግንቦት 12, 2026" },
    image: "/images/certificates/ideeza-builders.jpg",
  },
  {
    id: 8,
    category: "ai",
    featured: false,
    title: {
      en: "The Udara Project — 5 Days AI Workshop Completion (100%)",
      am: "የማጠናቀቂያ ሰርተፊኬት — The Udara Project (5 Days Workshop)",
    },
    issuer: { en: "The Udara Project / NSK Ai", am: "The Udara Project / NSK Ai" },
    date: { en: "July 15, 2026", am: "ሐምሌ 15, 2026" },
    image: "/images/certificates/udara-completion.png",
  },
  {
    id: 9,
    category: "ai",
    featured: false,
    title: {
      en: "AI in Education: Why Mindset Unlocks Its True Power",
      am: "የተሳትፎ ሰርተፊኬት — AI in Education",
    },
    issuer: { en: "The Udara Project", am: "The Udara Project" },
    date: { en: "July 15, 2026", am: "ሐምሌ 15, 2026" },
    image: "/images/certificates/udara-ai-education.png",
  },
  {
    id: 10,
    category: "ai",
    featured: false,
    title: {
      en: "Bias Detection & Evaluation",
      am: "የተሳትፎ ሰርተፊኬት — Bias Detection & Evaluation",
    },
    issuer: { en: "The Udara Project / NSK Ai", am: "The Udara Project / NSK Ai" },
    date: { en: "July 15, 2026", am: "ሐምሌ 15, 2026" },
    image: "/images/certificates/udara-bias-detection.png",
  },
  {
    id: 11,
    category: "ai",
    featured: false,
    title: {
      en: "Vibe Coding in Production",
      am: "የተሳትፎ ሰርተፊኬት — Vibe Coding in Production",
    },
    issuer: { en: "The Udara Project / NSK Ai", am: "The Udara Project / NSK Ai" },
    date: { en: "July 15, 2026", am: "ሐምሌ 15, 2026" },
    image: "/images/certificates/udara-vibe-coding.png",
  },
];

export default certificates;
