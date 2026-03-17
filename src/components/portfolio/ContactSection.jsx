import AnimatedSection from './AnimatedSection';
import SectionTitle from './SectionTitle';
import GlassCard from './GlassCard';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Linkedin, Github } from 'lucide-react';

const contactItems = [
  { icon: Mail, label: 'Email', value: 'tdeepanshu.419@gmail.com', href: 'mailto:tdeepanshu.419@gmail.com' },
  { icon: Phone, label: 'Phone', value: '+91 7011353405', href: 'tel:+917011353405' },
  { icon: MapPin, label: 'Location', value: 'New Delhi, India', href: null },
];

export default function ContactSection() {
  return (
    <AnimatedSection id="contact" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <SectionTitle title="Get in Touch" subtitle="Let's connect and build something great" />

        <GlassCard className="p-8 md:p-10">
          <div className="grid md:grid-cols-2 gap-10">
            <div>
              <h3 className="text-lg font-semibold text-[#6B4F3B] dark:text-[#E6D7C3] mb-6">Contact Info</h3>
              <div className="space-y-5">
                {contactItems.map((item, i) => (
                  <motion.div
                    key={item.label}
                    className="flex items-center gap-4"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 + 0.2 }}
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#8B6B4F]/10 flex items-center justify-center flex-shrink-0">
                      <item.icon size={16} className="text-[#8B6B4F]" />
                    </div>
                    <div>
                      <p className="text-xs text-[#8B6B4F]/50 dark:text-[#E6D7C3]/40">{item.label}</p>
                      {item.href ? (
                        <a href={item.href} className="text-sm text-[#6B4F3B] dark:text-[#E6D7C3] hover:text-[#8B6B4F] transition-colors">
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-sm text-[#6B4F3B] dark:text-[#E6D7C3]">{item.value}</p>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-center gap-3">
              <a
                href="mailto:tdeepanshu.419@gmail.com"
                className="flex items-center justify-center gap-2 px-6 py-3 bg-[#6B4F3B] text-white rounded-xl hover:bg-[#5A4030] transition-all duration-300 hover:shadow-lg hover:shadow-[#6B4F3B]/20"
              >
                <Mail size={16} /> Email Me
              </a>
              <a
                href="https://www.linkedin.com/in/deepanshu-tripathi-9a5753342"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-6 py-3 border border-[#8B6B4F]/30 text-[#6B4F3B] dark:text-[#E6D7C3] rounded-xl hover:bg-[#8B6B4F]/10 transition-all duration-300"
              >
                <Linkedin size={16} /> LinkedIn
              </a>
              <a
                href="https://github.com/Tdeepanshu4199"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-6 py-3 border border-[#8B6B4F]/30 text-[#6B4F3B] dark:text-[#E6D7C3] rounded-xl hover:bg-[#8B6B4F]/10 transition-all duration-300"
              >
                <Github size={16} /> GitHub
              </a>
            </div>
          </div>
        </GlassCard>
      </div>
    </AnimatedSection>
  );
}