import { useFadeIn } from "@/hooks/useFadeIn";

interface Skill {
  name: string;
  logo: string;
}

const skills: Skill[] = [
  { name: "Python", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
  { name: "SQL", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
  { name: "Data Analysis", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg" },
  { name: "AI/ML", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg" },
  { name: "Web Development", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
  { name: "Cybersecurity", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg" },
  { name: "Cloud", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg" },
  { name: "DevOps", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" },
  { name: "JavaScript", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
  { name: "React", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
];

const SkillsSection = () => {
  const ref = useFadeIn();

  return (
    <section id="skills" className="section-padding section-dark particle-bg relative overflow-hidden">
      <div className="glow-orb w-64 h-64 top-0 right-20 bg-accent" />

      <div className="container mx-auto relative z-10" ref={ref}>
        <h2 className="font-display text-3xl md:text-4xl font-bold text-center mb-4 text-foreground">
          Skills <span className="gradient-purple-text">& Technologies</span>
        </h2>
        <div className="w-16 h-1 gradient-purple-bg rounded-full mx-auto mb-12" />

        <div>
          <div className="card-portfolio shimmer-border skills-box">
            <div className="flex flex-nowrap gap-4 justify-center overflow-x-auto py-4 px-2">
              {skills.map((skill, i) => (
                <div
                  key={skill.name}
                  className="skill-badge"
                  style={{ animationDelay: `${i * 0.1}s` }}
                  title={skill.name}
                >
                  <img src={skill.logo} alt={skill.name} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
