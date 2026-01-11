import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import SectionTitle from '@/components/ui/SectionTitle';
import NeonButton from '@/components/ui/NeonButton';
import { Calendar, Clock, MapPin, Users, ExternalLink, ChevronRight, Filter, Search, X } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { useAdmin } from '@/contexts/AdminContext';

// Tipo para as atividades
interface Atividade {
    id: number;
    titulo: string;
    descricao: string;
    descricaoCompleta: string;
    imagem: string;
    data: string;
    hora: string;
    local: string;
    participantes: number;
    tipo: 'palestra' | 'workshop' | 'conferencia' | 'projeto' | 'formacao';
    categoria: 'academico' | 'profissional' | 'comunitario' | 'pesquisa';
    link?: string;
    tags: string[];
}

const Atividades = () => {
    const { data } = useAdmin();
    const [selectedCategory, setSelectedCategory] = useState<string>('todos');
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedAtividade, setSelectedAtividade] = useState<Atividade | null>(null);
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

    // Dados mockados de atividades (substituir por dados reais do contexto)
    const atividades: Atividade[] = [
        {
            id: 7,
            titulo: "Jornada Científica 2026 - Instituto Politécnico",
            descricao: "Apresentação de projetos do CICD-IP onde estudantes mostram soluções reais para a realidade local.",
            descricaoCompleta: "Sob o lema 'O Futuro de Angola não será importado', esta jornada científica reúne o CICD-IP e os Departamentos de Ensino e Investigação (DEI) para apresentar soluções construídas por quem entende a realidade local e ousa pensar diferente.",
            imagem: "/imagens/novo.jpg", // Nome sugerido para a versão 1536x1024
            data: "12/01/2026",
            hora: "09:00",
            local: "Auditório n.º 2 do IP - Universidade Kimpa Vita",
            participantes: 150, // Estimativa para um evento em auditório
            tipo: "projeto",
            categoria: "academico",
            link: "https://unikivi.ed.ao",
            tags: ["UNIKIVI", "Inovação", "Angola", "Investigação", "Jornada Científica"]
        },
        {
            id: 1,
            titulo: "Apresentação do portal Dados Angola",
            descricao: "Plataforma projectada para angolanos encontrarem conteúdos relevantes sobre instituições, cultura e assuntos pertinentes do país.",
            descricaoCompleta: "É projectado para angolanos e não só, aqui você pode encontrar conteúdos relevantes, principais instituições, cultura e outros diversos assuntos pertinentes sobre o país.",
            imagem: "/imagens/portal dados 2.png",
            data: "15/03/2025",
            hora: "09:00 - 17:00",
            local: "Universidade Kimpa Vita do Uíge - auditorio",
            participantes: 45,
            tipo: "workshop",
            categoria: "academico",
            link: "https://portaldadosag.rf.gd/index.php?i=1",
            tags: ["UIGE", "UNIKIV", "Atividade", "Workshop"]
        },
        {
            id: 2,
            titulo: "Torna-se o Próximo Embaixador da Microsoft",
            descricao: "Descubra os benefícios de se tornar um embaixador e conheça as ferramentas da Microsoft em Dados, IA e Azure.",
            descricaoCompleta: "Acompanhe esta live para descobrir os benefícios de se tornar um embaixador e aproveite para conhecer as ferramentas da Microsoft em Dados, Inteligência Artificial e Azure. Palestrantes: Rajir Palhares, Shalom André e Nkanga Pedro.",
            imagem: "/imagens/Actividade Microsoft.jpg",
            data: "02/05/2025",
            hora: "20:30",
            local: "Online (Microsoft Teams)",
            participantes: 100,
            tipo: "palestra",
            categoria: "profissional",
            link: "https://www.microsoft.com",
            tags: ["Microsoft", "Azure", "IA", "Embaixador", "Live"]
        },
        {
            id: 3,
            titulo: "Formação Data Analytics - Bootcamp",
            descricao: "Bootcamp intensivo focado em preparar profissionais para o mercado de análise de dados com IA.",
            descricaoCompleta: "Programa abrangente que inclui: Metodologias de mensuração, Pensamento analítico, Ética e privacidade de dados, Análise de dados, Reporting and Dashboards, Coding com IA, Storytelling data e Estatística.",
            imagem: "/imagens/Cursos.jpg",
            data: "A definir",
            hora: "09:00 - 17:00",
            local: "Online / Presencial",
            participantes: 30,
            tipo: "formacao",
            categoria: "profissional",
            link: "mailto:nkangapedroinfo@gmail.co",
            tags: ["Data Analytics", "Bootcamp", "IA", "Estatística", "Formação"]
        },
        {
            id: 4,
            titulo: "Conferência Internacional de Inteligência Artificial",
            descricao: "Participação como palestrante na conferência anual de IA em Lisboa.",
            descricaoCompleta: "Apresentação da pesquisa sobre 'Aplicações de Deep Learning em Análise Médica' na maior conferência de IA da Europa. Trabalho com menção honrosa.",
            imagem: "/imagens/Actividade.jpg",
            data: "22/02/2024",
            hora: "14:00 - 16:00",
            local: "Lisboa, Portugal (Apresentado em Uíge)",
            participantes: 300,
            tipo: "conferencia",
            categoria: "academico",
            link: "https://conference-ia-2024.pt",
            tags: ["IA", "Deep Learning", "Conferência", "Internacional"]
        },
        {
            id: 8,
            titulo: "AOCPC 2025 - Concurso Universitário Angolano de Programação",
            descricao: "Competição nacional de programação que desafia estudantes a resolverem problemas complexos sob pressão.",
            descricaoCompleta: "O Angolan Collegiate Programming Contest (AOCPC) é a fase nacional que apura equipas para o concurso regional africano. Reúne os melhores programadores universitários de Angola para resolverem desafios de algoritmos e estruturas de dados no ISPTEC.",
            imagem: "/imagens/aocpc.jpg",
            data: "16/10/2025 - 17/10/2025",
            hora: "08:00 - 18:00",
            local: "ISPTEC - Instituto Superior Politécnico de Tecnologias e Ciências",
            participantes: 250,
            tipo: "conferencia", // Enquadra-se como evento competitivo de grande porte
            categoria: "academico",
            link: "mailto:manager.aocpc@gmail.com",
            tags: ["Programação", "AOCPC", "Algoritmos", "Competição", "ISPTEC", "Tecnologia"]
        },
        {
            id: 5,
            titulo: "Suitability of Agentic AI for Curricula Personalization",
            descricao: "Apresentação de projeto de doutoramento no 3º Fórum Diálogo Ciência e Sociedade.",
            descricaoCompleta: "Uma proposta que une IA Agentiva, Educação e Emprego para transformar o futuro de Angola. Apresentado no Lobito, durante o Fórum Conectando Talentos STEAM, com foco na inovação e tecnologia ao serviço das pessoas.",
            imagem: "/imagens/WhatsApp Image 2026-01-11 at 13.15.45.jpeg",
            data: "2025", // O fórum indica Benguela 2025
            hora: "A definir",
            local: "Lobito, Benguela (Corredor do Lobito)",
            participantes: 200, // Estimativa baseada no porte do fórum
            tipo: "projeto",
            categoria: "academico",
            link: "",
            tags: ["Inovação", "Educação", "Angola", "IA", "Agentic AI", "STEAM"]
        },
        {
            id: 6,
            titulo: "IA na Redação e Pesquisa Científica",
            descricao: "Capacitação sobre o uso de ferramentas de IA para otimizar a produção académica e científica.",
            descricaoCompleta: "Encerramento de ciclo focado no desenvolvimento académico através de ferramentas de inteligência artificial. A formação abrangeu organização de ideias, verificação de plágio, formatação de documentos e busca por literatura relevante, garantindo uma produção científica inovadora.",
            imagem: "/imagens/WhatsApp Image 2026-01-11 at 13.23.17.jpeg",
            data: "11/01/2026",
            hora: "Concluído",
            local: "A Pealo Veloz - Tecnologia de Ponta",
            participantes: 6, // Baseado no número de pessoas na foto com certificados
            tipo: "projeto",
            categoria: "academico",
            tags: ["IA", "Pesquisa Científica", "Redação Académica", "Mentoria", "Inovação"]
        },
        {
            id: 7,
            titulo: "Jornada Científica 2026 - Instituto Politécnico",
            descricao: "Apresentação de projetos do CICD-IP onde estudantes mostram soluções reais para a realidade local.",
            descricaoCompleta: "Sob o lema 'O Futuro de Angola não será importado', esta jornada científica reúne o CICD-IP e os Departamentos de Ensino e Investigação (DEI) para apresentar soluções construídas por quem entende a realidade local e ousa pensar diferente.",
            imagem: "/imagens/novo.jpg", // Nome sugerido para a versão 1536x1024
            data: "12/01/2026",
            hora: "09:00",
            local: "Auditório n.º 2 do IP - Universidade Kimpa Vita",
            participantes: 150, // Estimativa para um evento em auditório
            tipo: "projeto",
            categoria: "academico",
            link: "https://unikivi.ed.ao",
            tags: ["UNIKIVI", "Inovação", "Angola", "Investigação", "Jornada Científica"]
        }
    ];
    // Filtros
    const categorias = [
        { id: 'todos', label: 'Todas', count: atividades.length },
        { id: 'academico', label: 'Acadêmico', count: atividades.filter(a => a.categoria === 'academico').length },
        { id: 'profissional', label: 'Profissional', count: atividades.filter(a => a.categoria === 'profissional').length },
        { id: 'comunitario', label: 'Comunitário', count: atividades.filter(a => a.categoria === 'comunitario').length },
        { id: 'pesquisa', label: 'Pesquisa', count: atividades.filter(a => a.categoria === 'pesquisa').length },
    ];

    const tipos = {
        palestra: 'Palestra',
        workshop: 'Workshop',
        conferencia: 'Conferência',
        projeto: 'Projeto',
        formacao: 'Formação'
    };

    // Filtrar atividades
    const atividadesFiltradas = atividades.filter(atividade => {
        const matchesCategory = selectedCategory === 'todos' || atividade.categoria === selectedCategory;
        const matchesSearch = atividade.titulo.toLowerCase().includes(searchTerm.toLowerCase()) ||
            atividade.descricao.toLowerCase().includes(searchTerm.toLowerCase()) ||
            atividade.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
        return matchesCategory && matchesSearch;
    });

    const handleVerMais = (atividade: Atividade) => {
        setSelectedAtividade(atividade);
    };

    const handleFecharDetalhes = () => {
        setSelectedAtividade(null);
    };

    return (
        <>
            <Helmet>
                <title>Atividades | Nkanga Pedro</title>
                <meta name="description" content="Conheça as atividades, projetos, workshops e palestras realizadas por Nkanga Pedro." />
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
                            title="Atividades"
                            subtitle="Conheça meus projetos, palestras, workshops e contribuições"
                        />

                        {/* Filtros e Busca */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="mb-8"
                        >
                            <div className="glass-card p-6 mb-6">
                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                    {/* Barra de busca */}
                                    <div className="relative flex-1">
                                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
                                        <input
                                            type="text"
                                            value={searchTerm}
                                            onChange={(e) => setSearchTerm(e.target.value)}
                                            placeholder="Buscar atividades por título, descrição ou tags..."
                                            className="w-full pl-10 pr-4 py-3 rounded-lg bg-muted/50 border border-border/50 text-foreground font-rajdhani focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all"
                                        />
                                    </div>

                                    {/* Botões de visualização */}
                                    <div className="flex items-center gap-2">
                                        <button
                                            onClick={() => setViewMode('grid')}
                                            className={`p-2 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-primary/10 border border-primary/30' : 'border border-border/50'}`}
                                        >
                                            <div className="grid grid-cols-2 gap-1 w-6 h-6">
                                                {[...Array(4)].map((_, i) => (
                                                    <div key={i} className={`${viewMode === 'grid' ? 'bg-primary' : 'bg-muted-foreground'}`} />
                                                ))}
                                            </div>
                                        </button>
                                        <button
                                            onClick={() => setViewMode('list')}
                                            className={`p-2 rounded-lg transition-all ${viewMode === 'list' ? 'bg-primary/10 border border-primary/30' : 'border border-border/50'}`}
                                        >
                                            <div className="flex flex-col gap-1 w-6 h-6">
                                                {[...Array(3)].map((_, i) => (
                                                    <div key={i} className={`h-1 ${viewMode === 'list' ? 'bg-primary' : 'bg-muted-foreground'}`} />
                                                ))}
                                            </div>
                                        </button>
                                    </div>
                                </div>

                                {/* Filtros por categoria */}
                                <div className="mt-6">
                                    <div className="flex items-center gap-2 mb-3">
                                        <Filter className="w-5 h-5 text-primary" />
                                        <span className="font-rajdhani font-semibold text-foreground">Filtrar por categoria:</span>
                                    </div>
                                    <div className="flex flex-wrap gap-2">
                                        {categorias.map(cat => (
                                            <button
                                                key={cat.id}
                                                onClick={() => setSelectedCategory(cat.id)}
                                                className={`px-4 py-2 rounded-full font-rajdhani text-sm transition-all ${selectedCategory === cat.id ? 'bg-primary text-primary-foreground' : 'bg-muted/50 text-muted-foreground hover:bg-muted'}`}
                                            >
                                                {cat.label} ({cat.count})
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Grid de Atividades */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="mb-12"
                        >
                            {atividadesFiltradas.length === 0 ? (
                                <div className="text-center py-12 glass-card rounded-xl">
                                    <p className="text-muted-foreground font-rajdhani text-lg">
                                        Nenhuma atividade encontrada com os filtros atuais.
                                    </p>
                                </div>
                            ) : (
                                <div className={viewMode === 'grid' ? 'grid md:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-6'}>
                                    {atividadesFiltradas.map((atividade, index) => (
                                        <motion.div
                                            key={atividade.id}
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: index * 0.1 }}
                                            className={`glass-card overflow-hidden border border-border/30 hover:border-primary/30 transition-all duration-300 hover:shadow-lg ${viewMode === 'list' ? 'flex' : ''}`}
                                        >
                                            {/* Imagem */}
                                            <div className={`relative ${viewMode === 'list' ? 'w-1/3' : 'h-48'}`}>
                                                <img
                                                    src={atividade.imagem}
                                                    alt={atividade.titulo}
                                                    className="w-full h-full object-cover"
                                                />
                                                <div className="absolute top-3 left-3">
                                                    <span className={`px-2 py-1 rounded-full text-xs font-rajdhani font-semibold uppercase ${atividade.categoria === 'academico' ? 'bg-blue-500/90' :
                                                        atividade.categoria === 'profissional' ? 'bg-green-500/90' :
                                                            atividade.categoria === 'comunitario' ? 'bg-purple-500/90' :
                                                                'bg-orange-500/90'
                                                        } text-white`}>
                                                        {categorias.find(c => c.id === atividade.categoria)?.label}
                                                    </span>
                                                </div>
                                            </div>

                                            {/* Conteúdo */}
                                            <div className={`p-6 ${viewMode === 'list' ? 'w-2/3' : ''}`}>
                                                <div className="flex items-center justify-between mb-3">
                                                    <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-rajdhani font-semibold uppercase">
                                                        {tipos[atividade.tipo]}
                                                    </span>
                                                    <span className="text-sm text-muted-foreground font-rajdhani">
                                                        #{atividade.id.toString().padStart(2, '0')}
                                                    </span>
                                                </div>

                                                <h3 className="font-orbitron text-lg font-bold text-foreground mb-3 line-clamp-2">
                                                    {atividade.titulo}
                                                </h3>

                                                <p className="text-muted-foreground font-rajdhani text-sm mb-4 line-clamp-3">
                                                    {atividade.descricao}
                                                </p>

                                                {/* Informações */}
                                                <div className="space-y-2 mb-4">
                                                    <div className="flex items-center gap-2 text-sm">
                                                        <Calendar className="w-4 h-4 text-primary" />
                                                        <span className="font-rajdhani text-foreground">{atividade.data}</span>
                                                    </div>
                                                    <div className="flex items-center gap-2 text-sm">
                                                        <Clock className="w-4 h-4 text-primary" />
                                                        <span className="font-rajdhani text-foreground">{atividade.hora}</span>
                                                    </div>
                                                    <div className="flex items-center gap-2 text-sm">
                                                        <MapPin className="w-4 h-4 text-primary" />
                                                        <span className="font-rajdhani text-foreground">{atividade.local}</span>
                                                    </div>
                                                    <div className="flex items-center gap-2 text-sm">
                                                        <Users className="w-4 h-4 text-primary" />
                                                        <span className="font-rajdhani text-foreground">{atividade.participantes} participantes</span>
                                                    </div>
                                                </div>

                                                {/* Tags */}
                                                <div className="flex flex-wrap gap-2 mb-4">
                                                    {atividade.tags.slice(0, 3).map(tag => (
                                                        <span key={tag} className="px-2 py-1 bg-muted rounded text-xs font-rajdhani text-muted-foreground">
                                                            #{tag}
                                                        </span>
                                                    ))}
                                                    {atividade.tags.length > 3 && (
                                                        <span className="px-2 py-1 bg-muted rounded text-xs font-rajdhani text-muted-foreground">
                                                            +{atividade.tags.length - 3}
                                                        </span>
                                                    )}
                                                </div>

                                                {/* Botões */}
                                                <div className="flex gap-3">
                                                    <NeonButton
                                                        onClick={() => handleVerMais(atividade)}
                                                        icon={<ChevronRight size={16} />}
                                                        className="flex-1"
                                                    >
                                                        Ver Mais
                                                    </NeonButton>
                                                    {atividade.link && (
                                                        <a
                                                            href={atividade.link}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="p-3 rounded-lg border border-border/50 text-muted-foreground hover:text-primary hover:border-primary/50 hover:bg-primary/5 transition-all duration-300 flex items-center justify-center"
                                                            aria-label="Abrir link externo"
                                                        >
                                                            <ExternalLink size={18} />
                                                        </a>
                                                    )}
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            )}
                        </motion.div>

                        {/* Estatísticas */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="glass-card p-6 mb-12"
                        >
                            <h3 className="font-orbitron text-xl font-bold text-foreground mb-6 text-center">
                                Estatísticas das Atividades
                            </h3>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                <div className="text-center p-4">
                                    <div className="text-3xl font-orbitron font-bold text-primary mb-2">{atividades.length}</div>
                                    <div className="text-sm font-rajdhani text-muted-foreground">Total de Atividades</div>
                                </div>
                                <div className="text-center p-4">
                                    <div className="text-3xl font-orbitron font-bold text-secondary mb-2">
                                        {atividades.reduce((acc, curr) => acc + curr.participantes, 0)}
                                    </div>
                                    <div className="text-sm font-rajdhani text-muted-foreground">Total de Participantes</div>
                                </div>
                                <div className="text-center p-4">
                                    <div className="text-3xl font-orbitron font-bold text-primary mb-2">
                                        {new Set(atividades.map(a => a.tipo)).size}
                                    </div>
                                    <div className="text-sm font-rajdhani text-muted-foreground">Tipos Diferentes</div>
                                </div>
                                <div className="text-center p-4">
                                    <div className="text-3xl font-orbitron font-bold text-secondary mb-2">
                                        {atividades.filter(a => a.link).length}
                                    </div>
                                    <div className="text-sm font-rajdhani text-muted-foreground">Com Materiais Online</div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </main>

                {/* Modal de Detalhes */}
                <AnimatePresence>
                    {selectedAtividade && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80"
                            onClick={handleFecharDetalhes}
                        >
                            <motion.div
                                initial={{ scale: 0.9, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0.9, opacity: 0 }}
                                className="bg-background rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
                                onClick={(e) => e.stopPropagation()}
                            >
                                <div className="relative h-64">
                                    <img
                                        src={selectedAtividade.imagem}
                                        alt={selectedAtividade.titulo}
                                        className="w-full h-full object-cover rounded-t-xl"
                                    />
                                    <button
                                        onClick={handleFecharDetalhes}
                                        className="absolute top-4 right-4 p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors"
                                    >
                                        <X className="w-6 h-6" />
                                    </button>
                                </div>

                                <div className="p-6">
                                    <div className="flex flex-wrap gap-2 mb-4">
                                        <span className={`px-3 py-1 rounded-full text-sm font-rajdhani font-semibold uppercase ${selectedAtividade.categoria === 'academico' ? 'bg-blue-500/10 text-blue-500' :
                                            selectedAtividade.categoria === 'profissional' ? 'bg-green-500/10 text-green-500' :
                                                selectedAtividade.categoria === 'comunitario' ? 'bg-purple-500/10 text-purple-500' :
                                                    'bg-orange-500/10 text-orange-500'
                                            }`}>
                                            {categorias.find(c => c.id === selectedAtividade.categoria)?.label}
                                        </span>
                                        <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-rajdhani font-semibold uppercase">
                                            {tipos[selectedAtividade.tipo]}
                                        </span>
                                    </div>

                                    <h2 className="font-orbitron text-2xl font-bold text-foreground mb-4">
                                        {selectedAtividade.titulo}
                                    </h2>

                                    <div className="grid grid-cols-2 gap-4 mb-6">
                                        <div className="flex items-center gap-2">
                                            <Calendar className="w-5 h-5 text-primary" />
                                            <div>
                                                <p className="text-sm text-muted-foreground font-rajdhani">Data</p>
                                                <p className="font-rajdhani font-semibold">{selectedAtividade.data}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Clock className="w-5 h-5 text-primary" />
                                            <div>
                                                <p className="text-sm text-muted-foreground font-rajdhani">Horário</p>
                                                <p className="font-rajdhani font-semibold">{selectedAtividade.hora}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <MapPin className="w-5 h-5 text-primary" />
                                            <div>
                                                <p className="text-sm text-muted-foreground font-rajdhani">Local</p>
                                                <p className="font-rajdhani font-semibold">{selectedAtividade.local}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Users className="w-5 h-5 text-primary" />
                                            <div>
                                                <p className="text-sm text-muted-foreground font-rajdhani">Participantes</p>
                                                <p className="font-rajdhani font-semibold">{selectedAtividade.participantes}</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="mb-6">
                                        <h3 className="font-orbitron text-lg font-bold text-foreground mb-3">Descrição Completa</h3>
                                        <p className="text-foreground font-rajdhani leading-relaxed">
                                            {selectedAtividade.descricaoCompleta}
                                        </p>
                                    </div>

                                    <div className="mb-6">
                                        <h3 className="font-orbitron text-lg font-bold text-foreground mb-3">Tags</h3>
                                        <div className="flex flex-wrap gap-2">
                                            {selectedAtividade.tags.map(tag => (
                                                <span key={tag} className="px-3 py-1.5 bg-muted rounded-lg text-sm font-rajdhani text-foreground">
                                                    #{tag}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    {selectedAtividade.link && (
                                        <a
                                            href={selectedAtividade.link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            <NeonButton
                                                icon={<ExternalLink size={18} />}
                                                className="w-full"
                                            >
                                                Acessar Materiais Online
                                            </NeonButton>
                                        </a>
                                    )}
                                </div>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>

                <Footer />
            </motion.div>
        </>
    );
};

export default Atividades;