// Replace only with verified personal details. Example content is not a claim of achievement.
export const student = {
  name: 'Tarun S', initials: 'TS',
  degree: 'B.Tech', specialization: 'Artificial Intelligence and Data Science (AI & DS)',
  college: 'Vel Tech High Tech Engineering College',
  tagline: 'Exploring artificial intelligence, data science and software development.',
  location: '', email: '', portrait: '', resume: '', github: '', linkedin: '',
  // Set false only when all sample content has been replaced and verified.
  demo: true,
};
export const about = {intro:'I am pursuing B.Tech in Artificial Intelligence and Data Science. This portfolio is a starter for my learning journey, projects and achievements.',cards:[
  {title:'Artificial intelligence',body:'Example interest: exploring machine learning and intelligent applications.'},
  {title:'Data science',body:'Example interest: understanding data, visualizing patterns and building models.'},
  {title:'Software development',body:'Example interest: creating practical and accessible applications.'},
]};
export const academics = [{label:'CGPA',value:'—'},{label:'Current semester',value:'—'},{label:'Expected graduation',value:'—'},{label:'Class XII percentage',value:'—'},{label:'Class X percentage',value:'—'}];
export const skills = [
  ...['Python','SQL','JavaScript'].map(name=>({name,group:'Languages'})),
  ...['Pandas','NumPy','Scikit-learn','Matplotlib'].map(name=>({name,group:'AI and data science'})),
  ...['HTML','CSS','React','Git'].map(name=>({name,group:'Web and tools'})),
];
export const projects = [
  {title:'Student Performance Analytics',tag:'Data Science',body:'Example project: explore a sample academic dataset and visualize performance trends.',stack:['Python','Pandas','Matplotlib'],github:''},
  {title:'Smart Study Planner',tag:'AI · Productivity',body:'Example project: a study scheduling interface that organizes topics and deadlines.',stack:['React','TypeScript'],github:''},
  {title:'Image Classification Demo',tag:'Machine Learning',body:'Example project: train and evaluate a small image classifier on a public dataset.',stack:['Python','Scikit-learn'],github:''},
  {title:'Data Insights Dashboard',tag:'Data Visualization',body:'Example project: interactive charts for exploring a public dataset.',stack:['Python','SQL','Charts'],github:''},
];
const certUrl = (file: string) => `/certificates/${encodeURIComponent(file)}`;
const previewUrl = (file: string) => `/certificates/previews/${encodeURIComponent(file)}`;

export const certificates = [
  {name:'Programming in Java (NPTEL Elite)',issuer:'NPTEL · IIT Kharagpur',date:'Jan–Apr 2026',cat:'Programming & DSA',image:previewUrl('NPTEL CERTIFICATE(Programming with Java).jpg'),link:certUrl('NPTEL CERTIFICATE(Programming with Java).pdf')},
  {name:'The Joy of Computing Using Python (NPTEL Elite)',issuer:'NPTEL · IIT Madras',date:'Jul–Oct 2026',cat:'Programming & DSA',image:previewUrl('NPTEL CERTIFICATE(JOY OF COMPUTING USING PYTHON).jpg'),link:certUrl('NPTEL CERTIFICATE(JOY OF COMPUTING USING PYTHON).pdf')},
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
  {name:"Large Language Model Workshop (ZEPHORIA'26)",issuer:'Vel Tech High Tech Engineering College',date:'Oct 2026',cat:'Workshops & Visits',image:previewUrl('Zephoria Participation Certificate LLM workshops.jpg'),link:certUrl('Zephoria Participation Certificate LLM workshops.pdf')},
  {name:'1-Day In-Person Generative AI Workshop',issuer:'Gemicates Labs · IITM Research Park',date:'Sep 2026',cat:'Workshops & Visits',image:previewUrl('Gem Labs @ IIT Madras Research Park.jpg'),link:certUrl('Gem Labs @ IIT Madras Research Park.pdf')},
  {name:'Industrial Visit — 8Queens Software Technologies',issuer:'8Queens Software Technologies Pvt. Ltd.',date:'Mar 2026',cat:'Workshops & Visits',image:previewUrl('IV on 8Queens Software Technologies Mandaveli.jpg'),link:certUrl('IV on 8Queens Software Technologies Mandaveli.pdf')},
  {name:'Industrial Visit — Retech Lasers',issuer:'Retech Lasers Private Limited',date:'Mar 2025',cat:'Workshops & Visits',image:previewUrl('Tarun.S INDUSTRIAL VISIT(RETECH LASERS).jpg'),link:certUrl('Tarun.S INDUSTRIAL VISIT(RETECH LASERS).jpeg')},
];
export const awards = [{title:'Academic recognition',detail:'Placeholder for a verified academic award.'},{title:'Hackathon recognition',detail:'Placeholder for a verified competition result.'}];
export const timeline = [{year:'Date pending',title:'B.Tech AI & DS',body:student.college},{year:'Date pending',title:'First technical project',body:'Example milestone — replace with actual experience.'},{year:'Date pending',title:'Internship / training',body:'Add verified work or training experience here.'}];
export const events = [{title:'Technical workshop',detail:'Example event — add actual organizer and date.'},{title:'College hackathon',detail:'Example event — add actual participation details.'}];
