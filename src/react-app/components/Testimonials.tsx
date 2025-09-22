import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const testimonials = [
    {
      name: "Carla, brasileira na Flórida",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b8e5?w=150&h=150&fit=crop&crop=face",
      text: "Graças à OpenDesk, hoje tenho meu negócio aberto, site pronto, Instagram ativo e clientes chegando toda semana!"
    },
    {
      name: "João, brasileiro em Nova York",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      text: "O suporte em português fez toda a diferença para mim. Sem a OpenDesk, eu teria desistido no meio do caminho."
    },
    {
      name: "Maria, brasileira em Boston",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      text: "Serviço rápido e eficiente! Meu site ficou incrível e a abertura da empresa foi super simples."
    }
  ];

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="clientes" className="py-20 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 bg-black bg-opacity-20"></div>
      <div className="absolute top-0 left-0 w-96 h-96 bg-white bg-opacity-10 rounded-full -translate-x-48 -translate-y-48 blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-white bg-opacity-10 rounded-full translate-x-48 translate-y-48 blur-3xl"></div>
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4 drop-shadow-lg">💬 O que nossos clientes dizem</h2>
          <p className="text-xl text-white text-opacity-90 text-center mb-8 max-w-2xl mx-auto drop-shadow-md">
            Histórias reais de brasileiros que transformaram suas vidas com a OpenDesk
          </p>
        </div>
        
        {/* Desktop Grid View */}
        <div className="hidden md:grid md:grid-cols-3 gap-8 mb-12">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white/95 backdrop-blur-sm p-8 rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:scale-105 border border-white/20 relative overflow-hidden group">
              {/* Subtle gradient overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>
              
              <div className="text-center relative z-10">
                <div className="relative mb-6">
                  <div className="w-24 h-24 mx-auto relative">
                    <img 
                      src={testimonial.image} 
                      alt={testimonial.name}
                      className="rounded-full w-full h-full object-cover border-4 border-blue-300 shadow-2xl group-hover:border-purple-400 transition-colors duration-300"
                    />
                    <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform duration-300">
                      <span className="text-white text-sm">💬</span>
                    </div>
                  </div>
                </div>
                <blockquote className="italic text-gray-800 mb-6 leading-relaxed text-lg font-medium">
                  "{testimonial.text}"
                </blockquote>
                <div className="border-t border-gray-300 pt-4">
                  <p className="font-bold text-blue-700 text-lg group-hover:text-purple-700 transition-colors duration-300">{testimonial.name}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile Carousel View */}
        <div className="md:hidden relative max-w-md mx-auto">
          <div className="overflow-hidden">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {testimonials.map((testimonial, index) => (
                <div key={index} className="w-full flex-shrink-0 px-4">
                  <div className="bg-white/95 backdrop-blur-sm p-8 rounded-2xl shadow-2xl text-center border border-white/30 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 rounded-2xl"></div>
                    
                    <div className="relative z-10">
                      <div className="relative mb-6">
                        <div className="w-20 h-20 mx-auto relative">
                          <img 
                            src={testimonial.image} 
                            alt={testimonial.name}
                            className="rounded-full w-full h-full object-cover border-4 border-blue-300 shadow-2xl"
                          />
                          <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center shadow-lg">
                            <span className="text-white text-sm">💬</span>
                          </div>
                        </div>
                      </div>
                      <blockquote className="italic text-gray-800 mb-6 leading-relaxed font-medium">
                        "{testimonial.text}"
                      </blockquote>
                      <div className="border-t border-gray-300 pt-4">
                        <p className="font-bold text-blue-700">{testimonial.name}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <button 
            onClick={prevSlide}
            className="absolute top-1/2 -left-2 -mt-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white p-3 rounded-full shadow-2xl hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-110 backdrop-blur-sm"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button 
            onClick={nextSlide}
            className="absolute top-1/2 -right-2 -mt-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white p-3 rounded-full shadow-2xl hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-110 backdrop-blur-sm"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
          
          <div className="flex justify-center mt-6 space-x-3">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-4 h-4 rounded-full transition-all duration-300 ${
                  index === currentIndex ? 'bg-white scale-125 shadow-lg' : 'bg-white/50 hover:bg-white/70'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
