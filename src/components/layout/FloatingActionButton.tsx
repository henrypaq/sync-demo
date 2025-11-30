'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';

interface FloatingActionButtonProps {
  onClick?: () => void;
  children?: React.ReactNode;
}

export default function FloatingActionButton({ onClick, children }: FloatingActionButtonProps) {
  return (
    <motion.div
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
      className="fixed bottom-6 right-6 z-50"
    >
      <Button
        onClick={onClick}
        className="h-14 w-14 rounded-full bg-purple-600 hover:bg-purple-700 shadow-lg"
        size="icon"
      >
        {children || <Plus className="h-6 w-6" />}
      </Button>
    </motion.div>
  );
}


