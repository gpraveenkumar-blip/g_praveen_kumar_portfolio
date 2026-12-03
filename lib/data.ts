// ─────────────────────────────────────────────────────────────────────────
// SINGLE SOURCE OF TRUTH FOR ALL PERSONAL CONTENT
// Edit this file to personalize the entire site. Nothing else needs touching
// unless you're changing layout/design.
//
// Last synced with the five tailored resumes:
//   AI Engineer · AI/ML Engineer · Agentic AI Engineer · Generative AI Engineer
//   · AI Automation Engineer
// ─────────────────────────────────────────────────────────────────────────

export const profile = {
  name: "G PRAVEEN KUMAR",
  titles: ["AI Engineer", "AI/ML Engineer", "Applied AI Engineer", "Agentic AI Engineer", "Generative AI Engineer", "GenAI Engineer", "LLM Engineer", "AI Automation Engineer", "ML Engineer", "Computer Vision Engineer", "AI Product Engineer", "Full-Stack AI Engineer", "Data Scientist"],
  tagline:
    "I build production AI/ML systems — grounded RAG copilots, LangGraph agents and computer-vision models — from data pipeline to deployed application.",
  valueProposition:
    "I bridge the gap between research and production with AI systems that are accurate, evaluated and cost-aware — a 21-adapter LLM platform with automatic fallback, a 7-tool agent with guardrails and human approval, and an SVM face model at 95.5% accuracy.",
  location: "Hyderabad, India",
  availability: "Open to full-time roles · Available from immediate notice",
  preferredRoles: ["AI Engineer", "AI/ML Engineer", "Applied AI Engineer", "Agentic AI Engineer", "Generative AI Engineer", "GenAI Engineer", "LLM Engineer", "AI Automation Engineer", "ML Engineer", "Computer Vision Engineer", "AI Product Engineer", "Full-Stack AI Engineer", "Data Scientist"],
  preferredLocations: ["Hyderabad", "Bengaluru", "Remote"],
  email: "gpraveenkumargudeballur@gmail.com",
  phone: "+91 8247359678",
  photo: "/my photo.png", // replace with your headshot, square, ≥600x600
  resumePdf: "/G PRAVEEN KUMAR __AI-ML RESUME.pdf", // replace with your resume file
  languages: [
    { name: "English", level: "Professional" },
    { name: "Telugu", level: "Professional" },
    { name: "Hindi", level: "Native" }
  ],
  interests: ["Artificial Intelligence", "Machine Learning", "Deep Learning", "Computer Vision", "Data Science", "Prompt Engineering", "AI Agents", "LangGraph", "RAG", "Hybrid Search", "LLM", "GenAI", "NLP", "MLOps", "Web"],
  social: {
    linkedin: "https://www.linkedin.com/in/g-praveen-kumar-421834307/",
    github: "https://github.com/gpraveenkumar-blip",
    kaggle: "https://www.kaggle.com/praveen8247",
    leetcode: "https://leetcode.com/u/G_Praveen_Kumar/",
    hackerrank: "https://www.hackerrank.com/profile/gpraveenkumar12",
    email: "mailto:gpraveenkumargudeballur@gmail.com"
  }
};

export const about = {
  summary:
    "AI/ML Engineer specializing in Generative AI, RAG, agentic systems, computer vision and full-stack AI development, with hands-on experience building and deploying AI applications from prototype to production. I focus on the practical side of AI — data quality, retrieval quality, model evaluation, API integration, cost control, deployment and automation — while turning real-world problems into reliable, user-focused AI products.",
  objective:
    "Seeking an AI/ML Engineer, Agentic AI or Applied AI role where I can build and own AI systems end-to-end — from problem framing, data preparation and model development to retrieval design, evaluation, deployment and production-ready applications.",
  currentStatus: "B.Tech CSE graduate (2026) · building agentic AI, RAG and AI automation systems",
  passion:
    "I'm drawn to the gap between a model that works in a notebook and one that works at 2am under real traffic — that gap is most of the actual engineering.",
  education: [
    {
      degree: "B.Tech in Computer Science and Engineering",
      institution: "CSI Wesley Institute of Technology and Sciences (JNTUH)",
      duration: "Oct 2022 — Jul 2026",
      cgpa: "8.10 / 10",
      coursework: ["Artificial Intelligence", "Machine Learning", "Deep Learning", "Computer Vision", "Natural Language Processing", "Ai Agents", "Ai Automation", "Generative Ai", "Data Structures & Algorithms"]
    },
    {
      degree: "Intermediate (XII), Science — MPC",
      institution: "Vagdevi Junior College, Mahabubnagar (BIET)",
      duration: "Sep 2020 — Jul 2022",
      cgpa: "83.1%",
      coursework: ["Mathematics", "Physics", "Chemistry"]
    },
    {
      degree: "SSC (X)",
      institution: "Zilla Parishad High School, Jaklair (BSET)",
      duration: "Completed Jul 2020",
      cgpa: "GPA 10.0 / 10",
      coursework: []
    }
  ]
};

export type SkillCategory = {
  category: string;
  skills: { name: string; level: number }[]; // level 0-100
};

export const skills: SkillCategory[] = [
  {
    category: "Programming",
    skills: [
      { name: "Python", level: 95 },
      { name: "SQL", level: 85 },
      { name: "OOP", level: 88 },
      { name: "Data Structures", level: 85 }
    ]
  },

  {
    category: "Machine Learning",
    skills: [
      { name: "Scikit-learn", level: 90 },
      { name: "Model Evaluation", level: 90 },
      { name: "SVM", level: 88 },
      { name: "Feature Engineering", level: 88 },
      { name: "XGBoost", level: 82 }
    ]
  },

  {
    category: "Deep Learning",
    skills: [
      { name: "PyTorch", level: 88 },
      { name: "TensorFlow", level: 85 },
      { name: "CNN", level: 92 },
      { name: "RNN/LSTM", level: 78 },
      { name: "Transformers", level: 85 }
    ]
  },

  {
    category: "Generative AI",
    skills: [
      { name: "LLMs", level: 90 },
      { name: "Prompt Engineering", level: 90 },
      { name: "RAG", level: 88 },
      { name: "LangGraph", level: 85 },
      { name: "AI Agents", level: 85 },
      { name: "Tool Calling", level: 82 },
      { name: "Guardrails & Human-in-the-Loop", level: 80 }
    ]
  },

  {
    category: "Retrieval & Evaluation",
    skills: [
      { name: "FAISS", level: 85 },
      { name: "Hybrid Search (BM25, RRF)", level: 82 },
      { name: "Vector Databases", level: 82 },
      { name: "Embeddings & Vector Search", level: 82 },
      { name: "Precision@K / Recall@K / MRR", level: 80 }
    ]
  },

  {
    category: "NLP",
    skills: [
      { name: "Text Processing", level: 85 },
      { name: "Job Description / Skill-Gap Analysis", level: 85 },
      { name: "Resume & Document Generation", level: 88 }
    ]
  },

  {
    category: "Computer Vision",
    skills: [
      { name: "OpenCV", level: 92 },
      { name: "Image Classification", level: 90 },
      { name: "Object Detection", level: 88 },
      { name: "YOLO", level: 88 },
      { name: "dlib Face Recognition", level: 88 },
      { name: "MediaPipe", level: 82 }
    ]
  },

  {
    category: "Data Science",
    skills: [
      { name: "Pandas", level: 92 },
      { name: "NumPy", level: 92 },
      { name: "Data Preprocessing", level: 90 },
      { name: "Matplotlib", level: 85 },
      { name: "Seaborn", level: 82 }
    ]
  },

  {
    category: "Databases",
    skills: [
      { name: "PostgreSQL", level: 85 },
      { name: "Supabase", level: 85 },
      { name: "MySQL", level: 82 },
      { name: "MongoDB", level: 78 }
    ]
  },

  {
    category: "AI & Backend",
    skills: [
      { name: "FastAPI", level: 88 },
      { name: "REST APIs", level: 88 },
      { name: "AI API Integration", level: 90 },
      { name: "Streamlit", level: 88 },
      { name: "Pydantic", level: 85 },
      { name: "Flask", level: 82 },
      { name: "Model Deployment", level: 82 }
    ]
  },

  {
    category: "Full-Stack Development",
    skills: [
      { name: "React.js", level: 85 },
      { name: "Next.js", level: 82 },
      { name: "HTML/CSS", level: 88 },
      { name: "Tailwind CSS", level: 82 },
      { name: "Node.js", level: 80 },
      { name: "JavaScript", level: 82 },
      { name: "TypeScript", level: 78 }
    ]
  },

  {
    category: "MLOps & Deployment",
    skills: [
      { name: "Git", level: 92 },
      { name: "GitHub", level: 92 },
      { name: "pytest", level: 88 },
      { name: "Docker", level: 85 },
      { name: "CI/CD", level: 80 },
      { name: "GitHub Actions", level: 78 },
      { name: "MLflow", level: 70 }
    ]
  },

  {
    category: "Cloud & Platforms",
    skills: [
      { name: "Vercel", level: 88 },
      { name: "Netlify", level: 85 },
      { name: "Render", level: 82 },
      { name: "AWS", level: 75 }
    ]
  }
];

export type Project = {
  slug: string;
  title: string;
  image: string;
  summary: string;
  problem: string;
  solution: string;
  features: string[];
  techStack: string[];
  architectureImage?: string;
  screenshots: string[];
  demoVideo?: string;
  githubUrl?: string;
  liveDemoUrl?: string;
  reportUrl?: string;
  metrics: { label: string; value: string }[];
  futureImprovements: string[];
  tags: string[];
};

export const projects: Project[] = [
  {
    slug: "nexora-ai",
    title: "Nexora AI — Grounded RAG & Agentic Knowledge Copilot",
    image: "/projects/nexora-ai.png",
    summary:
      "A FastAPI knowledge copilot that answers from your own documents with page-level citations, a LangGraph agent orchestrating validated tools, and hybrid retrieval that measurably reduces hallucination.",
    problem:
      "Teams sit on large document collections that general-purpose chatbots answer badly: responses are ungrounded, unverifiable and impossible to audit. A useful copilot has to cite its sources, refuse when it doesn't know, and act through tools only when it is allowed to.",
    solution:
      "Built Nexora AI as a FastAPI RAG copilot with FAISS and BM25 hybrid retrieval fused through Reciprocal Rank Fusion, so every answer carries page citations. A LangGraph agent orchestrates seven validated tools under human approval and guardrails, while OpenAI, Gemini and Claude adapters share one interface with automatic fallback and token and cost tracking. A 16-case evaluation harness measures retrieval and refusal quality so changes are judged on numbers, not vibes.",
    features: [
      "Grounded answers with page-level citations",
      "Hallucination control with explicit refusal behaviour",
      "LangGraph agent orchestrating 7 validated tools",
      "Human-in-the-loop approval and guardrails on tool calls",
      "FAISS + BM25 hybrid retrieval fused with Reciprocal Rank Fusion",
      "16-case evaluation framework: Precision@K, Recall@K, MRR, refusal accuracy",
      "OpenAI, Gemini and Claude adapters with automatic fallback",
      "Token and cost tracking per request",
      "FastAPI service packaged with Docker"
    ],
    techStack: ["Python", "FastAPI", "LangGraph", "RAG", "FAISS", "BM25", "RRF", "LLMs", "AI Agents", "Docker"],
    screenshots: [
      "/projects/nexora-ai-chat.png",
      "/projects/nexora-ai-citations.png"
    ],
    githubUrl: "https://github.com/gpraveenkumar-blip/Nexora-AI--Knowledge-Workflow-Copilot",
    metrics: [
      { label: "Tools Orchestrated", value: "7" },
      { label: "Eval Cases", value: "16" },
      { label: "LLM Providers", value: "3" }
    ],
    futureImprovements: [
      "Add re-ranking on top of the RRF fusion stage",
      "Support multi-document and multi-tenant knowledge bases",
      "Add streaming answers with incremental citation rendering",
      "Expand the evaluation set with adversarial and unanswerable questions",
      "Ship a web UI with saved conversation history"
    ],
    tags: ["Generative AI", "RAG", "AI Agents", "LangGraph", "Retrieval", "FastAPI"]
  },

  {
    slug: "snapclass",
    title: "SnapClass — Smart AI Attendance System",
    image: "/projects/snapclass.png",
    summary:
      "A Streamlit and Supabase attendance platform that marks a full class from one photo or one voice clip, using dlib face descriptors, Resemblyzer voice embeddings and a trained SVM classifier.",
    problem:
      "Manual classroom attendance is slow, error-prone and easy to proxy. Teachers need something that takes seconds per class and still proves the person in front of the camera is the enrolled student.",
    solution:
      "Built SnapClass as a dual-biometric attendance app: dlib 128-D face descriptors and Resemblyzer voice embeddings feed an SVM face classifier trained on 240 images of 60 students, reaching 95.5% accuracy. Voice verification uses a strict 0.65 cosine-similarity threshold to block proxy attendance, and the backend is secured with bcrypt logins, QR-based enrollment and per-subject reports that a teacher signs off on.",
    features: [
      "Photo-based attendance for a whole class in one shot",
      "Voice-based attendance from a single clip",
      "Dual biometrics: dlib 128-D face descriptors + Resemblyzer voice embeddings",
      "SVM face classifier trained on 240 images of 60 students — 95.5% accuracy",
      "Strict 0.65 cosine-similarity voice threshold to prevent proxy attendance",
      "QR-based student enrollment",
      "bcrypt-secured authentication",
      "Per-subject attendance reports with teacher sign-off",
      "Supabase-backed attendance records and history"
    ],
    techStack: ["Python", "Streamlit", "scikit-learn", "SVM", "dlib", "Resemblyzer", "OpenCV", "Supabase"],
    architectureImage: "/projects/snapclass-architecture.png",
    screenshots: [
      "/projects/snapclass-dashboard.png",
      "/projects/snapclass-photo-attendance.png",
      "/projects/snapclass-teacher-dashboard.png",
      "/projects/snapclass-student-dashboard.png"
    ],
    githubUrl: "https://github.com/gpraveenkumar-blip/SnapClass--Smart-AI-Attendance-System.git",
    liveDemoUrl: "https://snapcalss-ai.netlify.app/",
    reportUrl: "/reports/snapclass-report.pdf",
    metrics: [
      { label: "Face Model Accuracy", value: "95.5%" },
      { label: "Students Trained On", value: "60" },
      { label: "Attendance Modes", value: "2" }
    ],
    futureImprovements: [
      "Improve recognition accuracy under varied lighting and camera conditions",
      "Add anti-spoofing and liveness detection",
      "Add attendance analytics and term-level reporting",
      "Optimize the pipeline for larger classrooms and multiple sections"
    ],
    tags: ["Artificial Intelligence", "Computer Vision", "Face Recognition", "Voice Recognition", "EdTech"]
  },

  {
    slug: "gethired",
    title: "GetHired — AI Career Automation Platform",
    image: "/projects/gethired.png",
    summary:
      "An LLM-powered platform that generates tailored resumes, cover letters and portfolio pages, with a job-description analyzer for skill-gap detection and 21 LLM provider adapters behind one interface.",
    problem:
      "Tailoring an application for every job is slow and repetitive, and most AI writing tools lock you to a single provider, produce documents you cannot export cleanly, and break the moment that provider's API fails.",
    solution:
      "Built GetHired as a FastAPI platform that turns a job description into a tailored resume, cover letter and portfolio page. An NLP analyzer extracts required skills and highlights gaps, and every change is human-approved before it is applied. Twenty-one LLM provider adapters — cloud, local and custom REST — sit behind one interface with automatic fallback, so a single provider outage never breaks generation. Documents export to PDF, DOCX and HTML, and 182 pytest tests cover the pipeline.",
    features: [
      "Automated resume, cover letter and portfolio generation",
      "NLP job-description analyzer with skill-gap detection",
      "Human-approved resume customization",
      "21 LLM provider adapters (cloud, local, custom REST) with automatic fallback",
      "PDF, DOCX and HTML export for every generated document",
      "182 automated pytest tests across the pipeline",
      "Pydantic-validated request and response models",
      "PostgreSQL-backed storage, Dockerized deployment"
    ],
    techStack: ["Python", "FastAPI", "REST APIs", "LLM Integration", "Prompt Engineering", "NLP", "Pydantic", "pytest", "PostgreSQL", "Docker"],
    screenshots: [
      "/projects/gethired-home.png",
      "/projects/gethired-generate.png"
    ],
    githubUrl: "https://github.com/gpraveenkumar-blip/GetHired-AI-career-automation",
    metrics: [
      { label: "LLM Adapters", value: "21" },
      { label: "Automated Tests", value: "182" },
      { label: "Export Formats", value: "3" }
    ],
    futureImprovements: [
      "Add ATS scoring with feedback on each generated resume",
      "Add interview-question generation from the job description",
      "Support multiple resume templates per role family",
      "Add usage analytics and cost dashboards per provider"
    ],
    tags: ["Generative AI", "LLMs", "NLP", "AI Automation", "FastAPI", "Career Tech"]
  },

  {
    slug: "ai-gym-coach",
    title: "AI Real-Time Gym Coach",
    image: "/projects/gym-coach3.png",
    summary:
      "Real-time AI fitness coach that uses computer vision and pose estimation to track exercises, count reps, analyze form, and provide live coaching feedback.",
    problem:
      "Many people train without a personal trainer and may struggle to maintain correct exercise form, track repetitions accurately, or recognize movement mistakes during workouts.",
    solution:
      "Built a real-time computer-vision fitness coach using MediaPipe pose estimation, OpenCV, WebRTC, and exercise-specific detection logic. The app analyzes body landmarks and movement patterns to track reps and sets, evaluate form-related metrics, and provide AI-powered coaching and voice feedback.",
    features: [
      "Real-time webcam pose estimation",
      "Automatic repetition counting",
      "Set and workout tracking",
      "Exercise-specific form analysis",
      "Real-time form feedback",
      "AI-powered coaching with Groq",
      "Voice coaching and text-to-speech feedback",
      "Multiple exercise detectors",
      "Workout history and progress tracking",
      "Interactive Streamlit interface"
    ],
    techStack: [
      "Python",
      "MediaPipe",
      "OpenCV",
      "Streamlit",
      "WebRTC",
      "Groq",
      "gTTS"
    ],
    screenshots: [
      "/projects/gym-1.png",
      "/projects/gym-2.png",
      "/projects/gym-3.png",
      "/projects/gym-4.png",
      "/projects/gym-5.png",
      "/projects/gym-6.png"
    ],
    githubUrl:
      "https://github.com/gpraveenkumar-blip/AI-Real-time-GYM-Coach",
    liveDemoUrl:
      "https://aigymcoach-in.netlify.app/",
    metrics: [
      { label: "Pose Analysis", value: "Real-time" },
      { label: "Workout Tracking", value: "Live" },
      { label: "AI Coaching", value: "Enabled" }
    ],
    futureImprovements: [
      "Add more exercise detectors",
      "Improve form classification",
      "Personalized workout plans",
      "Advanced workout analytics",
      "Progress visualization",
      "Calorie estimation",
      "Multilingual AI coaching",
      "Mobile app version"
    ],
    tags: [
      "Computer Vision",
      "Artificial Intelligence",
      "MediaPipe",
      "OpenCV",
      "Streamlit",
      "Fitness Tech"
    ]
  },

];

export const experience = [
  {
    role: "Artificial Intelligence & Machine Learning Intern",
    company: "Edunet Foundation (AICTE) – IBM SkillsBuild",
    duration: "Dec 2025 — Jan 2026",
    responsibilities: [
      "Completed a 6-week AI & Machine Learning internship under the AICTE program (remote)",
      "Gained hands-on experience in Artificial Intelligence and Machine Learning concepts",
      "Developed industry-oriented technical skills through IBM SkillsBuild learning and practical training",
      "Built the capstone GetHired platform: an LLM-powered resume, cover letter and portfolio generator with 21 provider adapters and 182 pytest tests"
    ],
    technologies: [
      "Artificial Intelligence",
      "Machine Learning",
      "Python",
      "LLMs",
      "FastAPI"
    ],
    achievements: [
      "Successfully completed the AICTE 6-week AI & ML internship program in collaboration with Edunet Foundation and IBM SkillsBuild",
      "Shipped the GetHired capstone end-to-end — from job-description parsing to PDF, DOCX and HTML export"
    ]
  },

];

export const certifications = [
  {
    name: "AI/ML using Python",
    organization: "IIT Madras",
    image: "/certs/aiml_iitm.jpg",
    issueDate: "2025",
    credentialUrl: "https://digitalskills.iitmpravartak.org.in/iitprogram/pages/certificate/DSA00366_4.pdf"
  },
  {
    name: "AI/ML for Geodata Analytics",
    organization: "ISRO (Indian Space Research Organisation)",
    image: "/certs/ai_ml_isro.jpg",
    issueDate: "2026",
    credentialUrl: "https://isrolms.iirs.gov.in/mod/customcert/verify_certificate.php"
  },
  {
    name: "Geodata Processing using Python and Machine Learning",
    organization: "ISRO (Indian Space Research Organisation)",
    image: "/certs/pyml_isro.jpg",
    issueDate: "2025",
    credentialUrl: "https://isrolms.iirs.gov.in/mod/customcert/verify_certificate.php?contextid=1049408"
  },
  {
    name: "Artificial Intelligence and Machine Learning Internship",
    organization: "IBM SkillsBuild",
    image: "/certs/ibm_skill.jpg",
    issueDate: "2025",
    credentialUrl: "https://www.linkedin.com/posts/g-praveen-kumar-421834307_certified-aiml-internship-with-ibm-skill-ugcPost-7425955060624461824-dGpL/?utm_source=share&utm_medium=member_desktop&rcm=ACoAAE5BYFkBQvBhn7vf9xdP6-y7MggyTg8jyuM"
  },
  {
    name: "AI Agents",
    organization: "Google Cloud",
    image: "/certs/google_ai.jpeg",
    issueDate: "2025",
    credentialUrl: "https://www.linkedin.com/posts/g-praveen-kumar-421834307_google-aiagents-googlecloud-ugcPost-7365706524964343809-Qdw_/?utm_source=share&utm_medium=member_desktop&rcm=ACoAAE5BYFkBQvBhn7vf9xdP6-y7MggyTg8jyuM"
  },
  {
    name: "Artificial Intelligence",
    organization: "IBM",
    image: "/certs/ibm_ai.jpg",
    issueDate: "2025",
    credentialUrl: "https://www.credly.com/badges/0d111962-edd6-4d0b-a640-adb0ea457cb9"
  },
  {
    name: "Machine Learning using Python",
    organization: "NIELIT (National Institute of Electronics and Information Technology)",
    image: "/certs/nielit_ml.jpg",
    issueDate: "2025",
    credentialUrl: "https://www.linkedin.com/posts/g-praveen-kumar-421834307_nielit-machine-learning-certification-using-ugcPost-7405136366520614912-Z7Px/?utm_source=share&utm_medium=member_desktop&rcm=ACoAAE5BYFkBQvBhn7vf9xdP6-y7MggyTg8jyuM"
  },
  {
    name: "Python",
    organization: "NIELIT (National Institute of Electronics and Information Technology)",
    image: "/certs/nielit_py.jpg",
    issueDate: "2025",
    credentialUrl: "https://www.linkedin.com/posts/g-praveen-kumar-421834307_learning-report-python-programming-at-nielit-activity-7397618766626553856-tHeI?utm_source=social_share_send&utm_medium=android_app&rcm=ACoAAE5BYFkBQvBhn7vf9xdP6-y7MggyTg8jyuM&utm_campaign=copy_link"
  },
  {
    name: "Quantum Computing",
    organization: "C-DAC Hyderabad & IIT Roorkee",
    image: "/certs/quc_iitr.jpg",
    issueDate: "2025",
    credentialUrl: "https://www.linkedin.com/posts/g-praveen-kumar-421834307_iitroorke-quantumcomputing-cdachyderabad-activity-7338158001108721664-epv2?utm_source=share&utm_medium=member_desktop&rcm=ACoAAE5BYFkBQvBhn7vf9xdP6-y7MggyTg8jyuM"
  },
  {
    name: "AI Tool Workshop",
    organization: "be10x",
    image: "/certs/be10x.jpg",
    issueDate: "2026",
    credentialUrl: ""
  },
];

export const achievements = {
  coding: [
    "Trained an SVM face classifier on 240 images of 60 students, reaching 95.5% accuracy",
    "Built a 21-adapter LLM platform backed by 182 automated pytest tests",
    "Shipped a grounded RAG copilot with page citations and a 16-case evaluation framework",
    "Ranked among the top five students college-wide for academic performance in B.Tech CSE",
    "Led the college Kabaddi team to four consecutive championship titles"
  ],

  hackathons: [
    "Smart India Hackathon 2025",
    "Participant — Developed an AI-powered solution"
  ],

  competitions: [
    "Kaggle — 3 Competitions",
    "Kaggle — 12 Notebooks",
    "Kaggle — 2 Datasets",
    "Kaggle — Bronze Medal"
  ],

  research: [
    "Hands-on exploration of RAG evaluation, agentic tool use and hybrid retrieval through practical projects",
    "Studied Precision@K, Recall@K, MRR and refusal accuracy as production signals for LLM systems"
  ],

  publications: [
    {
      title: "AICTE 6-Week Internship in Artificial Intelligence & Machine Learning",
      venue: "LinkedIn — 2025",
      url: "https://www.linkedin.com/posts/g-praveen-kumar-421834307_aicte-6-weeks-internship-in-aiml-edunet-activity-7411775260619890689-miou"
    }
  ],

  badges: [
    "Artificial Intelligence & Machine Learning Internship — Edunet Foundation",
    "AICTE & IBM SkillsBuild",
    "IIT Madras — AI/ML using Python",
    "ISRO — AI/ML for Geodata Analytics"
  ]
};


export const whyHireMe = [
  { title: "Strong problem-solving", description: "I break ambiguous problems into testable ML hypotheses fast." },
  { title: "Fast learner", description: "Comfortable picking up new frameworks and domains under time pressure." },
  { title: "AI/ML specialization", description: "Deep focus on RAG, agentic systems and computer vision." },
  { title: "Team player", description: "Used to working closely with product, design, and backend engineers." },
  { title: "Good communication", description: "I explain model tradeoffs in terms non-ML stakeholders can act on." },
  { title: "Project experience", description: "Four end-to-end AI projects, from data collection to deployment." },
  { title: "Ships with proof", description: "182 tests, a 16-case eval harness and measured accuracy — not just demos." }
];

export const recruiterSnapshot = {
  yearsExperience: "fresher",
  projectsCompleted: `${projects.length}+`,
  certifications: `${certifications.length}`,
  education: "B.Tech Computer Science and Engineering, 2026",
  currentStatus: about.currentStatus,
  availability: profile.availability,
  preferredLocations: profile.preferredLocations.join(", "),
  expectedRole: profile.preferredRoles[0]
};

export const skillsMatrix = [
  { label: "Programming", rating: 5 },
  { label: "Data Structures & Algorithms", rating: 4 },
  { label: "Artificial Intelligence", rating: 5 },
  { label: "Machine Learning", rating: 5 },
  { label: "Deep Learning", rating: 5 },
  { label: "Generative AI", rating: 5 },
  { label: "RAG & Retrieval", rating: 5 },
  { label: "Agentic AI (LangGraph)", rating: 4 },
  { label: "Computer Vision", rating: 5 },
  { label: "Python", rating: 5 },
  { label: "SQL", rating: 4 },
  { label: "Full-Stack Development", rating: 4 },
  { label: "Model Deployment & MLOps", rating: 4 },
  { label: "Communication", rating: 4 }
];

export const careerTimeline = [
  { year: "2020", title: "Started Class XI with MPC", description: "First problem-solve of Maths, first broken build." },
  { year: "2022", title: "Began B.Tech in CSE", description: "Picked AI/ML as a specialization from day one." },
  { year: "2023", title: "Deep dive into the AI world with ChatGPT Pro", description: "exploring artificial intelligence beyond basic buzzwords to understand how computers process data, recognize patterns, and mimic human thought." },
  { year: "2024", title: "Shipped AI-powered real-time projects", description: "Built and deployed full-stack AI-powered projects end-to-end." },
  { year: "2025", title: "AI/ML Internship — Edunet Foundation (AICTE) & IBM SkillsBuild", description: "Completed the 6-week AICTE internship and built the GetHired capstone with 21 LLM adapters." },
  { year: "2026", title: "Graduated B.Tech CSE — seeking a full-time AI/ML Engineer role", description: "Shipped SnapClass (95.5% face accuracy) and Nexora AI (grounded RAG copilot). You are here." }
];

export const chatbotFaq: { question: string; keywords: string[]; answer: string }[] = [
  {
    question: "What roles are you looking for?",
    keywords: ["role", "position", "job", "looking for", "hiring"],
    answer: `I'm looking for AI Engineer, AI/ML Engineer, Agentic AI Engineer, Generative AI Engineer and AI Automation Engineer roles — anywhere I can build and deploy AI systems end-to-end, from retrieval and agents to deployment and evaluation.`
  },
  {
    question: "What are your strongest skills?",
    keywords: ["skill", "strength", "good at", "expert"],
    answer:
      "My strongest areas are Generative AI and RAG (LLMs, prompt engineering, FAISS and BM25 hybrid retrieval, LangGraph agents with tool calling and guardrails), applied machine learning and computer vision, and Python with FastAPI — supported by Docker, pytest, PostgreSQL and deployment experience."
  },
  {
    question: "Can I see your resume?",
    keywords: ["resume", "cv", "curriculum vitae"],
    answer:
      "Yes — head to the Resume section to view or download my latest resume."
  },
  {
    question: "What projects have you built?",
    keywords: ["project", "built", "work", "portfolio"],
    answer:
      "Four end-to-end AI projects: Nexora AI, a grounded RAG copilot with a 7-tool LangGraph agent and a 16-case evaluation harness; SnapClass, a dual-biometric attendance system with a 95.5%-accuracy SVM face model; GetHired, an LLM career platform with 21 provider adapters and 182 tests; and an AI real-time gym coach built on MediaPipe pose estimation. The Projects section has the details and tech stacks."
  },
  {
    question: "How can I contact you?",
    keywords: ["contact", "email", "reach", "connect"],
    answer:
      "You can reach me through the contact section of this portfolio, or by email at gpraveenkumargudeballur@gmail.com. I'm open to discussing AI/ML opportunities, collaborations and interesting AI projects."
  }
];
