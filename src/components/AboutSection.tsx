import { useFadeIn } from "@/hooks/useFadeIn";

const AboutSection = () => {
  const ref = useFadeIn();

  return (
    <section id="about" className="section-padding section-dark particle-bg relative overflow-hidden">
      <div className="glow-orb w-64 h-64 top-0 right-20 bg-accent" />

      <div className="container mx-auto relative z-10" ref={ref}>
        <h2 className="font-display text-3xl md:text-4xl font-bold text-center mb-4 text-foreground">
          About <span className="gradient-purple-text">Me</span>
        </h2>
        <div className="w-16 h-1 gradient-purple-bg rounded-full mx-auto mb-12" />

        <div>
          <div className="card-portfolio shimmer-border">
            <p className="text-muted-foreground leading-relaxed text-lg mb-8">
              A versatile and results-driven technology enthusiast with practical experience in Artificial Intelligence & Machine Learning, Data Analytics, Cybersecurity, and Full Stack Development. Proficient in designing and developing scalable, high-performance applications, extracting actionable insights from data, and implementing secure, efficient digital solutions. Skilled in building end-to-end web applications, developing intelligent data-driven systems, and applying analytical thinking to solve complex technical challenges. Through hands-on internship exposure to real-world projects, I have strengthened my technical expertise, innovative mindset, and problem-solving capabilities. Passionate about creating impactful, future-ready solutions that seamlessly combine functionality, intelligence, security, and performance while aligning with modern industry standards.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
