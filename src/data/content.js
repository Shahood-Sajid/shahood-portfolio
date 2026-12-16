export const personalInfo = {
  name: "Shahood Sajid",
  title: "AI Engineer",
  email: "shahoodsajid77@gmail.com",
  phone: "+92-3431258641",
  location: "Karachi, Pakistan",
  bio: `You bring the vision, I bring the AI expertise. I help founders and agencies turn ambitious ideas into scalable, production-ready AI products, from intelligent agents and RAG systems to end-to-end AI solutions. Let's build something impactful together.`,
  resumeUrl: "/Resume.pdf",
  availability: "Available for freelance",
  profileImage: "/images/profile-portrait.jpg",
};

export const socialLinks = {
  linkedin: "https://www.linkedin.com/in/shahood-sajid-22b0b5212/?skipRedirect=true",
  github: "https://github.com/Shahood-Sajid",
  upwork: "https://www.upwork.com/freelancers/~011236745cc3e72241",
  twitter: "",
};

export const navLinks = [
  { name: "Home", href: "hero" },
  { name: "About", href: "about" },
  { name: "Experience", href: "experience" },
  { name: "Education", href: "education" },
  { name: "Skills", href: "skills" },
  // { name: "Portfolio", href: "portfolio" },
  { name: "Testimonials", href: "testimonials" },
  { name: "Contact", href: "contact" },
];

export const experiences = [
  {
    id: 1,
    company: "CodeDev.Sa",
    title: "AI Engineer",
    type: "Full-time",
    startDate: "January 2026",
    endDate: "Present",
    location: "Remote",
    description: [
      "Built a multi-tenant Python backend serving 60+ users, with real-time chat streaming, agent tool calling, and persistent chat memory across sessions using Mem0 and MongoDB",
      "Engineered a document Q&A pipeline that achieved 97–98% accuracy on answers with source citations using MongoDB Atlas Vector Search, keyword search, and Qwen reranking",
      /*"Deployed Qwen, Gemma, and Surya OCR on self-hosted GPU servers using SGLang, vLLM, and Docker, eliminating third-party LLM API costs"*/,
      "Built a Python sandbox that let AI assistants analyze spreadsheets and generate downloadable files. Hardened it with AST-based code validation, prompt injection defenses, and per-session file access controls, blocking unauthorized code executed paths"
    ],
    technologies: ["Python", "Local LLMs", "RAG", "Agentic LLM Workflows"],
  },
  {
    id: 2,
    company: "CHAPTYR",
    title: "AI Engineer",
    type: "Full-time",
    startDate: "January 2025",
    endDate: "Present",
    location: "Remote",
    description: [
      "Founding engineer of the AI team who developed prompts for teacher and student workflows",
      "Designed complex Pydantic json structures, resulting accurate LLM responses",
      "Reduced token costing by implementing prompt caching techniques",
    ],
    technologies: ["Python", "Prompting Techniques"],
  },
  {
    id: 2,
    company: "Enterprise64",
    title: "Data Analyst",
    type: "Full-time",
    startDate: "August 2023",
    endDate: "December 2024",
    location: "Onsite",
    description: [
      "Designed PowerBI solution that automated 3 week manual data calculation enabling stakeholders to make data driven decisions",
      "Automated monthly timesheet and PTO calculations for finance department using Python, replacing manual tracking with scheduled system",
    ],
    technologies: ["PowerBI", "Python","Analytica Skills","Data Modelling"],
  }
];

export const education = [
  {
    id: 1,
    degree: "BS in Computer Science",
    institution: "Bahria University",
    startYear: "2019",
    endYear: "2023",
    location: "Karachi, Pakistan",
    achievements: ["GPA: 3.21/4.0"],
  },
];

export const skills = {
  technical: ["Python", "Flask", "FastAPI", "REST APIs", "MongoDB", "RAG","Agentic AI"],
  tools: ["Git", "Docker", "vLLM", "SGLang", "Mem0", "LangChain"],
  soft: ["Problem Solving", "Communication", "Team Collaboration"],
};

export const projects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description: "Full-featured e-commerce with payments and admin dashboard.",
    image: "/images/projects/project1.png",
    technologies: ["React", "Node.js", "Stripe"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/username/project",
    featured: true,
  },
];

export const upworkProfile = {
  profileUrl: "https://www.upwork.com/freelancers/~011236745cc3e72241",
  jobSuccess: 100,
  totalEarnings: "$1K+",
  totalHours: 47,
  badge: "Rising Talent",
  completedJobs: 6,
};

export const testimonials = [
  {
    id: 1,
    name: "Giridhaar",
    title: "Client",
    company: "",
    text: "Shahood was very helpful and completed this quickly and efficiently. He was also very responsive with any issues I had. Would definitely recommend him!",
    rating: 5,
  },
  {
    id: 2,
    name: "Francesco D'Angelo",
    title: "Product Owner",
    company: "Vertical AI - Medico+",
    text: "Shahood is an extremely valuable professional with strong backgrond and technical expertise. He was also able to accomplish everything within the expected deadline providing often also a business perspective on the work required. I would definitely suggest him for your AI/ML related projects.",
    rating: 5,
  },
];

export const stats = [
  { label: "Years Experience", value: "2+" },
  { label: "Projects Completed", value: "50+" },
  { label: "Happy Clients", value: "30+" },
  { label: "Job Success", value: "100%" },
];
