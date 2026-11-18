import React, { useState } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { 
  Download, 
  ArrowRight, 
  Mail, 
  MapPin, 
  Phone, 
  Globe, 
  Check, 
  User
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../common/BrandIcons';
import { downloadFileDirectly } from '../../lib/downloadHelper';
import { TechIcon } from '../common/TechIcons';

export const Hero: React.FC = () => {
  const { settings, addToast } = usePortfolio();
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownloadCV = async (e: React.MouseEvent) => {
    e.preventDefault();
    setIsDownloading(true);
    try {
      await downloadFileDirectly('/api/download-cv', 'Soth_Vannak_Rothchansokhomal_CV.pdf');
      addToast('success', 'CV Download Started', 'CV saved directly to your computer.');
    } catch (err) {
      console.error('Download error:', err);
    } finally {
      setTimeout(() => setIsDownloading(false), 2000);
    }
  };

  return (
    <section 
      id="home" 
      className="relative pt-24 pb-16 sm:pt-32 sm:pb-20 md:pt-36 md:pb-24 border-b"
      style={{ backgroundColor: '#E3D7C6', borderColor: '#B5A993' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-14">
          
          {/* Left Column: Identity, Narrative & Direct Action */}
          <div className="flex-1 max-w-2xl text-center lg:text-left">
            
            {/* Status Badge */}
            <div 
              className="inline-flex items-center gap-2.5 px-4 py-2 border mb-6 mx-auto lg:mx-0"
              style={{
                backgroundColor: '#F1EBDF',
                borderColor: '#B5A993',
                borderRadius: '2px',
                color: '#222840'
              }}
            >
              <span 
                className="w-2.5 h-2.5 shrink-0"
                style={{ backgroundColor: '#E3A41B', borderRadius: '1px', animation: 'uxPulseDot 2.4s ease-in-out infinite' }}
              />
              <span className="text-sm font-semibold" style={{ fontFamily: "'Atkinson Hyperlegible', sans-serif" }}>
                Software Engineering Student • CamTech University
              </span>
            </div>

            {/* Greeting & Headline */}
            <div className="space-y-3 mb-6">
              <p 
                className="text-lg sm:text-xl font-bold tracking-tight"
                style={{ color: '#E3A41B', fontFamily: "'Besley', Georgia, serif" }}
              >
                Hi, I'm Rose
              </p>
              <h1 
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.15]"
                style={{ color: '#222840', fontFamily: "'Besley', Georgia, serif" }}
              >
                Software Engineering Student &amp; Developer
              </h1>
            </div>

            {/* Supporting Statement */}
            <p 
              className="text-base sm:text-lg md:text-xl leading-relaxed mb-8 font-normal"
              style={{ 
                color: '#222840', 
                fontFamily: "'Atkinson Hyperlegible', sans-serif",
                lineHeight: 1.65 
              }}
            >
              I build useful digital products, explore applied artificial intelligence and software engineering, and care deeply about combining technical architecture with intuitive user experiences.
            </p>

            {/* Core Tech Stack Pill List */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 mb-8">
              {['React.js', 'Next.js', 'TypeScript', 'Node.js', 'REST APIs', 'OpenCV', 'Figma'].map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center gap-2 px-3 py-1.5 text-sm font-semibold border"
                  style={{
                    backgroundColor: '#F1EBDF',
                    borderColor: '#B5A993',
                    color: '#222840',
                    borderRadius: '2px',
                    fontFamily: "'Atkinson Hyperlegible', sans-serif"
                  }}
                >
                  <TechIcon name={tech} className="w-4 h-4 shrink-0" />
                  <span>{tech}</span>
                </span>
              ))}
            </div>

            {/* Primary CTAs + Download CV */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 mb-8">
              <a
                href="#projects"
                id="hero-view-projects-btn"
                className="flex items-center gap-2 px-6 py-3.5 text-base font-bold transition-colors cursor-pointer"
                style={{
                  backgroundColor: '#222840',
                  color: '#FFFFFF',
                  border: '2px solid #222840',
                  borderRadius: '2px',
                  fontFamily: "'Atkinson Hyperlegible', sans-serif"
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#E3A41B';
                  e.currentTarget.style.color = '#222840';
                  e.currentTarget.style.borderColor = '#E3A41B';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = '#222840';
                  e.currentTarget.style.color = '#FFFFFF';
                  e.currentTarget.style.borderColor = '#222840';
                }}
              >
                <span>View My Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                id="hero-connect-btn"
                className="flex items-center gap-2 px-6 py-3.5 text-base font-bold transition-colors cursor-pointer"
                style={{
                  backgroundColor: '#FFFFFF',
                  color: '#222840',
                  border: '2px solid #222840',
                  borderRadius: '2px',
                  fontFamily: "'Atkinson Hyperlegible', sans-serif"
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#F1EBDF';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = '#FFFFFF';
                }}
              >
                <Mail className="w-4 h-4" style={{ color: '#E3A41B' }} />
                <span>Let's Connect</span>
              </a>

              <button
                onClick={handleDownloadCV}
                id="hero-cv-btn"
                disabled={isDownloading}
                className="flex items-center gap-2 px-5 py-3.5 text-base font-bold transition-colors cursor-pointer"
                style={{
                  backgroundColor: '#FFFFFF',
                  color: '#222840',
                  border: '2px solid #222840',
                  borderRadius: '2px',
                  fontFamily: "'Atkinson Hyperlegible', sans-serif"
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#F1EBDF';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = '#FFFFFF';
                }}
              >
                {isDownloading ? (
                  <Check className="w-4 h-4 text-emerald-600" />
                ) : (
                  <Download className="w-4 h-4" style={{ color: '#E3A41B' }} />
                )}
                <span>{isDownloading ? 'Saving CV...' : 'Download Resume'}</span>
              </button>
            </div>

            {/* Social Connect Links */}
            <div className="flex items-center justify-center lg:justify-start gap-3.5 text-sm">
              <span 
                className="text-sm font-bold"
                style={{ color: '#222840', fontFamily: "'Atkinson Hyperlegible', sans-serif" }}
              >
                Find me on:
              </span>
              <a
                href={settings.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 transition-colors border"
                style={{
                  backgroundColor: '#FFFFFF',
                  borderColor: '#B5A993',
                  color: '#222840',
                  borderRadius: '2px'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = '#222840';
                  e.currentTarget.style.color = '#E3A41B';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = '#B5A993';
                  e.currentTarget.style.color = '#222840';
                }}
                title="GitHub"
                aria-label="GitHub Profile"
              >
                <GithubIcon className="w-5 h-5" />
              </a>
              <a
                href={settings.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 transition-colors border"
                style={{
                  backgroundColor: '#FFFFFF',
                  borderColor: '#B5A993',
                  color: '#222840',
                  borderRadius: '2px'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = '#222840';
                  e.currentTarget.style.color = '#E3A41B';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = '#B5A993';
                  e.currentTarget.style.color = '#222840';
                }}
                title="LinkedIn"
                aria-label="LinkedIn Profile"
              >
                <LinkedinIcon className="w-5 h-5" />
              </a>
              <a
                href={settings.portfolio}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 transition-colors border"
                style={{
                  backgroundColor: '#FFFFFF',
                  borderColor: '#B5A993',
                  color: '#222840',
                  borderRadius: '2px'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = '#222840';
                  e.currentTarget.style.color = '#E3A41B';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = '#B5A993';
                  e.currentTarget.style.color = '#222840';
                }}
                title="Portfolio Website"
                aria-label="Portfolio Website"
              >
                <Globe className="w-5 h-5" />
              </a>
              <a
                href={`mailto:${settings.email}`}
                className="p-2.5 transition-colors border"
                style={{
                  backgroundColor: '#FFFFFF',
                  borderColor: '#B5A993',
                  color: '#222840',
                  borderRadius: '2px'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = '#222840';
                  e.currentTarget.style.color = '#E3A41B';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = '#B5A993';
                  e.currentTarget.style.color = '#222840';
                }}
                title="Direct Email"
                aria-label="Direct Email"
              >
                <Mail className="w-5 h-5" />
              </a>
              <a
                href={`tel:${settings.phone.replace(/\s+/g, '')}`}
                className="p-2.5 transition-colors border"
                style={{
                  backgroundColor: '#FFFFFF',
                  borderColor: '#B5A993',
                  color: '#222840',
                  borderRadius: '2px'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = '#222840';
                  e.currentTarget.style.color = '#E3A41B';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = '#B5A993';
                  e.currentTarget.style.color = '#222840';
                }}
                title="Phone"
                aria-label="Phone"
              >
                <Phone className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Right Column: Visual Developer Profile Card */}
          <div className="w-full max-w-sm sm:max-w-md lg:w-[380px] xl:w-[420px]">
            <div 
              className="p-5 border"
              style={{
                backgroundColor: '#F1EBDF',
                borderColor: '#B5A993',
                borderRadius: '2px',
                borderWidth: '2px'
              }}
            >
              {/* Visual Portrait Stage */}
              <div 
                className="relative w-full h-80 sm:h-96 overflow-hidden mb-4 border"
                style={{
                  borderColor: '#B5A993',
                  borderRadius: '2px',
                  borderWidth: '2px',
                  backgroundColor: '#E3D7C6'
                }}
              >
                <img
                  src={settings.profileImageUrl || settings.avatar || "/img/Soth vannak rothchansokhomal.jpg"}
                  alt={settings.name}
                  className="w-full h-full object-cover object-top"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src = '/img/Soth vannak rothchansokhomal.jpg';
                  }}
                />

                {/* Bottom Overlay Info on Photo with High-Contrast Navy Plaque */}
                <div 
                  className="absolute bottom-0 left-0 right-0 p-3.5 border-t"
                  style={{
                    backgroundColor: 'rgba(34, 40, 64, 0.95)',
                    borderColor: '#B5A993',
                    color: '#FFFFFF'
                  }}
                >
                  <div 
                    className="text-lg font-bold tracking-tight"
                    style={{ fontFamily: "'Besley', Georgia, serif", color: '#FFFFFF' }}
                  >
                    {settings.name}
                  </div>
                  <div 
                    className="text-xs font-semibold flex items-center gap-1.5 mt-0.5"
                    style={{ color: '#E3A41B', fontFamily: "'Atkinson Hyperlegible', sans-serif" }}
                  >
                    <MapPin className="w-3.5 h-3.5 inline shrink-0" style={{ color: '#E3A41B' }} />
                    <span>{settings.location}</span>
                  </div>
                </div>
              </div>

              {/* Developer Profile Overview Card */}
              <div 
                className="p-4 border"
                style={{
                  backgroundColor: '#222840',
                  borderColor: '#222840',
                  borderRadius: '2px',
                  color: '#FFFFFF'
                }}
              >
                <div 
                  className="flex items-center justify-between pb-2.5 border-b mb-3"
                  style={{ borderColor: 'rgba(255, 255, 255, 0.15)' }}
                >
                  <span 
                    className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5"
                    style={{ color: '#E3A41B', fontFamily: "'Atkinson Hyperlegible', sans-serif" }}
                  >
                    <User className="w-3.5 h-3.5" />
                    <span>Profile Summary</span>
                  </span>
                  <span 
                    className="text-xs font-bold"
                    style={{ color: '#D6CCBA' }}
                  >
                    CamTech
                  </span>
                </div>

                <div 
                  className="space-y-2.5 text-xs"
                  style={{ fontFamily: "'Atkinson Hyperlegible', sans-serif" }}
                >
                  <div className="flex justify-between items-center text-sm">
                    <span style={{ color: '#D6CCBA' }}>Major</span>
                    <span className="font-bold text-white">Software Engineering</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span style={{ color: '#D6CCBA' }}>University</span>
                    <span className="font-bold" style={{ color: '#E3A41B' }}>CamTech University</span>
                  </div>
                  <div 
                    className="pt-2.5 border-t space-y-2"
                    style={{ borderColor: 'rgba(255, 255, 255, 0.15)' }}
                  >
                    <span 
                      className="text-xs font-bold block"
                      style={{ color: '#D6CCBA' }}
                    >
                      Focus Disciplines
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {['Full-Stack Developer', 'Software Architect', 'AI & Machine Learning'].map((role) => (
                        <span 
                          key={role}
                          className="px-2.5 py-1 text-xs font-bold border"
                          style={{
                            backgroundColor: '#F1EBDF',
                            borderColor: '#B5A993',
                            color: '#222840',
                            borderRadius: '2px'
                          }}
                        >
                          {role}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
