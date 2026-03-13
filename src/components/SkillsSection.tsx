import { 
  Monitor, Server, Database, Wrench, 
  Code2, Layout, Database as DbIcon, Cpu, 
  Terminal, Globe, Shield, Box
} from "lucide-react";
import { motion } from "framer-motion";
import ScrollReveal from "./ScrollReveal";

const skillIcons: { [key: string]: any } = {
  // Frontend
  React: Code2,
  HTML: Globe,
  CSS: Layout,
  JavaScript: Cpu,
  TypeScript: Terminal,
  // Backend
  Django: Box,
  "Django REST Framework": Shield,
  Python: Terminal,
  // Database
  MySQL: DbIcon,
  PostgreSQL: Database,
  // Tools
  Git: Wrench,
  "software development": Server,
  "REST APIs": Globe,
  Linux: Terminal,
};

const skillCategories = [
  {
    title: "Frontend",
    icon: Monitor,
    skills: ["React", "HTML", "CSS", "JavaScript", "TypeScript"],
  },
  {
    title: "Backend",
    icon: Server,
    skills: ["Django", "Django REST Framework", "Python"],
  },
  {
    title: "Database",
    icon: Database,
    skills: ["MySQL", "PostgreSQL"],
  },
  {
    title: "Tools",
    icon: Wrench,
    skills: ["Git", "software development", "REST APIs", "Linux"],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
  },
};

const SkillsSection = () => {
  return (
    <section id="skills" className="py-24 md:py-32 bg-secondary/30 overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">
        <ScrollReveal>
          <span className="font-mono text-sm text-primary tracking-wider">Skills</span>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold text-foreground">
            Technologies I Work With
          </h2>
        </ScrollReveal>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {skillCategories.map((cat, i) => (
            <motion.div
              key={cat.title}
              variants={itemVariants}
              whileHover={{ y: -6, scale: 1.02 }}
              className="glass-card rounded-xl p-6 h-full group hover:border-primary/30 transition-all duration-300 relative overflow-hidden"
            >
              {/* Background Glow */}
              <div className="absolute top-0 right-0 -mr-8 -mt-8 w-24 h-24 bg-primary/5 rounded-full blur-2xl group-hover:bg-primary/10 transition-colors" />
              
              <div className="relative z-10">
                <motion.div
                  whileHover={{ rotate: [0, -10, 10, 0] }}
                  transition={{ duration: 0.5 }}
                  className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:shadow-lg group-hover:shadow-primary/25 transition-all duration-300"
                >
                  <cat.icon className="h-6 w-6 text-primary group-hover:text-primary-foreground transition-colors" />
                </motion.div>
                
                <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-4 border-b border-border pb-2">
                  {cat.title}
                </h3>
                
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill, si) => {
                    const SkillIcon = skillIcons[skill] || Code2;
                    return (
                      <motion.span
                        key={skill}
                        whileHover={{ scale: 1.1, y: -2 }}
                        className="flex items-center gap-1.5 font-mono text-[10px] px-2.5 py-1 rounded-md bg-secondary text-muted-foreground border border-transparent hover:border-primary/30 hover:text-primary transition-colors cursor-default"
                      >
                        <SkillIcon className="h-3 w-3" />
                        {skill}
                      </motion.span>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsSection;
