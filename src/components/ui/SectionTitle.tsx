import { motion } from 'framer-motion';

interface SectionTitleProps {
  title: string;
  subtitle?: string;
}

const SectionTitle = ({ title, subtitle }: SectionTitleProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-center mb-12"
    >
      <h2 className="font-orbitron text-3xl md:text-4xl font-black neon-text mb-2">
        {title}
      </h2>
      {subtitle && (
        <p className="text-muted-foreground font-rajdhani text-lg">
          {subtitle}
        </p>
      )}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="mt-4 h-0.5 w-32 mx-auto bg-gradient-to-r from-transparent via-primary to-transparent"
        style={{ boxShadow: '0 2px 6px hsl(var(--primary) / 0.15)' }}
      />
    </motion.div>
  );
};

export default SectionTitle;
