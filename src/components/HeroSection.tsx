import { motion } from 'framer-motion';
import Scene3D from './Scene3D';
import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';

export default function HeroSection() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <Scene3D />
      
      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-transparent to-background z-10" />
      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-secondary/5 z-10" />
      
      <div className="relative z-20 container mx-auto px-4 md:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-6"
        >
          <span className="inline-block px-4 py-2 rounded-full glass-card text-primary text-sm font-medium mb-6">
            ✨ Available for freelance projects
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-5xl md:text-7xl lg:text-8xl font-display font-bold mb-6"
        >
          <span className="text-foreground">Hi, I'm </span>
          <span className="gradient-text">Arsh Khan</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-3 mb-8"
        >
          <span className="px-4 py-2 rounded-full border border-primary/30 text-primary text-sm md:text-base">
            Web Developer
          </span>
          <span className="text-muted-foreground">•</span>
          <span className="px-4 py-2 rounded-full border border-secondary/30 text-secondary text-sm md:text-base">
            UI/UX Designer
          </span>
          <span className="text-muted-foreground">•</span>
          <span className="px-4 py-2 rounded-full border border-accent/30 text-accent text-sm md:text-base">
            Creative Technologist
          </span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10"
        >
          Crafting Web Experiences with Purpose & Style. I blend creativity with clean development to deliver real-world digital solutions.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-12"
        >
          <a
            href="#projects"
            className="group px-8 py-4 rounded-full bg-gradient-to-r from-primary via-accent to-secondary text-primary-foreground font-semibold text-lg transition-all duration-300 hover:shadow-2xl hover:shadow-primary/30 hover:scale-105"
          >
            View My Work
          </a>
          <a
            href="#contact"
            className="px-8 py-4 rounded-full glass-card border border-primary/30 text-foreground font-semibold text-lg transition-all duration-300 hover:border-primary hover:shadow-lg hover:shadow-primary/20"
          >
            Get In Touch
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="flex items-center justify-center gap-6"
        >
          <a
            href="mailto:arshkhanxameer@gmail.com"
            className="p-3 rounded-full glass-card border border-border hover:border-primary hover:text-primary transition-all duration-300"
          >
            <Mail size={20} />
          </a>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full glass-card border border-border hover:border-primary hover:text-primary transition-all duration-300"
          >
            <Github size={20} />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full glass-card border border-border hover:border-primary hover:text-primary transition-all duration-300"
          >
            <Linkedin size={20} />
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="flex flex-col items-center gap-2 text-muted-foreground"
        >
          <span className="text-sm">Scroll Down</span>
          <ArrowDown size={20} />
        </motion.div>
      </motion.div>
    </section>
  );
}
