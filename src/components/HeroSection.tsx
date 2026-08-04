import { Download, ChevronDown } from "lucide-react";
import { useState, useEffect } from "react";
import profileBackground from "../assets/profile/profile-background.jpg";
import profileImg from "../assets/profile-transparent.png";

const roles = [
  "AI / ML Developer",
  "Data Analyst",
  "Cyber security",
  "Full Stack Developer",
];

const HeroSection = () => {
  const [currentRole, setCurrentRole] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const role = roles[currentRole];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting) {
      if (displayText.length < role.length) {
        timeout = setTimeout(() => setDisplayText(role.slice(0, displayText.length + 1)), 80);
      } else {
        timeout = setTimeout(() => setIsDeleting(true), 2000);
      }
    } else {
      if (displayText.length > 0) {
        timeout = setTimeout(() => setDisplayText(displayText.slice(0, -1)), 40);
      } else {
        setIsDeleting(false);
        setCurrentRole((prev) => (prev + 1) % roles.length);
      }
    }

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, currentRole]);

  return (
    <section id="home" className="min-h-screen flex items-center section-padding pt-20 md:pt-28 relative overflow-hidden gradient-hero-bg">
      {/* Background glow orbs */}
      <div className="glow-orb w-96 h-96 top-10 right-0 bg-primary" />
      <div className="glow-orb w-72 h-72 bottom-20 left-10 bg-accent" style={{ animationDelay: '2s' }} />
      <div className="glow-orb w-48 h-48 top-1/2 left-1/3 bg-primary" style={{ animationDelay: '1s' }} />

      <div className="container mx-auto relative z-10">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center">
          
          {/* LEFT SIDE — Animated Circle Frame */}
          <div className="flex justify-center md:justify-start order-2 md:order-1">
            <div className="hero-circle-container">
              {/* Rotating gradient border ring */}
              <div className="hero-circle-ring" />
              
              {/* Main circle with glow */}
              <div className="hero-circle">
                <img src={profileBackground} alt="" className="hero-profile-background" />
                <img src={profileImg} alt="Profile" className="hero-profile-image" />
              </div>

              {/* Outer glow effect */}
              <div className="hero-circle-glow" />
            </div>
          </div>

          {/* RIGHT SIDE — Content */}
          <div className="order-1 md:order-2 text-center md:text-left md:pl-10 lg:pl-14">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary mb-3 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              Welcome to my portfolio
            </p>
            
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 leading-tight animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
              Hi, I'm <span className="gradient-purple-text">Ranjitham A</span>
            </h1>
            
            <p className="text-muted-foreground text-lg mb-6 max-w-lg leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
              A results-driven tech enthusiast with expertise in AI/ML, Data Analytics, Cybersecurity, and Full Stack Development. Experienced in building scalable, secure, and data-driven solutions through real-world project exposure. Passionate about developing innovative applications that deliver performance, intelligence, and business value.
            </p>

            {/* Typewriter roles */}
            <div className="mb-8 max-w-sm mx-auto md:mx-0 animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
              <div className="flex items-center md:justify-start justify-center">
                <div className="min-w-[22ch] text-left">
                  <span className="font-display font-semibold text-3xl md:text-4xl gradient-purple-text">
                    {displayText}
                  </span>
                </div>
                <span className="typing-cursor ml-0.5 inline-block w-0.5 h-8 bg-primary" />
              </div>
            </div>

            <div className="animate-fade-in-up" style={{ animationDelay: '1s' }}>
              <a href="#resume" className="btn-gradient inline-flex items-center gap-2">
                <Download size={18} />
                Download Resume
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-primary">
        <ChevronDown size={28} />
      </div>
    </section>
  );
};

export default HeroSection;
