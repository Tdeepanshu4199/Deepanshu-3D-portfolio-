import AnimatedSection from './AnimatedSection';
import SectionTitle from './SectionTitle';
import { motion } from 'framer-motion';
import { Award } from 'lucide-react';

const certs = [
  {
    title: 'Oracle Cloud Infrastructure 2025 Certified Generative AI Professional',
    issuer: 'Oracle',
  },
  {
    title: 'Artificial Intelligence Fundamentals',
    issuer: 'IBM SkillsBuild',
  },
];

export default function CertificationsSection() {
  return (
    <AnimatedSection id="certifications" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <SectionTitle title="Certifications" subtitle="Professional credentials" />

        <div className="grid sm:grid-cols-2 gap-5">
          {certs.map((cert, i) => (
            <motion.div
              key={cert.title}
              className="group p-6 rounded-2xl backdrop-blur-xl bg-white/60 dark:bg-[#2A2218]/60 border border-white/40 dark:border-[#8B6B4F]/10 hover:shadow-lg hover:shadow-[#8B6B4F]/10 transition-all duration-500"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              whileHover={{ y: -4, scale: 1.01 }}
            >
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#8B6B4F] to-[#6B4F3B] flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                  <Award size={18} className="text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-[#6B4F3B] dark:text-[#E6D7C3] text-sm leading-snug mb-1">
                    {cert.title}
                  </h3>
                  <p className="text-xs text-[#8B6B4F]/50 dark:text-[#E6D7C3]/40">{cert.issuer}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}