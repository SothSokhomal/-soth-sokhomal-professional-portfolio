import React, { useEffect } from 'react';
import { usePortfolio, PortfolioProvider } from './context/PortfolioContext';
import { ThemeProvider } from './components/common/ThemeProvider';
import { Navbar } from './components/public/Navbar';
import { Hero } from './components/public/Hero';
import { AboutSection } from './components/public/AboutSection';
import { ProjectsBento } from './components/public/ProjectsBento';
import { ProcessSection } from './components/public/ProcessSection';
import { TechStackSection } from './components/public/TechStackSection';
import { ExperienceSection } from './components/public/ExperienceSection';
import { ContactSection } from './components/public/ContactSection';
import { Footer } from './components/public/Footer';
import { ProjectDetailModal } from './components/public/ProjectDetailModal';
import { LegalModal } from './components/public/LegalModal';
import { ToastContainer } from './components/common/ToastContainer';
import { AdminLoginModal } from './components/admin/AdminLoginModal';
import { AdminDashboard } from './components/admin/AdminDashboard';

const MainLayout: React.FC = () => {
  const { activeView } = usePortfolio();

  // UX/UI Scroll Reveal Observer (Doherty Threshold & Progressive Disclosure)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const sections = document.querySelectorAll('main > section');
    sections.forEach((sec, idx) => {
      // Keep hero immediately visible without transition
      if (idx === 0 || sec.id === 'home') {
        sec.classList.add('section-visible');
        return;
      }
      sec.classList.add('section-reveal');
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('section-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    sections.forEach((sec, idx) => {
      if (idx !== 0 && sec.id !== 'home') {
        observer.observe(sec);
      }
    });

    return () => observer.disconnect();
  }, []);

  if (activeView === 'admin') {
    return (
      <div className="min-h-screen bg-slate-100 text-slate-900">
        <AdminDashboard />
        <ToastContainer />
      </div>
    );
  }

  return (
    <div
      className="min-h-screen w-full max-w-full overflow-x-hidden relative"
      style={{ backgroundColor: '#E3D7C6', color: '#222840' }}
    >
      <Navbar />
      <main className="w-full max-w-full overflow-x-hidden">
        <Hero />
        <AboutSection />
        <ProjectsBento />
        <ProcessSection />
        <TechStackSection />
        <ExperienceSection />
        <ContactSection />
      </main>
      <Footer />

      {/* Modals & Portals */}
      <ProjectDetailModal />
      <AdminLoginModal />
      <LegalModal />
      <ToastContainer />
    </div>
  );
};

export function App() {
  return (
    <ThemeProvider>
      <PortfolioProvider>
        <MainLayout />
      </PortfolioProvider>
    </ThemeProvider>
  );
}

export default App;
