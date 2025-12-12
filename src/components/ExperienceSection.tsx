import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Briefcase, GraduationCap, Calendar } from 'lucide-react';

const experiences = [
  {
    type: 'work',
    title: 'Founder — Drip It Out',
    period: '2024 – Present',
    description: 'Leading the development of a premium fashion-tech brand. Handling branding, UI/UX, system architecture, full web development, Firebase backend setup, payments, and customer interactions.',
    highlights: ['Branding + UI/UX', 'Full Web Development', 'Firebase Backend', 'Payment Integration'],
  },
  {
    type: 'work',
    title: 'Freelance Web Developer & Designer',
    period: '2023 – Present',
    description: 'Built custom websites for clients, handled branding + UI/UX, managed full project flow from requirement to delivery. Created responsive and modern interfaces.',
    highlights: ['Custom Websites', 'Client Management', 'Full Project Flow', 'Modern Interfaces'],
  },
];

const education = [
  {
    title: 'Bachelor of Computer Applications (BCA)',
    period: 'Final Year',
    description: 'Focus areas include Web Development, SQL & Oracle, Java & Advanced Java, and Project Documentation.',
    highlights: ['Web Development', 'SQL & Oracle', 'Java', 'Project Documentation'],
  },
];

export default function ExperienceSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="experience" className="section-padding relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/4 left-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />
      
      <div ref={ref} className="container mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-medium tracking-wider uppercase">Journey</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold mt-4 mb-6">
            Experience & <span className="gradient-text">Education</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Experience Timeline */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex items-center gap-3 mb-8"
            >
              <div className="p-3 rounded-xl bg-gradient-to-br from-primary to-cyan">
                <Briefcase className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="text-2xl font-display font-semibold">Experience</h3>
            </motion.div>

            <div className="relative space-y-6 pl-8 before:absolute before:left-3 before:top-0 before:bottom-0 before:w-0.5 before:bg-gradient-to-b before:from-primary before:to-secondary">
              {experiences.map((exp, index) => (
                <motion.div
                  key={exp.title}
                  initial={{ opacity: 0, x: -30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                  className="relative glass-card rounded-2xl p-6 group hover:shadow-xl hover:shadow-primary/10 transition-all duration-300"
                >
                  {/* Timeline dot */}
                  <div className="absolute -left-5 top-6 w-4 h-4 rounded-full bg-gradient-to-br from-primary to-cyan border-4 border-background" />
                  
                  <div className="flex items-center gap-2 text-primary text-sm mb-2">
                    <Calendar size={14} />
                    {exp.period}
                  </div>
                  
                  <h4 className="text-xl font-display font-semibold mb-2 group-hover:text-primary transition-colors">
                    {exp.title}
                  </h4>
                  
                  <p className="text-muted-foreground text-sm mb-4">
                    {exp.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2">
                    {exp.highlights.map((highlight) => (
                      <span
                        key={highlight}
                        className="px-2 py-1 rounded-full bg-primary/10 text-primary text-xs"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Education Timeline */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex items-center gap-3 mb-8"
            >
              <div className="p-3 rounded-xl bg-gradient-to-br from-secondary to-magenta">
                <GraduationCap className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="text-2xl font-display font-semibold">Education</h3>
            </motion.div>

            <div className="relative space-y-6 pl-8 before:absolute before:left-3 before:top-0 before:bottom-0 before:w-0.5 before:bg-gradient-to-b before:from-secondary before:to-accent">
              {education.map((edu, index) => (
                <motion.div
                  key={edu.title}
                  initial={{ opacity: 0, x: 30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                  className="relative glass-card rounded-2xl p-6 group hover:shadow-xl hover:shadow-secondary/10 transition-all duration-300"
                >
                  {/* Timeline dot */}
                  <div className="absolute -left-5 top-6 w-4 h-4 rounded-full bg-gradient-to-br from-secondary to-magenta border-4 border-background" />
                  
                  <div className="flex items-center gap-2 text-secondary text-sm mb-2">
                    <Calendar size={14} />
                    {edu.period}
                  </div>
                  
                  <h4 className="text-xl font-display font-semibold mb-2 group-hover:text-secondary transition-colors">
                    {edu.title}
                  </h4>
                  
                  <p className="text-muted-foreground text-sm mb-4">
                    {edu.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2">
                    {edu.highlights.map((highlight) => (
                      <span
                        key={highlight}
                        className="px-2 py-1 rounded-full bg-secondary/10 text-secondary text-xs"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Drip It Out Brand Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-12 glass-card rounded-3xl p-8 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-accent/10 to-secondary/10" />
              
              <div className="relative z-10">
                <span className="text-primary text-sm font-medium tracking-wider uppercase">Brand Showcase</span>
                <h3 className="text-3xl font-display font-bold mt-2 mb-4 gradient-text">
                  Drip It Out
                </h3>
                <p className="text-muted-foreground mb-4">
                  A premium fashion-tech brand merging high-end fashion aesthetics with smart digital booking systems. Built to offer tailor-made fashion at home or online with a seamless user experience.
                </p>
                <div className="flex flex-wrap gap-2">
                  {['Luxury Fashion', 'Custom Sizing', 'Seamless Booking', 'Premium Visuals'].map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full bg-gradient-to-r from-primary/20 to-secondary/20 text-foreground text-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
