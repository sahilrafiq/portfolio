/*
 * Portfolio content and data, moved verbatim from the original App.js (DATA block).
 * Do not edit strings here as part of a visual change: every value below is locked content.
 */

/* ─── DATA (synced with Resume 2026) ─────────────────────── */
const skills = {
  "Data & Analytics": ["SQL","Python","Pandas","NumPy","Data Cleaning","Data Validation","Reporting"],
  "Machine Learning": ["TensorFlow","scikit-learn","MediaPipe","RNN"],
  "Frontend": ["React","JavaScript","HTML5","CSS3","Bootstrap","Webflow"],
  "Backend": ["Django","FastAPI","REST APIs"],
  "Databases": ["MySQL","SQLite","Elasticsearch"],
  "Tools": ["Git","GitHub","Docker","AWS","UiPath"],
};

const experience = [
  { title:"Data Analyst Intern", company:"Cyber Spark", period:"Dec 2025 – May 2026", points:[
    "Cleaned, validated and analysed structured datasets to support business reporting and operational decisions",
    "Prepared analytical reports and ran data validation to improve reporting accuracy and consistency",
    "Worked with cross-functional teams to keep datasets reliable and meet day-to-day analytical needs"]},
  { title:"Frontend & Webflow Intern", company:"Propelld", period:"Apr 2025 – Jul 2025", points:[
    "Optimised 4,000+ college pages and 800+ blog pages for SEO, responsiveness and content consistency",
    "Refactored reusable Webflow components and cut inline CSS across large-scale site content",
    "Kept UI consistent across 4,800+ pages with the design and content teams"]},
  { title:"Automation Intern", company:"BriskBold AI & Automation", period:"Nov 2024 – Jan 2025", points:[
    "Built UiPath automation workflows for repetitive business processes",
    "Analysed business requirements, tested workflows and documented the solutions",
    "Reduced manual effort and improved process efficiency through automation"]},
];

const featured = [
  { title:"Smart Fatigue Analysis using Gait Sequences", period:"Dec 2023 – Apr 2024", kj:"疲",
    url:"https://github.com/mohammad-murasif/Smart-Fatigue-Analysis-Of-Workers--Using-Gait-Sequence",
    desc:"Detects worker fatigue from gait sequences at 84% classification accuracy. An end-to-end pipeline: MediaPipe skeletal pose landmarks, an RNN model and a Django app.",
    tech:["Python","Django","MediaPipe","Machine Learning","RNN"] },
];

const repos = [
  { t:"beyond-blogs", d:"AI-powered article enhancement platform that rewrites and upgrades blog content.", tech:["Blade","AI","NLP","Laravel"], g:"beyond-blogs" },
  { t:"fullstack-task-manager", d:"Full-stack app with authentication, task management, search and filtering.", tech:["JavaScript","Node.js","Auth"], g:"fullstack-task-manager" },
  { t:"product-filter-cart", d:"React e-commerce app with real-time product filtering and cart management.", tech:["React","JavaScript","CSS"], g:"product-filter-cart" },
  { t:"kanban-component", d:"Drag-and-drop Kanban board component built with TypeScript and React.", tech:["TypeScript","React"], g:"kanban-component-sahilrafiq" },
  { t:"prompt-engineering-assignment", d:"Prompt engineering techniques and exercises for working with large language models.", tech:["HTML","LLM","JavaScript"], g:"prompt-engineering-assignment" },
  { t:"portfolio", d:"This site: React, deployed on Vercel.", tech:["React","CSS","Vercel"], g:"portfolio" },
];

const pinned = [
  { t:"Mess Management System", d:"Web platform with authentication, meal tracking, expense tracking and automated monthly billing. Cut manual calculations by about 35%.", tech:["Python","Django","Bootstrap"], url:"https://github.com/mohammad-murasif/Mess-Mangement-System" },
];

const fallbackRepos = () => repos.map(r => ({ t: r.t, d: r.d, tech: r.tech, url: `${GH}/${r.g}` }));

const certs = [
  ["Qualcomm Academy","AI Upskilling Certificate: Technical Foundations","2025"],
  ["HP LIFE","Data Science & Analytics","Feb 2026"],
  ["HP LIFE","Agile Project Management","Feb 2026"],
  ["HP LIFE","AI for Beginners","Feb 2026"],
  ["UiPath Academy","Automation Developer Associate","Dec 2024"],
  ["UiPath Academy","Automation Business Analyst Associate","Dec 2024"],
  ["Outskill","Generative AI Mastermind","Aug 2024"],
  ["Red Stag Labs","Full Stack Development","Jun 2023"],
  ["Pantech ProEd","Artificial Intelligence","Oct 2022"],
  ["Pantech ProEd","Data Science","Jul 2022"],
  ["Pantech ProEd","Machine Learning","Jun 2022"],
  ["NIELIT","Python with Data Science & Machine Learning","Jun 2022"],
];

const ticker = ["DATA ANALYSIS","SQL","PYTHON","PANDAS","REPORTING","MACHINE LEARNING","REACT","DJANGO","UIPATH","WEBFLOW"];
const stats = [["3","Internships"],["4,800","Pages optimised"],["84%","ML accuracy"],["12","Certifications"]];
const navItems = ['Home','About','Skills','Experience','Projects','Certifications','Contact'];
const GH = 'https://github.com/sahilrafiq';

export { skills, experience, featured, repos, pinned, fallbackRepos, certs, ticker, stats, navItems, GH };
