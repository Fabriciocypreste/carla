export default function CleaningShowcase() {
  const cleaningServices = [
    {
      title: "Limpeza Residencial Premium",
      description: "Transformamos sua casa em um lar impecável com nossos serviços de limpeza residencial especializados.",
      image: "https://mocha-cdn.com/0199601c-037e-75eb-8138-53633802ea53/residential-cleaning.jpg",
      features: ["Limpeza profunda", "Produtos ecológicos", "Equipe treinada", "Garantia de satisfação"]
    },
    {
      title: "Limpeza Comercial Profissional",
      description: "Mantenha seu ambiente de trabalho sempre impecável e profissional para impressionar clientes e funcionários.",
      image: "https://mocha-cdn.com/0199601c-037e-75eb-8138-53633802ea53/cleaning-before-after.jpg",
      features: ["Horários flexíveis", "Equipamentos modernos", "Desinfecção completa", "Manutenção regular"]
    },
    {
      title: "Equipamentos Profissionais",
      description: "Utilizamos os melhores equipamentos e produtos de limpeza para garantir resultados excepcionais.",
      image: "https://mocha-cdn.com/0199601c-037e-75eb-8138-53633802ea53/cleaning-equipment.jpg",
      features: ["Tecnologia avançada", "Produtos certificados", "Equipamentos sanitizados", "Técnicas modernas"]
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">✨ Serviços de Limpeza Profissional</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Como a Ana, você também pode transformar seu sonho de ter um negócio de limpeza próspero nos EUA em realidade
          </p>
        </div>
        
        <div className="grid lg:grid-cols-3 gap-8">
          {cleaningServices.map((service, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 overflow-hidden">
              <img 
                src={service.image} 
                alt={service.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="font-bold text-xl text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-4 leading-relaxed">{service.description}</p>
                
                <div className="space-y-2">
                  <h4 className="font-semibold text-purple-600 text-sm">Incluído:</h4>
                  <ul className="space-y-1">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="text-sm text-gray-600 flex items-center">
                        <span className="w-2 h-2 bg-purple-500 rounded-full mr-3 flex-shrink-0"></span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <div className="bg-white p-8 rounded-2xl shadow-lg border border-purple-200">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">💪 Pronto para começar seu negócio?</h3>
            <p className="text-lg text-gray-600 mb-6 max-w-2xl mx-auto">
              Assim como a Ana, você pode transformar sua experiência em limpeza em um negócio próspero e lucrativo nos Estados Unidos.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a 
                href="#contato" 
                className="bg-purple-600 text-white font-bold px-8 py-3 rounded-full shadow-lg hover:bg-purple-700 transition transform hover:scale-105"
              >
                Começar Meu Negócio
              </a>
              <a 
                href="tel:+15613059703" 
                className="border-2 border-purple-600 text-purple-600 font-bold px-8 py-3 rounded-full hover:bg-purple-600 hover:text-white transition transform hover:scale-105"
              >
                Ligar Agora
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
