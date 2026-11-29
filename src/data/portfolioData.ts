export interface Project {
  id: string;
  title: string;
  category: 'enterprise' | 'ai-ml' | 'fullstack';
  description: string;
  impact: string;
  tech: string[];
  github?: string;
  live?: string;
}

export interface Publication {
  id: string;
  title: string;
  publisher: string;
  date: string;
  conferenceOrJournal: string;
  link: string;
  summary: string;
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  location: string;
  bullets: string[];
  tech: string[];
}

export interface Certification {
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  category: 'Salesforce & Enterprise' | 'AI & Prompt Engineering' | 'Python & Data Science' | 'Cloud & Tools';
  skills: string[];
  verificationUrl?: string;
}

export const portfolioData = {
  name: "Pattaswamy Gourav Pragvamsa",
  title: "Software Engineer | Associate @ PwC",
  headline: "Salesforce DevOps Engineer, Developer & AI/ML Enthusiast.",
  location: "Visakhapatnam / Hyderabad, India",
  email: "gouravpragvamsa12112002@gmail.com",
  phone: "+91 9347324874",
  github: "https://github.com/WryCathedral",
  linkedin: "https://www.linkedin.com/in/gourav-pragvamsa-pattaswamy-28a817202/",
  instagram: "https://www.instagram.com/wrycathedral/",
  
  bio: "I am a Software Engineer and Associate at PwC specializing in Salesforce DevOps, CI/CD release engineering, and backend development. Beyond enterprise cloud architecture, my technical passions span Deep Learning, Natural Language Processing, Computer Vision, and scalable distributed systems. Outside of engineering, I enjoy listening to music, reading books, playing musical keyboard, and exploring innovative technology tools.",

  stats: [
    { label: "CGPA @ GITAM", value: "9.37 / 10" },
    { label: "Research Papers", value: "2 Published" },
    { label: "Enterprise Experience", value: "PwC Associate" },
    { label: "Core Specialty", value: "Salesforce DevOps" },
  ],

  interests: [
    "Salesforce DevOps & CI/CD",
    "Deep Learning & NLP",
    "Cloud Architecture",
    "Automated Feature Recognition",
    "Music & Playing Keyboard",
    "Reading & Books"
  ],

  experiences: [
    {
      company: "PwC (PricewaterhouseCoopers)",
      role: "Associate — Salesforce DevOps & Development",
      period: "2024 – Present",
      location: "India",
      bullets: [
        "Architect and operate automated CI/CD release pipelines and environment provisioning utilizing Salesforce DX (SFDX) and Git.",
        "Engineer scalable backend Apex services, triggers, and Lightning Web Components (LWC) tailored to enterprise business client requirements.",
        "Oversee scratch org lifecycles, sandbox refresh automation, and metadata packaging across multi-tier release tracks.",
        "Collaborate with cross-functional consulting teams to accelerate enterprise digital transformation and deployment predictability."
      ],
      tech: ["Salesforce DX", "Apex", "LWC", "CI/CD", "Git", "SOQL", "Release Management"]
    },
    {
      company: "SBP Technologies",
      role: "Project Intern (Python & Optimization)",
      period: "05/2023 – 06/2023",
      location: "Hyderabad, India",
      bullets: [
        "Constructed an automated Python inventory optimization engine to streamline hardware and component combinations against dynamic demand variations.",
        "Reduced manual inventory calculation overhead and improved component tracking accuracy."
      ],
      tech: ["Python", "Data Optimization", "Automation", "MySQL"]
    },
    {
      company: "Verzeo",
      role: "Machine Learning Intern",
      period: "04/2022 – 08/2022",
      location: "Remote",
      bullets: [
        "Engineered Natural Language Processing sentiment classification pipelines using Support Vector Machines (SVM) and CountVectorizer.",
        "Evaluated classification efficacy on diverse customer reviews to predict multi-class sentiment polarity."
      ],
      tech: ["Python", "Scikit-learn", "SVM", "CountVectorizer", "NLP"]
    }
  ] as Experience[],

  publications: [
    {
      id: "pub-1",
      title: "Automatic machining feature recognition from STEP files",
      publisher: "Taylor & Francis Online",
      date: "January 2023",
      conferenceOrJournal: "International Journal of Computer Integrated Manufacturing",
      link: "https://doi.org/10.1080/0951192X.2022.2162590",
      summary: "Presents an algorithmic methodology for automated CAD/CAM geometric feature recognition from STEP neutral standard exchange files, bridging digital design with computer-integrated manufacturing."
    },
    {
      id: "pub-2",
      title: "Prediction of surface roughness for Fused Deposition Modelling fabricated work pieces by RSM and Artificial Neural Network",
      publisher: "Materials Today: Proceedings (Elsevier)",
      date: "March 2023",
      conferenceOrJournal: "Materials Today: Proceedings (ICE3MT)",
      link: "https://doi.org/10.1016/j.matpr.2023.03.378",
      summary: "Investigates additive manufacturing process parameters using hybrid Response Surface Methodology (RSM) and Artificial Neural Networks (ANN) to predict and optimize surface roughness of 3D-printed FDM parts."
    }
  ] as Publication[],

  certifications: [
    {
      title: "Claude Certified Associate - Foundations",
      issuer: "Anthropic",
      date: "Oct 2026 – Oct 2027",
      credentialId: "Credly: 4e8436e7",
      category: "AI & Prompt Engineering",
      skills: ["Anthropic Claude", "Claude 3.5 Sonnet", "Prompt Architecture", "AI Alignment"],
      verificationUrl: "https://www.credly.com/badges/4e8436e7-9906-4f57-a57f-a9ef91a8e04d"
    },
    {
      title: "Claude Certified Developer - Foundations",
      issuer: "Anthropic",
      date: "Nov 2026 – Nov 2027",
      credentialId: "Credly: 266ec9ef",
      category: "AI & Prompt Engineering",
      skills: ["Claude API", "Tool Use & Function Calling", "Context Management", "LLM Workflows"],
      verificationUrl: "https://www.credly.com/badges/266ec9ef-3dcb-47c2-a3aa-b191f8473076"
    },
    {
      title: "Salesforce Certified Sales Cloud Consultant",
      issuer: "Salesforce",
      date: "Feb 2026",
      credentialId: "7475612",
      category: "Salesforce & Enterprise",
      skills: ["Sales Cloud Architecture", "Lead & Opportunity Lifecycle", "Enterprise Forecasting"],
      verificationUrl: "https://trailhead.salesforce.com/en/credentials/certification-detail-print/?recordID=0053k00000BA"
    },
    {
      title: "Copado Certified Fundamentals I SFP",
      issuer: "Copado",
      date: "Dec 2025",
      credentialId: "058279",
      category: "Cloud & Tools",
      skills: ["Salesforce DevOps", "Copado CI/CD", "Metadata Deployment", "Release Pipelines"],
      verificationUrl: "https://www.copado.com/"
    },
    {
      title: "Salesforce Certified Platform App Builder",
      issuer: "Salesforce",
      date: "Feb 2025",
      credentialId: "5778941",
      category: "Salesforce & Enterprise",
      skills: ["Data Modeling", "Business Logic Automation", "Flow Builder", "Custom UX"],
      verificationUrl: "https://trailhead.salesforce.com/en/credentials/certification-detail-print/?recordID=0053k00000BA"
    },
    {
      title: "Salesforce Certified AI Specialist",
      issuer: "Salesforce",
      date: "Jan 2025",
      credentialId: "5629477",
      category: "Salesforce & Enterprise",
      skills: ["Agentforce", "Einstein Copilot", "Generative AI Prompts", "Model Grounding"],
      verificationUrl: "https://trailhead.salesforce.com/en/credentials/certification-detail-print/?recordID=0053k00000BA"
    },
    {
      title: "Salesforce Certified Platform Developer I",
      issuer: "Salesforce",
      date: "Aug 2024",
      credentialId: "4751867",
      category: "Salesforce & Enterprise",
      skills: ["Apex Core", "SOQL / SOSL Queries", "Lightning Web Components (LWC)", "Unit Testing"],
      verificationUrl: "https://trailhead.salesforce.com/en/credentials/certification-detail-print/?recordID=0053k00000BA"
    },
    {
      title: "Salesforce AI Associate",
      issuer: "Salesforce",
      date: "Jul 2024",
      credentialId: "4656441",
      category: "Salesforce & Enterprise",
      skills: ["Salesforce AI Architecture", "Ethical AI", "Data Cloud Integration"],
      verificationUrl: "https://trailhead.salesforce.com/en/credentials/certification-detail-print/?recordID=0053k00000BA"
    },
    {
      title: "Salesforce Certified Administrator (SCA)",
      issuer: "Salesforce",
      date: "Jun 2024",
      credentialId: "4587152",
      category: "Salesforce & Enterprise",
      skills: ["Salesforce.com Administration", "Security Controls", "Profile & PermissionSets", "Reports"],
      verificationUrl: "https://trailhead.salesforce.com/en/credentials/certification-detail-print/?recordID=0053k00000BA"
    },
    {
      title: "Salesforce Certified Associate",
      issuer: "Salesforce",
      date: "Sep 2024",
      credentialId: "4829520",
      category: "Salesforce & Enterprise",
      skills: ["Salesforce Ecosystem", "CRM Basics", "Standard Object Schemas"],
      verificationUrl: "https://trailhead.salesforce.com/en/credentials/certification-detail-print/?recordID=0053k00000BA"
    },
    {
      title: "Python for Everybody Specialization",
      issuer: "University of Michigan (Coursera)",
      date: "Aug 2023",
      credentialId: "5X6LVCAK26X6",
      category: "Python & Data Science",
      skills: ["Python", "JSON / XML Parsing", "REST APIs", "SQLite"],
      verificationUrl: "https://www.coursera.org/account/accomplishments/specialization/certificate/5X6LVCAK26X6"
    },
    {
      title: "Machine Learning with Python (with Honors)",
      issuer: "IBM (Coursera)",
      date: "Feb 2023",
      credentialId: "W9Y2SADLYLH7",
      category: "AI & Prompt Engineering",
      skills: ["Scikit-Learn", "Regression Models", "Support Vector Machines (SVM)", "Clustering"],
      verificationUrl: "https://www.coursera.org/account/accomplishments/certificate/W9Y2SADLYLH7"
    },
    {
      title: "The Joy of Computing using Python (Elite Silver 84%)",
      issuer: "NPTEL / IIT Madras",
      date: "Apr 2021",
      credentialId: "NPTEL21CS32S11020084",
      category: "Python & Data Science",
      skills: ["Algorithmic Problem Solving", "Python 3", "Recursion", "Data Structures"]
    }
  ] as Certification[],

  projects: [
    {
      id: "gourav-portfolio",
      title: "Interactive Developer Portfolio & AI Avatar",
      category: "fullstack",
      description: "Personal portfolio website built with Next.js, Tailwind CSS, static export for GitHub Pages, featuring an interactive 2D cartoon avatar profile assistant.",
      impact: "Clean neobrutalist aesthetic with Earthy & Calm palette.",
      tech: ["Next.js", "TypeScript", "Tailwind CSS", "GitHub Pages"],
      github: "https://github.com/WryCathedral/gourav-portfolio"
    },
    {
      id: "deal-platform",
      title: "De.Al — B2B2C Construction Material Marketplace",
      category: "fullstack",
      description: "E-commerce platform bridging small and mid-sized construction builders with verified building material suppliers, featuring integrated credit financing workflows and logistics tracking.",
      impact: "Served as Product Manager and Developer at Venture Development Center (GITAM).",
      tech: ["React", "Node.js", "MySQL", "REST APIs", "Tailwind CSS"]
    },
    {
      id: "superstore-spark",
      title: "Superstore Profitability Regression Engine",
      category: "ai-ml",
      description: "Advanced predictive regression model estimating product margins, customer lifetime value, and retail revenue volatility based on multi-variable commercial input streams.",
      impact: "Awarded Best Project in Spark ML by Google Developer Student Clubs (GDSC GITAM 2022).",
      tech: ["Python", "Scikit-Learn", "Spark ML", "Pandas", "Matplotlib"]
    },
    {
      id: "flight-booking",
      title: "Automated Flight Reservation & Dispatch System",
      category: "fullstack",
      description: "Database-driven airline reservation portal featuring automated WhatsApp confirmation dispatching and relational booking transactions.",
      impact: "Integrated PyMySQL and automated messaging dispatchers via PyWhatKit.",
      tech: ["Python", "MySQL", "XAMPP", "PyMySQL", "PyWhatKit"]
    },
    {
      id: "food-recipe",
      title: "Voice-Activated Dynamic Recipe Generator",
      category: "fullstack",
      description: "Interactive smart recipe platform matching user pantry ingredients to culinary databases, featuring hands-free voice recognition.",
      impact: "Connected Edamam Food Database API with browser speech synthesis.",
      tech: ["JavaScript", "HTML5/CSS3", "Edamam API", "Web Speech API", "SQL"]
    },
    {
      id: "bigdata-pipeline",
      title: "Real-Time Big Data Sentiment Pipeline",
      category: "ai-ml",
      description: "Streaming NLP pipeline ingesting social media discussions, tokenizing text streams, and categorizing sentiment trajectories in real time.",
      impact: "Docker-compose setup with streaming message queues.",
      tech: ["Python", "Docker", "NLP", "Streaming Data", "FastAPI"]
    }
  ] as Project[],

  skills: {
    "Salesforce & DevOps": [
      "Salesforce DX (SFDX)",
      "CI/CD Pipelines",
      "Git & GitHub",
      "Apex Development",
      "Lightning Web Components (LWC)",
      "SOQL",
      "Release Management"
    ],
    "Languages & Core": [
      "Python",
      "Java",
      "C",
      "JavaScript",
      "TypeScript",
      "SQL"
    ],
    "Frontend & Web": [
      "React.js",
      "Next.js",
      "Tailwind CSS",
      "HTML5 / CSS3",
      "RESTful APIs"
    ],
    "AI / ML & Cloud": [
      "Anthropic Claude / LLMs",
      "TensorFlow",
      "PyTorch",
      "Scikit-Learn",
      "OpenCV",
      "NLP & Text Processing",
      "AWS (SageMaker, S3, EC2)"
    ],
    "Databases & Tools": [
      "MySQL",
      "PostgreSQL",
      "Docker",
      "Jira",
      "Postman",
      "VS Code"
    ]
  },

  education: [
    {
      institution: "Gandhi Institute of Technology and Management (GITAM)",
      degree: "B.Tech in Computer Science and Engineering (AI & ML)",
      period: "2020 – 2024",
      score: "CGPA: 9.37 / 10",
      location: "Visakhapatnam, India"
    },
    {
      institution: "Sri Chaitanya Junior College",
      degree: "Intermediate / Higher Secondary (MPC)",
      period: "2018 – 2020",
      score: "CGPA: 10 / 10 (958 / 1000 Marks)",
      location: "Visakhapatnam, India"
    },
    {
      institution: "Sri Chaitanya EM School",
      degree: "Secondary School Certificate (SSC)",
      period: "2018",
      score: "CGPA: 10 / 10",
      location: "Visakhapatnam, India"
    }
  ],

  mascotKnowledge: [
    {
      keywords: ["pwc", "work", "job", "company", "current", "salesforce", "devops", "role"],
      answer: "At PwC, Gourav works as an Associate specializing in Salesforce DevOps and development. He automates CI/CD deployment pipelines using SFDX and Git, and builds backend Apex services and Lightning Web Components (LWC)."
    },
    {
      keywords: ["research", "publication", "papers", "paper", "step", "roughness", "taylor", "elsevier", "links"],
      answer: "Gourav has co-authored 2 peer-reviewed research papers: 1) 'Automatic machining feature recognition from STEP files' in Taylor & Francis (DOI: 10.1080/0951192X.2022.2162590), and 2) 'Prediction of surface roughness for Fused Deposition Modelling by RSM & ANN' in Materials Today: Proceedings (DOI: 10.1016/j.matpr.2023.03.378). Links are available in the Research section!"
    },
    {
      keywords: ["education", "college", "university", "gitam", "cgpa", "school", "degree"],
      answer: "Gourav graduated with a B.Tech in CSE (Artificial Intelligence & Machine Learning) from GITAM Visakhapatnam (2020–2024) with an outstanding 9.37 CGPA. He also scored a perfect 10 CGPA in both Intermediate and 10th Class."
    },
    {
      keywords: ["skills", "tech stack", "languages", "python", "programming", "tools"],
      answer: "Gourav's primary skills include Salesforce (SFDX, Apex, LWC), DevOps & CI/CD, Python, Java, JavaScript/TypeScript, SQL, React/Next.js, Tailwind CSS, AI/ML (TensorFlow, PyTorch, Scikit-learn, Anthropic Claude), and AWS Cloud (SageMaker, S3)."
    },
    {
      keywords: ["certification", "certificates", "salesforce", "claude", "anthropic", "coursera", "nptel", "ibm", "google", "michigan"],
      answer: "Gourav holds certifications including Salesforce Certified Associate, Salesforce Certified AI Associate, Anthropic Claude (Prompt Engineering & LLM Architecture), Python for Everybody Specialization (Univ of Michigan), Machine Learning with Python (IBM Honors), Google IT Support, and NPTEL Elite Silver."
    },
    {
      keywords: ["contact", "email", "phone", "hire", "reach", "message", "call", "instagram"],
      answer: "You can reach Gourav directly via email at gouravpragvamsa12112002@gmail.com, call him at +91 9347324874, or connect on LinkedIn and Instagram (@wrycathedral)."
    },
    {
      keywords: ["interests", "hobbies", "music", "keyboard", "books"],
      answer: "Beyond enterprise engineering and AI/ML, Gourav loves listening to music, reading books, playing musical keyboard, and exploring innovative open-source technology tools."
    },
    {
      keywords: ["who", "about", "bio", "gourav", "mascot"],
      answer: "Hey! I am Gourav Pragvamsa's interactive profile assistant. Ask me anything about his work at PwC, research publications, certifications, projects, or interests!"
    }
  ]
};
