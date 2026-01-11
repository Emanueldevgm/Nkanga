import { motion } from 'framer-motion';
import SectionTitle from '../ui/SectionTitle';
import { useAdmin } from '@/contexts/AdminContext';
import { GraduationCap, Briefcase, Award, Users } from 'lucide-react';

const AboutSection = () => {
  const { data } = useAdmin();

  const highlights = [
    { icon: GraduationCap, label: 'Ph.D Student', value: 'IA-Based Decision Making' },
    { icon: Briefcase, label: 'Experience', value: 'Since 2017' },
    { icon: Award, label: 'Master\'s', value: 'Data Science & AI' },
    { icon: Users, label: 'Role', value: 'Research Center Chief' },
  ];

  // Split text into paragraphs for better formatting
  const paragraphs = data.aboutText.split('. ').reduce((acc: string[], sentence, i, arr) => {
    if (i % 3 === 0) {
      acc.push(arr.slice(i, i + 3).join('. ') + (i + 3 < arr.length ? '.' : ''));
    }
    return acc;
  }, []);

  return (
    <section className="py-20 relative" id="about">
      <div className="container mx-auto px-4">
        <SectionTitle title="Sobre Mim" subtitle="Trajetória acadêmica e profissional" />

        {/* Highlights */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {highlights.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20, scale: 0.8 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="p-4 text-center group"
            >
              <item.icon className="w-8 h-8 mx-auto mb-2 text-primary group-hover:animate-pulse transition-all" />
              <p className="text-xs text-muted-foreground font-rajdhani uppercase tracking-wider">{item.label}</p>
              <p className="font-orbitron text-sm font-bold text-foreground">{item.value}</p>
            </motion.div>
          ))}
        </div>

        {/* About text blocks */}
        <div className="grid md:grid-cols-2 gap-6">
          {paragraphs.map((paragraph, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, y: 0, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.7, ease: 'easeOut' }}
            >
              <p className="text-muted-foreground font-rajdhani text-lg leading-relaxed hover:text-foreground transition-colors duration-300">
                {paragraph}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
