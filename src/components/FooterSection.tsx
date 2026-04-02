import { Heart, Github, Linkedin, Mail } from "lucide-react";
import { motion } from "framer-motion";

const socials = [
  { icon: Github, href: "https://github.com/salmaansv", label: "GitHub" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/salmaan-sv-630bba263/", label: "LinkedIn" },
  { icon: Mail, href: "mailto:almaansv911@gmail.com.com", label: "Email" },
];

const FooterSection = () => {
  return (
    <footer className="border-t border-border py-8">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} salmaansv. All rights reserved.
          </p>

          <div className="flex items-center gap-4">
            {socials.map((s) => (
              <motion.a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, y: -2 }}
                whileTap={{ scale: 0.9 }}
                className="w-9 h-9 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
                aria-label={s.label}
              >
                <s.icon className="h-4 w-4" />
              </motion.a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <p className="text-sm text-muted-foreground flex items-center gap-1">
              Built with <Heart className="h-3.5 w-3.5 text-primary fill-primary" /> by salmaansv
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
