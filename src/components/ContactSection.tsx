import { Mail, Phone, MapPin, Linkedin, Github, Send } from "lucide-react";
import { useFadeIn } from "@/hooks/useFadeIn";
import { useState } from "react";

const contactInfo = [
  { icon: Phone, label: "+91 8939592902 " },
  { icon: Mail, label: "ranjitham2927@gmail.com" },
  { icon: Linkedin, label: "https://www.linkedin.com/in/ranjitham-a-673374295" },
  { icon: Github, label: "https://github.com/ranjitham2927" },
  { icon: MapPin, label: "chennai" },
];

const ContactSection = () => {
  const ref = useFadeIn();
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <section id="contact" className="section-padding section-dark particle-bg relative overflow-hidden">
      <div className="glow-orb w-72 h-72 top-20 right-0 bg-primary" />
      <div className="glow-orb w-48 h-48 bottom-10 left-20 bg-accent" style={{ animationDelay: '2s' }} />

      <div className="container mx-auto relative z-10" ref={ref}>
        <h2 className="font-display text-3xl md:text-4xl font-bold text-center mb-4 text-foreground">
          Get In <span className="gradient-purple-text">Touch</span>
        </h2>
        <div className="w-16 h-1 gradient-purple-bg rounded-full mx-auto mb-12" />

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Form */}
          <div className="card-portfolio shimmer-border">
            <form onSubmit={handleSubmit} className="space-y-5">
              {(["name", "email", "subject"] as const).map((field) => (
                <div key={field}>
                  <label className="block text-sm font-medium text-foreground mb-1.5 capitalize">{field}</label>
                  <input
                    type={field === "email" ? "email" : "text"}
                    value={form[field]}
                    onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-border bg-secondary/50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                    placeholder={`Your ${field}`}
                    required
                  />
                </div>
              ))}
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">Message</label>
                <textarea
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  rows={5}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-secondary/50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all resize-none"
                  placeholder="Your message"
                  required
                />
              </div>
              <button type="submit" className="btn-gradient w-full inline-flex items-center justify-center gap-2">
                <Send size={18} /> Send Message
              </button>
            </form>
          </div>

          {/* Contact info */}
          <div className="flex flex-col justify-center gap-5">
            {contactInfo.map((item, i) => (
              <div key={i} className="flex items-center gap-4 p-4 rounded-xl bg-secondary/30 hover:bg-secondary/50 border border-border/50 hover:border-primary/30 transition-all duration-300 group">
                <div className="w-12 h-12 rounded-xl gradient-purple-bg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                  <item.icon size={20} className="text-primary-foreground" />
                </div>
                {typeof item.label === 'string' && item.label.startsWith('http') ? (
                  <a
                    href={item.label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-foreground font-medium hover:underline"
                  >
                    {item.label}
                  </a>
                ) : (
                  <span className="text-foreground font-medium">{item.label}</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
