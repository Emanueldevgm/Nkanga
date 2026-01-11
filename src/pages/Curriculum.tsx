import { motion } from 'framer-motion';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import SectionTitle from '@/components/ui/SectionTitle';
import { GraduationCap, Briefcase, Award, BookOpen, Code2, Users, FileText, Lightbulb, CheckCircle } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

const Curriculum = () => {
  const education = [
    {
      degree: 'Doutoramento em Engenharia Informática',
      institution: 'Universidade da Beira Interior (UBI/Portugal)',
      year: '2024 - 2028',
      status: 'Em curso',
      specialization: 'Especialização em IA-Based Making Decision',
      thesis: 'Adequação da Agentic AI para a Personalização curricular: um contributo para o desenvolvimento educativo em Angola',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      degree: 'Mestrado em Engenharia Informática',
      institution: 'Universidade da Beira Interior (UBI/Portugal)',
      year: '2022 - 2024',
      status: 'Concluído',
      specialization: 'Especialização em Data Science e Inteligência Artificial',
      grade: '15',
      thesis: 'Utilização de técnicas de aprendizagem automática em contexto académico para tipificação do risco de abandono escolar',
      color: 'from-purple-500 to-pink-500',
    },
    {
      degree: 'Licenciatura em Engenharia Informática',
      institution: 'Universidade Kimpa Vita (UNIKIVI/Angola)',
      year: '2012 - 2015',
      status: 'Concluído',
      specialization: 'Especialização em Engenharia de software',
      grade: '15',
      thesis: 'Desenvolvimento e implementação de um aplicativo de chat utilizando a criptografia RSA com 1024bit',
      color: 'from-green-500 to-emerald-500',
    },
  ];

  const experience = [
    {
      role: 'Assistente Estagiário (Docente Universitário)',
      institution: 'Universidade Kimpa Vita (Angola)',
      period: '2024 - Atual',
      type: 'Docência',
      color: 'from-primary to-secondary',
    },
    {
      role: 'Assistente (Docente Ensino Superior Politécnico)',
      institution: 'Instituto Superior Politécnico Privado do Uíge (Angola)',
      period: '2024 - Atual',
      type: 'Docência',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      role: 'Assistente (Docente Ensino Superior Politécnico)',
      institution: 'Universidade Kimpa Vita (Angola)',
      period: '2017 - 2022',
      type: 'Docência',
      color: 'from-purple-500 to-pink-500',
    },
    {
      role: 'Monitor (Docente Ensino Superior Politécnico)',
      institution: 'Universidade Kimpa Vita (Angola)',
      period: '2014 - 2017',
      type: 'Docência',
      color: 'from-green-500 to-emerald-500',
    },
    {
      role: 'Dirigente de laboratório, instituto, museu, centro ou observatório',
      institution: 'Universidade Kimpa Vita (Angola)',
      period: '2025/02 - Atual',
      type: 'Cargos',
      color: 'from-orange-500 to-red-500',
    },
    {
      role: 'Chefe de Departamento do Curso',
      institution: 'Universidade Kimpa Vita (Angola)',
      period: '2019 - 2022',
      type: 'Cargos',
      color: 'from-indigo-500 to-purple-500',
    },
  ];

  const publications = [
    {
      title: 'Utilização de técnicas de aprendizagem automática para tipificação do risco de abandono escolar',
      authors: 'Pedro, Nkanga; Fazendeiro, Paulo',
      venue: 'ICEUBI International Congress on Engineering 2024',
      year: '2024',
      type: 'Artigo em Conferência',
      doi: 'https://doi.org/10.54499/UIDB/50008/2020',
    },
    {
      title: 'IMPACTO DA POLÍTICA MONETÁRIA SOBRE A ECONOMIA ANGOLANA NO PERÍODO DE 2000 A 2014',
      authors: 'Miguel, Mbemba Jacques; Pedro, Nkanga',
      venue: 'REVISTA FOCO 18(6)',
      year: '2025',
      type: 'Artigo em Revista',
      doi: 'https://doi.org/10.54751/revistafoco.v18n6-2',
    },
    {
      title: 'Criação de um portal de dados para Angola: uma proposta para a transparência, desenvolvimento e inovação',
      authors: 'Pedro, Nkanga',
      venue: 'RCMOS - Revista Científica Multidisciplinar O Saber',
      year: '2025',
      type: 'Artigo em Revista',
      doi: 'https://doi.org/10.51473/rcmos.v1i1.2025.1046',
    },
    {
      title: 'Inclusive Education with AI: Supporting Special Needs and Overcoming Language Barriers',
      authors: 'Pedro, Nkanga; Fazendeiro, Paulo',
      venue: 'AI in Early Education: Integrating Artificial Intelligence for Inclusive and Effective Learning',
      year: '2025',
      type: 'Capítulo de Livro',
    },
  ];

  const disciplines = [
    { name: 'Base de Dados e Inteligência Artificial', institution: 'Universidade Kimpa Vita', course: 'Engenharia Informática', period: '2024 - Atual' },
    { name: 'Base de Dados, SGBD, Administração de Base de Dados e Sistemas Inteligentes', institution: 'Instituto Superior Politécnico Privado do Uíge', course: 'Engenharia Informática', period: '2024 - Atual' },
    { name: 'Informática aplicada à Engenharia hidráulica', institution: 'Universidade Kimpa Vita', course: 'Engenharia Hidráulica', period: '2021 - 2022' },
    { name: 'Bases de dados, POO, Lógica de Programação', institution: 'Universidade Kimpa Vita', course: 'Informática', period: '2017 - 2022' },
  ];

  const projects = [
    {
      title: 'Processos em instituições de ensino superior assistidos por IA',
      role: 'Investigador Responsável',
      period: '2024/01 - 2026/12',
      financing: 'MISCTI',
      status: 'Em avaliação',
    },
    {
      title: 'Utilização de técnicas de aprendizagem automática em contexto académico para tipificação do risco abandono escolar',
      role: 'Investigador',
      period: '2023 - 2024',
      financing: 'Fundação para a Ciência e a Tecnologia, Portugal',
      status: 'Concluído',
    },
  ];

  const achievements = [
    {
      title: 'Docente Revelação do Ano',
      year: '2019',
      institution: 'Universidade Kimpa Vita, Angola',
      icon: Award,
    },
  ];

  return (
    <>
      <Helmet>
        <title>Currículo Detalhado | Nkanga Pedro</title>
        <meta name="description" content="Currículo completo e detalhado de Nkanga Pedro" />
      </Helmet>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-screen">
        <Navbar />
        <main className="pt-24 pb-20">
          <div className="container mx-auto px-4">
            <SectionTitle title="Currículo Profissional" subtitle="Trajetória completa e detalhada" />

            {/* Education Timeline */}
            <motion.section initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="max-w-4xl mx-auto mb-20">
              <motion.h2 initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="font-orbitron text-2xl font-bold text-primary mb-12 flex items-center gap-3">
                <GraduationCap className="w-6 h-6" />
                Formação Académica
              </motion.h2>

              <div className="space-y-8">
                {education.map((edu, index) => (
                  <motion.div key={index} initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50, y: 20 }} whileInView={{ opacity: 1, x: 0, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1, duration: 0.6 }} className="relative pl-8 pb-8 border-l-4 border-primary/30 hover:border-primary/60 transition-all duration-300 group">
                    <motion.div className={`absolute -left-4 top-0 w-7 h-7 rounded-full bg-gradient-to-r ${edu.color} border-4 border-background shadow-lg`} whileHover={{ scale: 1.2 }} transition={{ type: 'spring', stiffness: 300 }} />

                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <motion.span initial={{ scale: 0, rotate: -180 }} whileInView={{ scale: 1, rotate: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 + 0.2, type: 'spring', stiffness: 200 }} className={`inline-block px-4 py-1 rounded-full bg-gradient-to-r ${edu.color} text-white font-orbitron text-xs font-bold mb-2`}>
                          {edu.year}
                        </motion.span>
                        <span className="ml-3 px-3 py-1 rounded-full bg-muted/50 text-muted-foreground font-rajdhani text-xs font-semibold">
                          {edu.status}
                        </span>
                      </div>
                      {edu.grade && <span className="font-orbitron text-lg font-bold text-primary">{edu.grade}/20</span>}
                    </div>

                    <motion.h3 className="font-orbitron font-bold text-lg text-foreground group-hover:text-primary transition-colors duration-300 mb-1" whileHover={{ x: 5 }}>
                      {edu.degree}
                    </motion.h3>

                    <p className="text-primary font-rajdhani font-medium mb-2">{edu.institution}</p>
                    <p className="text-muted-foreground font-rajdhani text-sm mb-2">📚 {edu.specialization}</p>
                    <p className="text-muted-foreground font-rajdhani italic text-sm">"{edu.thesis}"</p>
                  </motion.div>
                ))}
              </div>
            </motion.section>

            {/* Experience Timeline */}
            <motion.section initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="max-w-4xl mx-auto mb-20">
              <motion.h2 initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="font-orbitron text-2xl font-bold text-secondary mb-12 flex items-center gap-3">
                <Briefcase className="w-6 h-6" />
                Percurso Profissional
              </motion.h2>

              <div className="space-y-6">
                {experience.map((exp, index) => (
                  <motion.div key={index} initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50, y: 20 }} whileInView={{ opacity: 1, x: 0, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08, duration: 0.6 }} className="relative pl-8 pb-6 border-l-4 border-secondary/30 hover:border-secondary/60 transition-all duration-300 group">
                    <motion.div className={`absolute -left-4 top-0 w-7 h-7 rounded-full bg-gradient-to-r ${exp.color} border-4 border-background shadow-lg`} whileHover={{ scale: 1.2 }} transition={{ type: 'spring', stiffness: 300 }} />

                    <motion.span initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: index * 0.08 + 0.2 }} className={`inline-block px-4 py-1 rounded-full bg-gradient-to-r ${exp.color} text-white font-orbitron text-xs font-bold mb-2`}>
                      {exp.period}
                    </motion.span>

                    <motion.h3 className="font-orbitron font-bold text-foreground group-hover:text-secondary transition-colors duration-300 mb-1" whileHover={{ x: 5 }}>
                      {exp.role}
                    </motion.h3>

                    <p className="text-secondary font-rajdhani font-medium">{exp.institution}</p>
                    <span className="text-xs text-muted-foreground font-rajdhani uppercase">{exp.type}</span>
                  </motion.div>
                ))}
              </div>
            </motion.section>

            {/* Disciplines */}
            <motion.section initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.4 }} className="max-w-4xl mx-auto mb-20">
              <motion.h2 initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.4 }} className="font-orbitron text-2xl font-bold text-primary mb-12 flex items-center gap-3">
                <BookOpen className="w-6 h-6" />
                Disciplinas Lecionadas
              </motion.h2>

              <div className="space-y-4">
                {disciplines.map((disc, index) => (
                  <motion.div key={index} initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }} className="p-4 rounded-lg border border-primary/20 hover:border-primary/50 transition-all duration-300 group">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <motion.h3 className="font-orbitron font-bold text-foreground group-hover:text-primary transition-colors mb-1" whileHover={{ x: 5 }}>
                          {disc.name}
                        </motion.h3>
                        <p className="text-sm text-primary font-rajdhani font-medium">{disc.institution}</p>
                        <p className="text-xs text-muted-foreground font-rajdhani">{disc.course}</p>
                      </div>
                      <span className="px-3 py-1 rounded-full bg-primary/10 text-primary font-rajdhani text-xs font-bold whitespace-nowrap">
                        {disc.period}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.section>

            {/* Projects */}
            <motion.section initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.4 }} className="max-w-4xl mx-auto mb-20">
              <motion.h2 initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.4 }} className="font-orbitron text-2xl font-bold text-secondary mb-12 flex items-center gap-3">
                <Code2 className="w-6 h-6" />
                Projetos de Investigação
              </motion.h2>

              <div className="space-y-6">
                {projects.map((proj, index) => (
                  <motion.div key={index} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.12 }} className="p-6 rounded-lg border border-secondary/20 hover:border-secondary/50 transition-all duration-300 bg-secondary/5">
                    <div className="flex items-start justify-between mb-3">
                      <motion.h3 className="font-orbitron font-bold text-foreground group-hover:text-secondary transition-colors flex-1" whileHover={{ x: 5 }}>
                        {proj.title}
                      </motion.h3>
                      <span className={`px-3 py-1 rounded-full text-white font-orbitron text-xs font-bold whitespace-nowrap ml-2 ${proj.status === 'Concluído' ? 'bg-green-500' : 'bg-blue-500'}`}>
                        {proj.status}
                      </span>
                    </div>
                    <p className="text-secondary font-rajdhani font-medium mb-2">{proj.role}</p>
                    <p className="text-muted-foreground font-rajdhani text-sm mb-2">⏱️ {proj.period}</p>
                    <p className="text-muted-foreground font-rajdhani text-sm">💰 {proj.financing}</p>
                  </motion.div>
                ))}
              </div>
            </motion.section>

            {/* Publications */}
            <motion.section initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.6 }} className="max-w-4xl mx-auto mb-20">
              <motion.h2 initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.6 }} className="font-orbitron text-2xl font-bold text-primary mb-12 flex items-center gap-3">
                <FileText className="w-6 h-6" />
                Publicações Científicas
              </motion.h2>

              <div className="space-y-6">
                {publications.map((pub, index) => (
                  <motion.div key={index} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }} className="p-6 rounded-lg border border-primary/20 hover:border-primary/50 transition-all duration-300 group">
                    <div className="flex items-start gap-3 mb-3">
                      <span className="px-3 py-1 rounded-full bg-primary/20 text-primary font-orbitron text-xs font-bold whitespace-nowrap">
                        {pub.type}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-muted/50 text-muted-foreground font-rajdhani text-xs font-bold">
                        {pub.year}
                      </span>
                    </div>

                    <motion.h3 className="font-orbitron font-bold text-foreground group-hover:text-primary transition-colors mb-2" whileHover={{ x: 5 }}>
                      {pub.title}
                    </motion.h3>

                    <p className="text-sm text-muted-foreground font-rajdhani mb-2">{pub.authors}</p>
                    <p className="text-sm text-primary font-rajdhani italic mb-2">{pub.venue}</p>
                    {pub.doi && (
                      <a href={pub.doi} target="_blank" rel="noopener noreferrer" className="text-xs text-primary hover:text-secondary transition-colors font-rajdhani">
                        🔗 {pub.doi}
                      </a>
                    )}
                  </motion.div>
                ))}
              </div>
            </motion.section>

            {/* Awards */}
            {achievements.length > 0 && (
              <motion.section initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.8 }} className="max-w-4xl mx-auto mb-20">
                <motion.h2 initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.8 }} className="font-orbitron text-2xl font-bold text-secondary mb-12 flex items-center gap-3">
                  <Award className="w-6 h-6" />
                  Distinções
                </motion.h2>

                <div className="grid md:grid-cols-2 gap-6">
                  {achievements.map((award, index) => {
                    const Icon = award.icon;
                    return (
                      <motion.div key={index} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: index * 0.12 }} className="p-6 rounded-lg border border-secondary/20 hover:border-secondary/50 transition-all duration-300 bg-secondary/5 group">
                        <div className="flex items-start gap-4 mb-4">
                          <motion.div className="p-3 rounded-lg bg-secondary/10 group-hover:bg-secondary/20 transition-all" whileHover={{ scale: 1.1, rotate: 5 }}>
                            <Icon className="w-6 h-6 text-secondary" />
                          </motion.div>
                          <span className="px-3 py-1 rounded-full bg-secondary/20 text-secondary font-orbitron text-xs font-bold">{award.year}</span>
                        </div>

                        <motion.h3 className="font-orbitron font-bold text-foreground group-hover:text-secondary transition-colors mb-2" whileHover={{ x: 5 }}>
                          {award.title}
                        </motion.h3>

                        <p className="text-muted-foreground font-rajdhani text-sm">{award.institution}</p>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.section>
            )}

            {/* Download CV */}
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 1 }} className="max-w-4xl mx-auto text-center pt-12 border-t border-primary/20">
              <motion.a href="/Nkanga CV .pdf" download whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-gradient-to-r from-primary to-secondary text-white font-orbitron font-bold hover:shadow-lg hover:shadow-primary/50 transition-all duration-300">
                <FileText className="w-5 h-5" />
                Download Currículo PDF Completo
              </motion.a>
            </motion.div>
          </div>
        </main>
        <Footer />
      </motion.div>
    </>
  );
};

export default Curriculum;
