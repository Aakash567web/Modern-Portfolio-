import { FileText, Download, Eye } from "lucide-react";
import { useFadeIn } from "@/hooks/useFadeIn";

const ResumeSection = () => {
  const ref = useFadeIn();
  const resumeFile = "/resume/Ranjitham_Resume.pdf";

  return (
    <section id="resume" className="section-padding section-deeper particle-bg relative overflow-hidden">
      <div className="glow-orb w-64 h-64 bottom-0 right-10 bg-accent" style={{ animationDelay: '1s' }} />

      <div className="container mx-auto relative z-10" ref={ref}>
        <h2 className="font-display text-3xl md:text-4xl font-bold text-center mb-4 text-foreground">
          My <span className="gradient-purple-text">Resume</span>
        </h2>
        <div className="w-16 h-1 gradient-purple-bg rounded-full mx-auto mb-12" />

        <div className="max-w-2xl mx-auto">
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={resumeFile}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-2xl bg-purple-700 text-white font-semibold inline-flex items-center justify-center gap-2"
            >
              <Eye size={18} /> View Resume
            </a>
            <a
              href={resumeFile}
              download="Ranjitham_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-2xl border border-purple-700 text-purple-700 font-semibold inline-flex items-center justify-center gap-2"
            >
              <Download size={18} /> Download Resume
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResumeSection;
