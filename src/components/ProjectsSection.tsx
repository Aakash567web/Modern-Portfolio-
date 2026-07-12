import { Github, ExternalLink } from "lucide-react";
import { useFadeIn } from "@/hooks/useFadeIn";

const projects = [
  {
    title: "AutoML – Build ML Models Without Code",
    description: "A no-code machine learning platform that enables users to build, train, and deploy ML models without writing code. Designed with an intuitive interface for faster experimentation, workflow automation, and model deployment.",
    technologies: ["React", "Vite", "JavaScript", "ML Workflow UI"],
    image: "📚",
    githubUrl: "https://github.com/ranjitham2927/Smart-LLM-System",
    demoUrl: "https://smart-train-desk.vercel.app/",
  },
  {
    title: "SmartID Pro – Intelligent School ID Management System",
    description: "A smart ID card management platform designed for schools with separate dashboards for students and teachers. Students can apply for ID cards, while teachers review and approve requests, streamlining the workflow between schools, vendors, and photographers for faster and smarter ID generation.",
    technologies: ["React", "Vite", "JavaScript", "Dashboard UI", "Role-Based Access", "Workflow Automation"],
    image: "🏫",
    githubUrl: "https://github.com/ranjitham2927/ID-Card-System",
    demoUrl: "https://id-snap-go.vercel.app/",
  },
  {
    title: "FitCore Nexus – Smart Gym Management Ecosystem",
    description: "A comprehensive smart gym management platform designed to streamline end-to-end fitness operations, including member management, billing, staff administration, inventory tracking, workout scheduling, nutrition and diet planning, and real-time client performance monitoring.",
    technologies: ["React", "Vite", "JavaScript", "Dashboard UI", "Analytics", "Workflow Automation"],
    image: "🏋️",
    githubUrl: "https://github.com/ranjitham2927/Gym-Management-System",
    demoUrl: "https://gympulse-live.vercel.app/",
  },
  {
    title: "SignaBridge – Intelligent Sign Language Communication System",
    description: "An intelligent sign language communication system designed to help elderly individuals and people with disabilities express emotions and communicate effectively. The system translates hand gestures into meaningful outputs, enabling inclusive and seamless interaction.",
    technologies: ["Python", "Machine Learning", "Computer Vision", "React", "Gesture Recognition"],
    image: "🚨",
    githubUrl: "https://github.com/ranjitham2927/silent-aid-sign-language",
    demoUrl: "https://69de1a72ba99c562d1f938a2--keen-marigold-900ef6.netlify.app/",
  },
  {
    title: "Data Analytics Projects",
    description: "A curated collection of data analytics projects completed during internship and hands-on training, focused on data cleaning, transformation, visualization, reporting, and extracting actionable insights from datasets.",
    technologies: ["Python", "Pandas", "NumPy", "SQL", "Excel", "Power BI", "Data Visualization", "EDA"],
    image: "📈",
    githubUrl: "https://github.com/ranjitham2927/OIBSIP",
  },
  {
    title: "Front-End Development Projects",
    description: "A collection of responsive and modern front-end development projects completed during hands-on practice and internship tasks, including landing page design and a complete e-commerce website interface. Focused on clean UI, responsiveness, smooth user experience, and interactive design components.",
    technologies: ["HTML", "CSS", "JavaScript", "React", "Responsive Design", "UI Components"],
    image: "💻",
    githubUrl: "https://github.com/ranjitham2927/Front-End-development",
  },
];

const ProjectsSection = () => {
  const ref = useFadeIn();

  return (
    <section id="projects" className="section-padding section-deeper particle-bg relative overflow-hidden">
      <div className="glow-orb w-80 h-80 bottom-10 left-0 bg-primary" />
      <div className="glow-orb w-48 h-48 top-20 right-20 bg-accent" style={{ animationDelay: '1.5s' }} />

      <div className="container mx-auto relative z-10" ref={ref}>
        <h2 className="font-display text-3xl md:text-4xl font-bold text-center mb-4 text-foreground">
          My <span className="gradient-purple-text">Projects</span>
        </h2>
        <div className="w-16 h-1 gradient-purple-bg rounded-full mx-auto mb-12" />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <div key={i} className="card-portfolio group shimmer-border" style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="h-40 rounded-xl bg-secondary/50 flex items-center justify-center text-5xl mb-5 group-hover:scale-[1.05] transition-transform duration-500">
                {project.image}
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground mb-2">{project.title}</h3>
              <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{project.description}</p>
              <div className="flex flex-wrap gap-2 mb-5">
                {project.technologies.map((tech) => (
                  <span key={tech} className="text-xs px-2.5 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 font-medium">
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex gap-3">
                <a
                  href={project.githubUrl ?? '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gradient text-sm px-4 py-2 flex items-center gap-1.5"
                >
                  <Github size={14} /> GitHub
                </a>
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 text-sm font-semibold text-primary border-2 border-primary rounded-xl hover:bg-primary hover:text-primary-foreground transition-all duration-300 flex items-center gap-1.5"
                  >
                    <ExternalLink size={14} /> Live Demo
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
