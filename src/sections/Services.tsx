import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Code2, Palette, ShoppingCart, ArrowRight, ExternalLink } from 'lucide-react';

interface Service {
  id: string;
  number: string;
  title: string;
  description: string;
  icon: React.ElementType;
  features: string[];
}

const services: Service[] = [
  {
    id: '01',
    number: '01',
    title: 'Modern Website Development',
    description: 'Stunning, responsive websites built with React, JavaScript, HTML, and CSS. From landing pages to complex web apps — clean code, pixel-perfect design.',
    icon: Code2,
    features: ['React & Next.js', 'JavaScript & TypeScript', 'HTML5 & CSS3', 'Responsive Design'],
  },
  {
    id: '02',
    number: '02',
    title: 'Tailwind CSS & UI Design',
    description: 'Beautiful, custom-styled interfaces using Tailwind CSS. Modern aesthetics, smooth animations, and a focus on user experience.',
    icon: Palette,
    features: ['Tailwind CSS Expert', 'Custom Animations', 'Glassmorphism UI', 'Dark/Light Themes'],
  },
  {
    id: '03',
    number: '03',
    title: 'E-Commerce with Payments',
    description: 'Full-featured online stores with Stripe integration, product catalogs, shopping carts, and secure checkout flows.',
    icon: ShoppingCart,
    features: ['Stripe Payments', 'Product Catalogs', 'Shopping Cart', 'Order Management'],
  },
];

function ServiceItem({ service, index }: { service: Service; index: number }) {
  const itemRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(itemRef, { once: true, margin: '-50px' });
  const Icon = service.icon;

  return (
    <motion.div
      ref={itemRef}
      initial={{ opacity: 0, x: index % 2 === 0 ? -60 : 60 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ 
        duration: 0.8, 
        delay: index * 0.2,
        ease: [0.16, 1, 0.3, 1]
      }}
      className="group"
      data-cursor-hover="card"
    >
      <div className="relative py-8 md:py-12">
        {/* Divider Line */}
        <motion.div
          className="absolute top-0 left-0 h-px bg-gradient-to-r from-white/20 via-white/10 to-transparent"
          initial={{ width: 0 }}
          animate={isInView ? { width: '100%' } : {}}
          transition={{ duration: 1, delay: index * 0.2 + 0.3 }}
        />

        <div className="flex flex-col md:flex-row md:items-start gap-6 md:gap-12">
          {/* Number */}
          <div className="flex items-center gap-4 md:block">
            <span className="text-4xl md:text-5xl font-bold text-slate-700 font-mono group-hover:text-indigo-500 transition-colors duration-500">
              {service.number}
            </span>
            <div className="md:hidden">
              <Icon className="w-6 h-6 text-indigo-400" />
            </div>
          </div>

          {/* Content */}
          <div className="flex-1">
            <motion.div
              className="flex items-center gap-4 mb-4"
              whileHover={{ x: 10 }}
              transition={{ duration: 0.3 }}
            >
              <div className="hidden md:flex w-12 h-12 items-center justify-center rounded-xl bg-indigo-500/10 border border-indigo-500/20">
                <Icon className="w-6 h-6 text-indigo-400" />
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-white group-hover:text-indigo-300 transition-colors">
                {service.title}
              </h3>
            </motion.div>

            <p className="body-large mb-6 max-w-2xl">
              {service.description}
            </p>

            {/* Features */}
            <div className="flex flex-wrap gap-3">
              {service.features.map((feature) => (
                <span
                  key={feature}
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm text-slate-300 bg-white/5 rounded-full border border-white/10 group-hover:border-indigo-500/30 transition-colors"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                  {feature}
                </span>
              ))}
            </div>
          </div>

          {/* Arrow */}
          <motion.div
            className="hidden md:flex items-center justify-center w-12 h-12 rounded-full border border-white/10 group-hover:border-indigo-500/50 group-hover:bg-indigo-500/10 transition-all"
            whileHover={{ scale: 1.1, rotate: 45 }}
          >
            <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-indigo-400 transition-colors" />
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

export function Services() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section 
      id="services" 
      ref={sectionRef}
      className="section relative"
    >
      {/* Background accent */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-violet-500/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="container-custom relative">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="caption mb-4 block">What I Do</span>
            <h2 className="heading-2 text-white">
              Services
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-end"
          >
            <p className="body-large">
              End-to-end digital solutions tailored to your vision. 
              I combine technical expertise with creative thinking to deliver 
              exceptional results.
            </p>
          </motion.div>
        </div>

        {/* Services List */}
        <div className="space-y-0">
          {services.map((service, index) => (
            <ServiceItem key={service.id} service={service} index={index} />
          ))}
        </div>

        {/* Bottom Divider */}
        <motion.div
          className="h-px bg-gradient-to-r from-white/20 via-white/10 to-transparent mt-0"
          initial={{ width: 0 }}
          animate={isInView ? { width: '100%' } : {}}
          transition={{ duration: 1, delay: 0.8 }}
        />

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <p className="text-slate-400 mb-6">
            Need a website? I&apos;m available on Fiverr — let&apos;s build something amazing!
          </p>
          <motion.a
            href="https://www.fiverr.com/s/P292jAp"
            target="_blank"
            rel="noopener noreferrer"
            className="gradient-btn inline-flex items-center gap-2"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            data-cursor-hover="button"
          >
            Hire Me on Fiverr
            <ExternalLink className="w-4 h-4" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
