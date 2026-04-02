import { useState, FormEvent } from "react";
import { Mail, Linkedin, Github, Send, MessageSquare, Clock, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";
import ScrollReveal from "./ScrollReveal";

const socials = [
  { icon: Mail, label: "Email", href: "mailto:almaansv911@gmail.com.com", detail: "salmaansv911@gmail.com.com" },
  { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/salmaan-sv-630bba263/", detail: "in/salmaansv" },
  { icon: Github, label: "GitHub", href: "https://github.com/salmaansv", detail: "github.com/salmaansv" },
];

const info = [
  { icon: MessageSquare, text: "Available for freelance" },
  { icon: Clock, text: "Typically replies within 24h" },
  { icon: CheckCircle, text: "Open to collaborations" },
];

const ContactSection = () => {
  const { toast } = useToast();
  const [sending, setSending] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      toast({ title: "Message sent!", description: "Thanks for reaching out. I'll get back to you soon." });
      (e.target as HTMLFormElement).reset();
    }, 1000);
  };


  return (
    <section id="contact" className="py-24 md:py-32 bg-secondary/30 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <ScrollReveal>
          <span className="font-mono text-sm text-primary tracking-wider uppercase">Contact</span>
          <h2 className="mt-3 text-4xl md:text-5xl font-bold text-foreground tracking-tight">
            Let's Work Together<span className="text-primary">.</span>
          </h2>
        </ScrollReveal>

        <div className="mt-12 grid md:grid-cols-2 gap-12">
          <ScrollReveal delay={0.1}>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Have a project in mind? I'd love to hear about it. Drop me a message
              and I'll get back to you as soon as possible.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              {info.map((item, i) => (
                <motion.div
                  key={item.text}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-xs text-primary font-medium"
                >
                  <item.icon className="h-3.5 w-3.5" />
                  {item.text}
                </motion.div>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-4">
              {socials.map((s) => (
                <div
                  key={s.label}
                  className="flex items-center justify-between group"
                >
                  <motion.a
                    href={s.href}
                    whileHover={{ x: 6 }}
                    className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-all duration-300"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <motion.div
                      whileHover={{ rotate: [0, -10, 10, 0] }}
                      transition={{ duration: 0.4 }}
                      className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20 group-hover:bg-primary group-hover:shadow-[0_0_15px_rgba(var(--primary-rgb),0.3)] transition-all duration-500"
                    >
                      <s.icon className="h-5 w-5 text-primary group-hover:text-primary-foreground transition-colors" />
                    </motion.div>
                    <div>
                      <span className="text-sm font-semibold block">{s.label}</span>
                      <span className="text-xs text-muted-foreground group-hover:text-foreground/70 transition-colors  tracking-widest">{s.detail}</span>
                    </div>
                  </motion.a>

                  {/* Copy button removed */}
                </div>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <form onSubmit={handleSubmit} className="glass-card rounded-xl p-6 md:p-8 space-y-5">
              <div>
                <label className="text-sm font-medium text-foreground mb-1.5 block">Name</label>
                <Input placeholder="Your name" required />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-1.5 block">Email</label>
                <Input type="email" placeholder="your@email.com" required />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-1.5 block">Message</label>
                <Textarea placeholder="Tell me about your project..." rows={5} required />
              </div>
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Button type="submit" variant="hero" className="w-full gap-2" disabled={sending}>
                  {sending ? "Sending..." : "Send Message"} <Send className="h-4 w-4" />
                </Button>
              </motion.div>
            </form>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
