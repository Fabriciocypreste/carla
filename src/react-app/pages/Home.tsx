import Hero from '@/react-app/components/Hero';
import Services from '@/react-app/components/Services';
import Plans from '@/react-app/components/Plans';
import Portfolio from '@/react-app/components/Portfolio';
import SuccessCases from '@/react-app/components/SuccessCases';
import Testimonials from '@/react-app/components/Testimonials';
import Differentials from '@/react-app/components/Differentials';
import Contact from '@/react-app/components/Contact';
import Footer from '@/react-app/components/Footer';
import Navbar from '@/react-app/components/Navbar';
import VirtualAssistant from '@/react-app/components/VirtualAssistant';
import CleaningShowcase from '@/react-app/components/CleaningShowcase';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <Hero />
      <Services />
      <Plans />
      <SuccessCases />
      <CleaningShowcase />
      <Testimonials />
      <Portfolio />
      <Differentials />
      <Contact />
      <Footer />
      <VirtualAssistant />
    </div>
  );
}
