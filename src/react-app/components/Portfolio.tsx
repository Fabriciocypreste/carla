export default function Portfolio() {
  const portfolioItems = [
    {
      title: "Abertura de Empresas",
      description: "Registro completo de LLC, DBA, Corporation e outras modalidades empresariais. Cuidamos de toda documentação necessária para formalizar seu negócio nos EUA de forma rápida e segura.",
      image: "https://mocha-cdn.com/0199601c-037e-75eb-8138-53633802ea53/company-registration.jpg",
      features: ["Registro em todos os estados", "Documentação completa", "Assessoria jurídica", "Entrega em até 15 dias"]
    },
    {
      title: "EIN e Documentação Fiscal",
      description: "Obtenção de EIN (Tax ID), ITIN e toda documentação fiscal necessária para operar legalmente nos Estados Unidos. Suporte completo com questões tributárias e fiscais.",
      image: "https://mocha-cdn.com/0199601c-037e-75eb-8138-53633802ea53/tax-ein-services.jpg",
      features: ["EIN em 24-48h", "ITIN quando necessário", "Consultoria fiscal", "Conformidade tributária"]
    },
    {
      title: "Licenças e Permits",
      description: "Suporte completo para obtenção de licenças comerciais, permits municipais, estaduais e federais. Garantimos que seu negócio esteja 100% regulamentado.",
      image: "https://mocha-cdn.com/0199601c-037e-75eb-8138-53633802ea53/licensing-permits.jpg",
      features: ["Business License", "Permits especializados", "Renovações automáticas", "Compliance total"]
    },
    {
      title: "Desenvolvimento de Websites",
      description: "Criação de websites modernos e responsivos, otimizados para conversão e presença digital profissional. Inclui hospedagem, manutenção e atualizações regulares.",
      image: "https://mocha-cdn.com/0199601c-037e-75eb-8138-53633802ea53/website-development.jpg",
      features: ["Design responsivo", "SEO otimizado", "Hospedagem incluída", "Manutenção contínua"]
    },
    {
      title: "Identidade Visual e Branding",
      description: "Desenvolvimento completo de marca, incluindo logo profissional, paleta de cores, tipografia e materiais gráficos como cartões de visita, panfletos e uniformes.",
      image: "https://mocha-cdn.com/0199601c-037e-75eb-8138-53633802ea53/branding-portfolio.jpg",
      features: ["Logo profissional", "Manual da marca", "Materiais impressos", "Uniformes personalizados"]
    },
    {
      title: "Gestão de Redes Sociais",
      description: "Criação de conteúdo estratégico, gestão de perfis, campanhas de anúncios e estratégias para aumentar engajamento e gerar leads através das redes sociais.",
      image: "https://mocha-cdn.com/0199601c-037e-75eb-8138-53633802ea53/social-media-management.jpg",
      features: ["Conteúdo diário", "Campanhas pagas", "Análise de métricas", "Crescimento orgânico"]
    },
    {
      title: "Marketing Digital Completo",
      description: "Estratégias integradas de marketing digital incluindo Google Ads, Facebook Ads, email marketing e otimização de conversões para maximizar seu retorno sobre investimento.",
      image: "https://mocha-cdn.com/0199601c-037e-75eb-8138-53633802ea53/digital-marketing.jpg",
      features: ["Google Ads", "Facebook & Instagram Ads", "Email Marketing", "Landing Pages"]
    },
    {
      title: "Suporte Empresarial Contínuo",
      description: "Consultoria empresarial, suporte fiscal, acompanhamento financeiro e orientação estratégica para garantir o crescimento sustentável do seu negócio nos EUA.",
      image: "https://mocha-cdn.com/0199601c-037e-75eb-8138-53633802ea53/business-support.jpg",
      features: ["Consultoria mensal", "Planejamento estratégico", "Análise financeira", "Suporte telefônico"]
    },
    {
      title: "Escritório Virtual Completo",
      description: "Endereço comercial profissional em localização premium, recebimento e encaminhamento de correspondência, atendimento telefônico profissional em português e inglês.",
      image: "https://mocha-cdn.com/0199601c-037e-75eb-8138-53633802ea53/virtual-office.jpg",
      features: ["Endereço premium", "Recebimento de correspondência", "Atendimento telefônico", "Sala de reuniões"]
    }
  ];

  return (
    <section id="portfolio" className="py-20 bg-gradient-to-br from-slate-100 via-blue-50 to-purple-50 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-blue-200/30 to-purple-200/30 rounded-full translate-x-48 -translate-y-48 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-br from-green-200/20 to-blue-200/20 rounded-full -translate-x-48 translate-y-48 blur-3xl"></div>
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-6 text-gray-900 drop-shadow-sm">💼 Nosso Portfólio Completo de Serviços</h2>
          <p className="text-xl text-gray-700 mb-12 text-center max-w-3xl mx-auto leading-relaxed">
            Conheça em detalhes todos os serviços que oferecemos para tornar seu sonho de empreender nos EUA uma realidade.
            Cada serviço é pensado para dar suporte completo à sua jornada empresarial.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {portfolioItems.map((item, index) => (
            <div key={index} className="bg-white/90 backdrop-blur-sm p-6 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:scale-105 border border-white/50 relative overflow-hidden group">
              {/* Gradient overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>
              
              <div className="relative z-10">
                <div className="relative overflow-hidden rounded-xl mb-4">
                  <img 
                    src={item.image} 
                    alt={item.title}
                    className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <h4 className="font-bold text-xl mb-3 text-blue-800 group-hover:text-purple-700 transition-colors duration-300">{item.title}</h4>
                <p className="text-gray-700 leading-relaxed mb-4 text-sm">{item.description}</p>
              
              <div className="space-y-3 bg-gradient-to-br from-blue-50 to-purple-50 p-4 rounded-xl border border-blue-100 group-hover:border-purple-200 transition-colors duration-300">
                  <h5 className="font-bold text-gray-800 text-sm flex items-center">
                    <span className="mr-2">✨</span>
                    Inclui:
                  </h5>
                  <ul className="space-y-2">
                    {item.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="text-xs text-gray-700 flex items-center">
                        <span className="w-2 h-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full mr-3 flex-shrink-0 group-hover:scale-110 transition-transform duration-300"></span>
                        <span className="font-medium">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center relative">
          <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-700 text-white p-12 rounded-3xl shadow-2xl border border-white/20 backdrop-blur-sm relative overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute top-0 left-0 w-32 h-32 bg-white bg-opacity-10 rounded-full -translate-x-16 -translate-y-16 blur-2xl"></div>
            <div className="absolute bottom-0 right-0 w-32 h-32 bg-white bg-opacity-10 rounded-full translate-x-16 translate-y-16 blur-2xl"></div>
            
            <div className="relative z-10">
              <h3 className="text-3xl font-bold mb-4 drop-shadow-lg">🚀 Pronto para começar?</h3>
              <p className="text-xl mb-8 max-w-2xl mx-auto leading-relaxed text-white/90">
                Nossos especialistas estão prontos para transformar sua ideia em um negócio próspero nos Estados Unidos.
              </p>
              <a 
                href="#contato" 
                className="inline-block bg-white text-blue-700 font-bold px-10 py-4 rounded-full shadow-2xl hover:bg-gray-50 transition-all duration-300 transform hover:scale-105 hover:shadow-3xl"
              >
                Solicitar Consultoria Gratuita
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
