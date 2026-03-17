import AnimatedSection from './AnimatedSection';
import SectionTitle from './SectionTitle';
import GlassCard from './GlassCard';
import { motion } from 'framer-motion';
import { GraduationCap, BookOpen } from 'lucide-react';

const coursework = [
  'Data Structures & Algorithms',
  'Object-Oriented Programming',
  'System Design',
  'Design Patterns',
];

export default function EducationSection() {
  return (
    <AnimatedSection id="education" className="py-24 px-6 bg-[#E6D7C3]/20 dark:bg-[#2A2218]/30">
      <div className="max-w-4xl mx-auto">
        <SectionTitle title="Education" subtitle="Academic background" />

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-6 md:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-[#8B6B4F] to-[#E6D7C3]/30" />

          <GlassCard className="ml-14 md:ml-20 p-8 relative" delay={0.2}>
            {/* Timeline dot */}
            <div className="absolute -left-[calc(0.75rem+3.5rem)] md:-left-[calc(0.75rem+5rem)] top-8 w-6 h-6 rounded-full bg-[#8B6B4F] border-4 border-[#F5F1E8] dark:border-[#1A1510] flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-white" />
            </div>

            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#8B6B4F] to-[#6B4F3B] flex items-center justify-center flex-shrink-0">
                <GraduationCap size={22} className="text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#6B4F3B] dark:text-[#E6D7C3]">
                  Bachelor of Technology in Computer Science
                </h3>
                <p className="text-[#8B6B4F]/70 dark:text-[#E6D7C3]/60 text-sm">
                  Maharaja Agrasen Institute of Technology (MAIT), New Delhi
                </p>
                <p className="text-[#8B6B4F]/50 dark:text-[#E6D7C3]/40 text-sm mt-1">2024 – 2028</p>
              </div>
            </div>

            <div className="flex items-center gap-2 mb-5 ml-16">
              <span className="px-3 py-1 rounded-full bg-[#8B6B4F]/10 text-[#6B4F3B] dark:text-[#E6D7C3] text-sm font-semibold">
                CGPA: 8.02
              </span>
            </div>

            <div className="ml-16">
              <div className="flex items-center gap-2 mb-3">
                <BookOpen size={14} className="text-[#8B6B4F]" />
                <span className="text-sm font-medium text-[#6B4F3B] dark:text-[#E6D7C3]">Relevant Coursework</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {coursework.map((course, i) => (
                  <motion.span
                    key={course}
                    className="px-3 py-1.5 rounded-lg bg-white/60 dark:bg-[#2A2218]/60 border border-[#8B6B4F]/10 text-[#6B4F3B]/80 dark:text-[#E6D7C3]/70 text-xs"
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 + 0.3 }}
                  >
                    {course}
                  </motion.span>
                ))}
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
    </AnimatedSection>
  );
}