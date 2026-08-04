import { useState } from "react";
import { ChevronLeft, ChevronRight, Linkedin } from "lucide-react";
import { useFadeIn } from "@/hooks/useFadeIn";

interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  review: string;
  initials: string;
  accent: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Lin Eby Chandra",
    role: "Assistant Professor, Jaya Engineering Col...",
    company: "",
    initials: "LC",
    accent: "linear-gradient(135deg, #60a5fa 0%, #a78bfa 100%)",
    review:
      "I highly recommend Ranjitham for their strong work ethic, technical aptitude, and professional attitude. They are a quick learner, adapt well to new challenges, and have the potential to excel in any professional environment.",
  },
  {
    id: 2,
    name: "Soundar Rajan",
    role: "Team Leader",
    company: "Techies Magnifier Technologies.",
    initials: "Y",
    accent: "linear-gradient(135deg, #15eb35 0%, #3b82f6 100%)",
    review:
      "I had the pleasure of working with Ranjitham and was impressed by their dedication, professionalism, and willingness to learn. They consistently delivered quality work, collaborated effectively with the team, and would be a valuable addition to any organization.",
  },
  {
    id: 3,
    name: "Arulmozhi",
    role: "Development Manager.",
    company: "SBI Life Insurance",
    initials: "V",
    accent: "linear-gradient(135deg, #f59e0b 0%, #ef4444 100%)",
    review:
      "I had the pleasure of working with Ranjitham A as a Backend Developer. She demonstrated strong technical skills, quickly adapted to new technologies, and consistently delivered quality solutions. Her problem-solving ability, teamwork, and dedication make her a valuable asset to any organization. I highly recommend her for any backend development role.",
  },
  {
    id: 4,
    name: "Akash ",
    role: "Data Science Trainee",
    company: "Techies Magnifier Technologies.",
    initials: "J",
    accent: "linear-gradient(135deg, #cb0be9 0%, #14b8a6 100%)",
    review:
      "I had the pleasure of working with Ranjitham . They are professional, quick to learn, and consistently deliver quality work. Their dedication, problem-solving skills, and positive attitude make them a valuable team member. I highly recommend them and wish them continued success.",
  },
];

const TestimonialsSection = () => {
  const ref = useFadeIn();
  const [currentIndex, setCurrentIndex] = useState(0);

  const activeTestimonial = testimonials[currentIndex];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handleSelect = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <section id="testimonials" className="section-padding relative overflow-hidden section-deeper">
      <div className="glow-orb w-[28rem] h-[28rem] top-16 left-1/2 -translate-x-1/2 bg-primary/20" />
      <div className="container mx-auto relative z-10 max-w-full overflow-hidden" ref={ref}>
        <h2 className="font-display text-3xl sm:text-4xl md:text-6xl font-black leading-tight text-left text-white mb-8 break-words">
          What people say about working with me
        </h2>

        <div className="mt-8 md:mt-10 w-full max-w-full rounded-2xl md:rounded-[2rem] border border-white/10 bg-[hsl(262_50%_14%)] shadow-[0_0_45px_rgba(124,58,237,0.18)] p-0 overflow-hidden">
          <div className="relative px-4 pt-4 sm:px-5 sm:pt-5 md:px-8 md:pt-8">
            <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
              <div className="h-full w-24 bg-gradient-to-r from-[#a78bfa] via-[#8b5cf6] to-[#7c3aed]" />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1.65fr_0.9fr] gap-5 md:gap-6 p-4 sm:p-5 md:p-8">
            <div className="w-full max-w-full rounded-2xl md:rounded-[1.5rem] border border-white/10 bg-[hsl(262_40%_12%)] p-4 sm:p-5 md:p-6 lg:p-7 min-h-[280px] sm:min-h-[310px] flex flex-col justify-between overflow-hidden">
              <div className="flex items-center gap-3 mb-6 sm:mb-8 text-white/90">
                <div className="flex h-8 w-8 items-center justify-center rounded-md bg-[hsl(270_95%_65%_/_0.15)] text-[#c4b5fd] ring-1 ring-[#8b5cf6]/40 flex-shrink-0">
                  <Linkedin size={16} />
                </div>
                <span className="text-sm font-medium tracking-wide">Verified Recommendation</span>
              </div>

              <div className="flex-1 flex flex-col justify-center">
                <p className="text-base sm:text-lg md:text-[1.9rem] md:leading-[1.35] font-medium text-white/90 italic break-words">
                  "{activeTestimonial.review}"
                </p>
              </div>

              <div className="mt-6 sm:mt-8 flex items-center justify-between gap-4 flex-wrap">
                <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                  <div
                    className="flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full text-base sm:text-lg font-semibold text-white shadow-lg flex-shrink-0"
                    style={{ background: activeTestimonial.accent }}
                  >
                    {activeTestimonial.initials}
                  </div>

                  <div className="min-w-0">
                    <p className="text-lg sm:text-xl md:text-2xl font-semibold text-white truncate">{activeTestimonial.name}</p>
                    <p className="text-sm sm:text-base text-white/70 truncate">{activeTestimonial.role}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 flex-shrink-0">
                  <button
                    onClick={handlePrev}
                    aria-label="Previous testimonial"
                    className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/90 transition hover:bg-white/10 flex-shrink-0"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    onClick={handleNext}
                    aria-label="Next testimonial"
                    className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/90 transition hover:bg-white/10 flex-shrink-0"
                  >
                    <ChevronRight size={20} />
                  </button>
                </div>
              </div>
            </div>

            <div className="w-full max-w-full rounded-2xl md:rounded-[1.5rem] border border-white/10 bg-white/[0.02] p-3 md:p-4 overflow-hidden">
              <div className="mb-4 text-center text-[0.7rem] font-semibold tracking-[0.32em] text-white/40 uppercase">
                Reviewers
              </div>

              <div className="space-y-3">
                {testimonials.map((testimonial, index) => {
                  const isActive = index === currentIndex;

                  return (
                    <button
                      key={testimonial.id}
                      onClick={() => handleSelect(index)}
                      className={`flex w-full max-w-full items-center gap-3 rounded-2xl border px-3 py-3 text-left transition-all duration-300 ${
                        isActive
                          ? "border-[hsl(270_95%_65%)] bg-[hsl(270_45%_18%)] shadow-[0_0_18px_rgba(168,85,247,0.16)]"
                          : "border-white/5 bg-[hsl(262_35%_12%)] hover:border-white/15 hover:bg-[hsl(262_35%_15%)]"
                      }`}
                    >
                      <div
                        className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full text-sm font-semibold text-white flex-shrink-0"
                        style={{ background: testimonial.accent }}
                      >
                        {testimonial.initials}
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="text-base sm:text-lg font-semibold text-white truncate">{testimonial.name}</div>
                        <div className="text-sm text-white/60 truncate">{testimonial.role}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;