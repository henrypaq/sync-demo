'use client';

import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';

interface PageContainerProps {
  children: React.ReactNode;
  className?: string;
}

export default function PageContainer({ children, className = '' }: PageContainerProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2 }}
      className={`max-w-7xl mx-auto ${className}`}
    >
      <Card className="bg-white/80 backdrop-blur-sm shadow-lg border-gray-200/50 rounded-xl">
        <div className="p-6">
          {children}
        </div>
      </Card>
    </motion.div>
  );
}
