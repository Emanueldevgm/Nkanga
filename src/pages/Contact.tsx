import { motion } from 'framer-motion';
import { useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import SectionTitle from '@/components/ui/SectionTitle';
import NeonButton from '@/components/ui/NeonButton';
import { Mail, MapPin, Send, ExternalLink } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { useAdmin } from '@/contexts/AdminContext';
import { toast } from '@/hooks/use-toast';

const Contact = () => {
  const { data } = useAdmin();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Mensagem enviada!",
      description: "Obrigado pelo contato. Responderei em breve.",
    });
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <>
      <Helmet>
        <title>Contato | Nkanga Pedro</title>
        <meta name="description" content="Entre em contato com Nkanga Pedro para colaborações, consultorias ou informações acadêmicas." />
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
              title="Contato" 
              subtitle="Vamos conversar sobre colaborações e projetos" 
            />

            <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12">
              {/* Contact Info */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="space-y-6"
              >
                <div className="glass-card p-6">
                  <h3 className="font-orbitron text-xl font-bold text-foreground mb-6">
                    Informações de Contato
                  </h3>
                  
                  <div className="space-y-4">
                    <div className="flex items-center gap-4 group">
                      <div className="p-3 rounded-lg bg-primary/10 border border-primary/30 group-hover:border-primary/60 transition-colors">
                        <MapPin className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground font-rajdhani">Localização</p>
                        <p className="font-rajdhani font-bold text-foreground">Uíge, Angola</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 group">
                      <div className="p-3 rounded-lg bg-primary/10 border border-primary/30 group-hover:border-primary/60 transition-colors">
                        <Mail className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground font-rajdhani">Perfis Acadêmicos</p>
                        <div className="flex gap-4 mt-1">
                          <a
                            href={`https://ciencia.vitae.pt/${data.externalLinks.cienciaId}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1 text-sm text-primary hover:underline"
                          >
                            Ciência ID <ExternalLink className="w-3 h-3" />
                          </a>
                          <a
                            href={`https://orcid.org/${data.externalLinks.orcid}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1 text-sm text-secondary hover:underline"
                          >
                            ORCID <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Services */}
                <div className="glass-card p-6">
                  <h3 className="font-orbitron text-xl font-bold text-foreground mb-4">
                    Áreas de Atuação
                  </h3>
                  <ul className="space-y-2 text-muted-foreground font-rajdhani">
                    <li className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-primary" />
                      Consultoria em Análise de Dados
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-secondary" />
                      Formação em Ferramentas de IA
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-primary" />
                      Pesquisa Científica e Acadêmica
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-secondary" />
                      Orientação de Trabalhos de Licenciatura
                    </li>
                  </ul>
                </div>
              </motion.div>

              {/* Contact Form */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <form onSubmit={handleSubmit} className="glass-card p-6 space-y-6">
                  <h3 className="font-orbitron text-xl font-bold text-foreground mb-4">
                    Envie uma Mensagem
                  </h3>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-rajdhani text-muted-foreground mb-2">
                        Nome
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                        className="w-full px-4 py-3 rounded-lg bg-muted/50 border border-border/50 text-foreground font-rajdhani focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all"
                        placeholder="Seu nome"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-rajdhani text-muted-foreground mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                        className="w-full px-4 py-3 rounded-lg bg-muted/50 border border-border/50 text-foreground font-rajdhani focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all"
                        placeholder="seu@email.com"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-rajdhani text-muted-foreground mb-2">
                        Assunto
                      </label>
                      <input
                        type="text"
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        required
                        className="w-full px-4 py-3 rounded-lg bg-muted/50 border border-border/50 text-foreground font-rajdhani focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all"
                        placeholder="Assunto da mensagem"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-rajdhani text-muted-foreground mb-2">
                        Mensagem
                      </label>
                      <textarea
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        required
                        rows={5}
                        className="w-full px-4 py-3 rounded-lg bg-muted/50 border border-border/50 text-foreground font-rajdhani focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all resize-none"
                        placeholder="Sua mensagem..."
                      />
                    </div>
                  </div>

                  <NeonButton icon={<Send size={18} />} className="w-full">
                    Enviar Mensagem
                  </NeonButton>
                </form>
              </motion.div>
            </div>
          </div>
        </main>
        <Footer />
      </motion.div>
    </>
  );
};

export default Contact;
