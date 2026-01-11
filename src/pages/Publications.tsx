import { motion } from 'framer-motion';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import SectionTitle from '@/components/ui/SectionTitle';
import { FileText, ExternalLink } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { useAdmin } from '@/contexts/AdminContext';

const Publications = () => {
  const { data } = useAdmin();

  return (
    <>
      <Helmet>
        <title>Publicações | Nkanga Pedro</title>
        <meta name="description" content="Publicações científicas e acadêmicas de Nkanga Pedro." />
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
              title="Publicações" 
              subtitle="Produção científica e acadêmica" 
            />

            {/* External profiles */}
            <div className="max-w-4xl mx-auto mb-12">
              <motion.div
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                className="text-center"
              >
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                  className="inline-block p-4 rounded-full bg-primary/10 border border-primary/30 mb-6"
                >
                  <FileText className="w-16 h-16 text-primary" />
                </motion.div>
                <h3 className="font-orbitron text-xl font-bold text-foreground mb-4 hover:text-primary transition-colors duration-300">
                  Perfis Acadêmicos
                </h3>
                <p className="text-muted-foreground font-rajdhani text-lg mb-6 hover:text-foreground/80 transition-colors duration-300">
                  Acesse minhas publicações através dos perfis acadêmicos abaixo:
                </p>
                
                <div className="flex flex-wrap justify-center gap-4">
                  <motion.a
                    href={`https://ciencia.vitae.pt/${data.externalLinks.cienciaId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="flex items-center gap-2 px-6 py-3 rounded-lg bg-primary/10 border border-primary/30 text-primary font-orbitron font-semibold hover:bg-primary/20 hover:border-primary/60 transition-all group"
                  >
                    <span>Ciência ID</span>
                    <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </motion.a>
                  
                  <motion.a
                    href={`https://orcid.org/${data.externalLinks.orcid}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3, duration: 0.5 }}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="flex items-center gap-2 px-6 py-3 rounded-lg bg-secondary/10 border border-secondary/30 text-secondary font-orbitron font-semibold hover:bg-secondary/20 hover:border-secondary/60 transition-all group"
                  >
                    <span>ORCID iD</span>
                    <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </motion.a>
                </div>
              </motion.div>
            </div>

            {/* Areas of Research */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="max-w-4xl mx-auto"
            >
              <h3 className="font-orbitron text-xl font-semibold text-primary text-center mb-8 hover:text-secondary transition-colors duration-300">
                Áreas de Investigação
              </h3>
              
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  'Ciência de Dados',
                  'Inteligência Artificial',
                  'Machine Learning',
                  'AI-Based Decision Making',
                  'Base de Dados',
                  'Telecomunicações',
                ].map((area, index) => (
                  <motion.div
                    key={area}
                    initial={{ opacity: 0, y: 20, scale: 0.8 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.08, duration: 0.6, ease: 'easeOut' }}
                    whileHover={{ y: -5, transition: { duration: 0.3 } }}
                    className="p-4 text-center group pb-4 border-b border-primary/20 hover:border-primary/40 transition-all duration-300"
                  >
                    <span className="font-rajdhani font-medium text-muted-foreground group-hover:text-primary transition-colors duration-300">
                      {area}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </main>
        <Footer />
      </motion.div>
    </>
  );
};

export default Publications;
