import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { ExternalLink, ArrowUpRight } from 'lucide-react';

interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  gradient: string;
  tags: string[];
}

const projects: Project[] = [
  {
    id: 1,
    title: 'Neon Commerce',
    category: 'E-Commerce Platform',
    description: 'A futuristic shopping experience with real-time inventory and AI-powered recommendations.',
    gradient: 'from-indigo-500/20 via-purple-500/20 to-pink-500/20',
    tags: ['Next.js', 'TypeScript', 'Stripe'],
  },
  {
    id: 2,
    title: 'Flux Dashboard',
    category: 'Analytics Dashboard',
    description: 'Real-time data visualization platform with interactive charts and predictive analytics.',
    gradient: 'from-violet-500/20 via-fuchsia-500/20 to-rose-500/20',
    tags: ['React', 'D3.js', 'WebSocket'],
  },
  {
    id: 3,
    title: 'Aurora App',
    category: 'Mobile Application',
    description: 'Cross-platform wellness app with meditation tracking and personalized insights.',
    gradient: 'from-cyan-500/20 via-blue-500/20 to-indigo-500/20',
    tags: ['React Native', 'Node.js', 'MongoDB'],
  },
  {
    id: 4,
    title: 'Vertex Studio',
    category: 'Creative Agency Site',
    description: 'Immersive portfolio website with WebGL effects and smooth page transitions.',
    gradient: 'from-emerald-500/20 via-teal-500/20 to-cyan-500/20',
    tags: ['Three.js', 'GSAP', 'Tailwind'],
  },
];

// 3D Tilt Card Component
function TiltCard({ project, index }: { project: Project; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    
    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const mouseX = e.clientX - centerX;
    const mouseY = e.clientY - centerY;
    
    const rotateXValue = (mouseY / (rect.height / 2)) * -10;
    const rotateYValue = (mouseX / (rect.width / 2)) * 10;
    
    setRotateX(rotateXValue);
    setRotateY(rotateYValue);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
    setIsHovered(false);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ 
        duration: 0.8, 
        delay: index * 0.15,
        ease: [0.16, 1, 0.3, 1]
      }}
      className="perspective-1000"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
      data-cursor-hover="card"
    >
      <motion.div
        className="relative h-full glass rounded-3xl overflow-hidden group"
        animate={{
          rotateX,
          rotateY,
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        style={{
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Shimmer Effect */}
        <motion.div
          className="absolute inset-0 z-10 pointer-events-none"
          initial={{ x: '-100%' }}
          animate={{ x: isHovered ? '100%' : '-100%' }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
        >
          <div className="w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12" />
        </motion.div>

        {/* Card Content */}
        <div className="relative p-6 md:p-8 h-full flex flex-col">
          {/* Image/Gradient Area */}
          <div className={`relative h-48 md:h-56 rounded-2xl bg-gradient-to-br ${project.gradient} overflow-hidden mb-6`}>
            {/* Pattern overlay */}
            <div 
              className="absolute inset-0 opacity-30"
              style={{
                backgroundImage: `radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)`,
                backgroundSize: '24px 24px',
              }}
            />
            
            {/* Floating elements */}
            <motion.div
              className="absolute top-4 right-4 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center"
              animate={{ 
                y: [0, -10, 0],
                rotate: [0, 5, 0],
              }}
              transition={{ 
                duration: 4,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              <ArrowUpRight className="w-5 h-5 text-white/70" />
            </motion.div>

            {/* Glow effect */}
            <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black/40 to-transparent" />
          </div>

          {/* Text Content */}
          <div className="flex-1 flex flex-col">
            <span className="caption mb-2">{project.category}</span>
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-3 group-hover:text-indigo-300 transition-colors">
              {project.title}
            </h3>
            <p className="body mb-4 flex-1">{project.description}</p>
            
            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-6">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 text-xs font-medium text-slate-300 bg-white/5 rounded-full border border-white/10"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* View Project Link */}
            <motion.div
              className="flex items-center gap-2 text-indigo-400 font-medium"
              whileHover={{ x: 5 }}
            >
              <span>View Project</span>
              <ExternalLink className="w-4 h-4" />
            </motion.div>
          </div>
        </div>

        {/* Border Glow on Hover */}
        <motion.div
          className="absolute inset-0 rounded-3xl pointer-events-none"
          animate={{
            boxShadow: isHovered 
              ? 'inset 0 0 0 1px rgba(99, 102, 241, 0.5), 0 0 30px rgba(99, 102, 241, 0.2)' 
              : 'inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 0 0 rgba(99, 102, 241, 0)',
          }}
          transition={{ duration: 0.3 }}
        />
      </motion.div>
    </motion.div>
  );
}

export function BentoGallery() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section 
      id="work" 
      ref={sectionRef}
      className="section relative"
    >
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16"
        >
          <span className="caption mb-4 block">Portfolio</span>
          <h2 className="heading-2 text-white mb-4">
            Selected <span className="gradient-text">Work</span>
          </h2>
          <p className="body-large max-w-2xl mx-auto">
            Projects that push boundaries and redefine what&apos;s possible on the web.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {projects.map((project, index) => (
            <TiltCard key={project.id} project={project} index={index} />
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-12"
        >
          <motion.button
            className="glass-btn inline-flex items-center gap-2"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            data-cursor-hover="button"
          >
            View All Projects
            <ArrowUpRight className="w-4 h-4" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
