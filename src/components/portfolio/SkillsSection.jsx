import { useState } from 'react';
import AnimatedSection from './AnimatedSection';
import SectionTitle from './SectionTitle';
import { motion } from 'framer-motion';
import { Code, Box, Database, Wrench, Shield } from 'lucide-react';

const categories = [
  {
    title: 'Programming Languages',
    icon: Code,
    items: ['C', 'Java', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    title: 'Frameworks',
    icon: Box,
    items: ['Node.js', 'Express.js', 'React', 'React Native'],
  },
  {
    title: 'Databases',
    icon: Database,
    items: ['MongoDB', 'Firebase', 'Convex'],
  },
  {
    title: 'Tools',
    icon: Wrench,
    items: ['Git', 'GitHub', 'VS Code'],
  },
  {
    title: 'Core Concepts',
    icon: Shield,
    items: ['REST APIs', 'JWT Authentication', 'Role Based Access Control', 'Modular Architecture', 'API Validation'],
  },
];

export default function SkillsSection() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <AnimatedSection id="skills" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <SectionTitle title="Technical Skills" subtitle="Technologies and tools I work with" />

        {/* Category tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat, i) => (
            <button
              key={cat.title}
              onClick={() => setActiveTab(i)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                activeTab === i
                  ? 'bg-[#6B4F3B] text-white shadow-lg shadow-[#6B4F3B]/20'
                  : 'bg-white/50 dark:bg-[#2A2218]/50 text-[#6B4F3B] dark:text-[#E6D7C3]/70 hover:bg-[#8B6B4F]/10'
              }`}
            >
              <cat.icon size={15} />
              <span className="hidden sm:inline">{cat.title}</span>
            </button>
          ))}
        </div>

        {/* Skills grid */}
        <motion.div
          key={activeTab}
          className="flex flex-wrap gap-3 justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          {categories[activeTab].items.map((skill, i) => (
            <motion.div
              key={skill}
              className="px-5 py-3 rounded-xl backdrop-blur-xl bg-white/60 dark:bg-[#2A2218]/60 border border-white/40 dark:border-[#8B6B4F]/10 hover:shadow-lg hover:shadow-[#8B6B4F]/10 hover:bg-[#6B4F3B] hover:text-white hover:border-[#6B4F3B] transition-all duration-400 cursor-default"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.07 }}
              whileHover={{ y: -3, scale: 1.04 }}
            >
              <span className="font-medium text-[#6B4F3B] dark:text-[#E6D7C3] text-sm group-hover:text-white">{skill}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </AnimatedSection>
  );
}