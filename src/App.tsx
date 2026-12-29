import { Route, Routes } from 'react-router-dom';
import { EnquiryProvider } from './context/EnquiryContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { EnquiryModal } from './components/EnquiryModal';
import { ScrollToTop } from './components/ScrollToTop';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { StrengthsPage } from './pages/StrengthsPage';
import { ProductsPage } from './pages/ProductsPage';
import { PresencePage } from './pages/PresencePage';
import { TeamPage } from './pages/TeamPage';
import { ContactPage } from './pages/ContactPage';
import { NotFoundPage } from './pages/NotFoundPage';

export function App() {
  return (
    <EnquiryProvider>
      <div className="flex min-h-screen flex-col bg-white text-ink-dark">
        <ScrollToTop />
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/strengths" element={<StrengthsPage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/presence" element={<PresencePage />} />
            <Route path="/team" element={<TeamPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
        <EnquiryModal />
      </div>
    </EnquiryProvider>
  );
}

export default App;
