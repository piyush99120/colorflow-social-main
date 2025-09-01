import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

interface SectionHeaderProps {
  title: string;
  showSeeAll?: boolean;
  onSeeAll?: () => void;
  delay?: number;
}

export const SectionHeader = ({ title, showSeeAll = false, onSeeAll, delay = 0 }: SectionHeaderProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className="flex items-center justify-between mb-6"
    >
      <h2 className="text-2xl font-bold text-heading">{title}</h2>
      
      {showSeeAll && (
        <Button
          variant="ghost"
          onClick={onSeeAll}
          className="text-primary hover:text-primary-glow group"
        >
          See All
          <ArrowRight 
            size={16} 
            className="ml-1 group-hover:translate-x-1 transition-transform duration-200"
          />
        </Button>
      )}
    </motion.div>
  );
};