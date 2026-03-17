import AnimatedSection from './AnimatedSection';
import SectionTitle from './SectionTitle';
import { motion } from 'framer-motion';
import { Scale, Heart, Brain, ExternalLink } from 'lucide-react';

const projects = [
  {
    title: 'LEGALL',
    subtitle: 'Legal Tech Marketplace',
    icon: Scale,
    description: 'Full-stack platform connecting users with legal consultants.',
    features: [
      'Secure JWT authentication',
      'Role based access control',
      'REST APIs for users, consultants and bookings',
      'MongoDB optimized schema',
      'Scalable backend architecture',
    ],
    gradient: 'from-[#8B6B4F] to-[#6B4F3B]',
  },
  {
    title: 'PETSAAR',
    subtitle: 'Pet Care & Matchmaking Platform',
    icon: Heart,
    description: 'Founder & Backend Developer — Building a complete pet ecosystem.',
    features: [
      'Pet adoption system',
      'Pet matchmaking engine',
      'Community engagement',
      'Express modular API architecture',
      'Secure authentication and validation',
    ],
    gradient: 'from-[#6B4F3B] to-[#C4A882]',
  },
  {
    title: 'HIRE.AI',
    subtitle: 'Intelligent Interview Engine',
    icon: Brain,
    description: 'AI system simulating technical interviews.',
    features: [
      'Automated interview scoring',
      'Keyword analysis',
      'Response evaluation system',
      'Stateless API architecture',
      'MongoDB performance tracking',
    ],
    gradient: 'from-[#C4A882] to-[#8B6B4F]',
  },
];

export default function ProjectsSection() {
  return (
    <AnimatedSection id="projects" className="py-24 px-6 bg-[#E6D7C3]/20 dark:bg-[#2A2218]/30">
      <div className="max-w-6xl mx-auto">
        <SectionTitle title="Projects" subtitle="What I've been building" />

        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              className="group relative rounded-2xl backdrop-blur-xl bg-white/70 dark:bg-[#2A2218]/70 border border-white/40 dark:border-[#8B6B4F]/15 overflow-hidden hover:shadow-2xl hover:shadow-[#8B6B4F]/10 transition-all duration-700"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              whileHover={{ y: -8 }}
              style={{ perspective: '1000px' }}
            >
              {/* Top gradient bar */}
              <div className={`h-1.5 bg-gradient-to-r ${project.gradient}`} />

              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${project.gradient} flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-all duration-500`}>
                    <project.icon size={20} className="text-white" />
                  </div>
                  <ExternalLink size={16} className="text-[#8B6B4F]/30 group-hover:text-[#8B6B4F] transition-colors" />
                </div>

                <h3 className="text-xl font-bold text-[#6B4F3B] dark:text-[#E6D7C3] mb-1">
                  {project.title}
                </h3>
                <p className="text-xs font-medium text-[#8B6B4F]/60 dark:text-[#E6D7C3]/50 uppercase tracking-wider mb-3">
                  {project.subtitle}
                </p>
                <p className="text-sm text-[#6B4F3B]/70 dark:text-[#E6D7C3]/70 mb-5 leading-relaxed">
                  {project.description}
                </p>

                <div className="space-y-2">
                  {project.features.map((feat, j) => (
                    <motion.div
                      key={feat}
                      className="flex items-center gap-2 text-xs text-[#6B4F3B]/60 dark:text-[#E6D7C3]/50"
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.15 + j * 0.05 + 0.3 }}
                    >
                      <div className="w-1 h-1 rounded-full bg-[#8B6B4F]" />
                      {feat}
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Hover glow */}
              <div className={`absolute inset-0 bg-gradient-to-t ${project.gradient} opacity-0 group-hover:opacity-[0.03] transition-opacity duration-700`} />
            </motion.div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}