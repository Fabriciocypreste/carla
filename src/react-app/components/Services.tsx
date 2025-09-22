import { FileText, Zap, Flag, Users, Phone, MapPin, Calculator, Shield } from 'lucide-react';
import { Link } from 'react-router';

export default function Services() {
  const services = [
    {
      icon: <FileText className="h-8 w-8" />,
      title: "Abertura de Empresa",
      description: "LLC, DBA, Corporation e outras modalidades empresariais com toda a documentação necessária.",
      slug: "abertura-empresa"
    },
    {
      icon: <Calculator className="h-8 w-8" />,
      title: "EIN e Documentação Fiscal",
      description: "Obtenção de EIN (Tax ID), ITIN e toda documentação fiscal para operar legalmente nos EUA.",
      slug: "ein-documentacao-fiscal"
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: "Licenças e Permits",
      description: "Suporte completo para obtenção de licenças comerciais, permits e certificações necessárias.",
      slug: "licencas-permits"
    },
    {
      icon: <Flag className="h-8 w-8" />,
      title: "Website Profissional",
      description: "Desenvolvimento de website moderno, responsivo e otimizado para conversão e SEO.",
      slug: "website-profissional"
    },
    {
      icon: <Zap className="h-8 w-8" />,
      title: "Identidade Visual Completa",
      description: "Criação de logomarca, branding, cartões de visita e materiais gráficos profissionais.",
      slug: "identidade-visual"
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Gestão de Redes Sociais",
      description: "Criação de conteúdo, gestão de perfis e campanhas de marketing digital para crescimento.",
      slug: "gestao-redes-sociais"
    },
    {
      icon: <Phone className="h-8 w-8" />,
      title: "Suporte Contínuo",
      description: "Consultoria empresarial, suporte fiscal e acompanhamento do crescimento do seu negócio.",
      slug: "suporte-continuo"
    },
    {
      icon: <MapPin className="h-8 w-8" />,
      title: "Escritório Virtual",
      description: "Endereço comercial profissional, recebimento de correspondência e atendimento telefônico.",
      slug: "escritorio-virtual"
    }
  ];

  return (
    <section id="servicos" className="bg-blue-600 text-white py-20 px-6 md:px-12 text-center">
      <div className="container mx-auto">
        <h2 className="text-3xl font-bold mb-6">🛠️ Serviços Completos para Seu Sucesso</h2>
        <p className="text-xl mb-12 max-w-3xl mx-auto">
          Tudo em um só lugar — prático, rápido e em português. Da abertura da empresa até o crescimento do seu negócio, 
          cuidamos de cada detalhe para você focar no que faz de melhor.
        </p>
        <div className="grid md:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <Link 
              key={index} 
              to={`/servicos/${service.slug}`}
              className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition text-center flex flex-col items-center transform hover:scale-105 cursor-pointer group"
            >
              <div className="w-16 h-16 mx-auto bg-blue-600 group-hover:bg-blue-700 text-white flex items-center justify-center rounded-full mb-4 transition">
                {service.icon}
              </div>
              <h4 className="font-semibold text-lg text-gray-800 group-hover:text-blue-600 mb-3 transition">{service.title}</h4>
              <p className="text-gray-600 text-sm leading-relaxed">{service.description}</p>
              <div className="mt-4 text-blue-600 font-semibold text-sm group-hover:text-blue-700 transition">
                Saiba mais →
              </div>
            </Link>
          ))}
        </div>
        
        <div className="mt-16 bg-gradient-to-r from-purple-600 to-pink-600 p-10 rounded-2xl shadow-2xl">
          <h3 className="text-3xl font-bold mb-8 text-center text-white">💡 Por que escolher um serviço completo?</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white bg-opacity-20 p-6 rounded-xl backdrop-blur-sm border border-white border-opacity-30 hover:bg-opacity-30 transition duration-300 transform hover:scale-105">
              <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mb-4 mx-auto">
                <span className="text-3xl">⏰</span>
              </div>
              <h4 className="font-bold text-xl mb-3 text-center text-white">Economia de Tempo</h4>
              <p className="text-white text-opacity-90 text-center">Evite correr atrás de vários fornecedores. Tudo em um só lugar, com agilidade e eficiência.</p>
            </div>
            <div className="bg-white bg-opacity-20 p-6 rounded-xl backdrop-blur-sm border border-white border-opacity-30 hover:bg-opacity-30 transition duration-300 transform hover:scale-105">
              <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mb-4 mx-auto">
                <span className="text-3xl">💰</span>
              </div>
              <h4 className="font-bold text-xl mb-3 text-center text-white">Melhor Custo-Benefício</h4>
              <p className="text-white text-opacity-90 text-center">Pague menos do que contrataria cada serviço separadamente. Economia garantida.</p>
            </div>
            <div className="bg-white bg-opacity-20 p-6 rounded-xl backdrop-blur-sm border border-white border-opacity-30 hover:bg-opacity-30 transition duration-300 transform hover:scale-105">
              <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mb-4 mx-auto">
                <span className="text-3xl">🤝</span>
              </div>
              <h4 className="font-bold text-xl mb-3 text-center text-white">Suporte Integrado</h4>
              <p className="text-white text-opacity-90 text-center">Uma equipe que conhece seu negócio do início ao fim. Suporte personalizado sempre.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
