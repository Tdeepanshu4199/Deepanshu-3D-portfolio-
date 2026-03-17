import { motion } from 'framer-motion';
import { ArrowDown, FolderOpen, Mail, FileDown } from 'lucide-react';
import ThreeScene from './ThreeScene';

export default function HeroSection() {
  const scrollTo = (id) => document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <ThreeScene />

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#F5F1E8]/30 via-transparent to-[#F5F1E8] dark:from-[#1A1510]/30 dark:via-transparent dark:to-[#1A1510] z-[1]" />

      <div className="relative z-10 text-center px-6 max-w-3xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            className="inline-block mb-6 px-4 py-1.5 rounded-full border border-[#8B6B4F]/20 bg-white/40 dark:bg-[#2A2218]/40 backdrop-blur-sm"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <span className="text-sm text-[#8B6B4F] dark:text-[#E6D7C3]/80">✦ Available for opportunities</span>
          </motion.div>

          <motion.h1
            className="text-5xl md:text-7xl font-bold text-[#6B4F3B] dark:text-[#F5F1E8] mb-4 leading-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.7 }}
          >
            Deepanshu
            <br />
            <span className="text-[#8B6B4F]/60 dark:text-[#E6D7C3]/50">Tripathi</span>
          </motion.h1>

          <motion.p
            className="text-lg md:text-xl text-[#8B6B4F] dark:text-[#E6D7C3]/80 mb-3 font-medium"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            Backend Developer · Computer Science Student
          </motion.p>

          <motion.p
            className="text-[#8B6B4F]/60 dark:text-[#E6D7C3]/50 mb-10 max-w-md mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            Building scalable backend systems and intelligent web applications.
          </motion.p>

          <motion.div
            className="flex flex-wrap justify-center gap-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
          >
            <button
              onClick={() => scrollTo('#projects')}
              className="flex items-center gap-2 px-6 py-3 bg-[#6B4F3B] text-white rounded-full hover:bg-[#5A4030] transition-all duration-300 hover:shadow-lg hover:shadow-[#6B4F3B]/20"
            >
              <FolderOpen size={16} /> View Projects
            </button>
            <button
              onClick={() => scrollTo('#contact')}
              className="flex items-center gap-2 px-6 py-3 border border-[#8B6B4F]/30 text-[#6B4F3B] dark:text-[#E6D7C3] rounded-full hover:bg-[#8B6B4F]/10 transition-all duration-300 backdrop-blur-sm"
            >
              <Mail size={16} /> Contact Me
            </button>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-6 py-3 border border-[#8B6B4F]/30 text-[#6B4F3B] dark:text-[#E6D7C3] rounded-full hover:bg-[#8B6B4F]/10 transition-all duration-300 backdrop-blur-sm"
            >
              <FileDown size={16} /> View Resume
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <ArrowDown size={20} className="text-[#8B6B4F]/40" />
        </motion.div>
      </div>
    </section>
  );
}