'use client';

import { motion } from 'framer-motion';
import Navbar from './Navbar';
import { DemoProvider } from '@/contexts/DemoContext';

interface MainLayoutProps {
  children: React.ReactNode;
}

export default function MainLayout({ children }: MainLayoutProps) {
  return (
    <DemoProvider>
      <div className="min-h-screen bg-gradient-to-b from-[#e2e8f0] via-[#cbd5e1] to-[#94a3b8] transition-all duration-500">
        <Navbar />
        <motion.main
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="p-6"
        >
          {children}
        </motion.main>
      </div>
    </DemoProvider>
  );
}
