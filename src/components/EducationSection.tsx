import { motion, useInView } from "framer-motion";
import { Award, GraduationCap, School, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const educationTimeline = [
  {
    type: "Bachelor of Engineering",
    title: "Computer Science Engineering",
    institution: "Jaya Engineering College, Chennai",
    value: "CGPA",
    detail: "8.9",
    year: "2026",
    accent: "primary",
  },
  {
    type: "Higher Secondary",
    title: "12th Standard",
    institution: "ST.ANNES matriculation higher seconadry School, Chennai",
    value: "Percentage",
    detail: "94%",
    year: "2022",
    accent: "violet",
  },
  {
    type: "SSLC",
    title: "10th Standard",
    institution: "ST.ANNES matriculation higher seconadry School, Chennai",
    value: "Percentage",
    detail: "96%",
    year: "2020",
    accent: "blue",
  },
];

const EducationSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.35 });
  const [activeIndex, setActiveIndex] = useState(-1);

  useEffect(() => {
    if (!isInView) return;

    const timers = [
      setTimeout(() => setActiveIndex(0), 220),
      setTimeout(() => setActiveIndex(1), 860),
      setTimeout(() => setActiveIndex(2), 1480),
    ];

    return () => timers.forEach((timer) => clearTimeout(timer));
  }, [isInView]);

  const energyProgress = activeIndex === -1 ? 0 : activeIndex === 0 ? 0.34 : activeIndex === 1 ? 0.7 : 1;

  return (
    <section id="education" ref={sectionRef} className="section-padding relative overflow-hidden" style={{ background: "transparent" }}>
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-10 top-16 h-40 w-40 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute right-10 top-1/3 h-52 w-52 rounded-full bg-violet-500/10 blur-3xl" />
        <div className="absolute bottom-10 left-1/3 h-48 w-48 rounded-full bg-cyan-400/10 blur-3xl" />
      </div>

      <div className="container relative z-10 mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mb-12"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-primary/90">
            <Sparkles size={14} className="text-primary" />
            Education Journey
          </div>

          <h2 className="mt-6 flex items-center gap-3 text-4xl font-black tracking-[-0.05em] text-white md:text-5xl lg:text-[4.2rem]">
            <GraduationCap className="text-primary" size={34} />
            <span>Education</span>
          </h2>

          <p className="mt-4 max-w-2xl text-base text-muted-foreground md:text-lg">
            A focused academic path shaped by engineering fundamentals, strong schools, and a continuous drive to build intelligent, human-centered technology.
          </p>
        </motion.div>

        <div className="relative mx-auto max-w-4xl">
          <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-primary/70 via-violet-400/50 to-transparent md:left-1/2 md:-translate-x-1/2" />
          <motion.div
            className="absolute left-4 top-0 w-px bg-gradient-to-b from-cyan-300 via-violet-400 to-fuchsia-500 shadow-[0_0_24px_rgba(168,85,247,0.85)] md:left-1/2 md:-translate-x-1/2"
            style={{ height: "100%", transformOrigin: "top" }}
            initial={{ scaleY: 0, opacity: 0 }}
            animate={{
              scaleY: isInView ? energyProgress : 0,
              opacity: isInView ? 1 : 0,
              boxShadow: isInView ? "0 0 22px rgba(168, 85, 247, 0.9), 0 0 38px rgba(59, 130, 246, 0.45)" : "0 0 0 rgba(168, 85, 247, 0)",
            }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
          />

          <div className="space-y-8 md:space-y-12">
            {educationTimeline.map((item, index) => {
              const isActive = activeIndex >= index;

              return (
                <motion.div
                  key={item.year + item.type}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30, y: 24 }}
                  animate={
                    isInView
                      ? { opacity: isActive ? 1 : 0.28, x: isActive ? 0 : index % 2 === 0 ? -18 : 18, y: isActive ? 0 : 12 }
                      : { opacity: 0, x: index % 2 === 0 ? -30 : 30, y: 24 }
                  }
                  transition={{ duration: 0.7, ease: "easeOut", delay: isInView ? index * 0.18 : 0 }}
                  className="relative pl-10 md:pl-0"
                >
                  <motion.div
                    className="absolute left-0 top-8 h-4 w-4 rounded-full border-4 border-slate-950 bg-primary shadow-[0_0_24px_rgba(168,85,247,0.9)] md:left-1/2 md:-translate-x-1/2"
                    animate={
                      isInView && isActive
                        ? {
                            scale: [1, 1.22, 1],
                            boxShadow: [
                              "0 0 18px rgba(168,85,247,0.75)",
                              "0 0 32px rgba(168,85,247,1), 0 0 18px rgba(96,165,250,0.9)",
                              "0 0 20px rgba(168,85,247,0.82)",
                            ],
                          }
                        : { scale: 1, boxShadow: "0 0 12px rgba(168,85,247,0.4)" }
                    }
                    transition={{ duration: 0.7, ease: "easeOut", delay: isInView ? index * 0.18 : 0 }}
                  >
                    <motion.span
                      className="absolute inset-[-10px] rounded-full border border-violet-300/60"
                      animate={
                        isInView && isActive
                          ? { scale: [0.5, 1.4, 1.8], opacity: [0.9, 0.5, 0] }
                          : { scale: 0.5, opacity: 0 }
                      }
                      transition={{ duration: 0.9, ease: "easeOut" }}
                    />
                    {[0, 1, 2, 3].map((spark) => (
                      <motion.span
                        key={spark}
                        className="absolute h-1.5 w-1.5 rounded-full bg-cyan-200"
                        style={{
                          top: "50%",
                          left: "50%",
                          transform: "translate(-50%, -50%)",
                          boxShadow: "0 0 10px rgba(125, 211, 252, 0.9)",
                        }}
                        animate={
                          isInView && isActive
                            ? {
                                x: [0, (spark % 2 === 0 ? 1 : -1) * (6 + spark * 3), (spark % 2 === 0 ? 1 : -1) * (12 + spark * 4)],
                                y: [0, (spark < 2 ? -1 : 1) * (6 + spark * 3), (spark < 2 ? -1 : 1) * (14 + spark * 4)],
                                opacity: [0, 1, 0],
                                scale: [0.3, 1, 0.4],
                              }
                            : { x: 0, y: 0, opacity: 0, scale: 0.3 }
                        }
                        transition={{ duration: 0.7, ease: "easeOut", delay: spark * 0.08 }}
                      />
                    ))}
                  </motion.div>

                  <div className={`md:grid md:grid-cols-[1fr_80px_1fr] md:items-center ${index % 2 === 0 ? "" : "md:[&>*:first-child]:order-3 md:[&>*:nth-child(2)]:order-2 md:[&>*:last-child]:order-1"}`}>
                    <div className={`hidden md:block ${index % 2 === 0 ? "col-start-1" : "col-start-3"}`} />

                    <div className={`${index % 2 === 0 ? "md:col-start-1 md:pr-8" : "md:col-start-3 md:pl-8"}`}>
                      <motion.div
                        className="edu-card group"
                        animate={
                          isInView && isActive
                            ? { opacity: 1, x: 0, y: 0 }
                            : { opacity: 0.25, x: index % 2 === 0 ? -12 : 12, y: 12 }
                        }
                        transition={{ duration: 0.6, ease: "easeOut", delay: isInView ? index * 0.18 + 0.12 : 0 }}
                      >
                        <div className="edu-particle particle-1" />
                        <div className="edu-particle particle-2" />
                        <div className="edu-particle particle-3" />

                        <div className="mb-4 flex items-center justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-primary/40 bg-primary/10 text-primary shadow-[0_0_20px_rgba(168,85,247,0.45)]">
                              {item.type === "Bachelor of Engineering" ? <GraduationCap size={20} /> : item.type === "Higher Secondary" ? <School size={20} /> : <Award size={20} />}
                            </div>
                            <div>
                              <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-primary/80">{item.type}</p>
                              <h3 className="mt-1 text-xl font-semibold text-white md:text-2xl">{item.title}</h3>
                            </div>
                          </div>

                          <div className="rounded-full border border-primary/25 bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary/90">
                            {item.year}
                          </div>
                        </div>

                        <div className="space-y-3 text-sm text-muted-foreground">
                          <div className="flex items-center justify-between gap-4 rounded-xl border border-white/5 bg-white/5 px-3 py-2 backdrop-blur-sm">
                            <span className="font-medium text-white/80">College / School</span>
                            <span className="text-right text-primary/90">{item.institution}</span>
                          </div>

                          <div className="flex items-center justify-between gap-4 rounded-xl border border-white/5 bg-white/5 px-3 py-2 backdrop-blur-sm">
                            <span className="font-medium text-white/80">{item.value}</span>
                            <span className="text-right font-semibold text-white">{item.detail}</span>
                          </div>
                        </div>
                      </motion.div>
                    </div>

                    <div className="hidden md:flex md:justify-center">
                      <motion.div
                        className="relative flex h-12 w-12 items-center justify-center rounded-full border border-primary/30 bg-slate-950/80 shadow-[0_0_26px_rgba(168,85,247,0.45)]"
                        animate={
                          isInView && isActive
                            ? {
                                scale: [1, 1.18, 1],
                                boxShadow: [
                                  "0 0 0 rgba(168,85,247,0)",
                                  "0 0 24px rgba(168,85,247,0.75), 0 0 18px rgba(96,165,250,0.7)",
                                  "0 0 18px rgba(168,85,247,0.52)",
                                ],
                              }
                            : { scale: 1, boxShadow: "0 0 0 rgba(168,85,247,0)" }
                        }
                        transition={{ duration: 0.8, ease: "easeOut", delay: isInView ? index * 0.18 : 0 }}
                      >
                        <motion.div
                          className="h-2.5 w-2.5 rounded-full bg-primary"
                          animate={
                            isInView && isActive
                              ? { opacity: [0.8, 1, 0.9], scale: [1, 1.2, 1] }
                              : { opacity: 0.7, scale: 1 }
                          }
                          transition={{ duration: 0.75, ease: "easeOut" }}
                        />
                      </motion.div>
                    </div>

                    <div className="hidden md:block" />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      <style>{`
        .edu-card {
          position: relative;
          overflow: hidden;
          border-radius: 1.5rem;
          border: 1px solid rgba(168, 85, 247, 0.32);
          background: rgba(17, 12, 30, 0.62);
          backdrop-filter: blur(18px);
          box-shadow: 0 12px 40px -16px rgba(168, 85, 247, 0.25);
          padding: 1.5rem;
          transition: transform 0.35s ease, border-color 0.35s ease, box-shadow 0.35s ease;
        }

        .edu-card::before {
          content: "";
          position: absolute;
          inset: 0;
          border-radius: inherit;
          background: linear-gradient(135deg, rgba(168, 85, 247, 0.14), transparent 40%, rgba(59, 130, 246, 0.12));
          opacity: 0;
          transition: opacity 0.35s ease;
        }

        .edu-card:hover {
          transform: translateY(-6px) scale(1.01);
          border-color: rgba(168, 85, 247, 0.7);
          box-shadow: 0 20px 48px -18px rgba(168, 85, 247, 0.34);
        }

        .edu-card:hover::before {
          opacity: 1;
        }

        .edu-card > * {
          position: relative;
          z-index: 1;
        }

        .edu-particle {
          position: absolute;
          width: 6px;
          height: 6px;
          border-radius: 9999px;
          background: rgba(196, 181, 253, 0.85);
          box-shadow: 0 0 12px rgba(196, 181, 253, 0.8);
          opacity: 0.8;
          animation: floatParticle 8s ease-in-out infinite;
        }

        .particle-1 {
          top: 18%;
          right: 12%;
          animation-delay: 0s;
        }

        .particle-2 {
          bottom: 18%;
          left: 12%;
          animation-delay: 1.5s;
        }

        .particle-3 {
          top: 54%;
          right: 18%;
          animation-delay: 3s;
        }

        @keyframes floatParticle {
          0%, 100% {
            transform: translateY(0px) scale(0.9);
            opacity: 0.4;
          }
          50% {
            transform: translateY(-10px) scale(1.2);
            opacity: 1;
          }
        }
      `}</style>
    </section>
  );
};

export default EducationSection;
