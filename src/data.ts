// Profile data: user-supplied academic details and documented course completions.
export const student = {
  name: 'Tarun S', initials: 'TS',
  degree: 'B.Tech', specialization: 'Artificial Intelligence and Data Science (AI & DS)',
  college: 'Vel Tech High Tech Engineering College',
  tagline: 'Exploring artificial intelligence, data science and software development.',
  location: '', email: '', portrait: '/images/tarun-portrait.webp', resume: '',
  github: 'https://github.com/Tarun-S8905', linkedin: '',
  demo: false,
};
export const about = {intro:'I am a B.Tech Artificial Intelligence and Data Science student at Vel Tech High Tech Engineering College, currently in my fifth semester. My coursework and training span programming, machine learning, data analytics and web development.',cards:[
  {title:'Artificial intelligence',body:'Completed courses in machine learning, NLP, retrieval-augmented generation and Azure machine learning fundamentals.'},
  {title:'Data science',body:'Completed training in AI data engineering, business intelligence, statistics, R programming and data analytics.'},
  {title:'Software development',body:'Completed NPTEL Programming in Java and Python courses, data structures courses and responsive web development training.'},
]};
export const academics = [{label:'CGPA',value:'7.12 / 10'},{label:'Current semester',value:'5'},{label:'Expected graduation',value:'2028'}];
// These are subjects covered by the supplied certificates, not proficiency ratings.
export const skills = [
  ...['Python','Java','C++','C','R','JavaScript'].map(name=>({name,group:'Programming & DSA'})),
  ...['Machine Learning','NLP','NLTK','Retrieval-Augmented Generation','Azure ML','Ensemble Learning'].map(name=>({name,group:'Artificial Intelligence'})),
  ...['Data Engineering','Business Intelligence','Statistics','Data Analytics'].map(name=>({name,group:'Data Science'})),
  ...['HTML5','CSS3','Responsive Web Design','Node.js'].map(name=>({name,group:'Web Development'})),
  ...['Blockchain','Hyperledger Fabric'].map(name=>({name,group:'Blockchain'})),
];
export const projects: {title:string;tag:string;body:string;stack:string[];github:string}[] = [];
const certUrl = (file: string) => `/certificates/${encodeURIComponent(file)}`;
const previewUrl = (file: string) => `/certificates/previews/${encodeURIComponent(file)}`;

export const certificates = [
  {name:'Programming in Java (NPTEL Elite · 90%)',issuer:'NPTEL · IIT Kharagpur',date:'Jan–Apr 2026',cat:'Programming & DSA',image:previewUrl('NPTEL CERTIFICATE(Programming with Java).jpg'),link:certUrl('NPTEL CERTIFICATE(Programming with Java).pdf')},
  {name:'The Joy of Computing Using Python (NPTEL Elite · 70%)',issuer:'NPTEL · IIT Madras',date:'Jul–Oct 2026',cat:'Programming & DSA',image:previewUrl('NPTEL CERTIFICATE(JOY OF COMPUTING USING PYTHON).jpg'),link:certUrl('NPTEL CERTIFICATE(JOY OF COMPUTING USING PYTHON).pdf')},
  {name:'AI Data Engineer Certificate Programme',issuer:'Reliance Foundation Skilling Academy',date:'Mar 2026',cat:'AI & Data Science',image:previewUrl('AI Data Engineer Certificate.jpg'),link:certUrl('AI Data Engineer Certificate.pdf')},
  {name:'Mathematical Biostatistics Boot Camp 1',issuer:'Johns Hopkins University · Coursera',date:'Mar 2026',cat:'AI & Data Science',image:previewUrl('SDS Certificate.jpg'),link:certUrl('SDS Certificate.pdf')},
  {name:'Azure AI Fundamentals: Azure Machine Learning Fundamentals',issuer:'Infosys Springboard',date:'Mar 2026',cat:'AI & Data Science',image:previewUrl('Azure AI Fundamentals Azure Machine Learning Fundamentals.jpg'),link:certUrl('Azure AI Fundamentals Azure Machine Learning Fundamentals.pdf')},
  {name:'CompTIA DataAI: Tree-Based Methods and Ensemble Learning',issuer:'Infosys Springboard',date:'Mar 2026',cat:'AI & Data Science',image:previewUrl('CompTIA DataAI Tree-Based Methods and Ensemble Learning Certificate.jpg'),link:certUrl('CompTIA DataAI Tree-Based Methods and Ensemble Learning Certificate.pdf')},
  {name:'Introduction to Machine Learning',issuer:'Infosys Springboard',date:'Jan 2026',cat:'AI & Data Science',image:previewUrl('MLT IA-1.jpg'),link:certUrl('MLT IA-1.pdf')},
  {name:'NLP for ML with Python: NLP Using Python & NLTK',issuer:'Infosys Springboard',date:'Jan 2026',cat:'AI & Data Science',image:previewUrl('NLP using Python.jpg'),link:certUrl('NLP using Python.pdf')},
  {name:'Retrieval-Augmented Generation for Enhanced AI Outputs',issuer:'IBM SkillsBuild',date:'Aug 2026',cat:'AI & Data Science',image:previewUrl('KE IA-1 Completion Certificate.jpg'),link:certUrl('KE IA-1 Completion Certificate.pdf')},
  {name:'Data Analytics for Machine Learning',issuer:'IBM SkillsBuild',date:'Oct 2026',cat:'AI & Data Science',image:previewUrl('KE IA-2.jpg'),link:certUrl('KE IA-2.pdf')},
  {name:'BI - Business Intelligence',issuer:'Infosys Springboard',date:'Aug 2026',cat:'AI & Data Science',image:previewUrl('BI IA-1 Completion Certificate.jpg'),link:certUrl('BI IA-1 Completion Certificate.pdf')},
  {name:'Generative AI for Data Analytics',issuer:'Udemy',date:'Aug 2026',cat:'AI & Data Science',image:previewUrl('DA IA-1 Completion Certificate.jpg'),link:certUrl('DA IA-1 Completion Certificate.pdf')},
  {name:'Statistics & Mathematics for Data Science & Data Analytics',issuer:'Udemy',date:'Oct 2026',cat:'AI & Data Science',image:previewUrl('DA IA-2.jpg'),link:certUrl('DA IA-2.pdf')},
  {name:'Introduction to Machine Learning with R',issuer:'Simplilearn SkillUp',date:'Oct 2026',cat:'AI & Data Science',image:previewUrl('PAI IA-2.jpg'),link:certUrl('PAI IA-2.pdf')},
  {name:'R Programming for Beginners',issuer:'Simplilearn SkillUp',date:'Aug 2026',cat:'Programming & DSA',image:previewUrl('PAI IA 1 Completion Certificate.jpg'),link:certUrl('PAI IA 1 Completion Certificate.pdf')},
  {name:'Python DSA',issuer:'Unstop',date:'Course Completion',cat:'Programming & DSA',image:previewUrl('Python DSA or Data Structures using Python.jpg'),link:certUrl('Python DSA or Data Structures using Python.pdf')},
  {name:'Java DSA',issuer:'Unstop',date:'Course Completion',cat:'Programming & DSA',image:previewUrl('Java DSA or DSA using JAVA.jpg'),link:certUrl('Java DSA or DSA using JAVA.pdf')},
  {name:'C++ DSA',issuer:'Unstop',date:'Course Completion',cat:'Programming & DSA',image:previewUrl('C++ DSA or DSA using C++.jpg'),link:certUrl('C++ DSA or DSA using C++.pdf')},
  {name:'Exploring Data Structures in C',issuer:'Unstop',date:'Course Completion',cat:'Programming & DSA',image:previewUrl('Exploring Data Structures in C.jpg'),link:certUrl('Exploring Data Structures in C.pdf')},
  {name:'Responsive Web Development with HTML5, CSS3, JavaScript',issuer:'Infosys Springboard',date:'Aug 2026',cat:'Web Development',image:previewUrl('WT IA-1 Completion Certificate.jpg'),link:certUrl('WT IA-1 Completion Certificate.pdf')},
  {name:'Introduction to Front End Development',issuer:'Simplilearn SkillUp',date:'Oct 2026',cat:'Web Development',image:previewUrl('WT IA-2 Certificate.docx.jpg'),link:certUrl('WT IA-2 Certificate.docx.pdf')},
  {name:'CSS with AI',issuer:'Unstop',date:'Course Completion',cat:'Web Development',image:previewUrl('CSS with AI.jpg'),link:certUrl('CSS with AI.pdf')},
  {name:'Node JS',issuer:'Unstop',date:'Course Completion',cat:'Web Development',image:previewUrl('Node Js with AI.jpg'),link:certUrl('Node Js with AI.pdf')},
  {name:'Blockchain & Hyperledger Fabric: An Overview of Blockchain Technology',issuer:'Infosys Springboard',date:'Aug 2026',cat:'Blockchain',image:previewUrl('BCT IA-1 Completion Certificate.jpg'),link:certUrl('BCT IA-1 Completion Certificate.pdf')},
  {name:'Crypto Fundamentals',issuer:'Blocly',date:'Oct 2026',cat:'Blockchain',image:previewUrl('BCT IA-2.jpg'),link:certUrl('BCT IA-2.pdf')},
  {name:"Large Language Model Workshop (ZEPHORIA'26)",issuer:'Vel Tech High Tech Engineering College',date:'8–9 Oct 2026',cat:'Workshops & Visits',image:previewUrl('Zephoria Participation Certificate LLM workshops.jpg'),link:certUrl('Zephoria Participation Certificate LLM workshops.pdf')},
  {name:'1-Day In-Person Generative AI Workshop',issuer:'Gemicates Labs · IITM Research Park',date:'16 Sep 2026',cat:'Workshops & Visits',image:previewUrl('Gem Labs @ IIT Madras Research Park.jpg'),link:certUrl('Gem Labs @ IIT Madras Research Park.pdf')},
  {name:'Industrial Visit — 8Queens Software Technologies',issuer:'8Queens Software Technologies Pvt. Ltd.',date:'2 Mar 2026',cat:'Workshops & Visits',image:previewUrl('IV on 8Queens Software Technologies Mandaveli.jpg'),link:certUrl('IV on 8Queens Software Technologies Mandaveli.pdf')},
  {name:'Industrial Visit — Retech Lasers',issuer:'Retech Lasers Private Limited',date:'7 Mar 2025',cat:'Workshops & Visits',image:previewUrl('Tarun.S INDUSTRIAL VISIT(RETECH LASERS).jpg'),link:certUrl('Tarun.S INDUSTRIAL VISIT(RETECH LASERS).jpeg')},
];

// Recognition here refers to course results, not competition prizes.
export const awards = [
  {title:'NPTEL Elite · Programming in Java',detail:'90% consolidated score · IIT Kharagpur · Jan–Apr 2026.'},
  {title:'NPTEL Elite · The Joy of Computing Using Python',detail:'70% consolidated score · IIT Madras · Jul–Oct 2026.'},
];
export const timeline = [
  {year:'Present · Expected 2028',title:'B.Tech AI & DS',body:student.college+' · Semester 5'},
  {year:'Oct 2026',title:'NPTEL Python certification and LLM workshop',body:'Completed The Joy of Computing Using Python with 70% and participated in the ZEPHORIA’26 Large Language Model Workshop.'},
  {year:'Sep 2026',title:'Generative AI workshop',body:'Participated in a one-day in-person workshop conducted by Gemicates Labs at IITM Research Park.'},
  {year:'Jan–Apr 2026',title:'NPTEL Programming in Java',body:'Completed the 12-week IIT Kharagpur course with a consolidated score of 90%.'},
  {year:'2 Mar 2026',title:'Industrial visit — 8Queens Software Technologies',body:'Attended a one-day industrial visit.'},
  {year:'7 Mar 2025',title:'Industrial visit — Retech Lasers',body:'Visited the company to observe engineering processes and interact with its technical team.'},
];
export const events = [
  {title:'ZEPHORIA’26 Large Language Model Workshop',detail:'Certificate of participation · Vel Tech High Tech Engineering College · 8–9 October 2026.'},
  {title:'Generative AI Workshop — Gemicates Labs',detail:'One-day in-person workshop at IITM Research Park · 16 September 2026.'},
  {title:'8Queens Software Technologies',detail:'Industrial visit · 2 March 2026.'},
  {title:'Retech Lasers',detail:'Industrial visit · 7 March 2025.'},
];
