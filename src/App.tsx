import { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import Footer from './components/Footer';
import JoinModal from './components/JoinModal';
import Navbar from './components/Navbar';
import WhatsAppButton from './components/WhatsAppButton';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import EventsPage from './pages/EventsPage';
import GalleryPage from './pages/GalleryPage';
import HomePage from './pages/HomePage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function AppShell() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalSubject, setModalSubject] = useState('GRAND OPENING ₹999 OFFER');

  const handleOpenJoinModal = (initialSubject = 'GRAND OPENING ₹999 OFFER') => {
    setModalSubject(initialSubject);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-on-surface font-body selection:bg-primary-container selection:text-white">
      <ScrollToTop />
      <Navbar onOpenJoinModal={handleOpenJoinModal} />

      <div className="flex-grow">
        <Routes>
          <Route path="/" element={<HomePage onOpenJoinModal={handleOpenJoinModal} />} />
          <Route path="/about" element={<AboutPage onOpenJoinModal={handleOpenJoinModal} />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/events" element={<EventsPage onOpenJoinModal={handleOpenJoinModal} />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<HomePage onOpenJoinModal={handleOpenJoinModal} />} />
        </Routes>
      </div>

      <Footer />
      <WhatsAppButton />
      <JoinModal
        isOpen={modalOpen}
        initialSubject={modalSubject}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
