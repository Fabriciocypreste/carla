import { useState } from 'react';
import { Send } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    alert('Mensagem enviada! Entraremos em contato em breve.');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contato" className="bg-blue-600 text-white py-20 px-6 md:px-12">
      <div className="container mx-auto text-center">
        <h2 className="text-3xl font-bold mb-6">📞 Receba uma consultoria gratuita</h2>
        <p className="text-xl mb-8 max-w-2xl mx-auto">
          Pronto para começar sua jornada empreendedora nos EUA? Entre em contato conosco e descubra como podemos ajudar você a realizar seu sonho.
        </p>
        
        <div className="max-w-xl mx-auto">
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              name="name"
              placeholder="Seu nome"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-300 focus:border-transparent text-gray-800 transition"
            />
            <input
              type="email"
              name="email"
              placeholder="Seu e-mail"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-300 focus:border-transparent text-gray-800 transition"
            />
            <textarea
              name="message"
              placeholder="Sua mensagem"
              rows={4}
              value={formData.message}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-300 focus:border-transparent text-gray-800 transition resize-none"
            />
            <button
              type="submit"
              className="w-full bg-white text-blue-600 py-3 rounded-lg hover:bg-gray-100 font-bold transition transform hover:scale-105 flex items-center justify-center space-x-2"
            >
              <Send className="w-5 h-5" />
              <span>Enviar Mensagem</span>
            </button>
          </form>
        </div>
        
        <div className="mt-12 grid md:grid-cols-3 gap-8 text-center">
          <div className="bg-white bg-opacity-10 p-6 rounded-lg backdrop-blur-sm">
            <h3 className="font-bold text-lg mb-2">📧 Email</h3>
            <p>contato@opendesk.com</p>
          </div>
          <div className="bg-white bg-opacity-10 p-6 rounded-lg backdrop-blur-sm">
            <h3 className="font-bold text-lg mb-2">📱 Telefone</h3>
            <p>+1 (561) 305-9703</p>
          </div>
          <div className="bg-white bg-opacity-10 p-6 rounded-lg backdrop-blur-sm">
            <h3 className="font-bold text-lg mb-2">⏰ Horário</h3>
            <p>Seg-Sex: 9h às 18h EST</p>
          </div>
        </div>
      </div>
    </section>
  );
}
