import { motion } from 'framer-motion';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import SectionTitle from '@/components/ui/SectionTitle';
import { GraduationCap, Calendar, BookOpen } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

const teachingExperience = [
  {
    period: '2017 - Presente',
    institution: 'Universidade Kimpa Vita',
    department: 'Departamento de Engenharia Informática',
    course: 'Licenciatura em Engenharia Informática',
    subjects: ['Base de Dados', 'Método de Concepção de Sistema de Informação', 'Inteligência Artificial'],
  },
  {
    period: '2019 - Presente',
    institution: 'Instituto Superior Politécnico Privado do Uíge',
    department: 'Departamento de Engenharia e Tecnologia',
    course: 'Engenharia e Tecnologia',
    subjects: ['Base de Dados', 'Sistema de Gestão de Base de Dados', 'Administração de Base de Dados', 'Sistemas Inteligentes'],
  },
  {
    period: '2017',
    institution: 'Universidade Kimpa Vita',
    department: 'Monitor e Técnico de TI',
    course: 'Início de Carreira',
    subjects: ['Docência', 'Suporte Técnico de TI'],
  },
];

const Teaching = () => {
  return (
    <>
      <Helmet>
        <title>Experiência de Ensino | Nkanga Pedro</title>
        <meta name="description" content="Experiência de ensino de Nkanga Pedro em universidades de Angola e Portugal." />
      </Helmet>
      
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="min-h-screen"
      >
        <Navbar />
        <main className="pt-24 pb-20">
          <div className="container mx-auto px-4">
            <SectionTitle 
              title="Experiência de Ensino" 
              subtitle="Trajetória acadêmica e docência" 
            />

            <div className="max-w-4xl mx-auto space-y-6">
              {teachingExperience.map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50, y: 30 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.12, duration: 0.6, ease: 'easeOut' }}
                  whileHover={{ 
                    y: -8,
                    transition: { duration: 0.3 }
                  }}
                  className="group pb-6 border-b border-primary/20 hover:border-primary/40 transition-all duration-300"
                >
                  {/* Header */}
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-primary/10 border border-primary/30">
                        <GraduationCap className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-orbitron font-bold text-lg text-foreground group-hover:neon-text transition-all">
                          {exp.institution}
                        </h3>
                        <p className="text-sm text-muted-foreground font-rajdhani">
                          {exp.department}
                        </p>
                      </div>
                    </div>
                    <span className="flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/20 border border-secondary/40 text-secondary font-orbitron text-sm font-semibold">
                      <Calendar className="w-4 h-4" />
                      {exp.period}
                    </span>
                  </div>

                  {/* Course */}
                  <div className="flex items-center gap-2 mb-4">
                    <BookOpen className="w-4 h-4 text-primary" />
                    <span className="text-primary font-rajdhani font-medium">{exp.course}</span>
                  </div>

                  {/* Subjects */}
                  <div className="flex flex-wrap gap-2">
                    {exp.subjects.map((subject) => (
                      <span
                        key={subject}
                        className="px-3 py-1 rounded-full text-xs font-rajdhani font-medium bg-muted/50 border border-border/50 text-muted-foreground hover:border-primary/50 hover:text-primary transition-colors"
                      >
                        {subject}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Additional Info */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-12 max-w-4xl mx-auto glass-card p-8 text-center"
            >
              <h3 className="font-orbitron text-xl font-semibold text-primary mb-4">
                Outras Atividades Acadêmicas
              </h3>
              <ul className="text-muted-foreground font-rajdhani text-lg space-y-2">
                <li>• Participação em dezenas de mesas de júri de trabalhos de licenciatura</li>
                <li>• Secretário e posteriormente Chefe do Departamento de Engenharia Informática</li>
                <li>• Co-relator da proposta inicial de reforma do currículo acadêmico (2017)</li>
                <li>• Formador de ferramentas de IA para pesquisa científica e acadêmica</li>
              </ul>
            </motion.div>
          </div>
        </main>
        <Footer />
      </motion.div>
    </>
  );
};

export default Teaching;
