import { useState } from 'react';
import { Monitor, Menu, X, Phone } from 'lucide-react';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-50 px-6 md:px-12 py-4 flex justify-between items-center transition-all duration-300 bg-white shadow-lg">
        <div className="flex items-center space-x-2">
          <Monitor className="text-blue-600 w-8 h-8" />
          <span className="text-2xl font-bold text-blue-600">OpenDesk</span>
        </div>
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8 text-gray-700 font-medium">
          <a href="#" className="hover:text-blue-600 transition">Home</a>
          <a href="#servicos" className="hover:text-blue-600 transition">Serviços</a>
          <a href="#planos" className="hover:text-blue-600 transition">Planos</a>
          <a href="#portfolio" className="hover:text-blue-600 transition">Portfólio</a>
          <a href="#diferenciais" className="hover:text-blue-600 transition">Diferenciais</a>
          <a href="#contato" className="hover:text-blue-600 transition">Contato</a>
        </nav>
        
        {/* Desktop CTA */}
        <a href="#contato" className="hidden md:block bg-blue-600 text-white px-6 py-2 rounded-full shadow hover:bg-blue-700 transition">
          Comece Agora
        </a>
        
        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden text-blue-600 p-2"
        >
          {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </header>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="fixed inset-0 bg-white z-40 pt-20 md:hidden">
          <nav className="flex flex-col space-y-6 px-6 py-8">
            <a 
              href="#" 
              className="text-xl text-gray-700 hover:text-blue-600 transition py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </a>
            <a 
              href="#servicos" 
              className="text-xl text-gray-700 hover:text-blue-600 transition py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Serviços
            </a>
            <a 
              href="#planos" 
              className="text-xl text-gray-700 hover:text-blue-600 transition py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Planos
            </a>
            <a 
              href="#portfolio" 
              className="text-xl text-gray-700 hover:text-blue-600 transition py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Portfólio
            </a>
            <a 
              href="#diferenciais" 
              className="text-xl text-gray-700 hover:text-blue-600 transition py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Diferenciais
            </a>
            <a 
              href="#contato" 
              className="text-xl text-gray-700 hover:text-blue-600 transition py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Contato
            </a>
            
            {/* Mobile CTAs */}
            <div className="pt-8 space-y-4">
              <a 
                href="#contato" 
                className="w-full bg-blue-600 text-white px-6 py-3 rounded-full shadow hover:bg-blue-700 transition text-center block"
                onClick={() => setIsMenuOpen(false)}
              >
                Comece Agora
              </a>
              <a 
                href="tel:+15613059703" 
                className="w-full bg-green-600 text-white px-6 py-3 rounded-full shadow hover:bg-green-700 transition text-center block flex items-center justify-center space-x-2"
              >
                <Phone className="w-5 h-5" />
                <span>Ligar Agora</span>
              </a>
            </div>
          </nav>
        </div>
      )}

      {/* Mobile Quick Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-3 z-40 md:hidden">
        <div className="flex space-x-3">
          <a 
            href="#contato" 
            className="flex-1 bg-blue-600 text-white py-3 rounded-lg text-center font-semibold hover:bg-blue-700 transition"
          >
            Consultoria Grátis
          </a>
          <a 
            href="tel:+15613059703" 
            className="bg-green-600 text-white px-4 py-3 rounded-lg hover:bg-green-700 transition flex items-center justify-center"
          >
            <Phone className="w-5 h-5" />
          </a>
        </div>
      </div>
    </>
  );
}
