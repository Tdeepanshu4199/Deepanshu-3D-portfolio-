import { motion } from 'framer-motion';

export default function SectionTitle({ title, subtitle }) {
  return (
    <div className="text-center mb-16">
      <motion.h2
        className="text-3xl md:text-4xl font-bold text-[#6B4F3B] dark:text-[#E6D7C3] mb-3"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          className="text-[#8B6B4F]/70 dark:text-[#E6D7C3]/60 text-lg max-w-xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {subtitle}
        </motion.p>
      )}
      <motion.div
        className="w-16 h-1 bg-gradient-to-r from-[#8B6B4F] to-[#E6D7C3] mx-auto mt-4 rounded-full"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.3 }}
      />
    </div>
  );
}