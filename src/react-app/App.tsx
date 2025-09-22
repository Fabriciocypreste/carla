import { BrowserRouter as Router, Routes, Route } from "react-router";
import HomePage from "@/react-app/pages/Home";
import ServiceDetail from "@/react-app/pages/ServiceDetail";
import ClientDashboard from "@/react-app/pages/ClientDashboard";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/servicos/:slug" element={<ServiceDetail />} />
        <Route path="/painel" element={<ClientDashboard />} />
      </Routes>
    </Router>
  );
}
