import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { images } from '@/assets/images';

interface Project {
  id: string;
  title: string;
  year: string;
  description: string;
  imageUrl?: string;
  link?: string;
}

interface Contribution {
  id: string;
  title: string;
  year: string;
  description: string;
  imageUrl?: string;
}

interface Skill {
  id: string;
  name: string;
  icon: string;
}

interface Activity {
  id: string;
  title: string;
  imageUrl: string;
  date: string;
}

interface AdminData {
  aboutText: string;
  projects: Project[];
  contributions: Contribution[];
  skills: Skill[];
  activities: Activity[];
  resumeUrl: string;
  profileImageUrl: string;
  externalLinks: {
    cienciaId: string;
    orcid: string;
  };
}

interface AdminContextType {
  isAuthenticated: boolean;
  login: (username: string, password: string) => boolean;
  logout: () => void;
  data: AdminData;
  updateAboutText: (text: string) => void;
  addProject: (project: Omit<Project, 'id'>) => void;
  removeProject: (id: string) => void;
  addContribution: (contribution: Omit<Contribution, 'id'>) => void;
  removeContribution: (id: string) => void;
  addSkill: (skill: Omit<Skill, 'id'>) => void;
  removeSkill: (id: string) => void;
  addActivity: (activity: Omit<Activity, 'id'>) => void;
  removeActivity: (id: string) => void;
  updateResumeUrl: (url: string) => void;
  updateProfileImage: (url: string) => void;
  updateExternalLinks: (links: { cienciaId: string; orcid: string }) => void;
}

const defaultAboutText = `Desde 2017 docente do Departamento de Engenharia Informática da Universidade Kimpa Vita (Uíge-Angola). Leciona as unidades curriculares de Base de dados, Método de concepção de sistema de informação e Inteligência Artificial, no curso de licenciatura em Engenharia Informática. É, desde 2019, docente colaborador no Instituto Superior Politécnico Privado do Uíge, leccionando Base de dados, Sistema de Gestão de Base de Dados, Administração de Base de Dados e Sistemas Inteligentes no Departamento de Engenharia e Tecnologia. Trabalhou como consultor em análise de dados no Gabinete de Estudos, Planeamento e Estatística do MESCTI. De igual modo, trabalhou como cientista de dados e é membro do Instituto de Telecomunicação da Universidade da Beira Interior (UBI) em Portugal. É consultor em Análise de dados e formador de ferramentas de IA para pesquisa científica e académica. Fez parte de dezenas de mesas de júri de trabalhos de licenciatura. Foi secretário e posteriormente chefe do Departamento de Engenharia Informática, tendo melhorado significativamente a eficiência e a qualidade do DEI. Começou a sua carreira no Ensino superior como monitor (docência) e técnico de TI na Universidade Kimpa Vita. Participou em várias missões académicas, científicas e administrativas (Co-relator da proposta inicial de reforma do currículo académico dos cursos de engenharia informática em 2017). Tem mestrado em Engenharia Informática na área de ciência de dados e inteligência artificial (UBI - Portugal). Finalista do curso de Mestrado profissional em ciência de dados e Machine Learning pela Data Technology Academy (Florida – EUA), é desde este ano académico, doutorando em Engenharia Informática na área de IA-Based Making Decision pela mesma instituição. Atualmente chefe do centro de investigação científica e desenvolvimento do Instituto Politécnico da Universidade Kimpa Vita desde Março de 2025.`;

const defaultProjects: Project[] = [
  { id: '1', title: 'Fundador do Portal de Dados de Angola', year: '2025', description: 'Fundador do Portal de dados de Angola, uma plataforma digital que visa centralizar e facilitar o acesso a dados com fins de estudos. Instituto Politécnico da Universidade Kimpa Vita.', imageUrl: images.portalDados1 },
  { id: '2', title: 'Laboratório de IA', year: '2024', description: 'Criação e implementação do laboratório de Inteligência Artificial', imageUrl: 'https://galeriaemanuel-a16d73.netlify.app/assets/projectos.jpg' },
  { id: '3', title: 'Sistema de Gestão de Fila Hospitalar', year: '2018', description: 'Sistema inteligente para gestão de filas em hospitais', imageUrl: 'https://galeriaemanuel-a16d73.netlify.app/assets/projectos.jpg' },
  { id: '4', title: 'Rede LAN da Faculdade de Direito', year: '2017', description: 'Implementação de infraestrutura de rede' },
  { id: '5', title: 'Sistema de Telecomunicações', year: '2022', description: 'Implementação de sistema de telecomunicações' },
  { id: '6', title: 'Análise de Dados Governamental', year: '2023', description: 'Análise de dados para órgãos governamentais' },
];

const defaultContributions: Contribution[] = [
  { id: '1', title: 'Fundador do Portal de Dados de Angola', year: '2025', description: 'Portal nacional de dados abertos', imageUrl: images.portalDados1 },
  { id: '2', title: 'Criação do Laboratório de IA', year: '2024', description: 'Implementação do lab de IA na universidade', imageUrl: 'https://galeriaemanuel-a16d73.netlify.app/assets/projectos.jpg' },
  { id: '3', title: 'Consultor GEPE MESCTI', year: '2023', description: 'Consultoria em análise de dados' },
  { id: '4', title: 'Cientista de Dados UBI', year: '2022', description: 'Pesquisa em telecomunicações' },
  { id: '5', title: 'Atualização do Projeto Pedagógico', year: '2022', description: 'Reforma curricular' },
  { id: '6', title: 'Criação do PPC em Telecomunicações', year: '2023', description: 'Novo curso de telecomunicações' },
  { id: '7', title: 'Agente Supervisor APROSOC', year: '2020', description: 'Supervisão de projetos sociais' },
  { id: '8', title: 'Projetos Locais', year: '2018', description: 'Desenvolvimento de projetos comunitários' },
  { id: '9', title: 'Projetos de Infraestrutura', year: '2017', description: 'Infraestrutura tecnológica' },
];

const defaultData: AdminData = {
  aboutText: defaultAboutText,
  projects: defaultProjects,
  contributions: defaultContributions,
  skills: [],
  activities: [],
  resumeUrl: '/Nkanga CV .pdf',
  profileImageUrl: 'https://galeriaemanuel-a16d73.netlify.app/assets/FotoPerfil.jpg',
  externalLinks: {
    cienciaId: '9614-3870-A84B',
    orcid: '0000-0002-9322-5692',
  },
};

const AdminContext = createContext<AdminContextType | undefined>(undefined);

export const AdminProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [data, setData] = useState<AdminData>(() => {
    const saved = localStorage.getItem('portfolioData');
    return saved ? JSON.parse(saved) : defaultData;
  });

  useEffect(() => {
    localStorage.setItem('portfolioData', JSON.stringify(data));
  }, [data]);

  useEffect(() => {
    const auth = localStorage.getItem('isAuthenticated');
    if (auth === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  const login = (username: string, password: string): boolean => {
    if (username === 'Nkanga' && password === 'NkangaAI') {
      setIsAuthenticated(true);
      localStorage.setItem('isAuthenticated', 'true');
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('isAuthenticated');
  };

  const updateAboutText = (text: string) => {
    setData(prev => ({ ...prev, aboutText: text }));
  };

  const addProject = (project: Omit<Project, 'id'>) => {
    const newProject = { ...project, id: Date.now().toString() };
    setData(prev => ({ ...prev, projects: [...prev.projects, newProject] }));
  };

  const removeProject = (id: string) => {
    setData(prev => ({ ...prev, projects: prev.projects.filter(p => p.id !== id) }));
  };

  const addContribution = (contribution: Omit<Contribution, 'id'>) => {
    const newContribution = { ...contribution, id: Date.now().toString() };
    setData(prev => ({ ...prev, contributions: [...prev.contributions, newContribution] }));
  };

  const removeContribution = (id: string) => {
    setData(prev => ({ ...prev, contributions: prev.contributions.filter(c => c.id !== id) }));
  };

  const addSkill = (skill: Omit<Skill, 'id'>) => {
    const newSkill = { ...skill, id: Date.now().toString() };
    setData(prev => ({ ...prev, skills: [...prev.skills, newSkill] }));
  };

  const removeSkill = (id: string) => {
    setData(prev => ({ ...prev, skills: prev.skills.filter(s => s.id !== id) }));
  };

  const addActivity = (activity: Omit<Activity, 'id'>) => {
    const newActivity = { ...activity, id: Date.now().toString() };
    setData(prev => ({ ...prev, activities: [...prev.activities, newActivity] }));
  };

  const removeActivity = (id: string) => {
    setData(prev => ({ ...prev, activities: prev.activities.filter(a => a.id !== id) }));
  };

  const updateResumeUrl = (url: string) => {
    setData(prev => ({ ...prev, resumeUrl: url }));
  };

  const updateProfileImage = (url: string) => {
    setData(prev => ({ ...prev, profileImageUrl: url }));
  };

  const updateExternalLinks = (links: { cienciaId: string; orcid: string }) => {
    setData(prev => ({ ...prev, externalLinks: links }));
  };

  return (
    <AdminContext.Provider value={{
      isAuthenticated,
      login,
      logout,
      data,
      updateAboutText,
      addProject,
      removeProject,
      addContribution,
      removeContribution,
      addSkill,
      removeSkill,
      addActivity,
      removeActivity,
      updateResumeUrl,
      updateProfileImage,
      updateExternalLinks,
    }}>
      {children}
    </AdminContext.Provider>
  );
};

export const useAdmin = () => {
  const context = useContext(AdminContext);
  if (!context) {
    throw new Error('useAdmin must be used within an AdminProvider');
  }
  return context;
};
