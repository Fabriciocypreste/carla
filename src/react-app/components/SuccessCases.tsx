import { Paintbrush2, Sparkles, HardHat } from 'lucide-react';

export default function SuccessCases() {
  const cases = [
    {
      name: "Carlos",
      profession: "Pintor Profissional na Flórida",
      icon: <Paintbrush2 className="w-8 h-8" />,
      iconColor: "text-orange-600",
      bgColor: "bg-gradient-to-br from-orange-50 to-orange-100",
      borderColor: "border-orange-300",
      cardBg: "bg-gradient-to-br from-orange-500 to-red-500",
      image: "https://mocha-cdn.com/0199601c-037e-75eb-8138-53633802ea53/carlos-painter.jpg",
      challenge: "Carlos tinha experiência em pintura, mas precisava formalizar seu negócio para conseguir contratos maiores e emitir notas.",
      solution: [
        "Abertura de LLC em duas semanas.",
        "Obtenção de EIN e licenças.",
        "Criação de website com portfólio."
      ],
      result: "Dobrou sua renda em seis meses e agora atende construtoras de alto padrão.",
      testimonial: "A equipe da OpenDesk cuidou de toda a burocracia enquanto eu focava em pintar. Ter um site profissional fez meus clientes confiarem mais no meu trabalho.",
      growth: "+200% faturamento"
    },
    {
      name: "Ana",
      profession: "Serviço de Limpeza em Nova York",
      icon: <Sparkles className="w-8 h-8" />,
      iconColor: "text-purple-600",
      bgColor: "bg-gradient-to-br from-purple-50 to-pink-50",
      borderColor: "border-purple-300",
      cardBg: "bg-gradient-to-br from-purple-500 to-pink-500",
      image: "https://mocha-cdn.com/0199601c-037e-75eb-8138-53633802ea53/cleaning-service-hero.jpg",
      challenge: "Ana trabalhava informalmente e queria expandir a clientela e aceitar pagamentos com cartão.",
      solution: [
        "Registro de DBA.",
        "Criação de logomarca e identidade visual.",
        "Gestão inicial do Instagram."
      ],
      result: "Passou de 3 para 12 clientes fixos em apenas três meses.",
      testimonial: "Ter meu próprio nome de empresa e uma presença nas redes me fez parecer muito mais profissional. Hoje sou recomendada até por corretores de imóveis!",
      growth: "12 clientes fixos"
    },
    {
      name: "João e Pedro",
      profession: "Construção em Massachusetts",
      icon: <HardHat className="w-8 h-8" />,
      iconColor: "text-blue-600",
      bgColor: "bg-gradient-to-br from-blue-50 to-indigo-50",
      borderColor: "border-blue-300",
      cardBg: "bg-gradient-to-br from-blue-500 to-indigo-500",
      image: "https://mocha-cdn.com/0199601c-037e-75eb-8138-53633802ea53/joao-pedro-construction.jpg",
      challenge: "A dupla enfrentava dificuldade para competir com empresas maiores e emitir contratos oficiais.",
      solution: [
        "Abertura de LLC conjunta.",
        "Desenvolvimento de site bilíngue.",
        "Criação de vídeos institucionais."
      ],
      result: "Fecharam dois contratos de alto valor e já planejam expandir para outros estados.",
      testimonial: "A OpenDesk nos ajudou a transmitir confiança e profissionalismo. Agora participamos de licitações que antes nem podíamos considerar.",
      growth: "Contratos de alto valor"
    }
  ];

  return (
    <section id="casos-de-sucesso" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">🏆 Nossos Casos de Sucesso</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Conheça histórias reais de brasileiros que transformaram suas vidas empreendendo nos EUA com a OpenDesk
          </p>
        </div>
        
        <div className="grid lg:grid-cols-3 gap-8">
          {cases.map((case_, index) => (
            <div key={index} className={`bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 overflow-hidden border border-gray-200`}>
              {/* Header Card */}
              <div className={`${case_.cardBg} p-6 text-center relative text-white`}>
                <div className={`w-16 h-16 mx-auto bg-white/20 rounded-full flex items-center justify-center mb-4 backdrop-blur-sm`}>
                  <div className="text-white">
                    {case_.icon}
                  </div>
                </div>
                <img 
                  src={case_.image} 
                  alt={case_.name}
                  className="rounded-full w-20 h-20 mx-auto mb-4 object-cover border-4 border-white shadow-lg"
                />
                <h3 className="font-bold text-2xl text-white mb-1">{case_.name}</h3>
                <p className="font-semibold text-white/90 mb-2">{case_.profession}</p>
                <div className="inline-block px-4 py-2 bg-white rounded-full text-sm font-bold text-gray-800 shadow-sm">
                  {case_.growth}
                </div>
              </div>
              
              {/* Content Card */}
              <div className="p-6 space-y-5 bg-white m-2 rounded-xl">
                <div className="bg-red-50 border-l-4 border-red-400 p-4 rounded-r-lg">
                  <h4 className="font-bold text-red-800 mb-2 flex items-center">
                    🎯 Desafio
                  </h4>
                  <p className="text-red-700 text-sm leading-relaxed">{case_.challenge}</p>
                </div>
                
                <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded-r-lg">
                  <h4 className="font-bold text-blue-800 mb-3 flex items-center">
                    🚀 Solução OpenDesk
                  </h4>
                  <ul className="space-y-2">
                    {case_.solution.map((item, itemIndex) => (
                      <li key={itemIndex} className="text-blue-700 text-sm flex items-start">
                        <span className="w-2 h-2 bg-blue-500 rounded-full mr-3 mt-2 flex-shrink-0"></span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="bg-green-50 border-l-4 border-green-400 p-4 rounded-r-lg">
                  <h4 className="font-bold text-green-800 mb-2 flex items-center">
                    ✨ Resultado
                  </h4>
                  <p className="text-green-700 text-sm mb-3 leading-relaxed">{case_.result}</p>
                </div>
                
                <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                  <h4 className="font-bold text-gray-800 mb-2 flex items-center">
                    💬 Depoimento
                  </h4>
                  <blockquote className="italic text-gray-700 text-sm leading-relaxed">
                    "{case_.testimonial}"
                  </blockquote>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-8 rounded-2xl shadow-xl">
            <h3 className="text-3xl font-bold mb-4">🌟 Seu sucesso é o próximo!</h3>
            <p className="text-xl mb-6 max-w-2xl mx-auto">
              Junte-se a centenas de brasileiros que já realizaram o sonho de empreender nos EUA
            </p>
            <a 
              href="#contato" 
              className="inline-block bg-white text-blue-600 font-bold px-8 py-4 rounded-full shadow-lg hover:bg-gray-100 transition transform hover:scale-105"
            >
              Comece Sua História de Sucesso
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
