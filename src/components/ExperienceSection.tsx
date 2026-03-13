import { motion } from "framer-motion";
import ScrollReveal from "./ScrollReveal";
import { Briefcase, GraduationCap, Award } from "lucide-react";

const experiences = [
  {
    title: "Founder & Lead Developer",
    company: "Highbit Digital Solutions",
    period: "2025 - Present",
    description: "Leading a team to build custom digital solutions, from e-commerce platforms to enterprise management systems.",
    icon: Briefcase,
  },
  {
    title: "Python Full Stack Developer",
    company: "Dubai, UAE",
    period: "2024 - 2025",
    description: "Worked on enterprise and logistics solutions, developing scalable web applications.",
    icon: Briefcase,
  },
  {
    title: "Python Web Development",
    company: "Luminar Technolab Kochi",
    period: "2023 - 2024",
    description: "Intensive training and internship program focusing on Python full stack development.",
    icon: GraduationCap,
  },
];

const ExperienceSection = () => {
  return (
    <section id="experience" className="py-24 md:py-32 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <ScrollReveal>
          <span className="font-mono text-sm text-primary tracking-wider uppercase">Journey</span>
          <h2 className="mt-3 text-4xl md:text-5xl font-bold text-foreground tracking-tight">
            Experience<span className="text-primary">.</span>
          </h2>
        </ScrollReveal>

        <div className="mt-16 relative max-w-4xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-1/2" />

          <div className="space-y-12">
            {experiences.map((exp, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <div className={`relative flex flex-col md:flex-row gap-8 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}>
                  {/* Dot */}
                  <div className="absolute left-0 md:left-1/2 top-0 w-10 h-10 rounded-full bg-background border-2 border-primary flex items-center justify-center -translate-x-1/2 z-10">
                    <exp.icon className="h-5 w-5 text-primary" />
                  </div>

                  <div className={`w-full md:w-1/2 pl-12 md:pl-0 ${i % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"}`}>
                    <div className="glass-card rounded-2xl p-6 hover:border-primary/30 transition-all duration-300">
                      <span className="font-mono text-xs text-primary font-bold uppercase tracking-widest">{exp.period}</span>
                      <h3 className="text-xl font-bold text-foreground mt-2">{exp.title}</h3>
                      <p className="text-sm font-semibold text-primary/80 uppercase tracking-wider">{exp.company}</p>
                      <p className="mt-4 text-muted-foreground leading-relaxed text-sm">
                        {exp.description}
                      </p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
        
        {/* Decorative Badge */}
        <div className="mt-20 flex justify-center">
          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="flex items-center gap-3 px-6 py-3 rounded-2xl bg-primary/5 border border-primary/20 backdrop-blur-md"
          >
            <Award className="h-6 w-6 text-primary" />
            <span className="text-sm font-bold text-foreground uppercase tracking-widest leading-none">Continuously Evolving</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
