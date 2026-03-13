import { ArrowDown, Sparkles, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useMagnetic } from "@/hooks/use-magnetic";

const HeroSection = () => {
  const { ref: projectsRef, position: projectsPos } = useMagnetic(0.3);
  const { ref: contactRef, position: contactPos } = useMagnetic(0.3);

  return (
    <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">
      {/* Mesh Gradient Background */}
      <div className="absolute inset-0 z-0">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 50, 0],
            y: [0, 30, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/20 rounded-full blur-[120px]"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            x: [0, -50, 0],
            y: [0, -40, 0],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-blue-500/10 rounded-full blur-[120px]"
        />
        <motion.div
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute top-[20%] right-[10%] w-[30%] h-[30%] bg-purple-500/10 rounded-full blur-[100px]"
        />
        {/* Dot Matrix Overlay */}
        <div className="absolute inset-0 bg-dot-matrix opacity-30 z-[1]" />
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col gap-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 w-fit">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              <span className="text-[10px] font-mono font-medium text-primary uppercase tracking-wider">Available for new projects</span>
            </div>

            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-primary" />
              <span className="font-mono text-sm text-primary tracking-wider">Hi, I'm</span>
            </div>
          </motion.div>

          <motion.h1
            className="mt-4 text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight text-foreground leading-[0.95]"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <span className="gradient-text">salmaansv</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 flex items-center gap-2 text-muted-foreground"
          >
            <MapPin className="h-4 w-4 text-primary" />
            <span className="text-sm font-mono">Software Developer · Founder</span>
          </motion.div>

          <motion.p
            className="mt-4 text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
          >
            Founder at <span className="text-foreground font-medium">Highbit Digital Solutions</span> · Building modern web applications and digital solutions for businesses.
          </motion.p>

          <motion.div
            className="mt-10 flex flex-wrap gap-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <motion.div
              style={{ x: projectsPos.x, y: projectsPos.y }}
              transition={{ type: "spring", stiffness: 150, damping: 15 }}
            >
              <Button ref={projectsRef as any} variant="hero" size="lg" asChild>
                <a href="#projects">View Projects</a>
              </Button>
            </motion.div>
            <motion.div
              style={{ x: contactPos.x, y: contactPos.y }}
              transition={{ type: "spring", stiffness: 150, damping: 15 }}
            >
              <Button ref={contactRef as any} variant="hero-outline" size="lg" asChild>
                <a href="#contact">Contact Me</a>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <motion.a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground hover:text-foreground transition-colors"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <ArrowDown className="h-5 w-5" />
      </motion.a>
    </section>
  );
};

export default HeroSection;
