import AnimatedSection from './AnimatedSection';
import SectionTitle from './SectionTitle';
import GlassCard from './GlassCard';
import { motion } from 'framer-motion';
import { Server, Globe, Brain, Layers } from 'lucide-react';

const focuses = [
  { icon: Server, label: 'Backend Engineering', color: 'from-[#8B6B4F] to-[#6B4F3B]' },
  { icon: Globe, label: 'Web Application Development', color: 'from-[#6B4F3B] to-[#8B6B4F]' },
  { icon: Brain, label: 'AI Systems', color: 'from-[#8B6B4F] to-[#C4A882]' },
  { icon: Layers, label: 'Scalable Architecture', color: 'from-[#C4A882] to-[#8B6B4F]' },
];

export default function AboutSection() {
  return (
    <AnimatedSection id="about" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <SectionTitle title="About Me" subtitle="A brief introduction" />

        <div className="grid md:grid-cols-2 gap-10 items-start">
          <GlassCard className="p-8">
            <p className="text-[#6B4F3B]/80 dark:text-[#E6D7C3]/80 leading-relaxed text-base">
              I am a Computer Science undergraduate with a strong interest in backend development 
              and building scalable web applications.

              I have experience working with Node.js, Express, and MongoDB to design secure APIs, 
              implement authentication systems, and build real-world projects from scratch.
            </p>
            <div className="mt-6 flex gap-6 text-sm text-[#8B6B4F]/60 dark:text-[#E6D7C3]/50">
              <div>
                <span className="block text-2xl font-bold text-[#6B4F3B] dark:text-[#E6D7C3]">3+</span>
                Projects Built
              </div>
              <div>
                <span className="block text-2xl font-bold text-[#6B4F3B] dark:text-[#E6D7C3]">8.02</span>
                CGPA
              </div>
              <div>
                <span className="block text-2xl font-bold text-[#6B4F3B] dark:text-[#E6D7C3]">2+</span>
                Certifications
              </div>
            </div>
          </GlassCard>

          <div className="grid grid-cols-2 gap-4">
            {focuses.map((item, i) => (
              <motion.div
                key={item.label}
                className="group p-5 rounded-2xl bg-white/50 dark:bg-[#2A2218]/50 border border-white/30 dark:border-[#8B6B4F]/10 backdrop-blur-sm hover:shadow-lg hover:shadow-[#8B6B4F]/5 transition-all duration-500"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 + 0.2 }}
                whileHover={{ y: -4 }}
              >
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300`}>
                  <item.icon size={18} className="text-white" />
                </div>
                <p className="text-sm font-medium text-[#6B4F3B] dark:text-[#E6D7C3]">{item.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}