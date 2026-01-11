import { motion } from 'framer-motion';
import { 
  Terminal, Database, Cloud, Code2, 
  Container, Braces, Cpu, FileCode,
  GitBranch, Server, Monitor, BookOpen
} from 'lucide-react';

const TechnologiesSection = () => {
  // Categorias organizadas
  const techCategories = [
    {
      title: "Linguagens de Programação",
      icon: <Braces className="w-5 h-5" />,
      color: "border-blue-500/30 hover:border-blue-500/50",
      bgColor: "bg-blue-500/10",
      technologies: [
        { name: 'Python', icon: '🐍', level: 90 },
        { name: 'Java', icon: '☕', level: 85 },
        { name: 'C#', icon: 'C#', level: 80 },
        { name: 'C', icon: 'C', level: 75 },
        { name: 'R', icon: '📊', level: 70 },
        { name: 'TypeScript', icon: '📘', level: 88 },
        { name: 'JavaScript', icon: 'JS', level: 90 },
      ]
    },
    {
      title: "Frameworks & Bibliotecas",
      icon: <Code2 className="w-5 h-5" />,
      color: "border-purple-500/30 hover:border-purple-500/50",
      bgColor: "bg-purple-500/10",
      technologies: [
        { name: 'Next.js', icon: '▲', level: 85 },
        { name: 'Node.js', icon: '⬢', level: 88 },
        { name: 'React', icon: '⚛️', level: 90 },
        { name: 'Cypress', icon: '🧪', level: 75 },
      ]
    },
    {
      title: "Banco de Dados & Storage",
      icon: <Database className="w-5 h-5" />,
      color: "border-green-500/30 hover:border-green-500/50",
      bgColor: "bg-green-500/10",
      technologies: [
        { name: 'MySQL', icon: '🐬', level: 85 },
        { name: 'SQL Server', icon: '🗄️', level: 80 },
        { name: 'MongoDB', icon: '🍃', level: 82 },
        { name: 'PostgreSQL', icon: '🐘', level: 78 },
      ]
    },
    {
      title: "Cloud & DevOps",
      icon: <Cloud className="w-5 h-5" />,
      color: "border-orange-500/30 hover:border-orange-500/50",
      bgColor: "bg-orange-500/10",
      technologies: [
        { name: 'Azure', icon: '☁️', level: 80 },
        { name: 'Docker', icon: '🐳', level: 85 },
        { name: 'Git', icon: '📚', level: 90 },
        { name: 'Linux', icon: '🐧', level: 82 },
        { name: 'VS Code', icon: '💻', level: 95 },
      ]
    },
    {
      title: "Ferramentas & IDEs",
      icon: <Terminal className="w-5 h-5" />,
      color: "border-cyan-500/30 hover:border-cyan-500/50",
      bgColor: "bg-cyan-500/10",
      technologies: [
        { name: 'Jupyter', icon: '📓', level: 85 },
        { name: 'Latex', icon: '📝', level: 75 },
        { name: 'Notion', icon: '📋', level: 88 },
        { name: 'Anaconda', icon: '🐍', level: 80 },
        { name: 'VS Code', icon: '🔧', level: 95 },
        { name: 'Docker', icon: '📦', level: 85 },
      ]
    }
  ];

  // Todas as tecnologias para a seção de rolagem
  const allTechnologies = [
    { name: 'Git', icon: '📚', category: 'tools' },
    { name: 'Python', icon: '🐍', category: 'lang' },
    { name: 'MySQL', icon: '🐬', category: 'db' },
    { name: 'SQL Server', icon: '🗄️', category: 'db' },
    { name: 'MongoDB', icon: '🍃', category: 'db' },
    { name: 'Azure', icon: '☁️', category: 'cloud' },
    { name: 'Java', icon: '☕', category: 'lang' },
    { name: 'Next.js', icon: '▲', category: 'framework' },
    { name: 'Node.js', icon: '⬢', category: 'framework' },
    { name: 'R', icon: '📊', category: 'lang' },
    { name: 'VS Code', icon: '💻', category: 'tools' },
    { name: 'Docker', icon: '🐳', category: 'cloud' },
    { name: 'Linux', icon: '🐧', category: 'os' },
    { name: 'Jupyter', icon: '📓', category: 'tools' },
    { name: 'Latex', icon: '📝', category: 'tools' },
    { name: 'Notion', icon: '📋', category: 'tools' },
    { name: 'Anaconda', icon: '🐍', category: 'tools' },
    { name: 'C#', icon: 'C#', category: 'lang' },
    { name: 'Cypress', icon: '🧪', category: 'testing' },
    { name: 'C', icon: 'C', category: 'lang' },
    { name: 'React', icon: '⚛️', category: 'framework' },
    { name: 'TypeScript', icon: '📘', category: 'lang' },
  ];

  return (
    <section className="py-20 relative overflow-hidden bg-background">
      <div className="container mx-auto px-4">
        {/* Title Section */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-orbitron text-4xl md:text-5xl font-bold text-foreground mb-4 italic">
            <span className="text-primary">Stack Tecnológico</span> Completo
          </h2>
          <p className="font-rajdhani text-lg text-muted-foreground max-w-2xl mx-auto">
            Domínio em múltiplas tecnologias desde desenvolvimento até deploy em cloud
          </p>
        </motion.div>

        {/* Scrolling Technologies Track */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-12 relative group"
        >
          <div className="relative overflow-hidden rounded-xl">
            {/* Gradient Overlays */}
            <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

            {/* Scrolling Track */}
            <div className="bg-gradient-to-r from-primary/5 via-secondary/5 to-primary/5 backdrop-blur-md border border-white/10 rounded-xl p-6 overflow-hidden">
              <motion.div
                className="flex gap-6"
                animate={{ x: [0, -2000] }}
                transition={{
                  duration: 40,
                  repeat: Infinity,
                  ease: 'linear',
                }}
              >
                {/* Two sets for seamless loop */}
                {[...allTechnologies, ...allTechnologies].map((tech, index) => (
                  <motion.div
                    key={`tech-scroll-${index}`}
                    whileHover={{ scale: 1.1, y: -5 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                    className={`flex-shrink-0 flex items-center gap-3 px-6 py-3 rounded-lg backdrop-blur-sm border transition-all cursor-pointer group/item
                      ${tech.category === 'lang' ? 'bg-blue-500/10 border-blue-500/20 hover:border-blue-500/40' :
                        tech.category === 'framework' ? 'bg-purple-500/10 border-purple-500/20 hover:border-purple-500/40' :
                        tech.category === 'db' ? 'bg-green-500/10 border-green-500/20 hover:border-green-500/40' :
                        tech.category === 'cloud' ? 'bg-orange-500/10 border-orange-500/20 hover:border-orange-500/40' :
                        'bg-cyan-500/10 border-cyan-500/20 hover:border-cyan-500/40'}`}
                  >
                    <span className="text-2xl group-hover/item:scale-125 transition-transform">{tech.icon}</span>
                    <span className="font-orbitron font-bold text-foreground whitespace-nowrap">{tech.name}</span>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Tech Categories Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {techCategories.map((category, catIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: catIndex * 0.1 }}
              className={`rounded-xl border ${category.color} ${category.bgColor} p-5 backdrop-blur-sm hover:shadow-lg transition-all duration-300`}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-white/10 border border-white/20">
                  {category.icon}
                </div>
                <h3 className="font-orbitron text-lg font-bold text-foreground">
                  {category.title}
                </h3>
              </div>

              <div className="space-y-3">
                {category.technologies.map((tech, techIndex) => (
                  <motion.div
                    key={tech.name}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: catIndex * 0.1 + techIndex * 0.05 }}
                    className="group/tech"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-2">
                        <span className="text-lg">{tech.icon}</span>
                        <span className="font-rajdhani font-semibold text-foreground">
                          {tech.name}
                        </span>
                      </div>
                      <span className="font-rajdhani text-xs text-muted-foreground">
                        {tech.level}%
                      </span>
                    </div>
                    <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${tech.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: techIndex * 0.1 }}
                        className={`h-full rounded-full ${
                          category.title.includes('Linguagens') ? 'bg-blue-500' :
                          category.title.includes('Frameworks') ? 'bg-purple-500' :
                          category.title.includes('Banco de Dados') ? 'bg-green-500' :
                          category.title.includes('Cloud') ? 'bg-orange-500' :
                          'bg-cyan-500'
                        }`}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12"
        >
          {[
            { label: 'Linguagens', value: '7+', color: 'text-blue-500' },
            { label: 'Databases', value: '4+', color: 'text-green-500' },
            { label: 'Frameworks', value: '6+', color: 'text-purple-500' },
            { label: 'Ferramentas', value: '8+', color: 'text-orange-500' },
          ].map((stat, index) => (
            <div
              key={stat.label}
              className="glass-card p-5 text-center rounded-xl border border-white/10"
            >
              <div className={`text-3xl font-orbitron font-bold ${stat.color} mb-2`}>
                {stat.value}
              </div>
              <div className="font-rajdhani text-sm text-muted-foreground uppercase tracking-wider">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Info Box */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="p-8 rounded-xl border border-primary/30 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 backdrop-blur-sm"
        >
          <div className="flex flex-col md:flex-row items-start gap-6">
            <div className="flex-shrink-0">
              <div className="p-4 rounded-full bg-primary/10 border border-primary/30">
                <Cpu className="w-8 h-8 text-primary" />
              </div>
            </div>
            <div className="flex-1">
              <h3 className="font-orbitron text-xl font-bold text-foreground mb-3">
                Stack Versátil & Especializado
              </h3>
              <p className="font-rajdhani text-muted-foreground leading-relaxed mb-4">
                Experiência em múltiplas tecnologias permitindo escolher a melhor ferramenta para cada projeto. 
                Desde desenvolvimento backend robusto com Java e C#, análise de dados com Python e R, 
                até soluções cloud com Azure e containers com Docker.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-rajdhani font-semibold">
                  Full-Stack Development
                </span>
                <span className="px-3 py-1 rounded-full bg-secondary/10 text-secondary text-xs font-rajdhani font-semibold">
                  Cloud & DevOps
                </span>
                <span className="px-3 py-1 rounded-full bg-blue-500/10 text-blue-500 text-xs font-rajdhani font-semibold">
                  Data Analysis
                </span>
                <span className="px-3 py-1 rounded-full bg-green-500/10 text-green-500 text-xs font-rajdhani font-semibold">
                  Database Management
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TechnologiesSection;