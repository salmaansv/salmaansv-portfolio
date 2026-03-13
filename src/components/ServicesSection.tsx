import { Globe, Code, ShoppingCart, Server, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { useRef, useState } from "react";
import ScrollReveal from "./ScrollReveal";

const services = [
  {
    icon: Globe,
    title: "Website Development",
    description: "Professional, responsive websites tailored to your brand and business goals.",
    features: ["Responsive Design", "SEO Optimized", "Fast Loading"],
  },
  {
    icon: Code,
    title: "Web Application Development",
    description: "Scalable web applications with modern frameworks and best practices.",
    features: ["React / Django", "Real-time Features", "Cloud Ready"],
  },
  {
    icon: ShoppingCart,
    title: "E-commerce Development",
    description: "Full-featured online stores with secure payments and inventory management.",
    features: ["Payment Integration", "Inventory System", "Admin Dashboard"],
  },
  {
    icon: Server,
    title: "software development",
    description: "Full-stack software development services from conceptualization to deployment and maintenance.",
    features: ["Custom Solutions", "Architecture Design", "Maintenance"],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { y: 30, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { type: "spring" as const, stiffness: 100 },
  },
};

const ServiceCard = ({ service }: { service: any }) => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const { left, top } = cardRef.current.getBoundingClientRect();
    setMousePos({ x: e.clientX - left, y: e.clientY - top });
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      variants={itemVariants}
      whileHover={{ y: -8, scale: 1.02 }}
      className="glass-card rounded-2xl p-8 h-full group hover:border-primary/50 transition-all duration-500 flex flex-col relative overflow-hidden"
    >
      {/* Spotlight Effect */}
      <div 
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(400px circle at ${mousePos.x}px ${mousePos.y}px, rgba(var(--primary-rgb), 0.15), transparent 40%)`
        }}
      />

      <div className="relative z-10">
        <motion.div
          whileHover={{ rotate: 360 }}
          transition={{ duration: 0.8 }}
          className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:shadow-[0_0_20px_rgba(var(--primary-rgb),0.4)] transition-all duration-500"
        >
          <service.icon className="h-7 w-7 text-primary group-hover:text-primary-foreground transition-colors" />
        </motion.div>
        <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">{service.title}</h3>
        <p className="mt-3 text-muted-foreground leading-relaxed flex-1 group-hover:text-foreground/80 transition-colors duration-300">
          {service.description}
        </p>
        <ul className="mt-6 space-y-2.5">
          {service.features.map((f: string) => (
            <li key={f} className="flex items-center gap-3 text-sm text-muted-foreground group-hover:text-foreground/70 transition-colors duration-300">
              <div className="h-1.5 w-1.5 rounded-full bg-primary/40 group-hover:bg-primary transition-colors" />
              {f}
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
};

const ServicesSection = () => {
  return (
    <section id="services" className="py-24 md:py-32 bg-secondary/30 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <ScrollReveal>
          <span className="font-mono text-sm text-primary tracking-wider uppercase">Services</span>
          <h2 className="mt-3 text-4xl md:text-5xl font-bold text-foreground tracking-tight">
            What I Offer<span className="text-primary">.</span>
          </h2>
        </ScrollReveal>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {services.map((service) => (
            <ServiceCard key={service.title} service={service} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;
