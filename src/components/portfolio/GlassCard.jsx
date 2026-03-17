import { motion } from 'framer-motion';

export default function GlassCard({ children, className = '', hover = true, delay = 0 }) {
  return (
    <motion.div
      className={`
        backdrop-blur-xl bg-white/60 dark:bg-[#2A2218]/60 
        border border-white/40 dark:border-[#8B6B4F]/20
        rounded-2xl shadow-lg shadow-[#8B6B4F]/5
        ${hover ? 'hover:shadow-xl hover:shadow-[#8B6B4F]/10 hover:-translate-y-1' : ''}
        transition-all duration-500 ease-out
        ${className}
      `}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
    >
      {children}
    </motion.div>
  );
}