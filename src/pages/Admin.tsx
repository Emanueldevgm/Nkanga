import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAdmin } from '@/contexts/AdminContext';
import { useNavigate } from 'react-router-dom';
import { 
  Lock, 
  LogOut, 
  FileText, 
  Folder, 
  Lightbulb, 
  Code, 
  Image, 
  Settings, 
  Upload,
  User,
  Link as LinkIcon,
  Plus,
  Trash2,
  Save
} from 'lucide-react';
import NeonButton from '@/components/ui/NeonButton';
import { toast } from '@/hooks/use-toast';
import { Helmet } from 'react-helmet-async';

const Admin = () => {
  const { isAuthenticated, login, logout, data, updateAboutText, addProject, removeProject, addContribution, removeContribution, updateResumeUrl, updateProfileImage, updateExternalLinks } = useAdmin();
  const navigate = useNavigate();
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  const [activeTab, setActiveTab] = useState('about');
  
  // Form states
  const [aboutText, setAboutText] = useState(data.aboutText);
  const [newProject, setNewProject] = useState({ title: '', year: '', description: '' });
  const [newContribution, setNewContribution] = useState({ title: '', year: '', description: '' });
  const [resumeUrl, setResumeUrl] = useState(data.resumeUrl);
  const [profileUrl, setProfileUrl] = useState(data.profileImageUrl);
  const [links, setLinks] = useState(data.externalLinks);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (login(credentials.username, credentials.password)) {
      toast({ title: "Login realizado!", description: "Bem-vindo ao painel administrativo." });
    } else {
      toast({ title: "Erro", description: "Credenciais inválidas.", variant: "destructive" });
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
    toast({ title: "Logout realizado", description: "Até breve!" });
  };

  const handleSaveAbout = () => {
    updateAboutText(aboutText);
    toast({ title: "Salvo!", description: "Texto atualizado com sucesso." });
  };

  const handleAddProject = () => {
    if (newProject.title && newProject.year) {
      addProject(newProject);
      setNewProject({ title: '', year: '', description: '' });
      toast({ title: "Projeto adicionado!" });
    }
  };

  const handleAddContribution = () => {
    if (newContribution.title && newContribution.year) {
      addContribution(newContribution);
      setNewContribution({ title: '', year: '', description: '' });
      toast({ title: "Contribuição adicionada!" });
    }
  };

  const handleSaveUrls = () => {
    updateResumeUrl(resumeUrl);
    updateProfileImage(profileUrl);
    updateExternalLinks(links);
    toast({ title: "URLs atualizadas!" });
  };

  const tabs = [
    { id: 'about', label: 'Sobre Mim', icon: FileText },
    { id: 'projects', label: 'Projetos', icon: Folder },
    { id: 'contributions', label: 'Contribuições', icon: Lightbulb },
    { id: 'media', label: 'Mídia', icon: Image },
    { id: 'settings', label: 'Configurações', icon: Settings },
  ];

  if (!isAuthenticated) {
    return (
      <>
        <Helmet>
          <title>Admin Login | Nkanga Pedro</title>
        </Helmet>
        
        <div className="min-h-screen flex items-center justify-center cyber-grid">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card p-8 w-full max-w-md"
          >
            <div className="text-center mb-8">
              <div className="w-16 h-16 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center mx-auto mb-4 pulse-glow">
                <Lock className="w-8 h-8 text-primary" />
              </div>
              <h1 className="font-orbitron text-2xl font-black neon-text">Admin Login</h1>
              <p className="text-muted-foreground font-rajdhani mt-2">Acesso restrito</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-rajdhani text-muted-foreground mb-2">
                  Usuário
                </label>
                <input
                  type="text"
                  value={credentials.username}
                  onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-muted/50 border border-border/50 text-foreground font-rajdhani focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all"
                  placeholder="Username"
                />
              </div>
              <div>
                <label className="block text-sm font-rajdhani text-muted-foreground mb-2">
                  Senha
                </label>
                <input
                  type="password"
                  value={credentials.password}
                  onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-muted/50 border border-border/50 text-foreground font-rajdhani focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all"
                  placeholder="••••••••"
                />
              </div>
              <NeonButton className="w-full">
                Entrar
              </NeonButton>
            </form>
          </motion.div>
        </div>
      </>
    );
  }

  return (
    <>
      <Helmet>
        <title>Painel Admin | Nkanga Pedro</title>
      </Helmet>
      
      <div className="min-h-screen">
        {/* Header */}
        <header className="glass-card border-b border-border/30 sticky top-0 z-50">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <h1 className="font-orbitron text-xl font-black neon-text">Painel Administrativo</h1>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 rounded-lg border border-destructive/50 text-destructive hover:bg-destructive/10 transition-colors font-rajdhani"
            >
              <LogOut size={18} />
              Sair
            </button>
          </div>
        </header>

        <div className="container mx-auto px-4 py-8">
          <div className="grid lg:grid-cols-5 gap-8">
            {/* Sidebar */}
            <div className="lg:col-span-1">
              <nav className="glass-card p-4 space-y-2">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-rajdhani font-medium transition-all ${
                      activeTab === tab.id
                        ? 'bg-primary/20 text-primary border border-primary/30'
                        : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                    }`}
                  >
                    <tab.icon size={18} />
                    {tab.label}
                  </button>
                ))}
              </nav>
            </div>

            {/* Content */}
            <div className="lg:col-span-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="glass-card p-6"
                >
                  {/* About Tab */}
                  {activeTab === 'about' && (
                    <div>
                      <h2 className="font-orbitron text-xl font-bold text-foreground mb-6">
                        Editar Sobre Mim
                      </h2>
                      <textarea
                        value={aboutText}
                        onChange={(e) => setAboutText(e.target.value)}
                        rows={12}
                        className="w-full px-4 py-3 rounded-lg bg-muted/50 border border-border/50 text-foreground font-rajdhani focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all resize-none mb-4"
                      />
                      <NeonButton onClick={handleSaveAbout} icon={<Save size={18} />}>
                        Salvar Alterações
                      </NeonButton>
                    </div>
                  )}

                  {/* Projects Tab */}
                  {activeTab === 'projects' && (
                    <div>
                      <h2 className="font-orbitron text-xl font-bold text-foreground mb-6">
                        Gerenciar Projetos
                      </h2>
                      
                      {/* Add new */}
                      <div className="grid sm:grid-cols-3 gap-4 mb-6">
                        <input
                          placeholder="Título"
                          value={newProject.title}
                          onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
                          className="px-4 py-3 rounded-lg bg-muted/50 border border-border/50 text-foreground font-rajdhani focus:outline-none focus:border-primary/50"
                        />
                        <input
                          placeholder="Ano"
                          value={newProject.year}
                          onChange={(e) => setNewProject({ ...newProject, year: e.target.value })}
                          className="px-4 py-3 rounded-lg bg-muted/50 border border-border/50 text-foreground font-rajdhani focus:outline-none focus:border-primary/50"
                        />
                        <input
                          placeholder="Descrição"
                          value={newProject.description}
                          onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
                          className="px-4 py-3 rounded-lg bg-muted/50 border border-border/50 text-foreground font-rajdhani focus:outline-none focus:border-primary/50"
                        />
                      </div>
                      <NeonButton onClick={handleAddProject} icon={<Plus size={18} />} className="mb-6">
                        Adicionar Projeto
                      </NeonButton>

                      {/* List */}
                      <div className="space-y-3">
                        {data.projects.map((project) => (
                          <div key={project.id} className="flex items-center justify-between p-4 rounded-lg bg-muted/30 border border-border/30">
                            <div>
                              <span className="font-orbitron font-medium text-foreground">{project.title}</span>
                              <span className="text-muted-foreground font-rajdhani ml-2">({project.year})</span>
                            </div>
                            <button
                              onClick={() => removeProject(project.id)}
                              className="p-2 text-destructive hover:bg-destructive/10 rounded-lg transition-colors"
                            >
                              <Trash2 size={18} />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Contributions Tab */}
                  {activeTab === 'contributions' && (
                    <div>
                      <h2 className="font-orbitron text-xl font-bold text-foreground mb-6">
                        Gerenciar Contribuições
                      </h2>
                      
                      <div className="grid sm:grid-cols-3 gap-4 mb-6">
                        <input
                          placeholder="Título"
                          value={newContribution.title}
                          onChange={(e) => setNewContribution({ ...newContribution, title: e.target.value })}
                          className="px-4 py-3 rounded-lg bg-muted/50 border border-border/50 text-foreground font-rajdhani focus:outline-none focus:border-primary/50"
                        />
                        <input
                          placeholder="Ano"
                          value={newContribution.year}
                          onChange={(e) => setNewContribution({ ...newContribution, year: e.target.value })}
                          className="px-4 py-3 rounded-lg bg-muted/50 border border-border/50 text-foreground font-rajdhani focus:outline-none focus:border-primary/50"
                        />
                        <input
                          placeholder="Descrição"
                          value={newContribution.description}
                          onChange={(e) => setNewContribution({ ...newContribution, description: e.target.value })}
                          className="px-4 py-3 rounded-lg bg-muted/50 border border-border/50 text-foreground font-rajdhani focus:outline-none focus:border-primary/50"
                        />
                      </div>
                      <NeonButton onClick={handleAddContribution} icon={<Plus size={18} />} className="mb-6">
                        Adicionar Contribuição
                      </NeonButton>

                      <div className="space-y-3">
                        {data.contributions.map((contribution) => (
                          <div key={contribution.id} className="flex items-center justify-between p-4 rounded-lg bg-muted/30 border border-border/30">
                            <div>
                              <span className="font-orbitron font-medium text-foreground">{contribution.title}</span>
                              <span className="text-muted-foreground font-rajdhani ml-2">({contribution.year})</span>
                            </div>
                            <button
                              onClick={() => removeContribution(contribution.id)}
                              className="p-2 text-destructive hover:bg-destructive/10 rounded-lg transition-colors"
                            >
                              <Trash2 size={18} />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Media Tab */}
                  {activeTab === 'media' && (
                    <div>
                      <h2 className="font-orbitron text-xl font-bold text-foreground mb-6">
                        Gerenciar Mídia
                      </h2>
                      
                      <div className="space-y-6">
                        <div>
                          <label className="block text-sm font-rajdhani text-muted-foreground mb-2">
                            <User className="inline w-4 h-4 mr-2" />
                            URL da Foto de Perfil
                          </label>
                          <div className="flex flex-col gap-4">
                            <input
                              value={profileUrl}
                              onChange={(e) => setProfileUrl(e.target.value)}
                              placeholder="Cole aqui a URL da sua foto (ex: https://...)"
                              className="w-full px-4 py-3 rounded-lg bg-muted/50 border border-border/50 text-foreground font-rajdhani focus:outline-none focus:border-primary/50 transition-all"
                            />
                            
                            {/* Preview da imagem */}
                            {profileUrl && (
                              <div className="flex flex-col items-center gap-3">
                                <p className="text-xs text-muted-foreground">Preview:</p>
                                <div className="relative w-32 h-32 rounded-full overflow-hidden border-2 border-primary/30 bg-muted/50 flex items-center justify-center">
                                  <img
                                    src={profileUrl}
                                    alt="Preview"
                                    className="w-full h-full object-cover"
                                    onError={(e) => {
                                      e.currentTarget.style.display = 'none';
                                      const errorDiv = document.createElement('div');
                                      errorDiv.className = 'text-xs text-red-500 text-center p-2';
                                      errorDiv.textContent = 'Erro ao carregar imagem';
                                      e.currentTarget.parentElement?.appendChild(errorDiv);
                                    }}
                                  />
                                </div>
                              </div>
                            )}
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-rajdhani text-muted-foreground mb-2">
                            <Upload className="inline w-4 h-4 mr-2" />
                            URL do Currículo (PDF)
                          </label>
                          <input
                            value={resumeUrl}
                            onChange={(e) => setResumeUrl(e.target.value)}
                            placeholder="https://..."
                            className="w-full px-4 py-3 rounded-lg bg-muted/50 border border-border/50 text-foreground font-rajdhani focus:outline-none focus:border-primary/50"
                          />
                        </div>

                        <NeonButton onClick={handleSaveUrls} icon={<Save size={18} />}>
                          Salvar Mídia
                        </NeonButton>
                      </div>
                    </div>
                  )}

                  {/* Settings Tab */}
                  {activeTab === 'settings' && (
                    <div>
                      <h2 className="font-orbitron text-xl font-bold text-foreground mb-6">
                        Configurações
                      </h2>
                      
                      <div className="space-y-6">
                        <div>
                          <label className="block text-sm font-rajdhani text-muted-foreground mb-2">
                            <LinkIcon className="inline w-4 h-4 mr-2" />
                            Ciência ID
                          </label>
                          <input
                            value={links.cienciaId}
                            onChange={(e) => setLinks({ ...links, cienciaId: e.target.value })}
                            className="w-full px-4 py-3 rounded-lg bg-muted/50 border border-border/50 text-foreground font-rajdhani focus:outline-none focus:border-primary/50"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-rajdhani text-muted-foreground mb-2">
                            <LinkIcon className="inline w-4 h-4 mr-2" />
                            ORCID iD
                          </label>
                          <input
                            value={links.orcid}
                            onChange={(e) => setLinks({ ...links, orcid: e.target.value })}
                            className="w-full px-4 py-3 rounded-lg bg-muted/50 border border-border/50 text-foreground font-rajdhani focus:outline-none focus:border-primary/50"
                          />
                        </div>

                        <NeonButton onClick={handleSaveUrls} icon={<Save size={18} />}>
                          Salvar Configurações
                        </NeonButton>
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Admin;
