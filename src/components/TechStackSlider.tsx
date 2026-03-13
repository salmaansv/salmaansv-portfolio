import { motion } from "framer-motion";
import { 
  Code2, Layout, Database, Cpu, 
  Terminal, Globe, Shield, Box,
  Monitor, Server, Wrench, Smartphone
} from "lucide-react";

const technologies = [
  { name: "React", icon: Code2 },
  { name: "TypeScript", icon: Terminal },
  { name: "Django", icon: Box },
  { name: "Python", icon: Terminal },
  { name: "PostgreSQL", icon: Database },
  { name: "React Native", icon: Smartphone },
  { name: "Tailwind CSS", icon: Layout },
  { name: "AWS", icon: Server },
  { name: "Docker", icon: Box },
  { name: "Node.js", icon: Cpu },
  { name: "GraphQL", icon: Globe },
  { name: "Git", icon: Wrench },
];

const TechStackSlider = () => {
  // Duplicate for seamless looping
  const duplicatedTech = [...technologies, ...technologies];

  return (
    <div className="py-12 bg-secondary/20 border-y border-border/50 overflow-hidden select-none">
      <div className="container mx-auto px-4 mb-8 text-center">
        <span className="font-mono text-xs text-primary uppercase tracking-[0.2em]">Tech Stack Marquee</span>
      </div>
      
      <div className="relative flex overflow-hidden">
        <motion.div
          animate={{
            x: ["0%", "-50%"],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "linear",
          }}
          className="flex whitespace-nowrap gap-12 items-center"
        >
          {duplicatedTech.map((tech, index) => (
            <div 
              key={index}
              className="flex items-center gap-3 grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all duration-300 cursor-default px-4"
            >
              <tech.icon className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold tracking-tight text-foreground">{tech.name}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default TechStackSlider;
