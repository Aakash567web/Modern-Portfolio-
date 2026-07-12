import { Heart } from "lucide-react";

const Footer = () => (
  <footer className="gradient-purple-bg py-8 text-center">
    <p className="text-primary-foreground/80 text-sm flex items-center justify-center gap-1">
      Made with <Heart size={14} className="text-primary-foreground" /> © {new Date().getFullYear()} Your Name. All rights reserved.
    </p>
  </footer>
);

export default Footer;
