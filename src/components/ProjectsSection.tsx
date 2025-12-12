import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { ExternalLink, Github, Star } from 'lucide-react';

const projects = [
  {
    title: 'Drip It Out',
    subtitle: 'Fashion-Tech Web Application',
    description: 'A premium tailor booking + fashion design web application featuring booking system, fashion catalog with customization, Firebase Firestore backend, Razorpay payment integration, and a minimal premium UI/UX.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Firebase', 'Razorpay'],
    featured: true,
    color: 'from-primary to-accent',
    features: ['Booking System', 'Fashion Catalog', 'Admin Dashboard', 'Payment Integration'],
  },
  {
    title: 'Real Estate Portal',
    subtitle: 'Multi-listing Property System',
    description: 'Comprehensive property portal with multi-listing system, search filters, Google Maps integration, nearby amenities display, trending property section, and builder pages.',
    tags: ['HTML', 'CSS', 'JavaScript', 'API Integration'],
    featured: true,
    color: 'from-secondary to-magenta',
    features: ['Property Listings', 'Map Integration', 'Search Filters', 'Builder Pages'],
  },
  {
    title: 'Tailor Booking System',
    subtitle: 'Mini Booking Application',
    description: 'Streamlined booking system with date/time selection, WhatsApp inquiry integration, simple admin listing, and custom UI design.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    featured: false,
    color: 'from-accent to-purple',
    features: ['Date Booking', 'WhatsApp Integration', 'Admin Panel'],
  },
  {
    title: 'UI/UX Portfolio Concepts',
    subtitle: 'Design Showcase',
    description: 'Collection of UI/UX design concepts including fashion app redesigns, minimal web dashboards, real estate listing cards, and e-commerce layouts.',
    tags: ['Figma', 'UI/UX', 'Prototyping'],
    featured: false,
    color: 'from-primary to-secondary',
    features: ['App Redesigns', 'Dashboard Designs', 'E-commerce Layouts'],
  },
];

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className={`glass-card rounded-3xl overflow-hidden group ${
        project.featured ? 'md:col-span-2 lg:col-span-1' : ''
      }`}
    >
      {/* Project Header */}
      <div className={`h-48 bg-gradient-to-br ${project.color} p-6 relative overflow-hidden`}>
        <div className="absolute inset-0 bg-black/20" />
        <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
        
        <div className="relative z-10">
          {project.featured && (
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/20 text-white text-xs mb-3">
              <Star size={12} className="fill-current" /> Featured
            </span>
          )}
          <h3 className="text-2xl font-display font-bold text-white mb-1">{project.title}</h3>
          <p className="text-white/80 text-sm">{project.subtitle}</p>
        </div>
      </div>

      {/* Project Content */}
      <div className="p-6 space-y-4">
        <p className="text-muted-foreground text-sm leading-relaxed">
          {project.description}
        </p>

        {/* Features */}
        <div className="flex flex-wrap gap-2">
          {project.features.map((feature) => (
            <span
              key={feature}
              className="px-3 py-1 rounded-full bg-muted text-muted-foreground text-xs"
            >
              {feature}
            </span>
          ))}
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 pt-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className={`px-3 py-1 rounded-full bg-gradient-to-r ${project.color} text-primary-foreground text-xs font-medium`}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="flex gap-3 pt-4">
          <button className="flex-1 py-2 rounded-lg bg-muted hover:bg-muted/80 text-foreground text-sm font-medium transition-colors flex items-center justify-center gap-2">
            <ExternalLink size={16} /> View Project
          </button>
          <button className="p-2 rounded-lg bg-muted hover:bg-muted/80 text-foreground transition-colors">
            <Github size={18} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default function ProjectsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="projects" className="section-padding relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary/5 rounded-full blur-3xl" />
      
      <div ref={ref} className="container mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-medium tracking-wider uppercase">Portfolio</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold mt-4 mb-6">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A selection of projects that showcase my skills in web development, UI/UX design, and creative problem-solving.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
