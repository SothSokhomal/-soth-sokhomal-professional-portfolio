import React from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { Shield, ArrowUp, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon, InstagramIcon, FacebookIcon } from '../common/BrandIcons';

export const Footer: React.FC = () => {
  const { settings, isAdmin, setActiveView, setIsLoginModalOpen, setLegalModal } = usePortfolio();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#222840] border-t-2 border-[#323A5C] py-8 text-[#D6CCBA] text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Left: Branding & Role */}
        <div className="flex flex-col sm:flex-row items-center gap-3 text-center sm:text-left">
          <div className="w-8 h-8 overflow-hidden bg-[#323A5C] shrink-0 border border-[#3A4160]">
            <img
              src={settings.avatar || "/img/Soth vannak rothchansokhomal.jpg"}
              alt={settings.name}
              className="w-full h-full object-cover object-top"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).src = '/img/Soth vannak rothchansokhomal.jpg';
              }}
            />
          </div>
          <div>
            <div className="font-bold text-white tracking-tight text-sm flex items-center justify-center sm:justify-start gap-2">
              <span>Soth Sokhomal</span>
              <span className="text-[10px] px-1.5 py-0.5 bg-[#323A5C] text-[#E3A41B] font-mono border border-[#3A4160] font-bold">
                CamTech
              </span>
            </div>
            <div className="text-[11px] text-[#D6CCBA]">
              Software Engineering • Web Development • UX/UI • AI
            </div>
          </div>
        </div>

        {/* Center: Social Networks */}
        <div className="flex items-center gap-3">
          <a
            href={settings.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 text-white hover:text-[#E3A41B] transition-colors"
            title="GitHub"
            aria-label="GitHub"
          >
            <GithubIcon className="w-4 h-4" />
          </a>
          <a
            href={settings.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 text-white hover:text-[#E3A41B] transition-colors"
            title="LinkedIn"
            aria-label="LinkedIn"
          >
            <LinkedinIcon className="w-4 h-4" />
          </a>
          <a
            href={settings.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 text-white hover:text-[#E3A41B] transition-colors"
            title="Instagram"
            aria-label="Instagram"
          >
            <InstagramIcon className="w-4 h-4" />
          </a>
          <a
            href={settings.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 text-white hover:text-[#E3A41B] transition-colors"
            title="Facebook"
            aria-label="Facebook"
          >
            <FacebookIcon className="w-4 h-4" />
          </a>
          <a
            href={`mailto:${settings.email}`}
            className="p-2 text-white hover:text-[#E3A41B] transition-colors"
            title="Email"
            aria-label="Email"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>

        {/* Right: CMS & Back to top */}
        <div className="flex items-center gap-3">
          {isAdmin ? (
            <button
              onClick={() => setActiveView('admin')}
              className="text-xs font-bold text-[#E3A41B] hover:underline flex items-center gap-1 cursor-pointer"
            >
              <Shield className="w-3.5 h-3.5" />
              <span>Admin</span>
            </button>
          ) : (
            <button
              onClick={() => setIsLoginModalOpen(true)}
              className="text-xs text-[#D6CCBA] hover:text-white flex items-center gap-1 cursor-pointer"
            >
              <Shield className="w-3.5 h-3.5" />
              <span>Admin</span>
            </button>
          )}

          <button
            onClick={scrollToTop}
            className="p-2 bg-[#323A5C] hover:bg-[#323A5C] text-white hover:text-[#E3A41B] border border-[#323A5C] cursor-pointer min-h-[36px] min-w-[36px] flex items-center justify-center"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6 pt-5 border-t border-[#323A5C] flex flex-col sm:flex-row items-center justify-between gap-3 text-[12px] text-[#D6CCBA]">
        <div>
          &copy; {new Date().getFullYear()} Soth Vannak RothChansokhomal (Rose). All rights reserved.
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setLegalModal('privacy')}
            className="hover:text-[#E3A41B] hover:underline cursor-pointer transition-colors"
          >
            Privacy Policy
          </button>
          <span>•</span>
          <button
            type="button"
            onClick={() => setLegalModal('terms')}
            className="hover:text-[#E3A41B] hover:underline cursor-pointer transition-colors"
          >
            Terms of Service
          </button>
        </div>
      </div>
    </footer>
  );
};
