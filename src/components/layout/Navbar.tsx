import { useState, useEffect, useCallback } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, User, Moon, Sun, Home, BookOpen, Globe, FileText, Mail, Calendar, Code2, Award } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';

// Itens do menu com ícones e textos em português
const navItems = [
  { label: 'Início', path: '/', icon: Home },
  { label: 'Currículo', path: '/curriculum', icon: Award },
  { label: 'Ensino', path: '/teaching', icon: BookOpen },
  { label: 'Projetos', path: '/projects', icon: Code2 },
  { label: 'Contribuições', path: '/contributions', icon: Globe },
  { label: 'Publicações', path: '/publications', icon: FileText },
  { label: 'Contato', path: '/contact', icon: Mail },
  { label: 'Atividades', path: '/atividades', icon: Calendar },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { isDark, toggleTheme } = useTheme();

  // Fecha o menu móvel ao mudar de rota
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  // Detecta scroll para adicionar efeito visual
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Memoriza a função para melhor performance
  const handleMenuToggle = useCallback(() => {
    setIsOpen(prev => !prev);
  }, []);

  const handleCloseMenu = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <nav
      className={`fixed top-4 left-4 right-4 z-50 transition-all duration-300 rounded-2xl ${scrolled
          ? 'backdrop-blur-2xl bg-white/10 dark:bg-black/20 border border-white/20 dark:border-white/10 shadow-2xl'
          : 'backdrop-blur-xl bg-white/5 dark:bg-black/10 border border-white/15 dark:border-white/10 shadow-lg'
        }`}
    >
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            to="/"
            className="font-orbitron text-xl font-black text-primary hover:scale-105 transition-transform duration-300"
            aria-label="Ir para página inicial"
          >
            <span className="text-sm">📍</span>
          </Link>

          {/* Menu Desktop */}
          <div className="hidden md:flex items-center gap-6">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`relative group flex items-center gap-2 font-rajdhani font-medium text-sm tracking-wider uppercase transition-all duration-300 ${isActive
                    ? 'text-primary'
                    : 'text-muted-foreground hover:text-primary'
                    }`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <Icon size={16} />
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.div
                      layoutId="activeNav"
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary"
                      style={{ boxShadow: '0 2px 4px hsl(var(--primary) / 0.15)' }}
                    />
                  )}
                  {/* Efeito hover */}
                  {!isActive && (
                    <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary/0 group-hover:bg-primary/30 transition-all duration-300" />
                  )}
                </Link>
              );
            })}

            {/* Botão de Tema */}
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-lg border border-border/50 text-muted-foreground hover:text-primary hover:border-primary/50 hover:bg-primary/5 transition-all duration-300 relative overflow-hidden group"
              aria-label={isDark ? 'Mudar para modo claro' : 'Mudar para modo escuro'}
            >
              <motion.div
                initial={false}
                animate={{ rotate: isDark ? 180 : 0 }}
                transition={{ duration: 0.3 }}
              >
                {isDark ? <Sun size={18} /> : <Moon size={18} />}
              </motion.div>
              {/* Efeito de brilho */}
              <span className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/10 to-primary/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
            </button>

            {/* Botão Admin */}
            <Link
              to="/admin"
              className="p-2.5 rounded-lg border border-border/50 text-muted-foreground hover:text-primary hover:border-primary/50 hover:bg-primary/5 transition-all duration-300"
              aria-label="Área administrativa"
            >
              <User size={18} />
            </Link>
          </div>

          {/* Botão Menu Mobile */}
          <button
            className="md:hidden p-2 text-primary hover:bg-primary/5 rounded-lg transition-colors duration-300"
            onClick={handleMenuToggle}
            aria-label={isOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={isOpen}
          >
            <motion.div
              animate={{ rotate: isOpen ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </motion.div>
          </button>
        </div>
      </div>

      {/* Menu Mobile */}
      <AnimatePresence mode="wait">
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden glass-card border-t border-border/30 backdrop-blur-lg"
          >
            <div className="container mx-auto px-4 py-4 flex flex-col gap-3">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;

                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={handleCloseMenu}
                    className={`flex items-center gap-3 p-3 rounded-lg font-rajdhani font-medium text-base tracking-wider uppercase transition-all duration-200 ${isActive
                      ? 'text-primary bg-primary/10 border-l-4 border-primary'
                      : 'text-muted-foreground hover:text-primary hover:bg-primary/5'
                      }`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    <Icon size={20} />
                    <span>{item.label}</span>
                  </Link>
                );
              })}

              <div className="flex items-center gap-3 p-3">
                {/* Botão de Tema Mobile */}
                <button
                  onClick={() => {
                    toggleTheme();
                    handleCloseMenu();
                  }}
                  className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors duration-300 flex-1"
                  aria-label={isDark ? 'Mudar para modo claro' : 'Mudar para modo escuro'}
                >
                  {isDark ? <Sun size={20} /> : <Moon size={20} />}
                  <span className="font-rajdhani font-medium">
                    {isDark ? 'Modo Claro' : 'Modo Escuro'}
                  </span>
                </button>

                {/* Botão Admin Mobile */}
                <Link
                  to="/admin"
                  onClick={handleCloseMenu}
                  className="flex items-center gap-3 p-3 text-muted-foreground hover:text-primary transition-colors duration-300 rounded-lg hover:bg-primary/5"
                  aria-label="Área administrativa"
                >
                  <User size={20} />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;