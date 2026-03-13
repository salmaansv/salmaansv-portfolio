import { ExternalLink, Building2, Zap, Target, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import ScrollReveal from "./ScrollReveal";

const perks = [
  { icon: Zap, text: "Modern Tech Stack" },
  { icon: Target, text: "Business-First Approach" },
  { icon: TrendingUp, text: "Growth-Driven Solutions" },
];

const FounderSection = () => {
  return (
    <section className="py-24 md:py-32">
      <div className="container mx-auto px-4 md:px-8">
        <ScrollReveal>
          <div className="relative rounded-2xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-primary/5 rounded-2xl" />
            <div className="relative border border-primary/20 rounded-2xl p-8 md:p-12 lg:p-16">
              <div className="flex items-center gap-3 mb-4">
                <motion.div
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                  className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center"
                >
                  <Building2 className="h-6 w-6 text-primary" />
                </motion.div>
                <span className="font-mono text-sm text-primary tracking-wider">Founder</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                Highbit Digital Solutions
              </h2>
              <p className="mt-6 text-muted-foreground text-lg leading-relaxed max-w-2xl">
                I founded Highbit Digital Solutions to help businesses build their digital presence 
                with modern, high-quality web solutions. From custom websites to full-scale web 
                applications, we deliver results that drive business growth.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                {perks.map((perk, i) => (
                  <motion.div
                    key={perk.text}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + i * 0.15 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.05 }}
                    className="flex items-center gap-2 px-4 py-2 rounded-full bg-secondary border border-border text-sm text-foreground"
                  >
                    <perk.icon className="h-4 w-4 text-primary" />
                    {perk.text}
                  </motion.div>
                ))}
              </div>

              <div className="mt-10">
                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                  <a href="https://www.highbit.online" target="_blank" rel="noopener noreferrer">
                    <Button variant="hero" size="lg" className="gap-2">
                      Learn More <ExternalLink className="h-4 w-4" />
                    </Button>
                  </a>
                </motion.div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default FounderSection;
