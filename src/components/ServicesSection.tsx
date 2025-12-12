import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Code, Palette, Sparkles, ShoppingCart, ArrowRight } from 'lucide-react';

const services = [
  {
    icon: Code,
    title: 'Web Development',
    description: 'Custom websites, landing pages, business sites, booking systems, dashboards, and Firebase-integrated applications.',
    features: ['Custom Websites', 'Landing Pages', 'Dashboards', 'Firebase Integration'],
    color: 'from-primary to-cyan',
  },
  {
    icon: Palette,
    title: 'UI/UX Design',
    description: 'Wireframes, user flows, responsive UI, component systems, and clean modern interfaces that users love.',
    features: ['Wireframing', 'User Flows', 'Responsive Design', 'Component Systems'],
    color: 'from-secondary to-magenta',
  },
  {
    icon: Sparkles,
    title: 'Branding & Graphics',
    description: 'Brand identities, logos, posters, apparel design, and social media content that stands out.',
    features: ['Brand Identity', 'Logo Design', 'Apparel Design', 'Social Media'],
    color: 'from-accent to-purple',
  },
  {
    icon: ShoppingCart,
    title: 'E-commerce & Booking',
    description: 'Fashion platforms, service booking systems, payment integration experiences that convert.',
    features: ['Fashion Platforms', 'Booking Systems', 'Payment Integration', 'Admin Panels'],
    color: 'from-primary to-secondary',
  },
];

export default function ServicesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="services" className="section-padding relative overflow-hidden bg-card/30">
      {/* Background grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,240,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,240,255,0.03)_1px,transparent_1px)] bg-[size:50px_50px]" />
      
      <div ref={ref} className="container mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-medium tracking-wider uppercase">What I Offer</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold mt-4 mb-6">
            My <span className="gradient-text">Services</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            End-to-end digital solutions tailored to bring your vision to life with creativity and precision.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass-card rounded-3xl p-8 group hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500 relative overflow-hidden"
            >
              {/* Hover glow effect */}
              <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
              
              <div className="relative z-10">
                <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${service.color} mb-6`}>
                  <service.icon className="w-8 h-8 text-primary-foreground" />
                </div>

                <h3 className="text-2xl font-display font-semibold mb-4 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>

                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {service.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {service.features.map((feature) => (
                    <span
                      key={feature}
                      className="px-3 py-1 rounded-full bg-muted text-muted-foreground text-sm"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 text-primary font-medium group/link"
                >
                  Get Started
                  <ArrowRight size={18} className="group-hover/link:translate-x-1 transition-transform" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
