export const personalInfo = {
  name: "Shahood Sajid",
  title: "AI Engineer",
  email: "shahoodsajid77@gmail.com",
  phone: "+92-3431258641",
  location: "Karachi, Pakistan",
  bio: `You bring the vision, I bring the AI expertise. I help founders and agencies turn ambitious ideas into scalable, production-ready AI products, from intelligent agents and RAG systems to end-to-end AI solutions. Let's build something impactful together.`,
  resumeUrl: "/Resume.pdf",
  availability: "Available for freelance",
  profileImage: "/images/1775804693408.jpeg",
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
  { name: "Portfolio", href: "portfolio" },
  { name: "Contact", href: "contact" },
];

export const experiences = [
  {
    id: 1,
    company: "Company Name",
    title: "Senior Developer",
    type: "Full-time",
    startDate: "Jan 2023",
    endDate: "Present",
    location: "Remote",
    description: [
      "Led development of customer-facing apps serving 100K+ users",
      "Architected microservices reducing response times by 40%",
      "Mentored junior developers and conducted code reviews",
    ],
    technologies: ["React", "Node.js", "PostgreSQL", "AWS"],
  },
  {
    id: 2,
    company: "Previous Company",
    title: "Full Stack Developer",
    type: "Full-time",
    startDate: "Jun 2020",
    endDate: "Dec 2022",
    location: "New York, NY",
    description: [
      "Built and maintained multiple client websites",
      "Implemented CI/CD pipelines reducing deployment time by 60%",
      "Collaborated with design team to improve UX",
    ],
    technologies: ["JavaScript", "React", "Python", "Docker"],
  },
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
  technical: [
    { name: "Python", level: 90 },
    { name: "Flask API", level: 90 },
    { name: "Fast API", level: 85 },
    { name: "MongoDB", level: 75 },
    { name: "RAG", level: 80 },
  ],
  tools: ["Git", "Docker", "Groq", "Langchain", "Claude Code", "Windsurf/Cursor"],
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
  {
    id: 2,
    title: "Task Management App",
    description: "Collaborative task management tool with real-time updates.",
    image: "/images/projects/project2.png",
    technologies: ["React", "Firebase", "Tailwind CSS"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/username/project",
    featured: true,
  },
  {
    id: 3,
    title: "Weather Dashboard",
    description: "Beautiful weather app with 7-day forecast and location-based updates.",
    image: "/images/projects/project3.png",
    technologies: ["React", "OpenWeather API", "Chart.js"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/username/project",
    featured: false,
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
    name: "John Smith",
    title: "CEO",
    company: "TechStartup Inc.",
    text: "Exceptional work! Delivered ahead of schedule with outstanding quality.",
    rating: 5,
  },
  {
    id: 2,
    name: "Sarah Johnson",
    title: "Product Manager",
    company: "Digital Agency",
    text: "Great communication and technical skills. Would definitely hire again.",
    rating: 5,
  },
];

export const stats = [
  { label: "Years Experience", value: "2+" },
  { label: "Projects Completed", value: "50+" },
  { label: "Happy Clients", value: "30+" },
  { label: "Job Success", value: "100%" },
];
