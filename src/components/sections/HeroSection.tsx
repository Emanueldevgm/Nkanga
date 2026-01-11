import { motion } from 'framer-motion';
import { Download, ExternalLink } from 'lucide-react';
import { useAdmin } from '@/contexts/AdminContext';

const HeroSection = () => {
  const { data } = useAdmin();

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-16 cyber-grid overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full"
          style={{
            background: 'radial-gradient(circle, hsl(var(--primary) / 0.1) 0%, transparent 70%)',
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 4, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full"
          style={{
            background: 'radial-gradient(circle, hsl(var(--secondary) / 0.1) 0%, transparent 70%)',
          }}
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.5, 0.3, 0.5],
          }}
          transition={{ duration: 4, repeat: Infinity }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-12">
          {/* Avatar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="relative order-first lg:order-none flex-shrink-0"
          >
            <div className="relative w-56 h-56 sm:w-64 sm:h-64 md:w-72 md:h-72 lg:w-80 lg:h-80 rounded-full overflow-hidden gradient-border pulse-glow">
              <div className="absolute inset-1 rounded-full overflow-hidden bg-card">
                {data.profileImageUrl ? (
                  <img
                    src={data.profileImageUrl}
                    alt="Nkanga Pedro"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/20 to-secondary/20">
                    <span className="font-orbitron text-6xl sm:text-7xl md:text-8xl font-bold neon-text">NP</span>
                  </div>
                )}
              </div>
            </div>
            {/* Orbiting element */}
            <motion.div
              className="absolute -right-2 top-1/2 w-4 h-4 rounded-full bg-primary"
              style={{ boxShadow: '0 4px 8px hsl(var(--primary) / 0.2)', transformOrigin: '-100px 0' }}
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
            />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-center lg:text-left flex-1"
          >
            <motion.h1
              className="font-orbitron text-4xl md:text-5xl lg:text-6xl font-black mb-4 neon-text"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              Nkanga Pedro
            </motion.h1>

            <motion.div
              className="flex flex-wrap justify-center lg:justify-start gap-2 mb-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              {['Data Science', 'Teacher', 'AI-Based Decision Making', 'Ph.D Student'].map((title, i) => (
                <span
                  key={title}
                  className={`px-3 py-1 rounded-full text-sm font-rajdhani font-medium border ${
                    i % 2 === 0
                      ? 'border-primary/50 text-primary'
                      : 'border-secondary/50 text-secondary'
                  }`}
                >
                  {title}
                </span>
              ))}
            </motion.div>

            {/* IDs */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <a
                href={`https://www.cienciavitae.pt/portal/${data.externalLinks.cienciaId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors group"
              >
                <ExternalLink size={16} className="group-hover:animate-pulse" />
                <span className="font-rajdhani">Ciência ID: {data.externalLinks.cienciaId}</span>
              </a>
              <a
                href={`https://orcid.org/${data.externalLinks.orcid}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors group"
              >
                <ExternalLink size={16} className="group-hover:animate-pulse" />
                <span className="font-rajdhani">ORCID iD: {data.externalLinks.orcid}</span>
              </a>
            </motion.div>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <motion.a
                href="/Nkanga CV .pdf"
                download
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-gradient-to-r from-primary to-secondary text-white dark:text-white font-orbitron font-bold hover:shadow-lg hover:shadow-primary/50 transition-all duration-300 dark:bg-gradient-to-r dark:from-primary dark:to-secondary bg-white dark:bg-gradient-to-r dark:from-primary dark:to-secondary text-blue-600 dark:text-white"
              >
                <Download size={18} />
                <span className="text-blue-600 dark:text-white">Baixar Currículo</span>
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 rounded-full border-2 border-primary/50 flex items-start justify-center p-2">
          <motion.div
            className="w-1 h-2 bg-primary rounded-full"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
