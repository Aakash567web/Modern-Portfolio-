import { Briefcase } from "lucide-react";
import { useFadeIn } from "@/hooks/useFadeIn";

interface TimelineItem {
  id: number;
  title: string;
  company: string;
  duration: string;
  description: string;
}

const experiences: TimelineItem[] = [
  {
    id: 1,
    title: "Data Science Trainee",
    company: "Techies Magnifier Technologies",
    duration: "November 2025 - February 2026",
    description: "Description placeholder for your experience and responsibilities.",
  },
  {
    id: 2,
    title: "Cybersecurity Intern",
    company: "PlaceMantra",
    duration: "July 2025 - September 2025",
    description: "Description placeholder for your experience and responsibilities.",
  },
  {
    id: 3,
    title: "Web Development Intern",
    company: "System Tron",
    duration: "June 2025 - July 2025",
    description: "Description placeholder for your experience and responsibilities.",
  },
  {
    id: 4,
    title: "UI/UX Intern",
    company: "CodSoft",
    duration: "June 2025 - July 2025",
    description: "Description placeholder for your experience and responsibilities.",
  },
];

const ExperienceSection = () => {
  const ref = useFadeIn();

  return (
    <section id="experience" className="section-padding section-dark particle-bg relative overflow-hidden">
      <div className="glow-orb w-72 h-72 -top-20 -right-20 bg-accent" style={{ animationDelay: '0.3s' }} />

      <div className="container mx-auto relative z-10" ref={ref}>
        <h2 className="font-display text-4xl md:text-6xl lg:text-[5rem] font-black leading-[0.9] tracking-[-0.06em] text-left text-white mb-2 flex items-center gap-3">
          <Briefcase className="inline-block text-primary" size={36} />
          <span>Experience</span>
        </h2>
        <p className="text-left text-muted-foreground mb-12 max-w-2xl">
          My professional journey and internships that helped me gain practical industry experience.
        </p>

        {/* Timeline Container */}
        <div className="max-w-3xl mx-auto relative">
          {/* Timeline Line - left-aligned on mobile, centered on desktop */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1 -translate-x-1/2 bg-gradient-to-b from-primary via-primary/50 to-transparent rounded-full" />

          {/* Timeline Items */}
          <div className="space-y-10 md:space-y-12 relative">
            {experiences.map((exp, index) => (
              <div key={exp.id} className="relative">
                {/* Timeline Dot - left-aligned on mobile, centered on desktop */}
                <div
                  className="absolute left-4 md:left-1/2 top-2 w-5 h-5 -translate-x-1/2 rounded-full bg-primary border-4 border-background shadow-lg z-10"
                  style={{ boxShadow: '0 0 20px hsl(270 95% 65% / 0.6)' }}
                />

                {/* Card - stacked on mobile, alternating left/right on desktop */}
                <div className={`flex justify-start ${index % 2 === 0 ? 'md:justify-start' : 'md:justify-end'}`}>
                  <div
                    className={`w-full pl-12 md:pl-0 md:w-1/2 ${
                      index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'
                    }`}
                  >
                    <div className="experience-card group">
                      <div
                        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        style={{
                          background: 'radial-gradient(circle at 30% 30%, hsl(270 95% 65% / 0.1), transparent)',
                          pointerEvents: 'none',
                        }}
                      />

                      <div className="relative">
                        <div className="flex items-start gap-3 mb-3">
                          <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0 border border-primary/40">
                            <Briefcase size={16} className="text-primary" />
                          </div>
                          <div>
                            <h3 className="font-display text-lg font-semibold text-foreground">{exp.title}</h3>
                            <p className="text-sm text-primary">{exp.company}</p>
                          </div>
                        </div>

                        <p className="text-xs text-muted-foreground mb-3 font-medium">{exp.duration}</p>
                        <p className="text-sm text-muted-foreground leading-relaxed">{exp.description}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .experience-card {
          @apply rounded-2xl border p-6 transition-all duration-500;
          border-color: hsl(var(--border));
          background: hsl(var(--purple-surface) / 0.7);
          backdrop-filter: blur(10px);
          box-shadow: 0 4px 24px -4px hsl(270 95% 65% / 0.12);
        }

        .experience-card:hover {
          box-shadow: 0 12px 40px -8px hsl(270 95% 65% / 0.3);
          transform: translateY(-4px) scale(1.02);
          border-color: hsl(var(--primary) / 0.5);
        }
      `}</style>
    </section>
  );
};

export default ExperienceSection;