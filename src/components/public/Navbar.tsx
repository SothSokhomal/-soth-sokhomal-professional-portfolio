import React, { useState, useEffect } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { Download, LayoutDashboard, Menu, X, Shield, ArrowRight, Check } from 'lucide-react';
import { downloadFileDirectly } from '../../lib/downloadHelper';

export const Navbar: React.FC = () => {
  const { settings, isAdmin, setActiveView, setIsLoginModalOpen, addToast } = usePortfolio();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownloadCV = async (e: React.MouseEvent) => {
    e.preventDefault();
    setIsDownloading(true);
    try {
      await downloadFileDirectly('/api/download-cv', 'Soth_Vannak_Rothchansokhomal_CV.pdf');
      addToast('success', 'CV Download Started', 'Saving CV directly to your computer.');
    } catch (err) {
      console.error('Navbar download error:', err);
    } finally {
      setTimeout(() => setIsDownloading(false), 2000);
    }
  };

  useEffect(() => {
    let lastScrolled = window.scrollY > 20;
    setIsScrolled(lastScrolled);

    const handleScroll = () => {
      const scrolled = window.scrollY > 20;
      if (scrolled !== lastScrolled) {
        lastScrolled = scrolled;
        setIsScrolled(scrolled);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      setMobileMenuOpen(false);
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        window.history.pushState(null, '', href);
      }
    }
  };

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Process', href: '#process' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-150 ${
        isScrolled
          ? 'bg-[#222840] border-b-2 border-[#323A5C] py-2.5'
          : 'bg-[#222840] border-b border-[#323A5C] py-3'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Brand Name & Professional Logo */}
        <a
          href="#home"
          id="nav-brand-logo"
          onClick={(e) => handleNavClick(e, '#home')}
          className="flex items-center gap-3.5 group focus:outline-none cursor-pointer"
        >
          <div className="relative flex-shrink-0">
            <div className="relative w-[46px] h-[46px] p-[2px]">
              <div className="w-full h-full overflow-hidden border-2 border-white bg-[#222840]">
                <img
                  src={settings.logoUrl || settings.avatar || settings.profileImageUrl || "/img/Soth vannak rothchansokhomal.jpg"}
                  alt={settings.name}
                  className="w-full h-full object-cover object-top"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src = '/img/Soth vannak rothchansokhomal.jpg';
                  }}
                />
              </div>
            </div>
            <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-400 border border-[#222840]" />
          </div>

          <div>
            <div className="text-sm font-bold text-white tracking-tight flex items-center gap-1.5">
              <span>Soth Sokhomal</span>
              <span className="text-[10px] px-1.5 py-0.5 bg-[#323A5C] text-[#E3A41B] font-mono border border-[#3A4160] hidden sm:inline-block font-bold">
                SE
              </span>
            </div>
            <p className="text-[11px] text-[#D6CCBA] truncate max-w-[170px] sm:max-w-[220px]">
              Software Engineering • CamTech
            </p>
          </div>
        </a>

        {/* Desktop Navigation Links - High Contrast Visible Text */}
        <nav className="hidden lg:flex items-center gap-1 bg-[#323A5C] border border-[#323A5C] px-3 py-1">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="px-3 py-1.5 text-xs font-bold text-white hover:text-[#E3A41B] hover:bg-[#222840] transition-colors cursor-pointer"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Action Controls */}
        <div className="hidden md:flex items-center gap-2.5">
          {/* Download CV button */}
          <button
            onClick={handleDownloadCV}
            id="nav-download-cv-btn"
            disabled={isDownloading}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-white bg-[#323A5C] hover:bg-[#323A5C] border border-[#323A5C] cursor-pointer"
            title="Download CV"
          >
            {isDownloading ? (
              <Check className="w-3.5 h-3.5 text-emerald-400" />
            ) : (
              <Download className="w-3.5 h-3.5 text-[#E3A41B]" />
            )}
            <span>{isDownloading ? 'Downloading...' : 'Resume'}</span>
          </button>

          {/* Admin Button */}
          {isAdmin ? (
            <button
              onClick={() => setActiveView('admin')}
              id="nav-admin-dashboard-btn"
              className="flex items-center gap-1 px-3 py-1.5 text-xs font-bold text-white bg-[#323A5C] hover:bg-[#323A5C] border border-[#323A5C]"
            >
              <LayoutDashboard className="w-3.5 h-3.5 text-[#E3A41B]" />
              <span>Admin</span>
            </button>
          ) : (
            <button
              onClick={() => setIsLoginModalOpen(true)}
              id="nav-admin-login-btn"
              className="flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-[#D6CCBA] hover:text-white bg-[#323A5C] border border-[#323A5C]"
              title="Admin Portal Login"
            >
              <Shield className="w-3.5 h-3.5" />
              <span>Admin</span>
            </button>
          )}

          {/* Prominent CTA: Let's Work Together */}
          <a
            href="#contact"
            id="nav-contact-cta"
            className="flex items-center gap-1.5 px-4 py-1.5 text-xs font-extrabold text-[#222840] bg-[#E3A41B] hover:bg-[#d69614] border border-[#E3A41B] cursor-pointer"
          >
            <span>Let's Work Together</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Mobile Controls (Hamburger) */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            onClick={handleDownloadCV}
            className="p-2 text-white bg-[#323A5C] border border-[#323A5C] min-h-[40px] min-w-[40px] flex items-center justify-center"
            title="Download CV"
          >
            <Download className="w-4 h-4 text-[#E3A41B]" />
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-white bg-[#323A5C] border border-[#323A5C] min-h-[40px] min-w-[40px] flex items-center justify-center"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5 text-white" /> : <Menu className="w-5 h-5 text-white" />}
          </button>
        </div>

      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#222840] border-b-2 border-[#323A5C] px-4 py-4 space-y-2 animate-ux-mobile-menu">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="block px-3 py-2 text-sm font-bold text-white hover:text-[#E3A41B] hover:bg-[#323A5C] cursor-pointer"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-3 border-t border-[#323A5C] flex flex-col gap-2">
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="w-full text-center py-2 text-xs font-bold text-[#222840] bg-[#E3A41B] cursor-pointer"
            >
              Let's Work Together
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
