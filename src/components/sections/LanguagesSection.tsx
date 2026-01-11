import { motion } from 'framer-motion';
import SectionTitle from '../ui/SectionTitle';

const languages = [
  { name: 'Português', level: 'Materna', flag: '🇵🇹', percent: 100 },
  { name: 'Francês', level: 'Intermediário', flag: '🇫🇷', percent: 60 },
  { name: 'Inglês', level: 'Básico', flag: '🇬🇧', percent: 40 },
  { name: 'Kikongo', level: 'Intermediário', flag: '🇦🇴', percent: 60 },
  { name: 'Lingala', level: 'Intermediário', flag: '🇨🇩', percent: 60 },
  { name: 'Árabe', level: 'Básico', flag: '🇸🇦', percent: 30 },
];

const LanguagesSection = () => {
  return (
    <section className="py-20 relative" id="languages">
      <div className="container mx-auto px-4">
        <SectionTitle title="Línguas" subtitle="Competências linguísticas" />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {languages.map((lang, index) => (
            <motion.div
              key={lang.name}
              initial={{ opacity: 0, y: 30, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, y: 0, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.12, duration: 0.6, ease: 'easeOut' }}
              whileHover={{ y: -5, transition: { duration: 0.3 } }}
              className="group"
            >
              <div className="flex items-center gap-4 mb-4">
                <motion.span 
                  className="text-4xl"
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  {lang.flag}
                </motion.span>
                <div className="flex-1">
                  <h3 className="font-orbitron font-bold text-foreground group-hover:text-primary transition-colors duration-300">{lang.name}</h3>
                  <p className="text-sm text-muted-foreground font-rajdhani group-hover:text-foreground/70 transition-colors duration-300">{lang.level}</p>
                </div>
              </div>
              
              {/* Progress bar com percentagem */}
              <div className="space-y-2">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-rajdhani text-muted-foreground uppercase tracking-wider">Proficiência</span>
                  <motion.span 
                    className="text-sm font-orbitron font-bold text-primary"
                    initial={{ opacity: 0, scale: 0.5 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.12 + 0.5, duration: 0.6 }}
                  >
                    {lang.percent}%
                  </motion.span>
                </div>
                
                {/* Barra de progresso */}
                <div className="relative h-3 bg-muted rounded-full overflow-hidden border border-primary/20 group-hover:border-primary/40 transition-all duration-300">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${lang.percent}%` }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.12 + 0.3, duration: 0.8, ease: 'easeOut' }}
                    className="h-full bg-gradient-to-r from-cyan-400 via-emerald-400 to-cyan-400 rounded-full relative"
                    style={{
                      boxShadow: '0 0 16px #06b6d4, inset 0 1px 2px rgba(6, 182, 212, 0.3)'
                    }}
                  >
                    {/* Shimmer effect */}
                    <motion.div
                      animate={{ x: ['0%', '100%'] }}
                      transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                    />
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LanguagesSection;
