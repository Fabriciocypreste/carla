import { useState } from 'react';
import { 
  Calendar, Globe, Instagram, Facebook, Camera, Palette, 
  FileText, Download, MessageSquare, Clock, CheckCircle, 
  Eye, Edit, Share2, 
  Smartphone, Monitor, Star, Trophy, Target, TrendingUp,
  Image, Video, Music, Zap, Mail, Phone, Briefcase
} from 'lucide-react';
import Navbar from '@/react-app/components/Navbar';
import Footer from '@/react-app/components/Footer';

export default function ClientDashboard() {
  const [activeTab, setActiveTab] = useState('overview');

  // Dados simulados do cliente
  const clientData = {
    name: "Ana Silva",
    business: "Clean Pro NY",
    plan: "Deluxe",
    planExpiry: "2025-12-31",
    joinDate: "2024-06-15",
    website: "https://cleanprony.com",
    socialMedia: {
      instagram: "@cleanprony",
      facebook: "CleanProNY",
      linkedin: "clean-pro-ny"
    },
    avatar: "https://mocha-cdn.com/0199601c-037e-75eb-8138-53633802ea53/ana-cleaning.jpg"
  };

  const planFeatures = [
    "Abertura de empresa completa",
    "EIN e documentação fiscal",
    "Todas as licenças necessárias",
    "Website profissional",
    "Identidade visual completa",
    "Gestão de redes sociais",
    "Marketing digital",
    "Escritório virtual",
    "Suporte 24/7",
    "Consultoria mensal"
  ];

  const weeklyPosts = [
    { day: "Segunda", content: "Dica de limpeza: Bicarbonato de sódio", type: "Carrossel", status: "Publicado" },
    { day: "Terça", content: "Antes e depois: Apartamento no Brooklyn", type: "Video", status: "Agendado" },
    { day: "Quarta", content: "Depoimento da cliente Maria", type: "Story", status: "Agendado" },
    { day: "Quinta", content: "Promoção: 20% off primeira limpeza", type: "Post", status: "Rascunho" },
    { day: "Sexta", content: "Tour pelo escritório Clean Pro", type: "Reels", status: "Agendado" },
    { day: "Sábado", content: "FAQ: Frequência ideal de limpeza", type: "Carrossel", status: "Agendado" },
    { day: "Domingo", content: "Inspiração: Casa organizada", type: "Post", status: "Agendado" }
  ];

  const brandAssets = [
    { name: "Logo Principal", type: "PNG", size: "2.4 MB", category: "logo" },
    { name: "Logo Horizontal", type: "SVG", size: "1.1 MB", category: "logo" },
    { name: "Mascote - Gotinha Clean", type: "PNG", size: "3.2 MB", category: "mascot" },
    { name: "Cartão de Visita", type: "PDF", size: "450 KB", category: "business" },
    { name: "Banner Instagram", type: "JPG", size: "1.8 MB", category: "social" },
    { name: "Capa Facebook", type: "JPG", size: "2.1 MB", category: "social" },
    { name: "Animação Logo", type: "MP4", size: "5.3 MB", category: "animation" },
    { name: "Jingle Clean Pro", type: "MP3", size: "2.8 MB", category: "audio" }
  ];

  const upcomingActions = [
    { date: "2025-01-25", action: "Reunião de planejamento mensal", type: "meeting", color: "bg-blue-500" },
    { date: "2025-01-27", action: "Campanha Google Ads - Lançamento", type: "marketing", color: "bg-green-500" },
    { date: "2025-01-30", action: "Análise de métricas sociais", type: "analytics", color: "bg-purple-500" },
    { date: "2025-02-01", action: "Renovação de licenças", type: "legal", color: "bg-orange-500" },
    { date: "2025-02-05", action: "Atualização do website", type: "development", color: "bg-indigo-500" }
  ];

  const TabButton = ({ id, label, icon: Icon, isActive }: any) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`flex items-center space-x-2 px-6 py-3 rounded-lg transition ${
        isActive 
          ? 'bg-blue-600 text-white shadow-lg' 
          : 'bg-white text-gray-600 hover:bg-blue-50 border border-gray-200'
      }`}
    >
      <Icon className="w-5 h-5" />
      <span className="font-medium">{label}</span>
    </button>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      {/* Header do Painel */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white pt-20 pb-8">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-6">
              <img 
                src={clientData.avatar} 
                alt={clientData.name}
                className="w-20 h-20 rounded-full border-4 border-white shadow-lg object-cover"
              />
              <div>
                <h1 className="text-3xl font-bold mb-2">Olá, {clientData.name}! 👋</h1>
                <p className="text-blue-100 text-lg">{clientData.business}</p>
                <div className="flex items-center space-x-4 mt-2">
                  <span className="bg-white/20 px-3 py-1 rounded-full text-sm font-medium">
                    Plano {clientData.plan}
                  </span>
                  <span className="bg-green-500 px-3 py-1 rounded-full text-sm font-medium">
                    Ativo até {new Date(clientData.planExpiry).toLocaleDateString('pt-BR')}
                  </span>
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
                <div className="text-2xl font-bold">98%</div>
                <div className="text-sm text-blue-100">Conclusão do Setup</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navegação por Tabs */}
      <div className="container mx-auto px-6 -mt-4">
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="flex flex-wrap gap-4">
            <TabButton id="overview" label="Visão Geral" icon={Monitor} isActive={activeTab === 'overview'} />
            <TabButton id="brand" label="Identidade Visual" icon={Palette} isActive={activeTab === 'brand'} />
            <TabButton id="social" label="Redes Sociais" icon={Instagram} isActive={activeTab === 'social'} />
            <TabButton id="website" label="Website" icon={Globe} isActive={activeTab === 'website'} />
            <TabButton id="calendar" label="Agenda" icon={Calendar} isActive={activeTab === 'calendar'} />
            <TabButton id="support" label="Suporte" icon={MessageSquare} isActive={activeTab === 'support'} />
          </div>
        </div>
      </div>

      {/* Conteúdo das Tabs */}
      <div className="container mx-auto px-6 pb-12">
        
        {/* Tab: Visão Geral */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* Estatísticas Rápidas */}
            <div className="grid md:grid-cols-4 gap-6">
              <div className="bg-white p-6 rounded-xl shadow-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm">Website</p>
                    <p className="text-2xl font-bold text-green-600">Online</p>
                  </div>
                  <Globe className="w-8 h-8 text-green-600" />
                </div>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm">Seguidores IG</p>
                    <p className="text-2xl font-bold text-purple-600">1.2K</p>
                  </div>
                  <Instagram className="w-8 h-8 text-purple-600" />
                </div>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm">Posts Criados</p>
                    <p className="text-2xl font-bold text-blue-600">47</p>
                  </div>
                  <Camera className="w-8 h-8 text-blue-600" />
                </div>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm">Próxima Reunião</p>
                    <p className="text-lg font-bold text-orange-600">Jan 25</p>
                  </div>
                  <Calendar className="w-8 h-8 text-orange-600" />
                </div>
              </div>
            </div>

            {/* Plano e Benefícios */}
            <div className="grid lg:grid-cols-2 gap-8">
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center">
                  <Trophy className="w-6 h-6 text-gold-500 mr-2" />
                  Seu Plano Deluxe
                </h3>
                <div className="space-y-3">
                  {planFeatures.map((feature, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <CheckCircle className="w-5 h-5 text-green-500" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-blue-800">Renovação Automática</span>
                    <span className="text-blue-600 font-bold">$299.90/mês</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center">
                  <TrendingUp className="w-6 h-6 text-green-500 mr-2" />
                  Progresso do Mês
                </h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Posts Criados</span>
                      <span>12/15</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-blue-600 h-2 rounded-full" style={{width: '80%'}}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Campanhas Ativas</span>
                      <span>3/3</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-green-600 h-2 rounded-full" style={{width: '100%'}}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Metas Mensais</span>
                      <span>8/10</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-purple-600 h-2 rounded-full" style={{width: '80%'}}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Links Rápidos */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold mb-4">Links Rápidos</h3>
              <div className="grid md:grid-cols-3 gap-4">
                <a href={clientData.website} target="_blank" rel="noopener noreferrer" 
                   className="flex items-center space-x-3 p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition">
                  <Globe className="w-6 h-6 text-blue-600" />
                  <div>
                    <p className="font-medium">Seu Website</p>
                    <p className="text-sm text-gray-600">{clientData.website}</p>
                  </div>
                </a>
                <a href={`https://instagram.com/${clientData.socialMedia.instagram.replace('@', '')}`} target="_blank" rel="noopener noreferrer"
                   className="flex items-center space-x-3 p-4 bg-purple-50 rounded-lg hover:bg-purple-100 transition">
                  <Instagram className="w-6 h-6 text-purple-600" />
                  <div>
                    <p className="font-medium">Instagram</p>
                    <p className="text-sm text-gray-600">{clientData.socialMedia.instagram}</p>
                  </div>
                </a>
                <a href={`https://facebook.com/${clientData.socialMedia.facebook}`} target="_blank" rel="noopener noreferrer"
                   className="flex items-center space-x-3 p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition">
                  <Facebook className="w-6 h-6 text-blue-800" />
                  <div>
                    <p className="font-medium">Facebook</p>
                    <p className="text-sm text-gray-600">{clientData.socialMedia.facebook}</p>
                  </div>
                </a>
              </div>
            </div>
          </div>
        )}

        {/* Tab: Identidade Visual */}
        {activeTab === 'brand' && (
          <div className="space-y-8">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold mb-6 flex items-center">
                <Palette className="w-6 h-6 text-purple-600 mr-2" />
                Seus Materiais de Marca
              </h3>
              
              <div className="grid md:grid-cols-4 gap-6">
                {brandAssets.map((asset, index) => (
                  <div key={index} className="bg-gray-50 rounded-lg p-4 hover:bg-gray-100 transition cursor-pointer">
                    <div className="flex items-center justify-between mb-3">
                      {asset.category === 'logo' && <Image className="w-8 h-8 text-blue-600" />}
                      {asset.category === 'mascot' && <Star className="w-8 h-8 text-yellow-600" />}
                      {asset.category === 'business' && <Briefcase className="w-8 h-8 text-gray-600" />}
                      {asset.category === 'social' && <Share2 className="w-8 h-8 text-purple-600" />}
                      {asset.category === 'animation' && <Video className="w-8 h-8 text-red-600" />}
                      {asset.category === 'audio' && <Music className="w-8 h-8 text-green-600" />}
                      <Download className="w-5 h-5 text-gray-400 hover:text-gray-600" />
                    </div>
                    <h4 className="font-medium text-gray-900 mb-1">{asset.name}</h4>
                    <p className="text-sm text-gray-600">{asset.type} • {asset.size}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 grid md:grid-cols-2 gap-8">
                <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-6">
                  <h4 className="font-bold text-lg mb-4">Paleta de Cores</h4>
                  <div className="flex space-x-3">
                    <div className="w-12 h-12 bg-blue-600 rounded-lg"></div>
                    <div className="w-12 h-12 bg-purple-600 rounded-lg"></div>
                    <div className="w-12 h-12 bg-white border-2 border-gray-200 rounded-lg"></div>
                    <div className="w-12 h-12 bg-gray-900 rounded-lg"></div>
                  </div>
                  <div className="mt-3 space-y-1 text-sm">
                    <p><span className="font-medium">Primária:</span> #2563EB</p>
                    <p><span className="font-medium">Secundária:</span> #9333EA</p>
                    <p><span className="font-medium">Texto:</span> #111827</p>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-xl p-6">
                  <h4 className="font-bold text-lg mb-4">Tipografia</h4>
                  <div className="space-y-3">
                    <div>
                      <p className="font-bold text-2xl">Clean Pro NY</p>
                      <p className="text-sm text-gray-600">Montserrat Bold</p>
                    </div>
                    <div>
                      <p className="text-lg">Limpeza profissional</p>
                      <p className="text-sm text-gray-600">Inter Regular</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab: Redes Sociais */}
        {activeTab === 'social' && (
          <div className="space-y-8">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold mb-6 flex items-center">
                <Calendar className="w-6 h-6 text-green-600 mr-2" />
                Planejamento da Semana
              </h3>
              
              <div className="grid gap-4">
                {weeklyPosts.map((post, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                        <span className="font-bold text-blue-600">{post.day.slice(0, 3)}</span>
                      </div>
                      <div>
                        <h4 className="font-medium">{post.content}</h4>
                        <p className="text-sm text-gray-600">{post.type}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        post.status === 'Publicado' ? 'bg-green-100 text-green-800' :
                        post.status === 'Agendado' ? 'bg-blue-100 text-blue-800' :
                        'bg-yellow-100 text-yellow-800'
                      }`}>
                        {post.status}
                      </span>
                      <Edit className="w-5 h-5 text-gray-400 hover:text-gray-600 cursor-pointer" />
                      <Eye className="w-5 h-5 text-gray-400 hover:text-gray-600 cursor-pointer" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h4 className="font-bold mb-4 flex items-center">
                  <Instagram className="w-5 h-5 text-purple-600 mr-2" />
                  Instagram
                </h4>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span>Seguidores</span>
                    <span className="font-bold">1.247</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Engajamento</span>
                    <span className="font-bold text-green-600">4.2%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Posts este mês</span>
                    <span className="font-bold">12</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-6">
                <h4 className="font-bold mb-4 flex items-center">
                  <Facebook className="w-5 h-5 text-blue-600 mr-2" />
                  Facebook
                </h4>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span>Curtidas</span>
                    <span className="font-bold">856</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Alcance</span>
                    <span className="font-bold text-green-600">2.1K</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Posts este mês</span>
                    <span className="font-bold">8</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-6">
                <h4 className="font-bold mb-4 flex items-center">
                  <Target className="w-5 h-5 text-red-600 mr-2" />
                  Campanhas
                </h4>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span>Ativas</span>
                    <span className="font-bold">3</span>
                  </div>
                  <div className="flex justify-between">
                    <span>CTR</span>
                    <span className="font-bold text-green-600">2.8%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Leads gerados</span>
                    <span className="font-bold">24</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab: Website */}
        {activeTab === 'website' && (
          <div className="space-y-8">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold mb-6 flex items-center">
                <Globe className="w-6 h-6 text-blue-600 mr-2" />
                Seu Website
              </h3>
              
              <div className="grid lg:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-bold mb-4">Prévia do Site</h4>
                  <div className="bg-gray-100 rounded-lg p-4 aspect-video flex items-center justify-center">
                    <div className="text-center">
                      <Monitor className="w-16 h-16 text-gray-400 mx-auto mb-2" />
                      <p className="text-gray-600">Prévia do website cleanprony.com</p>
                      <a href={clientData.website} target="_blank" rel="noopener noreferrer"
                         className="mt-2 inline-block bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                        Visitar Site
                      </a>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <h4 className="font-bold mb-4">Informações do Site</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span>Status</span>
                        <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-sm font-medium">Online</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Domínio</span>
                        <span className="font-medium">cleanprony.com</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Certificado SSL</span>
                        <CheckCircle className="w-5 h-5 text-green-600" />
                      </div>
                      <div className="flex justify-between">
                        <span>Backup</span>
                        <span className="text-sm text-gray-600">Hoje, 03:00</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-bold mb-4">Estatísticas</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span>Visitantes (mês)</span>
                        <span className="font-bold">1.847</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Formulários preenchidos</span>
                        <span className="font-bold text-green-600">23</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Tempo na página</span>
                        <span className="font-bold">2:34min</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl shadow-lg p-6 text-center">
                <Smartphone className="w-12 h-12 text-blue-600 mx-auto mb-3" />
                <h4 className="font-bold mb-2">Mobile</h4>
                <p className="text-3xl font-bold text-green-600">94</p>
                <p className="text-sm text-gray-600">PageSpeed Score</p>
              </div>
              <div className="bg-white rounded-xl shadow-lg p-6 text-center">
                <Monitor className="w-12 h-12 text-purple-600 mx-auto mb-3" />
                <h4 className="font-bold mb-2">Desktop</h4>
                <p className="text-3xl font-bold text-green-600">98</p>
                <p className="text-sm text-gray-600">PageSpeed Score</p>
              </div>
              <div className="bg-white rounded-xl shadow-lg p-6 text-center">
                <Star className="w-12 h-12 text-yellow-600 mx-auto mb-3" />
                <h4 className="font-bold mb-2">SEO</h4>
                <p className="text-3xl font-bold text-green-600">92</p>
                <p className="text-sm text-gray-600">Otimização</p>
              </div>
            </div>
          </div>
        )}

        {/* Tab: Agenda */}
        {activeTab === 'calendar' && (
          <div className="space-y-8">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold mb-6 flex items-center">
                <Calendar className="w-6 h-6 text-orange-600 mr-2" />
                Agenda de Ações
              </h3>
              
              <div className="space-y-4">
                {upcomingActions.map((action, index) => (
                  <div key={index} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                    <div className={`w-4 h-4 rounded-full ${action.color}`}></div>
                    <div className="flex-1">
                      <h4 className="font-medium">{action.action}</h4>
                      <p className="text-sm text-gray-600">{new Date(action.date).toLocaleDateString('pt-BR')}</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      {action.type === 'meeting' && <MessageSquare className="w-5 h-5 text-blue-600" />}
                      {action.type === 'marketing' && <Target className="w-5 h-5 text-green-600" />}
                      {action.type === 'analytics' && <TrendingUp className="w-5 h-5 text-purple-600" />}
                      {action.type === 'legal' && <FileText className="w-5 h-5 text-orange-600" />}
                      {action.type === 'development' && <Zap className="w-5 h-5 text-indigo-600" />}
                      <Clock className="w-4 h-4 text-gray-400" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h4 className="font-bold mb-4">Reuniões Mensais</h4>
                <div className="space-y-3">
                  <div className="p-3 bg-blue-50 rounded-lg">
                    <p className="font-medium">Consultoria Estratégica</p>
                    <p className="text-sm text-gray-600">Todo dia 25 • 15:00 EST</p>
                  </div>
                  <div className="p-3 bg-green-50 rounded-lg">
                    <p className="font-medium">Análise de Performance</p>
                    <p className="text-sm text-gray-600">Todo dia 15 • 14:00 EST</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-6">
                <h4 className="font-bold mb-4">Tarefas Pendentes</h4>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <input type="checkbox" className="rounded" />
                    <span>Aprovar campanha Janeiro</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <input type="checkbox" className="rounded" />
                    <span>Review posts da semana</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <input type="checkbox" className="rounded" />
                    <span>Feedback sobre mascote</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab: Suporte */}
        {activeTab === 'support' && (
          <div className="space-y-8">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold mb-6 flex items-center">
                <MessageSquare className="w-6 h-6 text-green-600 mr-2" />
                Central de Suporte
              </h3>
              
              <div className="grid lg:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-bold mb-4">Contatos Diretos</h4>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3 p-4 bg-blue-50 rounded-lg">
                      <Phone className="w-6 h-6 text-blue-600" />
                      <div>
                        <p className="font-medium">Suporte Prioritário</p>
                        <p className="text-sm text-gray-600">+1 (561) 305-9703</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3 p-4 bg-green-50 rounded-lg">
                      <Mail className="w-6 h-6 text-green-600" />
                      <div>
                        <p className="font-medium">Email Direto</p>
                        <p className="text-sm text-gray-600">ana@opendesk.com</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3 p-4 bg-purple-50 rounded-lg">
                      <MessageSquare className="w-6 h-6 text-purple-600" />
                      <div>
                        <p className="font-medium">WhatsApp Business</p>
                        <p className="text-sm text-gray-600">+1 (561) 305-9703</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-bold mb-4">Abrir Ticket</h4>
                  <div className="space-y-4">
                    <select className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                      <option>Selecione o tipo de solicitação</option>
                      <option>Suporte Técnico - Website</option>
                      <option>Criação de Conteúdo</option>
                      <option>Ajuste na Identidade Visual</option>
                      <option>Consultoria de Marketing</option>
                      <option>Questões Administrativas</option>
                      <option>Outro</option>
                    </select>
                    <textarea 
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent h-32"
                      placeholder="Descreva sua solicitação..."
                    ></textarea>
                    <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition font-medium">
                      Enviar Solicitação
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl shadow-lg p-6 text-center">
                <Clock className="w-12 h-12 text-blue-600 mx-auto mb-3" />
                <h4 className="font-bold mb-2">Tempo de Resposta</h4>
                <p className="text-2xl font-bold text-green-600">&lt; 2h</p>
                <p className="text-sm text-gray-600">Média de atendimento</p>
              </div>
              <div className="bg-white rounded-xl shadow-lg p-6 text-center">
                <Star className="w-12 h-12 text-yellow-600 mx-auto mb-3" />
                <h4 className="font-bold mb-2">Satisfação</h4>
                <p className="text-2xl font-bold text-green-600">98%</p>
                <p className="text-sm text-gray-600">Clientes satisfeitos</p>
              </div>
              <div className="bg-white rounded-xl shadow-lg p-6 text-center">
                <CheckCircle className="w-12 h-12 text-green-600 mx-auto mb-3" />
                <h4 className="font-bold mb-2">Tickets Resolvidos</h4>
                <p className="text-2xl font-bold text-green-600">99.2%</p>
                <p className="text-sm text-gray-600">Taxa de resolução</p>
              </div>
            </div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
