import { DollarSign, Zap, Heart, Star } from 'lucide-react';

export default function Differentials() {
  const differentials = [
    {
      icon: <Star className="w-8 h-8" />,
      title: "🔑 Mais de 25 anos de experiência e +500 empresas abertas",
      description: "Nós conhecemos cada detalhe do mercado americano e da burocracia local. Você não perde tempo com erros comuns nem corre riscos desnecessários.",
      bgColor: "bg-gradient-to-br from-blue-500 to-purple-600",
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600"
    },
    {
      icon: <DollarSign className="w-8 h-8" />,
      title: "💸 Economia real de tempo e dinheiro",
      description: "Em vez de contratar vários profissionais separados, você tem tudo em um só lugar, por um valor acessível.",
      bgColor: "bg-gradient-to-br from-green-500 to-emerald-600",
      iconBg: "bg-green-100",
      iconColor: "text-green-600"
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "⚡ Praticidade e agilidade",
      description: "Do registro da empresa ao site e redes sociais, nós entregamos seu negócio pronto para começar a faturar.",
      bgColor: "bg-gradient-to-br from-orange-500 to-red-600",
      iconBg: "bg-orange-100",
      iconColor: "text-orange-600"
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "🤝 Suporte humano, em português",
      description: "Nada de termos complicados ou atendimentos robotizados. Você fala com quem entende sua realidade e está pronto para ajudar de verdade.",
      bgColor: "bg-gradient-to-br from-pink-500 to-rose-600",
      iconBg: "bg-pink-100",
      iconColor: "text-pink-600"
    }
  ];

  return (
    <section id="diferenciais" className="py-20 bg-gray-100">
      <div className="container mx-auto px-6 md:px-12">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">🌟 Por que escolher a OpenDesk?</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {differentials.map((differential, index) => (
            <div key={index} className={`${differential.bgColor} p-8 rounded-xl shadow-lg hover:shadow-xl transition transform hover:scale-105 text-white`}>
              <div className="flex items-start space-x-4">
                <div className={`flex-shrink-0 w-16 h-16 ${differential.iconBg} rounded-full flex items-center justify-center ${differential.iconColor}`}>
                  {differential.icon}
                </div>
                <div>
                  <h4 className="font-semibold text-xl mb-3 text-white">{differential.title}</h4>
                  <p className="text-white text-opacity-90 leading-relaxed">{differential.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
