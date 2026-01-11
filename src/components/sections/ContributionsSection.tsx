import { motion } from 'framer-motion';
import SectionTitle from '../ui/SectionTitle';
import { useAdmin } from '@/contexts/AdminContext';
import { Lightbulb, Rocket } from 'lucide-react';

const ContributionsSection = () => {
  const { data } = useAdmin();

  return (
    <section className="py-20 relative" id="contributions">
      <div className="container mx-auto px-4">
        <SectionTitle title="Contribuições & Projetos" subtitle="Iniciativas e realizações" />

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contributions */}
          <div>
            <motion.h3
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-2 font-orbitron text-xl font-black text-primary mb-6"
            >
              <Lightbulb className="w-6 h-6" />
              Contribuições
            </motion.h3>

            <div className="space-y-4">
              {data.contributions.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ x: 10 }}
                  className="timeline-card group"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h4 className="font-orbitron font-medium text-foreground group-hover:text-primary transition-colors">
                        {item.title}
                      </h4>
                      <p className="text-sm text-muted-foreground font-rajdhani mt-1">
                        {item.description}
                      </p>
                    </div>
                    <span className="shrink-0 px-3 py-1 rounded-full bg-secondary/20 border border-secondary/40 text-secondary font-orbitron text-xs font-semibold">
                      {item.year}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Projects */}
          <div>
            <motion.h3
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-2 font-orbitron text-xl font-black text-secondary neon-text-purple mb-6"
            >
              <Rocket className="w-6 h-6" />
              Projetos
            </motion.h3>

            <div className="space-y-6">
              {data.projects.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: 30, y: 20 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08, duration: 0.6 }}
                  whileHover={{ x: 10, transition: { duration: 0.3 } }}
                  className="group pb-4 border-b border-secondary/20 hover:border-secondary/40 transition-all duration-300"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h4 className="font-orbitron font-medium text-foreground group-hover:text-secondary transition-colors duration-300">
                        {item.title}
                      </h4>
                      <p className="text-sm text-muted-foreground font-rajdhani mt-1 group-hover:text-foreground/80 transition-colors duration-300">
                        {item.description}
                      </p>
                    </div>
                    <span className="shrink-0 px-3 py-1 rounded-full bg-primary/20 border border-primary/40 text-primary font-orbitron text-xs font-semibold group-hover:bg-primary/30 transition-all duration-300">
                      {item.year}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContributionsSection;
