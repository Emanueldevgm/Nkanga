import { motion } from 'framer-motion';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import SectionTitle from '@/components/ui/SectionTitle';
import { ExternalLink, Code2, Calendar } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { useAdmin } from '@/contexts/AdminContext';

const Projects = () => {
  const { data } = useAdmin();

  // Separar projetos com e sem imagem
  const projectsWithImage = data.projects.filter(p => p.imageUrl);
  const projectsWithoutImage = data.projects.filter(p => !p.imageUrl);

  return (
    <>
      <Helmet>
        <title>Projetos | Nkanga Pedro</title>
        <meta name="description" content="Projetos desenvolvidos por Nkanga Pedro em tecnologia, dados e inteligência artificial." />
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
              title="Projetos"
              subtitle="Trabalhos desenvolvidos em tecnologia e inovação"
            />

            {/* Projetos com Imagem */}
            {projectsWithImage.length > 0 && (
              <motion.section
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="mb-20"
              >
                <motion.h2
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="font-orbitron text-3xl font-bold text-primary mb-12 flex items-center gap-3"
                >
                  <Code2 className="w-8 h-8" />
                  Projetos em Destaque
                </motion.h2>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {projectsWithImage.map((project, index) => (
                    <motion.div
                      key={project.id}
                      initial={{ opacity: 0, y: 30, scale: 0.9 }}
                      whileInView={{ opacity: 1, y: 0, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.12, duration: 0.6, ease: 'easeOut' }}
                      whileHover={{ y: -10, transition: { duration: 0.3 } }}
                      className="group overflow-hidden rounded-lg"
                    >
                      {/* Image Container */}
                      <div className="relative h-64 overflow-hidden rounded-lg mb-4 bg-muted border border-primary/20 group-hover:border-primary/50 transition-all duration-300">
                        <motion.img
                          src={project.imageUrl}
                          alt={project.title}
                          className="w-full h-full object-cover"
                          whileHover={{ scale: 1.1 }}
                          transition={{ duration: 0.4 }}
                        />

                        {/* Overlay */}
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end"
                          initial={{ opacity: 0 }}
                          whileHover={{ opacity: 1 }}
                        >
                          <div className="p-4 w-full">
                            <p className="text-white/90 text-sm font-rajdhani line-clamp-2">
                              {project.description}
                            </p>
                          </div>
                        </motion.div>

                        {/* Badge Year */}
                        <div className="absolute top-3 right-3">
                          <motion.span
                            initial={{ scale: 0, rotate: -180 }}
                            whileInView={{ scale: 1, rotate: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.12 + 0.2, type: 'spring', stiffness: 200 }}
                            className="px-3 py-1 rounded-full bg-primary/90 text-white font-orbitron text-xs font-bold"
                          >
                            {project.year}
                          </motion.span>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="space-y-3">
                        <motion.h3
                          className="font-orbitron font-bold text-lg text-foreground group-hover:text-primary transition-colors duration-300"
                          whileHover={{ x: 5 }}
                        >
                          {project.title}
                        </motion.h3>

                        <p className="text-sm text-muted-foreground font-rajdhani line-clamp-3 group-hover:text-foreground/80 transition-colors duration-300">
                          {project.description}
                        </p>

                        {/* Link */}
                        {project.link && (
                          <motion.a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.12 + 0.3 }}
                            whileHover={{ x: 5 }}
                            className="inline-flex items-center gap-2 text-primary hover:text-secondary transition-colors duration-300 font-rajdhani font-medium text-sm"
                          >
                            <span>Ver Projeto</span>
                            <ExternalLink className="w-4 h-4" />
                          </motion.a>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.section>
            )}

            {/* Projetos sem Imagem */}
            {projectsWithoutImage.length > 0 && (
              <motion.section
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <motion.h2
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  className="font-orbitron text-3xl font-bold text-secondary mb-12 flex items-center gap-3"
                >
                  <Code2 className="w-8 h-8" />
                  Outros Projetos
                </motion.h2>

                <div className="space-y-4 max-w-4xl">
                  {projectsWithoutImage.map((project, index) => (
                    <motion.div
                      key={project.id}
                      initial={{ opacity: 0, x: -50, y: 20 }}
                      whileInView={{ opacity: 1, x: 0, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1, duration: 0.6, ease: 'easeOut' }}
                      whileHover={{ x: 10, transition: { duration: 0.3 } }}
                      className="group pb-6 border-b border-secondary/20 hover:border-secondary/40 transition-all duration-300 cursor-pointer"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          {/* Title */}
                          <motion.h3
                            className="font-orbitron font-bold text-lg text-foreground group-hover:text-secondary transition-colors duration-300"
                            whileHover={{ x: 5 }}
                          >
                            {project.title}
                          </motion.h3>

                          {/* Description */}
                          <motion.p
                            initial={{ opacity: 0.6 }}
                            whileHover={{ opacity: 1 }}
                            className="text-muted-foreground font-rajdhani mt-2 leading-relaxed group-hover:text-foreground/80 transition-colors duration-300"
                          >
                            {project.description}
                          </motion.p>
                        </div>

                        {/* Year Badge */}
                        <motion.div
                          className="shrink-0"
                          whileHover={{ scale: 1.1, rotate: 5 }}
                          transition={{ type: 'spring', stiffness: 300 }}
                        >
                          <span className="px-4 py-2 rounded-full bg-secondary/20 border border-secondary/40 text-secondary font-orbitron text-sm font-bold flex items-center gap-2">
                            <Calendar className="w-4 h-4" />
                            {project.year}
                          </span>
                        </motion.div>
                      </div>

                      {/* Link */}
                      {project.link && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          whileHover={{ opacity: 1, height: 'auto' }}
                          transition={{ duration: 0.3 }}
                          className="mt-3 overflow-hidden"
                        >
                          <motion.a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ x: 5 }}
                            className="inline-flex items-center gap-2 text-secondary hover:text-primary transition-colors duration-300 font-rajdhani font-medium text-sm"
                          >
                            <span>Acessar Projeto</span>
                            <ExternalLink className="w-4 h-4" />
                          </motion.a>
                        </motion.div>
                      )}
                    </motion.div>
                  ))}
                </div>
              </motion.section>
            )}

            {/* Empty State */}
            {data.projects.length === 0 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="text-center py-20"
              >
                <Code2 className="w-16 h-16 text-muted-foreground/30 mx-auto mb-6" />
                <p className="font-rajdhani text-muted-foreground text-lg">
                  Nenhum projeto disponível no momento
                </p>
              </motion.div>
            )}
          </div>
        </main>
        <Footer />
      </motion.div>
    </>
  );
};

export default Projects;
