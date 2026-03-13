import { 
  ExternalLink, Github, Truck, ShoppingCart, 
  Film, BookOpen, ArrowUpRight
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useRef } from "react";
import ScrollReveal from "./ScrollReveal";

const categories = ["All", "Web", "Mobile", "Software"];

const projects = [
  {
    title: "Transport Management System",
    icon: Truck,
    category: "Software",
    description:
      "A comprehensive TMS for managing transportation logistics, fleet tracking, and delivery scheduling with real-time updates.",
    tech: ["Django", "Python", "PostgreSQL", "REST API"],
    github: "#",
    live: "#",
  },
  {
    title: "Ecommerce Platform",
    icon: ShoppingCart,
    category: "Web",
    description:
      "A modern ecommerce platform featuring product management, secure checkout, and user authentication.",
    tech: ["React", "Django", "PostgreSQL", "Tailwind CSS"],
    github: "https://github.com/salmaansv/Ecommerce",
    live: "#",
  },
  {
    title: "Netflix Clone",
    icon: Film,
    category: "Web",
    description:
      "A full-featured Netflix clone built with React, featuring movie browsing, search functionality, and responsive design.",
    tech: ["React", "JavaScript", "CSS", "API Integration"],
    github: "#",
    live: "#",
  },
  {
    title: "Blog Management System",
    icon: BookOpen,
    category: "Web",
    description:
      "A full-stack blog platform with authentication, CRUD operations, rich text editing, and comment management.",
    tech: ["Django", "Python", "MySQL", "HTML/CSS"],
    github: "#",
    live: "#",
  },
];

const ProjectCard = ({ project, index }: { project: any, index: number }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const { left, top, width, height } = cardRef.current.getBoundingClientRect();
    const x = (e.clientY - top - height / 2) / 15;
    const y = -(e.clientX - left - width / 2) / 15;
    setRotate({ x, y });
  };

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        animate={{ rotateX: rotate.x, rotateY: rotate.y }}
        className="glass-card rounded-2xl p-6 md:p-8 h-full flex flex-col group hover:border-primary/50 transition-colors duration-500 perspective-1000"
        style={{ transformStyle: "preserve-3d" }}
      >
        <div style={{ transform: "translateZ(50px)" }} className="relative z-10">
          <div className="flex items-start justify-between mb-6">
            <motion.div
              whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
              transition={{ duration: 0.5 }}
              className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:shadow-[0_0_20px_rgba(var(--primary-rgb),0.4)] transition-all duration-500"
            >
              <project.icon className="h-7 w-7 text-primary group-hover:text-primary-foreground transition-colors" />
            </motion.div>
            <div className="flex gap-3">
              <motion.a
                href={project.github}
                whileHover={{ scale: 1.2, y: -2 }}
                className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-muted-foreground hover:text-primary transition-all duration-300"
              >
                <Github className="h-5 w-5" />
              </motion.a>
              <motion.a
                href={project.live}
                whileHover={{ scale: 1.2, y: -2 }}
                className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-muted-foreground hover:text-primary transition-all duration-300"
              >
                <ExternalLink className="h-5 w-5" />
              </motion.a>
            </div>
          </div>

          <span className="text-[10px] font-mono text-primary uppercase tracking-[0.2em] mb-2 block">
            {project.category}
          </span>
          <h3 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">
            {project.title}
          </h3>
          <p className="mt-4 text-muted-foreground leading-relaxed flex-1 group-hover:text-foreground/80 transition-colors duration-300">
            {project.description}
          </p>
          
          <div className="mt-6 flex flex-wrap gap-2">
            {project.tech.map((t: string) => (
              <span
                key={t}
                className="font-mono text-[10px] px-2.5 py-1 rounded-md bg-secondary/50 text-muted-foreground border border-border/50 group-hover:border-primary/20 transition-all duration-300"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const ProjectsSection = () => {
  const [filter, setFilter] = useState("All");

  const filteredProjects = projects.filter(p => 
    filter === "All" ? true : p.category === filter
  );

  return (
    <section id="projects" className="py-24 md:py-32 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div>
              <span className="font-mono text-sm text-primary tracking-wider uppercase">Portfolio</span>
              <h2 className="mt-3 text-4xl md:text-5xl font-bold text-foreground tracking-tight">
                Featured Work<span className="text-primary">.</span>
              </h2>
            </div>
            
            {/* Filter Bar */}
            <div className="flex flex-wrap gap-2 p-1.5 bg-secondary/30 rounded-xl w-fit border border-border/50">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 relative ${
                    filter === cat ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {filter === cat && (
                    <motion.div
                      layoutId="activeFilter"
                      className="absolute inset-0 bg-primary rounded-lg shadow-lg shadow-primary/25"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              ))}
            </div>
          </div>
        </ScrollReveal>

        <motion.div 
          layout
          className="mt-16 grid md:grid-cols-2 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, i) => (
              <ProjectCard key={project.title} project={project} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsSection;
