import { motion } from 'framer-motion';
import SectionTitle from '../ui/SectionTitle';
import { useState, useEffect } from 'react';

interface Partner {
  id: number;
  name: string;
  logo: string;
}

const PartnershipsSection = () => {
  // Array com URLs das imagens das instituições parceiras
  const partners: Partner[] = [
    { 
      id: 1, 
      name: 'Universidade Kimpa Vita', 
      logo: 'https://galeriaemanuel-a16d73.netlify.app/assets/unikivi.png' 
    },
    { 
      id: 2, 
      name: 'Instituto Politécnico Privado', 
      logo: 'https://galeriaemanuel-a16d73.netlify.app/assets/isppu.91ca38accc70aeb570a9.jpg' 
    },
    { 
      id: 3, 
      name: 'GEPE MESCTI', 
      logo: 'https://galeriaemanuel-a16d73.netlify.app/assets/projectos.jpg' 
    },
    { 
      id: 4, 
      name: 'Instituto de Telecomunicação UBI', 
      logo: 'https://galeriaemanuel-a16d73.netlify.app/assets/ubi.png' 
    },
    { 
      id: 5, 
      name: 'Project TET', 
      logo: 'https://galeriaemanuel-a16d73.netlify.app/assets/projectos.jpeg' 
    },
    { 
      id: 6, 
      name: 'Instituto Superior Privado Nzenzu Estrela', 
      logo: 'https://galeriaemanuel-a16d73.netlify.app/assets/ispn.fe0801aa45dc30f1edd2.jpg' 
    },
    { 
      id: 7, 
      name: 'GOV Angola', 
      logo: 'https://galeriaemanuel-a16d73.netlify.app/assets/gov.png' 
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-scroll do carrossel a cada 5 segundos
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % partners.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [partners.length]);

  // Números de logos visíveis dependendo do tamanho da tela
  const getItemsPerView = () => {
    if (typeof window !== 'undefined') {
      if (window.innerWidth < 640) return 1;
      if (window.innerWidth < 1024) return 2;
      return 4;
    }
    return 3;
  };

  const [itemsPerView, setItemsPerView] = useState(getItemsPerView());

  useEffect(() => {
    const handleResize = () => setItemsPerView(getItemsPerView());
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const getVisiblePartners = () => {
    const visible = [];
    for (let i = 0; i < itemsPerView; i++) {
      visible.push(partners[(currentIndex + i) % partners.length]);
    }
    return visible;
  };

  return (
    <section className="py-20 relative overflow-hidden" id="partnerships">
      {/* Background effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-secondary/5 pointer-events-none" />
      
      <div className="container mx-auto px-4 relative z-10">
        <SectionTitle 
          title="Parcerias e Colaborações" 
          subtitle="Instituições que colaboram comigo"
        />

        <div className="mt-16">
          {/* Carrossel */}
          <div className="relative px-12">
            {/* Container do carrossel */}
            <motion.div
              className="flex gap-8 justify-center items-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              {getVisiblePartners().map((partner, index) => (
                <motion.div
                  key={`${partner.id}-${currentIndex}`}
                  initial={{ opacity: 0, scale: 0.8, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.8, y: -20 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -10, scale: 1.08 }}
                  className="flex-shrink-0 flex flex-col items-center gap-4"
                >
                  {/* Logo com efeito de círculo */}
                  <motion.div
                    className="relative w-28 h-28 sm:w-32 sm:h-32 lg:w-36 lg:h-36"
                    whileHover={{ 
                      boxShadow: '0 0 30px hsl(var(--primary) / 0.4)',
                    }}
                  >
                    {/* Círculo de fundo com efeito */}
                    <motion.div
                      className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/10 to-secondary/10 border-2 border-primary/30 flex items-center justify-center overflow-hidden"
                      animate={{ 
                        borderColor: ['hsl(var(--primary) / 0.3)', 'hsl(var(--primary) / 0.6)', 'hsl(var(--primary) / 0.3)'],
                      }}
                      transition={{ 
                        duration: 3, 
                        repeat: Infinity,
                      }}
                    >
                      {/* Imagem do logo */}
                      <motion.img
                        src={partner.logo}
                        alt={partner.name}
                        className="w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28 object-contain p-2"
                        whileHover={{ scale: 1.1 }}
                        transition={{ type: 'spring', stiffness: 300 }}
                      />
                    </motion.div>

                    {/* Animação de círculos ao redor */}
                    <motion.div
                      className="absolute inset-0 rounded-full border-2 border-primary/20"
                      animate={{ 
                        scale: [1, 1.2, 1],
                        opacity: [0.5, 0, 0.5],
                      }}
                      transition={{ 
                        duration: 2, 
                        repeat: Infinity,
                      }}
                    />
                    <motion.div
                      className="absolute inset-0 rounded-full border-2 border-secondary/20"
                      animate={{ 
                        scale: [1.2, 1.4, 1.2],
                        opacity: [0, 0.5, 0],
                      }}
                      transition={{ 
                        duration: 2, 
                        repeat: Infinity,
                        delay: 0.3,
                      }}
                    />
                  </motion.div>

                  {/* Nome da instituição */}
                  <motion.h4
                    className="text-center text-sm font-rajdhani font-semibold text-foreground max-w-32 sm:max-w-36 lg:max-w-40"
                    whileHover={{ color: 'hsl(var(--primary))' }}
                  >
                    {partner.name}
                  </motion.h4>
                </motion.div>
              ))}
            </motion.div>

            {/* Botões de navegação */}
            <button
              onClick={() => setCurrentIndex((prev) => (prev - 1 + partners.length) % partners.length)}
              className="absolute left-0 top-1/2 -translate-y-1/2 p-2 rounded-full bg-primary/80 text-white hover:bg-primary transition-all duration-300 hover:shadow-lg active:scale-95 z-20"
              aria-label="Anterior"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <button
              onClick={() => setCurrentIndex((prev) => (prev + 1) % partners.length)}
              className="absolute right-0 top-1/2 -translate-y-1/2 p-2 rounded-full bg-primary/80 text-white hover:bg-primary transition-all duration-300 hover:shadow-lg active:scale-95 z-20"
              aria-label="Próximo"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Indicadores (pontos) */}
          <div className="flex justify-center gap-2 mt-10">
            {partners.map((_, index) => (
              <motion.button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`rounded-full transition-all duration-300 ${
                  index === currentIndex % partners.length
                    ? 'bg-primary w-3 h-3'
                    : 'bg-primary/30 w-2 h-2 hover:bg-primary/50'
                }`}
                whileHover={{ scale: 1.3 }}
                whileTap={{ scale: 0.9 }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PartnershipsSection;

