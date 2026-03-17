import AnimatedSection from './AnimatedSection';
import SectionTitle from './SectionTitle';
import { motion } from 'framer-motion';

const domains = [
  'Backend Engineering',
  'Web Application Development',
  'Artificial Intelligence',
  'Machine Learning',
  'Scalable System Architecture',
];

export default function DomainsSection() {
  return (
    <AnimatedSection id="domains" className="py-24 px-6 bg-[#E6D7C3]/20 dark:bg-[#2A2218]/30">
      <div className="max-w-4xl mx-auto">
        <SectionTitle title="Domains of Interest" subtitle="Areas I'm passionate about" />

        <div className="flex flex-wrap justify-center gap-3">
          {domains.map((domain, i) => (
            <motion.span
              key={domain}
              className="px-6 py-3 rounded-full text-sm font-medium backdrop-blur-xl bg-white/60 dark:bg-[#2A2218]/60 border border-white/40 dark:border-[#8B6B4F]/15 text-[#6B4F3B] dark:text-[#E6D7C3] hover:bg-[#6B4F3B] hover:text-white hover:border-[#6B4F3B] hover:shadow-lg hover:shadow-[#6B4F3B]/20 transition-all duration-500 cursor-default"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.05, y: -2 }}
            >
              {domain}
            </motion.span>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}