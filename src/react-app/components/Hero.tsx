export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-r from-blue-700 to-green-500 text-white text-center px-6 pt-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-black bg-opacity-30"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-blue-700/80 to-green-500/80"></div>
      <img 
        src="https://mocha-cdn.com/0199601c-037e-75eb-8138-53633802ea53/cleaning-team-professional.jpg" 
        alt="Professional team"
        className="absolute inset-0 w-full h-full object-cover opacity-20"
      />
      <div className="relative z-10">
      <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight max-w-4xl">
        🚀 Realize o sonho de empreender nos EUA. Nós cuidamos de tudo para você.
      </h1>
      <p className="max-w-2xl text-lg md:text-xl mb-8">
        Você é brasileiro, está nos Estados Unidos e quer <strong>abrir seu próprio negócio</strong> — mas não sabe por onde começar? 
        Com a OpenDesk, você tem uma equipe completa para simplificar sua jornada empreendedora.
      </p>
      <a 
        href="#planos" 
        className="bg-white text-blue-700 font-bold px-8 py-3 rounded-full shadow-lg hover:bg-gray-100 transition transform hover:scale-105"
      >
        Realize o sonho agora
      </a>
      </div>
    </section>
  );
}
