import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Code2, Palette, Rocket, Zap } from 'lucide-react';

const highlights = [
  { icon: Code2, label: 'Clean Code', color: 'text-primary' },
  { icon: Palette, label: 'Creative Design', color: 'text-secondary' },
  { icon: Rocket, label: 'Fast Delivery', color: 'text-accent' },
  { icon: Zap, label: 'Performance', color: 'text-primary' },
];

export default function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="section-padding relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2" />
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl -translate-y-1/2" />
      
      <div ref={ref} className="container mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-medium tracking-wider uppercase">About Me</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold mt-4 mb-6">
            Building Digital <span className="gradient-text">Experiences</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10 glass-card rounded-3xl p-8 glow-border">
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/20 via-accent/20 to-secondary/20 flex items-center justify-center">
                <div className="text-8xl font-display font-bold gradient-text">AK</div>
              </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 border-2 border-primary/30 rounded-2xl animate-spin-slow" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 border-2 border-secondary/30 rounded-full animate-float" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-6"
          >
            <p className="text-lg text-muted-foreground leading-relaxed">
              I'm a multi-disciplinary <span className="text-primary font-medium">Web Developer</span>, <span className="text-secondary font-medium">UI/UX Designer</span>, and <span className="text-accent font-medium">Graphic Designer</span> who loves transforming ideas into working digital products.
            </p>
            
            <p className="text-muted-foreground leading-relaxed">
              I've built tailor booking systems, real estate platforms, admin dashboards, and Firebase-backed applications. My current project <span className="text-primary font-semibold">Drip It Out</span> is a premium fashion-tech platform where I've handled everything from design and branding to frontend development and Firestore database integration.
            </p>

            <p className="text-muted-foreground leading-relaxed">
              I enjoy creating simple, elegant, user-centered experiences — whether it's a website, an interface, or a brand identity. Alongside web development, I'm strengthening my skills in SQL, Oracle, Java, and backend fundamentals to grow as a full-stack developer.
            </p>

            <p className="text-foreground font-medium text-lg mt-8">
              I believe in learning by building — and improving a little every day.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6">
              {highlights.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                  className="glass-card rounded-xl p-4 text-center hover:scale-105 transition-transform duration-300"
                >
                  <item.icon className={`w-6 h-6 mx-auto mb-2 ${item.color}`} />
                  <span className="text-sm text-muted-foreground">{item.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
