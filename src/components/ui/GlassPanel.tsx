import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface GlassPanelProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  delay?: number;
}

export default function GlassPanel({ children, className = '', hover = false, delay = 0 }: GlassPanelProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay }}
      className={`glass rounded-2xl shadow-glass ${hover ? 'transition-all duration-500 hover:shadow-glass-hover hover:-translate-y-1' : ''} ${className}`}
    >
      {children}
    </motion.div>
  );
}
