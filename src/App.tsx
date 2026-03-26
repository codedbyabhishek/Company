import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";
import ServicesHub from "./pages/ServicesHub";
import IndustriesHub from "./pages/IndustriesHub";
import ProductsHub from "./pages/ProductsHub";
import IndustryDetail from "./pages/IndustryDetail";
import ServiceDetail from "./pages/ServiceDetail";
import ProductDetail from "./pages/ProductDetail";
import ResearchHub from "./pages/ResearchHub";
import InsightsHub from "./pages/InsightsHub";
import CareersPage from "./pages/CareersPage";
import NewsroomPage from "./pages/NewsroomPage";
import InvestorsPage from "./pages/InvestorsPage";
import WhoWeAre from "./pages/WhoWeAre";
import LegalPage from "./pages/LegalPage";
import ContactPage from "./pages/ContactPage";

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/services" element={<ServicesHub />} />
        <Route path="/services/:slug" element={<ServiceDetail />} />
        <Route path="/industries" element={<IndustriesHub />} />
        <Route path="/industries/:slug" element={<IndustryDetail />} />
        <Route path="/products" element={<ProductsHub />} />
        <Route path="/products/:slug" element={<ProductDetail />} />
        <Route path="/research" element={<ResearchHub />} />
        <Route path="/insights" element={<InsightsHub />} />
        <Route path="/careers" element={<CareersPage />} />
        <Route path="/newsroom" element={<NewsroomPage />} />
        <Route path="/investors" element={<InvestorsPage />} />
        <Route path="/who-we-are" element={<WhoWeAre />} />
        <Route path="/legal" element={<LegalPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
    </Layout>
  );
}
