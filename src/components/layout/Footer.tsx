import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <footer className="relative py-8 border-t border-border/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row items-center justify-between gap-4"
        >
          <div className="font-orbitron text-lg font-bold text-primary">
            Nkanga Pedro
          </div>
          <p className="text-muted-foreground text-sm font-rajdhani">
            © {new Date().getFullYear()} | Data Science | AI-Based Decision Making
          </p>
          <div className="flex items-center gap-4">
            <a
              href="https://ciencia.vitae.pt/9614-3870-A84B"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              Ciência ID
            </a>
            <span className="text-border">|</span>
            <a
              href="https://orcid.org/0000-0002-9322-5692"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              ORCID
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
