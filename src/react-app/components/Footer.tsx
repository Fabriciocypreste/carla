import { Monitor, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Monitor className="text-blue-400 w-8 h-8" />
              <span className="text-2xl font-bold text-white">OpenDesk</span>
            </div>
            <p className="text-gray-400 mb-4 max-w-md">
              Seu escritório virtual completo para o sucesso nos EUA. Ajudamos brasileiros a realizar o sonho de empreender com segurança e praticidade.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-blue-400 transition">
                Facebook
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition">
                Instagram
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition">
                LinkedIn
              </a>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h5 className="text-lg font-bold text-white mb-4">Links Rápidos</h5>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-blue-400 transition">Home</a></li>
              <li><a href="#servicos" className="hover:text-blue-400 transition">Serviços</a></li>
              <li><a href="#planos" className="hover:text-blue-400 transition">Planos</a></li>
              <li><a href="#portfolio" className="hover:text-blue-400 transition">Portfólio</a></li>
              <li><a href="#diferenciais" className="hover:text-blue-400 transition">Diferenciais</a></li>
              <li><a href="#contato" className="hover:text-blue-400 transition">Contato</a></li>
              <li><a href="/painel" className="hover:text-blue-400 transition">Área do Cliente</a></li>
            </ul>
          </div>
          
          {/* Contact Info */}
          <div>
            <h5 className="text-lg font-bold text-white mb-4">Contato</h5>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-blue-400" />
                <span className="text-sm">contato@opendesk.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-blue-400" />
                <span className="text-sm">+1 (561) 305-9703</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-blue-400" />
                <span className="text-sm">Estados Unidos</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-sm text-gray-400">
            &copy; 2025 OpenDesk. Todos os direitos reservados. | 
            <a href="#" className="hover:text-blue-400 transition ml-2">Política de Privacidade</a> | 
            <a href="#" className="hover:text-blue-400 transition ml-2">Termos de Uso</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
