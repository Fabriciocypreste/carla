import { useParams, Link } from 'react-router';
import { ArrowLeft, CheckCircle, Clock, DollarSign, Users } from 'lucide-react';
import Navbar from '@/react-app/components/Navbar';
import Footer from '@/react-app/components/Footer';

const serviceData = {
  'abertura-empresa': {
    title: 'Abertura de Empresa',
    subtitle: 'LLC, DBA, Corporation e outras modalidades empresariais',
    hero: 'https://mocha-cdn.com/0199601c-037e-75eb-8138-53633802ea53/company-registration.jpg',
    description: 'Formalize seu negócio nos Estados Unidos com total segurança jurídica e fiscal. Oferecemos suporte completo para abertura de LLC, DBA, Corporation e outras modalidades empresariais.',
    benefits: [
      'Registro em todos os 50 estados americanos',
      'Documentação completa e assessoria jurídica',
      'Proteção patrimonial e benefícios fiscais',
      'Abertura de conta bancária empresarial',
      'Compliance total com regulamentações locais'
    ],
    process: [
      { step: 1, title: 'Consultoria Inicial', description: 'Analisamos seu perfil e escolhemos a melhor modalidade empresarial.' },
      { step: 2, title: 'Documentação', description: 'Preparamos todos os documentos necessários para o registro.' },
      { step: 3, title: 'Registro Oficial', description: 'Submetemos o pedido aos órgãos competentes do estado escolhido.' },
      { step: 4, title: 'Entrega', description: 'Você recebe todos os documentos oficiais da sua empresa.' }
    ],
    features: [
      { icon: <Clock className="w-6 h-6" />, title: 'Prazo de 7-15 dias', description: 'Registro rápido e eficiente' },
      { icon: <DollarSign className="w-6 h-6" />, title: 'Melhor custo-benefício', description: 'Preços transparentes e competitivos' },
      { icon: <Users className="w-6 h-6" />, title: 'Suporte em português', description: 'Atendimento humanizado' }
    ],
    pricing: {
      basic: '$299',
      premium: '$499',
      deluxe: '$799'
    }
  },
  'ein-documentacao-fiscal': {
    title: 'EIN e Documentação Fiscal',
    subtitle: 'Tax ID, ITIN e toda documentação fiscal necessária',
    hero: 'https://mocha-cdn.com/0199601c-037e-75eb-8138-53633802ea53/tax-ein-services.jpg',
    description: 'Obtenha seu EIN (Employer Identification Number), ITIN e toda documentação fiscal necessária para operar legalmente nos Estados Unidos. Garantimos compliance total com a Receita Federal Americana.',
    benefits: [
      'EIN obtido em 24-48 horas',
      'ITIN para não-residentes quando necessário',
      'Consultoria fiscal especializada',
      'Configuração de obrigações tributárias',
      'Suporte contínuo para questões fiscais'
    ],
    process: [
      { step: 1, title: 'Análise do Perfil', description: 'Identificamos quais documentos fiscais você precisa.' },
      { step: 2, title: 'Preparação', description: 'Preparamos toda documentação necessária.' },
      { step: 3, title: 'Submissão ao IRS', description: 'Enviamos os pedidos aos órgãos competentes.' },
      { step: 4, title: 'Acompanhamento', description: 'Monitoramos o processo até a aprovação.' }
    ],
    features: [
      { icon: <Clock className="w-6 h-6" />, title: '24-48h para EIN', description: 'Processo acelerado' },
      { icon: <CheckCircle className="w-6 h-6" />, title: '100% de aprovação', description: 'Histórico impecável' },
      { icon: <Users className="w-6 h-6" />, title: 'Especialistas fiscais', description: 'Equipe qualificada' }
    ],
    pricing: {
      basic: '$199',
      premium: '$299',
      deluxe: '$399'
    }
  },
  'licencas-permits': {
    title: 'Licenças e Permits',
    subtitle: 'Licenças comerciais, permits municipais, estaduais e federais',
    hero: 'https://mocha-cdn.com/0199601c-037e-75eb-8138-53633802ea53/licensing-permits.jpg',
    description: 'Obtenha todas as licenças e permits necessários para operar seu negócio legalmente. Cuidamos de licenças comerciais, permits municipais, estaduais e federais específicos para sua área de atuação.',
    benefits: [
      'Business License básica ou especializada',
      'Permits municipais e estaduais',
      'Licenças federais quando aplicável',
      'Renovações automáticas',
      'Compliance total com regulamentações'
    ],
    process: [
      { step: 1, title: 'Identificação', description: 'Identificamos todas as licenças necessárias para seu negócio.' },
      { step: 2, title: 'Aplicação', description: 'Submetemos os pedidos aos órgãos competentes.' },
      { step: 3, title: 'Acompanhamento', description: 'Monitoramos o processo de aprovação.' },
      { step: 4, title: 'Manutenção', description: 'Cuidamos das renovações e atualizações.' }
    ],
    features: [
      { icon: <CheckCircle className="w-6 h-6" />, title: 'Conformidade total', description: 'Sem riscos de multas' },
      { icon: <Clock className="w-6 h-6" />, title: 'Renovação automática', description: 'Nunca perca prazos' },
      { icon: <Users className="w-6 h-6" />, title: 'Suporte especializado', description: 'Para cada tipo de negócio' }
    ],
    pricing: {
      basic: '$399',
      premium: '$599',
      deluxe: '$899'
    }
  },
  'website-profissional': {
    title: 'Website Profissional',
    subtitle: 'Sites modernos, responsivos e otimizados para conversão',
    hero: 'https://mocha-cdn.com/0199601c-037e-75eb-8138-53633802ea53/website-development.jpg',
    description: 'Tenha um website profissional que converte visitantes em clientes. Desenvolvemos sites modernos, responsivos e otimizados para SEO, com hospedagem e manutenção incluídas.',
    benefits: [
      'Design moderno e responsivo',
      'Otimização completa para SEO',
      'Hospedagem premium incluída',
      'Certificado SSL e segurança',
      'Manutenção e atualizações contínuas'
    ],
    process: [
      { step: 1, title: 'Briefing', description: 'Entendemos suas necessidades e objetivos.' },
      { step: 2, title: 'Design', description: 'Criamos um design único e atrativo.' },
      { step: 3, title: 'Desenvolvimento', description: 'Desenvolvemos o site com as melhores tecnologias.' },
      { step: 4, title: 'Lançamento', description: 'Publicamos e otimizamos para máxima performance.' }
    ],
    features: [
      { icon: <CheckCircle className="w-6 h-6" />, title: 'Mobile-first', description: 'Otimizado para dispositivos móveis' },
      { icon: <Clock className="w-6 h-6" />, title: 'Entrega em 15 dias', description: 'Desenvolvimento rápido' },
      { icon: <Users className="w-6 h-6" />, title: 'Suporte contínuo', description: 'Manutenção incluída' }
    ],
    pricing: {
      basic: '$799',
      premium: '$1299',
      deluxe: '$1899'
    }
  },
  'identidade-visual': {
    title: 'Identidade Visual Completa',
    subtitle: 'Logomarca, branding e materiais gráficos profissionais',
    hero: 'https://mocha-cdn.com/0199601c-037e-75eb-8138-53633802ea53/branding-portfolio.jpg',
    description: 'Construa uma marca forte e memorável. Criamos sua identidade visual completa, incluindo logomarca profissional, manual da marca, cartões de visita e todos os materiais gráficos necessários.',
    benefits: [
      'Logomarca profissional única',
      'Manual completo da marca',
      'Paleta de cores estratégica',
      'Tipografia personalizada',
      'Materiais gráficos impressos e digitais'
    ],
    process: [
      { step: 1, title: 'Briefing Criativo', description: 'Entendemos a personalidade da sua marca.' },
      { step: 2, title: 'Conceituação', description: 'Desenvolvemos conceitos visuais únicos.' },
      { step: 3, title: 'Criação', description: 'Criamos a identidade visual completa.' },
      { step: 4, title: 'Aplicações', description: 'Desenvolvemos todos os materiais gráficos.' }
    ],
    features: [
      { icon: <CheckCircle className="w-6 h-6" />, title: 'Design único', description: 'Criado especialmente para você' },
      { icon: <Clock className="w-6 h-6" />, title: 'Entrega em 10 dias', description: 'Processo ágil' },
      { icon: <Users className="w-6 h-6" />, title: 'Revisões ilimitadas', description: 'Até ficar perfeito' }
    ],
    pricing: {
      basic: '$599',
      premium: '$999',
      deluxe: '$1499'
    }
  },
  'gestao-redes-sociais': {
    title: 'Gestão de Redes Sociais',
    subtitle: 'Conteúdo estratégico e campanhas para crescimento',
    hero: 'https://mocha-cdn.com/0199601c-037e-75eb-8138-53633802ea53/social-media-management.jpg',
    description: 'Construa uma presença digital forte e engajada. Criamos conteúdo estratégico, gerenciamos suas redes sociais e executamos campanhas pagas para maximizar seu alcance e conversões.',
    benefits: [
      'Conteúdo diário estratégico',
      'Gestão completa de perfis',
      'Campanhas de anúncios pagas',
      'Análise detalhada de métricas',
      'Crescimento orgânico consistente'
    ],
    process: [
      { step: 1, title: 'Estratégia', description: 'Definimos a estratégia de conteúdo e canais.' },
      { step: 2, title: 'Criação', description: 'Produzimos conteúdo visual e textual.' },
      { step: 3, title: 'Publicação', description: 'Gerenciamos posts e interações diárias.' },
      { step: 4, title: 'Otimização', description: 'Analisamos resultados e otimizamos estratégias.' }
    ],
    features: [
      { icon: <CheckCircle className="w-6 h-6" />, title: 'Posts diários', description: 'Presença consistente' },
      { icon: <Clock className="w-6 h-6" />, title: 'Resposta em 2h', description: 'Atendimento ágil' },
      { icon: <Users className="w-6 h-6" />, title: 'Relatórios mensais', description: 'Acompanhe os resultados' }
    ],
    pricing: {
      basic: '$299/mês',
      premium: '$499/mês',
      deluxe: '$799/mês'
    }
  },
  'suporte-continuo': {
    title: 'Suporte Empresarial Contínuo',
    subtitle: 'Consultoria, planejamento estratégico e suporte fiscal',
    hero: 'https://mocha-cdn.com/0199601c-037e-75eb-8138-53633802ea53/business-support.jpg',
    description: 'Tenha uma equipe de especialistas ao seu lado. Oferecemos consultoria empresarial contínua, planejamento estratégico, suporte fiscal e acompanhamento para garantir o crescimento sustentável do seu negócio.',
    benefits: [
      'Consultoria empresarial mensal',
      'Planejamento estratégico trimestral',
      'Análise financeira detalhada',
      'Suporte fiscal especializado',
      'Atendimento prioritário 24/7'
    ],
    process: [
      { step: 1, title: 'Diagnóstico', description: 'Analisamos a situação atual do seu negócio.' },
      { step: 2, title: 'Planejamento', description: 'Desenvolvemos estratégias de crescimento.' },
      { step: 3, title: 'Implementação', description: 'Acompanhamos a execução das estratégias.' },
      { step: 4, title: 'Monitoramento', description: 'Monitoramos resultados e fazemos ajustes.' }
    ],
    features: [
      { icon: <CheckCircle className="w-6 h-6" />, title: 'Acesso 24/7', description: 'Suporte sempre disponível' },
      { icon: <Clock className="w-6 h-6" />, title: 'Resposta em 1h', description: 'Atendimento prioritário' },
      { icon: <Users className="w-6 h-6" />, title: 'Equipe dedicada', description: 'Especialistas ao seu lado' }
    ],
    pricing: {
      basic: '$199/mês',
      premium: '$399/mês',
      deluxe: '$599/mês'
    }
  },
  'escritorio-virtual': {
    title: 'Escritório Virtual Completo',
    subtitle: 'Endereço comercial, correspondência e atendimento telefônico',
    hero: 'https://mocha-cdn.com/0199601c-037e-75eb-8138-53633802ea53/virtual-office.jpg',
    description: 'Tenha um endereço comercial profissional em localização premium. Oferecemos recebimento e encaminhamento de correspondência, atendimento telefônico profissional e acesso a salas de reunião quando necessário.',
    benefits: [
      'Endereço comercial em localização premium',
      'Recebimento e encaminhamento de correspondência',
      'Atendimento telefônico profissional (PT/EN)',
      'Acesso a salas de reunião',
      'Serviços de secretária virtual'
    ],
    process: [
      { step: 1, title: 'Seleção', description: 'Escolhemos o melhor endereço para seu negócio.' },
      { step: 2, title: 'Configuração', description: 'Configuramos todos os serviços necessários.' },
      { step: 3, title: 'Ativação', description: 'Ativamos o escritório virtual imediatamente.' },
      { step: 4, title: 'Gestão', description: 'Gerenciamos todos os serviços continuamente.' }
    ],
    features: [
      { icon: <CheckCircle className="w-6 h-6" />, title: 'Localização premium', description: 'Endereços de prestígio' },
      { icon: <Clock className="w-6 h-6" />, title: 'Atendimento 9h-18h', description: 'Horário comercial completo' },
      { icon: <Users className="w-6 h-6" />, title: 'Bilíngue', description: 'Português e inglês' }
    ],
    pricing: {
      basic: '$99/mês',
      premium: '$199/mês',
      deluxe: '$299/mês'
    }
  }
};

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = serviceData[slug as keyof typeof serviceData];

  if (!service) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Serviço não encontrado</h1>
          <Link to="/" className="text-blue-600 hover:underline">Voltar ao início</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto px-6 md:px-12">
          <Link to="/" className="inline-flex items-center text-white hover:text-blue-200 transition mb-8">
            <ArrowLeft className="w-5 h-5 mr-2" />
            Voltar ao início
          </Link>
          
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">{service.title}</h1>
              <p className="text-xl text-blue-100 mb-6">{service.subtitle}</p>
              <p className="text-lg leading-relaxed mb-8">{service.description}</p>
              
              <div className="flex flex-wrap gap-4">
                <a 
                  href="#contato" 
                  className="bg-white text-blue-600 font-bold px-8 py-3 rounded-full shadow-lg hover:bg-gray-100 transition"
                >
                  Solicitar Orçamento
                </a>
                <a 
                  href="tel:+15613059703" 
                  className="border-2 border-white text-white font-bold px-8 py-3 rounded-full hover:bg-white hover:text-blue-600 transition"
                >
                  Ligar Agora
                </a>
              </div>
            </div>
            
            <div>
              <img 
                src={service.hero} 
                alt={service.title}
                className="rounded-lg shadow-2xl w-full h-96 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid lg:grid-cols-3 gap-8 mb-16">
            {service.features.map((feature, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg text-center">
                <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  {feature.icon}
                </div>
                <h3 className="font-bold text-xl mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Por que escolher este serviço?</h2>
              <ul className="space-y-4">
                {service.benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start">
                    <CheckCircle className="w-6 h-6 text-green-500 mr-3 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-8 rounded-xl">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Como funciona</h3>
              <div className="space-y-6">
                {service.process.map((step, index) => (
                  <div key={index} className="flex items-start">
                    <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center mr-4 flex-shrink-0 font-bold">
                      {step.step}
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">{step.title}</h4>
                      <p className="text-gray-600 text-sm">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto px-6 md:px-12 text-center">
          <h2 className="text-3xl font-bold mb-4">Pronto para começar?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Entre em contato conosco e descubra como podemos ajudar seu negócio a crescer nos Estados Unidos
          </p>
          
          <div className="flex flex-wrap justify-center gap-4">
            <a 
              href="#contato" 
              className="bg-white text-blue-600 font-bold px-8 py-4 rounded-full shadow-lg hover:bg-gray-100 transition transform hover:scale-105"
            >
              Solicitar Consultoria Gratuita
            </a>
            <a 
              href="tel:+15613059703" 
              className="border-2 border-white text-white font-bold px-8 py-4 rounded-full hover:bg-white hover:text-blue-600 transition transform hover:scale-105"
            >
              +1 (561) 305-9703
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
