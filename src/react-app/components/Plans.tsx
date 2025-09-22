import { Check, X, Star, Building2, Rocket, Crown } from 'lucide-react';

export default function Plans() {
  const plans = [
    {
      name: "Plano Básico",
      price: "$99.90",
      period: "/mês",
      color: "blue",
      gradient: "from-blue-500 to-blue-600",
      icon: <Building2 className="w-8 h-8" />,
      description: "Ideal para quem está começando",
      features: [
        { text: "Abertura de empresa (LLC ou DBA)", included: true },
        { text: "Obtenção de EIN em 24-48h", included: true },
        { text: "Suporte básico de licenciamento", included: true },
        { text: "Consultoria inicial (2h)", included: true },
        { text: "Criação de logomarca profissional", included: false },
        { text: "Website profissional responsivo", included: false },
        { text: "Gestão de redes sociais", included: false },
        { text: "Marketing digital e campanhas", included: false },
        { text: "Escritório virtual com endereço", included: false },
        { text: "Suporte contínuo e consultoria", included: false }
      ]
    },
    {
      name: "Plano Premium",
      price: "$199.90",
      period: "/mês",
      color: "green",
      gradient: "from-green-500 to-emerald-600",
      icon: <Rocket className="w-8 h-8" />,
      popular: true,
      description: "Mais escolhido pelos nossos clientes",
      features: [
        { text: "Tudo do plano Básico", included: true },
        { text: "Criação de logomarca profissional", included: true },
        { text: "Website profissional responsivo", included: true },
        { text: "SEO básico e otimização", included: true },
        { text: "Materiais gráficos (cartões, panfletos)", included: true },
        { text: "Gestão de redes sociais", included: false },
        { text: "Marketing digital e campanhas", included: false },
        { text: "Escritório virtual com endereço", included: false },
        { text: "Suporte contínuo e consultoria", included: false }
      ]
    },
    {
      name: "Plano Deluxe",
      price: "$299.90",
      period: "/mês",
      color: "purple",
      gradient: "from-purple-600 to-violet-700",
      icon: <Crown className="w-8 h-8" />,
      description: "Solução completa para empreendedores ambiciosos",
      highlight: "TODOS OS SERVIÇOS INCLUÍDOS",
      features: [
        { text: "Abertura de empresa completa (qualquer modalidade)", included: true },
        { text: "EIN, ITIN e documentação fiscal completa", included: true },
        { text: "Todas as licenças e permits necessários", included: true },
        { text: "Website profissional com funcionalidades avançadas", included: true },
        { text: "Identidade visual completa e branding", included: true },
        { text: "Gestão completa de redes sociais", included: true },
        { text: "Marketing digital e campanhas pagas", included: true },
        { text: "Escritório virtual com endereço premium", included: true },
        { text: "Suporte empresarial contínuo e consultoria", included: true },
        { text: "Atendimento telefônico profissional", included: true },
        { text: "Análise financeira e planejamento estratégico", included: true },
        { text: "Suporte prioritário 24/7", included: true }
      ]
    }
  ];

  

  return (
    <section id="planos" className="py-20 container mx-auto px-6 md:px-12">
      <h2 className="text-3xl font-bold text-center text-gray-900 mb-6">📦 Planos Completos para Seu Sucesso</h2>
      <p className="text-xl text-gray-600 mb-12 text-center max-w-3xl mx-auto">
        Escolha o plano ideal para sua jornada empreendedora. Todos incluem suporte em português e garantia de satisfação.
      </p>
      
      <div className="grid lg:grid-cols-3 gap-8">
        {plans.map((plan, index) => {
          return (
            <div key={index} className={`bg-gradient-to-br ${plan.gradient} p-8 rounded-xl shadow-xl text-white text-center relative transform hover:scale-105 transition duration-300 ${plan.name === 'Plano Deluxe' ? 'ring-4 ring-yellow-400 ring-opacity-50' : ''}`}>
              {plan.popular && (
                <div className="absolute top-0 right-0 -mt-4 -mr-4 bg-yellow-400 text-gray-900 text-xs font-bold px-3 py-1 rounded-full flex items-center shadow-lg">
                  <Star className="w-3 h-3 mr-1" />
                  Popular
                </div>
              )}
              
              {plan.highlight && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-yellow-400 text-gray-900 text-xs font-bold px-4 py-1 rounded-full shadow-lg">
                  {plan.highlight}
                </div>
              )}
              
              <div className="w-16 h-16 mx-auto bg-white bg-opacity-20 rounded-full flex items-center justify-center mb-4 backdrop-blur-sm">
                <div className="text-white">
                  {plan.icon}
                </div>
              </div>
              
              <h3 className="text-2xl font-bold mb-2 text-white">{plan.name}</h3>
              <p className="text-white text-opacity-90 mb-4">{plan.description}</p>
              <p className="text-4xl font-bold text-white mb-6">
                {plan.price}
                <span className="text-lg text-white text-opacity-75">{plan.period}</span>
              </p>
              
              <ul className="text-white space-y-3 mb-8 text-left">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start">
                    {feature.included ? (
                      <Check className="text-white w-5 h-5 mr-3 flex-shrink-0 mt-0.5" />
                    ) : (
                      <X className="text-white text-opacity-40 w-5 h-5 mr-3 flex-shrink-0 mt-0.5" />
                    )}
                    <span className={`text-sm ${feature.included ? 'text-white' : 'text-white text-opacity-40'}`}>{feature.text}</span>
                  </li>
                ))}
              </ul>
              
              <a 
                href="#contato" 
                className="bg-white text-gray-900 px-8 py-3 rounded-full hover:bg-gray-100 transition inline-block font-semibold w-full block text-center shadow-lg"
              >
                {plan.name === 'Plano Deluxe' ? 'Começar Agora' : 'Assinar'}
              </a>
              
              {plan.name === 'Plano Deluxe' && (
                <p className="text-xs text-white text-opacity-90 mt-3 font-semibold">
                  💎 Solução Premium com TODOS os serviços
                </p>
              )}
            </div>
          );
        })}
      </div>
      
      <div className="mt-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white p-8 rounded-xl text-center">
        <h3 className="text-2xl font-bold mb-4">🎯 Não sabe qual plano escolher?</h3>
        <p className="text-lg mb-6">
          Fale com nossos especialistas e receba uma consultoria gratuita para escolher o plano ideal para seu negócio.
        </p>
        <a 
          href="#contato" 
          className="bg-white text-blue-600 font-bold px-8 py-3 rounded-full shadow-lg hover:bg-gray-100 transition transform hover:scale-105 inline-block"
        >
          Consultoria Gratuita
        </a>
      </div>
    </section>
  );
}
