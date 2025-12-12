import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Globe, Palette, Code, Users } from 'lucide-react';

const skillCategories = [
  {
    icon: Globe,
    title: 'Web Development',
    color: 'from-primary to-cyan',
    skills: [
      { name: 'HTML', level: 95 },
      { name: 'CSS', level: 90 },
      { name: 'JavaScript', level: 85 },
      { name: 'Responsive UI', level: 90 },
      { name: 'Firebase', level: 80 },
      { name: 'Git / GitHub', level: 75 },
    ],
  },
  {
    icon: Palette,
    title: 'Design & Branding',
    color: 'from-secondary to-magenta',
    skills: [
      { name: 'UI/UX Design', level: 88 },
      { name: 'Wireframing', level: 85 },
      { name: 'Prototyping', level: 80 },
      { name: 'Logo Design', level: 82 },
      { name: 'Graphic Design', level: 85 },
      { name: 'Branding', level: 78 },
    ],
  },
  {
    icon: Code,
    title: 'Programming & Database',
    color: 'from-accent to-purple',
    skills: [
      { name: 'SQL', level: 70 },
      { name: 'Java', level: 65 },
      { name: 'OOP Concepts', level: 75 },
      { name: 'Oracle', level: 60 },
      { name: 'JDBC', level: 55 },
      { name: 'Exception Handling', level: 70 },
    ],
  },
  {
    icon: Users,
    title: 'Soft Skills',
    color: 'from-primary to-secondary',
    skills: [
      { name: 'Communication', level: 90 },
      { name: 'Problem-Solving', level: 88 },
      { name: 'Creativity', level: 92 },
      { name: 'Client Handling', level: 85 },
      { name: 'Project Planning', level: 80 },
      { name: 'Fast Learning', level: 95 },
    ],
  },
];

function SkillBar({ name, level, delay, color }: { name: string; level: number; delay: number; color: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <div ref={ref} className="space-y-2">
      <div className="flex justify-between items-center">
        <span className="text-sm text-foreground">{name}</span>
        <span className="text-sm text-muted-foreground">{level}%</span>
      </div>
      <div className="h-2 bg-muted rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={isInView ? { width: `${level}%` } : {}}
          transition={{ duration: 1, delay, ease: 'easeOut' }}
          className={`h-full rounded-full bg-gradient-to-r ${color}`}
          style={{ boxShadow: '0 0 10px currentColor' }}
        />
      </div>
    </div>
  );
}

export default function SkillsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="skills" className="section-padding relative overflow-hidden bg-card/30">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />
      
      <div ref={ref} className="container mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-medium tracking-wider uppercase">My Expertise</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold mt-4 mb-6">
            Skills & <span className="gradient-text">Technologies</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A comprehensive toolkit built through continuous learning and real-world project experience.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
              className="glass-card rounded-3xl p-8 hover:shadow-xl hover:shadow-primary/10 transition-all duration-300"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className={`p-3 rounded-xl bg-gradient-to-br ${category.color}`}>
                  <category.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-display font-semibold">{category.title}</h3>
              </div>

              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <SkillBar
                    key={skill.name}
                    name={skill.name}
                    level={skill.level}
                    delay={categoryIndex * 0.1 + skillIndex * 0.1}
                    color={category.color}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
