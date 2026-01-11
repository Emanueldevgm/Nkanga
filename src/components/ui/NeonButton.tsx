import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface NeonButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary';
  className?: string;
  icon?: ReactNode;
}

const NeonButton = ({ children, onClick, variant = 'primary', className = '', icon }: NeonButtonProps) => {
  const baseClasses = "relative px-6 py-3 font-orbitron font-semibold text-sm tracking-wider uppercase rounded-lg overflow-hidden transition-all duration-300";
  const variants = {
    primary: "border-2 border-primary text-primary bg-white dark:bg-[#0A3560] dark:text-[#0D7FFF] dark:border-[#0D7FFF] hover:bg-primary dark:hover:bg-[#0D7FFF] hover:text-white dark:hover:text-[#051F47]",
    secondary: "border-2 border-secondary text-secondary bg-white dark:bg-[#0A3560] dark:text-[#4DA6FF] dark:border-[#4DA6FF] hover:bg-secondary dark:hover:bg-[#4DA6FF] hover:text-white dark:hover:text-[#051F47]",
  };

  return (
    <motion.button
      onClick={onClick}
      className={`${baseClasses} ${variants[variant]} ${className}`}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <span className="relative z-10 flex items-center justify-center gap-2">
        {icon}
        {children}
      </span>
    </motion.button>
  );
};

export default NeonButton;
