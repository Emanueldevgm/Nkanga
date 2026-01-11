import { motion } from 'framer-motion';
import SectionTitle from '../ui/SectionTitle';
import { Building2 } from 'lucide-react';

const institutions = [
  { name: 'Universidade Kimpa Vita', role: 'Docente desde 2017', location: 'Uíge, Angola' },
  { name: 'Instituto Superior Politécnico Privado do Uíge', role: 'Docente colaborador desde 2019', location: 'Uíge, Angola' },
  { name: 'GEPE MESCTI', role: 'Consultor em Análise de Dados', location: 'Angola' },
  { name: 'Instituto de Telecomunicação - UBI', role: 'Cientista de Dados', location: 'Covilhã, Portugal' },
  { name: 'Data Technology Academy', role: 'Doutorando', location: 'Florida, EUA' },
  { name: 'Instituto Politécnico da Universidade Kimpa Vita', role: 'Chefe do Centro de Investigação', location: 'Angola' },
];

const InstitutionsSection = () => {
  return (
    <section className="py-20 relative" id="institutions">
      <div className="container mx-auto px-4">
        <SectionTitle title="Instituições Parceiras" subtitle="Colaborações acadêmicas e profissionais" />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {institutions.map((inst, index) => (
            <motion.div
              key={inst.name}
              initial={{ opacity: 0, y: 30, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, y: 0, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.12, duration: 0.6 }}
              whileHover={{ 
                y: -8,
                transition: { duration: 0.3 }
              }}
              className="group cursor-pointer"
            >
              <div className="flex items-start gap-4">
                <motion.div 
                  className="p-3 rounded-lg bg-primary/10 border border-primary/30 group-hover:border-primary/60 group-hover:bg-primary/20 transition-all duration-300"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  <Building2 className="w-6 h-6 text-primary" />
                </motion.div>
                <div className="flex-1">
                  <h3 className="font-orbitron font-bold text-foreground group-hover:text-primary transition-colors duration-300">
                    {inst.name}
                  </h3>
                  <p className="text-sm text-primary font-rajdhani font-medium mt-1 group-hover:text-primary/80 transition-colors duration-300">
                    {inst.role}
                  </p>
                  <p className="text-xs text-muted-foreground font-rajdhani mt-1 group-hover:text-foreground/60 transition-colors duration-300">
                    📍 {inst.location}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InstitutionsSection;
