import { Award, ExternalLink, X, Download } from "lucide-react";
import { useState, useEffect } from "react";
import { useFadeIn } from "@/hooks/useFadeIn";
import aiMl from "@/assets/certificates/ai-ml.jpg";
import generativeAi from "@/assets/certificates/generative-ai.jpg";
import blockchain from "@/assets/certificates/blockchain.jpg";
import awsCloud from "@/assets/certificates/aws-cloud.jpg";
import springBootDeveloperInternship from "@/assets/certificates/spring-boot-developer-internship.png";
import android from "@/assets/certificates/android.jpg";
import cybersecurity from "@/assets/certificates/cybersecurity.jpg";
import frontendDevelopmentInternship from "@/assets/certificates/frontend-development-internship.png";
import dataAnalytics from "@/assets/certificates/data-analytics.jpg";
import codsoft from "@/assets/certificates/codsoft.jpg";
import systemtron from "@/assets/certificates/systemtron.jpg";
import hplife from "@/assets/certificates/hplife.jpg";
import ibmSkillsbuild from "@/assets/certificates/ibm-skillsbuild.jpg";
import codealpha from "@/assets/certificates/codealpha.jpg";
import naanMudhalvan from "@/assets/certificates/naan-mudhalvan.jpg";
import naanMudhalvanMicrosoft from "@/assets/certificates/naan-mudhalvan-microsoft.jpg";
import communicationSkills from "@/assets/certificates/communication-skills.jpg";
import resumeWriting from "@/assets/certificates/resume-writing.jpg";
import interviewSkills from "@/assets/certificates/interview-skills.jpg";
import tcsIonCommunicationSkills from "@/assets/certificates/tcs-ion-communication-skills.jpg";

interface Certificate {
  id: number;
  title: string;
  issuer: string;
  duration: string;
  company?: string;
  date?: string; // kept for backward compatibility
  image: string;
}

const certificates: Certificate[] = [
  {
    id: 1,
    title: "Artificial Intelligence and Machine Learning",
    issuer: "Techies Magnifier Technologies",
    duration: "Nov 2025 - Mar 2026",
    date: "Nov 2025 - Mar 2026",
    image: aiMl,
  },
  {
    id: 2,
    title: "Generative AI Powered Tata",
    issuer: "Tata through Forage",
    duration: "February 26, 2026",
    date: "February 26, 2026",
    image: generativeAi,
  },
  {
    id: 3,
    title: "Blockchain Technology Intern",
    issuer: "Codec Technologies Private Limited",
    duration: "January 19, 2026 - March 19, 2026",
    date: "January 19, 2026 - March 19, 2026",
    image: blockchain,
  },
  {
    id: 4,
    title: "AWS Cloud Intern",
    issuer: "AWS Cloud Intern",
    duration: "January 13, 2026",
    date: "January 13, 2026",
    image: awsCloud,
  },
  {
    id: 5,
    title: "Spring Rest Developer Intern",
    issuer: "Infosys Spring Board",
    duration: "September 25, 2025",
    date: " September 25, 2025",
    image: springBootDeveloperInternship,
  },
  {
    id: 6,
    title: "Android Developer Intern",
    issuer: "Prodigy Infotech",
    duration: "July 1, 2025 - July 31, 2025",
    date: "July 1, 2025 - July 31, 2025",
    image: android,
  },
  {
    id: 7,
    title: "Cybersecurity Internship",
    issuer: "PlaceMantra",
    duration: "July 1, 2025 - September 1, 2025",
    date: "July 1, 2025 - September 1, 2025",
    image: cybersecurity,
  },
  {
    id: 8,
    title: "Frontend Development Internship",
    issuer: "Navodita infotech",
    duration: "September 1, 2025 - September 30, 2025",
    date: "September 1, 2025 - September 30, 2025",
    image: frontendDevelopmentInternship,
  },
  {
    id: 9,
    title: "Data Analytics Intern",
    issuer: "Oasis Infobyte",
    duration: "July 5, 2025 - August 15, 2025",
    date: "July 5, 2025 - August 15, 2025",
    image: dataAnalytics,
  },
  {
    id: 10,
    title: "UI/UX Intern",
    issuer: "CodSoft",
    duration: "July 1, 2025 - July 31, 2025",
    date: "July 1, 2025 - July 31, 2025",
    image: codsoft,
  },
  {
    id: 11,
    title: "Web Development Intern",
    issuer: "Systemtron",
    duration: "June 30,2025 - 27 july 2025",
    date: "June 30,2025 - 27 july 2025",
    image: systemtron,
  },
  {
    id: 12,
    title: "Data Science & Analytics Intern",
    issuer: "HPLife",
    duration: "July 16, 2025 - August 15, 2025",
    date: "July 16, 2025 - August 15, 2025",
    image: hplife,
  },
  {
    id: 13,
    title: "IBM SkillsBuild Internship",
    issuer: "IBM SkillsBuild",
    duration: "November 29, 2025",
    date: "November 29, 2025",
    image: ibmSkillsbuild,
  },
  {
    id: 14,
    title: "CodeAlpha Internship",
    issuer: "CodeAlpha",
    duration: "July 20, 2025 - August 20, 2025",
    date: "",
    image: codealpha,
  },
  {
    id: 15,
    title: "Naan Mudhalvan Programme",
    issuer: "Naan Mudhalvan",
    duration:  "December 24 , 2025 - 07 January, 2026",
    date: "",
    image: naanMudhalvan,
  },
  {
    id: 16,
    title: "Microsoft Office Essentials",
    issuer: "Naan Mudhalvan / Microsoft",
    duration: "May 30,2025",
    date: "",
    image: naanMudhalvanMicrosoft,
  },
  {
    id: 17,
    title: "Communication Skills",
    issuer: "LinkedIn",
    duration: "July 2026",
    image: communicationSkills,
  },
  {
    id: 18,
    title: "Resume Writing Skills",
    issuer: "LinkedIn",
    duration: "July 2026",
    image: resumeWriting,
  },
  {
    id: 19,
    title: "Interview Skills",
    issuer: "LinkedIn",
    duration: "July 2026",
    image: interviewSkills,
  },
  {
    id: 20,
    title: "TCS iON Communication Skills",
    issuer: "TCS iON",
    duration: "July 2026",
    image: tcsIonCommunicationSkills,
  },
];

const CertificatesSection = () => {
  const ref = useFadeIn();
  const [selectedCertificate, setSelectedCertificate] = useState<Certificate | null>(null);

  useEffect(() => {
    if (!selectedCertificate) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedCertificate(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedCertificate]);

  const handleOpenCertificate = (cert: Certificate) => {
    setSelectedCertificate(cert);
  };

  const downloadCertificate = (certificate: Certificate) => {
    const link = document.createElement("a");
    link.href = certificate.image;
    link.download = `${(certificate.title || "certificate").replace(/[^a-z0-9\-_\. ]/gi, "_")}.jpg`;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  return (
    <>
      <section id="certificates" className="section-padding section-dark particle-bg relative overflow-hidden">
        <div className="glow-orb w-72 h-72 top-10 left-10 bg-primary" style={{ animationDelay: '0.5s' }} />

        <div className="container mx-auto relative z-10" ref={ref}>
          <h2 className="font-display text-4xl md:text-6xl lg:text-[5rem] font-black leading-[0.9] tracking-[-0.06em] text-left text-white mb-4 flex items-center gap-3">
            <Award className="inline-block text-primary" size={36} />
            <span>Certificates</span>
          </h2>
          <div className="w-16 h-1 gradient-purple-bg rounded-full mb-12" />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certificates.map((cert, i) => (
              <div key={i} className="cert-card-minimal" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="w-full overflow-hidden mb-4 rounded-[18px]">
                  <img
                    src={cert.image}
                    alt={`${cert.title} preview`}
                    className="w-full h-56 sm:h-44 md:h-56 lg:h-56 object-cover block rounded-[18px]"
                    loading="lazy"
                  />
                </div>
                <h3 className="cert-title">{cert.title}</h3>
                <div className="cert-divider"></div>
                <p className="cert-issuer">{cert.issuer}</p>
                <div className="cert-divider"></div>
                {cert.company && (
                  <>
                    <p className="cert-issuer" style={{ fontSize: '0.9rem', opacity: 0.9 }}>{cert.company}</p>
                    <div className="cert-divider"></div>
                  </>
                )}
                <p className="cert-date">{cert.duration || cert.date}</p>
                <div className="cert-divider"></div>
                <div className="cert-button-group">
                  <button 
                    onClick={() => handleOpenCertificate(cert)}
                    className="cert-view-btn"
                  >
                    <ExternalLink size={14} /> View
                  </button>
                  <button
                    type="button"
                    onClick={() => downloadCertificate(cert)}
                    className="cert-download-btn inline-flex items-center justify-center"
                  >
                    <Download size={14} /> Download
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certificate Modal */}
      {selectedCertificate && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center"
          style={{ backgroundColor: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(6px)' }}
          onClick={() => setSelectedCertificate(null)}
        >
          <style>{`
            @keyframes certFadeIn { from { opacity: 0; transform: translateY(6px);} to { opacity: 1; transform: translateY(0);} }
            .cert-fade { animation: certFadeIn 200ms ease; }
            .cert-modal-close-btn { position: absolute; right: 12px; top: 12px; }
            .cert-modal-container {
              display: flex;
              flex-direction: column;
              overflow: hidden;
              background: rgba(0, 0, 0, 0.3);
              backdrop-filter: blur(10px);
              border-radius: 12px;
              border: 1px solid rgba(255, 255, 255, 0.1);
            }
            .cert-modal-image-wrapper {
              flex: 1;
              display: flex;
              align-items: center;
              justify-content: center;
              overflow: hidden;
              background: rgba(0, 0, 0, 0.2);
            }
            .cert-modal-image-wrapper img {
              max-width: 100%;
              max-height: 80vh;
              object-fit: contain;
              object-position: center;
              display: block;
              height: auto;
              width: auto;
            }
            .cert-modal-buttons {
              display: flex;
              align-items: center;
              justify-content: flex-end;
              gap: 0.75rem;
              padding: 1rem;
              background: rgba(0, 0, 0, 0.4);
              border-top: 1px solid rgba(255, 255, 255, 0.1);
              flex-shrink: 0;
            }
            @media (min-width: 1024px) {
              .cert-modal-container {
                width: min(1000px, 92vw);
                height: min(720px, 90vh);
              }
            }
            @media (min-width: 768px) and (max-width: 1023px) {
              .cert-modal-container {
                width: 90vw;
                height: 82vh;
              }
            }
            @media (max-width: 767px) {
              .cert-modal-container {
                width: 95vw;
                height: auto;
                max-height: 90vh;
              }
              .cert-modal-image-wrapper {
                min-height: 60vh;
              }
            }
          `}</style>

          <div
            className="cert-fade cert-modal-container"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="cert-modal-image-wrapper">
              <button
                onClick={() => setSelectedCertificate(null)}
                aria-label="Close"
                className="cert-modal-close-btn"
                style={{ background: 'rgba(255,255,255,0.04)', borderRadius: 8, padding: 8, border: 'none', cursor: 'pointer', zIndex: 10 }}
              >
                <X size={24} className="text-foreground" />
              </button>

              <img
                src={selectedCertificate.image}
                alt={selectedCertificate.title}
                style={{ maxWidth: '100%', maxHeight: '80vh', height: 'auto', width: 'auto' }}
              />
            </div>

            <div className="cert-modal-buttons">
              <button
                onClick={() => setSelectedCertificate(null)}
                className="cert-modal-action-btn cert-modal-action-close"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => downloadCertificate(selectedCertificate)}
                className="cert-modal-action-btn cert-modal-action-download inline-flex items-center justify-center"
              >
                <Download size={16} /> Download
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default CertificatesSection;
