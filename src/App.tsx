import React, { Suspense } from 'react';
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

// Code-split heavy admin dashboard so portfolio visitors don't download admin code
const AdminDashboard = React.lazy(() =>
  import('./components/admin/AdminDashboard').then((m) => ({ default: m.AdminDashboard }))
);

const MainLayout: React.FC = () => {
  const { activeView } = usePortfolio();

  if (activeView === 'admin') {
    return (
      <div className="min-h-screen bg-slate-100 text-slate-900">
        <Suspense
          fallback={
            <div className="min-h-screen flex items-center justify-center font-bold text-slate-700">
              Loading Admin Dashboard...
            </div>
          }
        >
          <AdminDashboard />
        </Suspense>
        <ToastContainer />
      </div>
    );
  }

  return (
    <div
      className="min-h-screen w-full relative"
      style={{ backgroundColor: '#E3D7C6', color: '#222840' }}
    >
      <Navbar />
      <main className="w-full">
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
