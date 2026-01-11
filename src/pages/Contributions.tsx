import { motion } from 'framer-motion';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import SectionTitle from '@/components/ui/SectionTitle';
import { useAdmin } from '@/contexts/AdminContext';
import { Lightbulb, Rocket, ExternalLink, Calendar } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

const Contributions = () => {
  const { data } = useAdmin();

  // Separar contribuições com e sem imagem
  const contributionsWithImage = data.contributions.filter(c => c.imageUrl);
  const contributionsWithoutImage = data.contributions.filter(c => !c.imageUrl);

  return (
    <>
      <Helmet>
        <title>Contribuições & Projetos | Nkanga Pedro</title>
        <meta name="description" content="Contribuições e projetos de Nkanga Pedro em ciência de dados e inteligência artificial." />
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
              title="Contribuições & Projetos" 
              subtitle="Iniciativas e realizações ao longo da carreira" 
            />

            {/* Contributions with Image */}
            {contributionsWithImage.length > 0 && (
              <motion.section
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="mb-20"
              >
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-3 mb-12"
                >
                  <div className="p-3 rounded-xl bg-primary/10 border border-primary/30">
                    <Lightbulb className="w-8 h-8 text-primary" />
                  </div>
                  <h2 className="font-orbitron text-3xl font-bold text-primary">
                    Contribuições em Destaque
                  </h2>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {contributionsWithImage.map((contrib, index) => (
                    <motion.div
                      key={contrib.id}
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
                          src={contrib.imageUrl}
                          alt={contrib.title}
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
                              {contrib.description}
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
                            {contrib.year}
                          </motion.span>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="space-y-3">
                        <motion.h3
                          className="font-orbitron font-bold text-lg text-foreground group-hover:text-primary transition-colors duration-300"
                          whileHover={{ x: 5 }}
                        >
                          {contrib.title}
                        </motion.h3>

                        <p className="text-sm text-muted-foreground font-rajdhani line-clamp-3 group-hover:text-foreground/80 transition-colors duration-300">
                          {contrib.description}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.section>
            )}

            {/* Contributions without Image */}
            {contributionsWithoutImage.length > 0 && (
              <motion.section
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="mb-20"
              >
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  className="flex items-center gap-3 mb-12"
                >
                  <div className="p-3 rounded-xl bg-secondary/10 border border-secondary/30">
                    <Lightbulb className="w-8 h-8 text-secondary" />
                  </div>
                  <h2 className="font-orbitron text-3xl font-bold text-secondary">
                    Outras Contribuições
                  </h2>
                </motion.div>

                <div className="space-y-4 max-w-4xl">
                  {contributionsWithoutImage.map((contrib, index) => (
                    <motion.div
                      key={contrib.id}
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
                            {contrib.title}
                          </motion.h3>

                          {/* Description */}
                          <motion.p
                            initial={{ opacity: 0.6 }}
                            whileHover={{ opacity: 1 }}
                            className="text-muted-foreground font-rajdhani mt-2 leading-relaxed group-hover:text-foreground/80 transition-colors duration-300"
                          >
                            {contrib.description}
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
                            {contrib.year}
                          </span>
                        </motion.div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.section>
            )}

            {/* Projects Section */}
            <motion.section
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="flex items-center gap-3 mb-12"
              >
                <div className="p-3 rounded-xl bg-secondary/10 border border-secondary/30">
                  <Rocket className="w-8 h-8 text-secondary" />
                </div>
                <h2 className="font-orbitron text-3xl font-bold text-secondary">
                  Projetos
                </h2>
              </motion.div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {data.projects.map((project, index) => (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, y: 30, scale: 0.9 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.12, duration: 0.6, ease: 'easeOut' }}
                    whileHover={{ y: -10, transition: { duration: 0.3 } }}
                    className="group overflow-hidden rounded-lg"
                  >
                    {project.imageUrl ? (
                      <>
                        {/* Image Container */}
                        <div className="relative h-64 overflow-hidden rounded-lg mb-4 bg-muted border border-secondary/20 group-hover:border-secondary/50 transition-all duration-300">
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
                              className="px-3 py-1 rounded-full bg-secondary/90 text-white font-orbitron text-xs font-bold"
                            >
                              {project.year}
                            </motion.span>
                          </div>
                        </div>

                        {/* Content */}
                        <div className="space-y-3">
                          <motion.h3
                            className="font-orbitron font-bold text-lg text-foreground group-hover:text-secondary transition-colors duration-300"
                            whileHover={{ x: 5 }}
                          >
                            {project.title}
                          </motion.h3>

                          <p className="text-sm text-muted-foreground font-rajdhani line-clamp-3 group-hover:text-foreground/80 transition-colors duration-300">
                            {project.description}
                          </p>
                        </div>
                      </>
                    ) : (
                      <div className="pb-6 border-b border-secondary/20 group-hover:border-secondary/40 transition-all duration-300">
                        <motion.h3
                          className="font-orbitron font-bold text-lg text-foreground group-hover:text-secondary transition-colors duration-300"
                          whileHover={{ x: 5 }}
                        >
                          {project.title}
                        </motion.h3>

                        <motion.p
                          initial={{ opacity: 0.6 }}
                          whileHover={{ opacity: 1 }}
                          className="text-sm text-muted-foreground font-rajdhani mt-2 leading-relaxed group-hover:text-foreground/80 transition-colors duration-300"
                        >
                          {project.description}
                        </motion.p>

                        <motion.div
                          className="mt-3"
                          whileHover={{ scale: 1.1, rotate: 5 }}
                          transition={{ type: 'spring', stiffness: 300 }}
                        >
                          <span className="px-4 py-2 rounded-full bg-secondary/20 border border-secondary/40 text-secondary font-orbitron text-xs font-bold inline-flex items-center gap-2">
                            <Calendar className="w-3 h-3" />
                            {project.year}
                          </span>
                        </motion.div>
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            </motion.section>
          </div>
        </main>
        <Footer />
      </motion.div>
    </>
  );
};

export default Contributions;
