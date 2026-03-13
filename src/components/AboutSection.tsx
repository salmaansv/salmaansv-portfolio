import { useEffect } from "react";
import { Briefcase, Clock, Users, Layers, Code2, Rocket } from "lucide-react";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import ScrollReveal from "./ScrollReveal";

const stats = [
  { number: "10+", label: "Projects Completed", icon: Briefcase },
  { number: "2+", label: "Years Experience", icon: Clock },
  { number: "5+", label: "Happy Clients", icon: Users },
  { number: "4+", label: "Technologies", icon: Layers },
];

const highlights = [
  { icon: Code2, text: "Full-Stack Development" },
  { icon: Rocket, text: "SaaS & Web Apps" },
  { icon: Briefcase, text: "Business Solutions" },
];

const Counter = ({ value, label }: { value: string, label: string }) => {
  const num = parseInt(value);
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));
  
  useEffect(() => {
    const controls = animate(count, num, { duration: 2, ease: "easeOut" });
    return controls.stop;
  }, [num, count]);

  return (
    <div className="text-3xl font-bold text-primary flex items-center justify-center">
      <motion.span>{rounded}</motion.span>
      {value.includes("+") && <span>+</span>}
    </div>
  );
};

const AboutSection = () => {
  return (
    <section id="about" className="py-24 md:py-32">
      <div className="container mx-auto px-4 md:px-8">
        <ScrollReveal>
          <span className="font-mono text-sm text-primary tracking-wider">About Me</span>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold text-foreground">
            Crafting Digital Experiences
          </h2>
        </ScrollReveal>

        <div className="mt-12 grid md:grid-cols-2 gap-12 items-start">
          <ScrollReveal delay={0.1}>
            <p className="text-muted-foreground leading-relaxed text-lg">
              I'm a passionate Software Developer with experience in building modern web applications, 
              SaaS platforms, and business websites. I specialize in creating scalable, performant, 
              and user-friendly digital solutions.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed text-lg">
              As the founder of <span className="text-foreground font-medium">Highbit Digital Solutions</span>, 
              I help businesses establish their digital presence and build tools that drive growth. 
              My expertise spans across the full stack — from crafting pixel-perfect frontends to 
              designing robust backend architectures.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {highlights.map((h, i) => (
                <motion.div
                  key={h.text}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 + i * 0.1, duration: 0.4 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05, y: -2 }}
                  className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-sm text-primary font-medium"
                >
                  <h.icon className="h-4 w-4" />
                  {h.text}
                </motion.div>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  whileHover={{ scale: 1.05, y: -4 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="glass-card rounded-xl p-6 text-center group cursor-default"
                >
                  <motion.div
                    initial={{ rotate: 0 }}
                    whileHover={{ rotate: [0, -10, 10, 0] }}
                    transition={{ duration: 0.5 }}
                    className="w-10 h-10 mx-auto mb-3 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors"
                  >
                    <stat.icon className="h-5 w-5 text-primary" />
                  </motion.div>
                  <Counter value={stat.number} label={stat.label} />
                  <div className="mt-1 text-sm text-muted-foreground">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
