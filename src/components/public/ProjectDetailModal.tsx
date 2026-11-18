import React from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { X, ExternalLink, CheckCircle2, AlertTriangle, Lightbulb, UserCheck, Layers, ListChecks } from 'lucide-react';
import { GithubIcon } from '../common/BrandIcons';

export const ProjectDetailModal: React.FC = () => {
  const { selectedProject, setSelectedProject } = usePortfolio();

  if (!selectedProject) return null;

  const techList = selectedProject.technologies || [];
  const featuresList = selectedProject.features || [];

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-ux-overlay"
      style={{ backgroundColor: 'rgba(34, 40, 64, 0.85)' }}
      onClick={() => setSelectedProject(null)}
    >
      <div
        className="relative w-full max-w-3xl border overflow-hidden my-8 max-h-[90vh] flex flex-col animate-ux-modal"
        style={{
          backgroundColor: '#F1EBDF',
          borderColor: '#B5A993',
          borderRadius: '2px',
          borderWidth: '2px'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Bar */}
        <div 
          className="p-4 sm:p-6 border-b flex items-center justify-between"
          style={{
            backgroundColor: '#222840',
            borderColor: '#B5A993',
            color: '#FFFFFF'
          }}
        >
          <div className="flex items-center gap-2.5">
            <span 
              className="px-3 py-1 text-xs font-bold border"
              style={{
                backgroundColor: '#F1EBDF',
                borderColor: '#B5A993',
                color: '#222840',
                borderRadius: '2px',
                fontFamily: "'Atkinson Hyperlegible', sans-serif"
              }}
            >
              {selectedProject.category}
            </span>
            {selectedProject.featured && (
              <span 
                className="px-2.5 py-1 text-xs font-bold border"
                style={{
                  backgroundColor: '#E3A41B',
                  borderColor: '#E3A41B',
                  color: '#222840',
                  borderRadius: '2px',
                  fontFamily: "'Atkinson Hyperlegible', sans-serif"
                }}
              >
                Featured Project
              </span>
            )}
          </div>

          <button
            onClick={() => setSelectedProject(null)}
            className="p-2 border transition-colors cursor-pointer"
            style={{
              backgroundColor: '#323A5C',
              borderColor: '#B5A993',
              color: '#FFFFFF',
              borderRadius: '2px'
            }}
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
          
          {/* Title & Summary */}
          <div>
            <h2 
              className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-3"
              style={{ color: '#222840', fontFamily: "'Besley', Georgia, serif" }}
            >
              {selectedProject.title}
            </h2>
            <p 
              className="text-base leading-relaxed"
              style={{ color: '#222840', fontFamily: "'Atkinson Hyperlegible', sans-serif" }}
            >
              {selectedProject.description}
            </p>
          </div>

          {/* Quick Action Links */}
          <div className="flex flex-wrap items-center gap-3">
            {selectedProject.liveUrl && (
              <a
                href={selectedProject.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 text-sm font-bold border transition-colors cursor-pointer"
                style={{
                  backgroundColor: '#222840',
                  borderColor: '#222840',
                  color: '#FFFFFF',
                  borderRadius: '2px',
                  borderWidth: '2px',
                  fontFamily: "'Atkinson Hyperlegible', sans-serif"
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#E3A41B';
                  e.currentTarget.style.borderColor = '#E3A41B';
                  e.currentTarget.style.color = '#222840';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = '#222840';
                  e.currentTarget.style.borderColor = '#222840';
                  e.currentTarget.style.color = '#FFFFFF';
                }}
              >
                <ExternalLink className="w-4 h-4" />
                <span>Launch Live System</span>
              </a>
            )}

            {selectedProject.githubUrl && (
              <a
                href={selectedProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 text-sm font-bold border transition-colors cursor-pointer"
                style={{
                  backgroundColor: '#FFFFFF',
                  borderColor: '#222840',
                  color: '#222840',
                  borderRadius: '2px',
                  borderWidth: '2px',
                  fontFamily: "'Atkinson Hyperlegible', sans-serif"
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#F1EBDF';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = '#FFFFFF';
                }}
              >
                <GithubIcon className="w-4 h-4" />
                <span>Source Code Repository</span>
              </a>
            )}
          </div>

          {/* Tech Stack Matrix */}
          {techList.length > 0 && (
            <div>
              <h4 
                className="text-xs font-bold mb-3 flex items-center gap-2"
                style={{ color: '#222840', fontFamily: "'Atkinson Hyperlegible', sans-serif" }}
              >
                <Layers className="w-4 h-4" style={{ color: '#E3A41B' }} />
                <span>Technologies &amp; Frameworks</span>
              </h4>
              <div className="flex flex-wrap gap-2">
                {techList.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 text-xs font-bold border"
                    style={{
                      backgroundColor: '#FFFFFF',
                      borderColor: '#B5A993',
                      color: '#222840',
                      borderRadius: '2px',
                      fontFamily: "'Atkinson Hyperlegible', sans-serif"
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Key Features */}
          {featuresList.length > 0 && (
            <div 
              className="p-5 border space-y-3"
              style={{
                backgroundColor: '#E3D7C6',
                borderColor: '#B5A993',
                borderRadius: '2px',
                borderWidth: '2px'
              }}
            >
              <div 
                className="flex items-center gap-2 font-bold text-sm"
                style={{ color: '#222840', fontFamily: "'Atkinson Hyperlegible', sans-serif" }}
              >
                <ListChecks className="w-4 h-4" style={{ color: '#E3A41B' }} />
                <span>Key Features &amp; Capabilities</span>
              </div>
              <ul className="space-y-2">
                {featuresList.map((feat, idx) => (
                  <li 
                    key={idx} 
                    className="text-sm flex items-start gap-2.5 leading-relaxed"
                    style={{ color: '#222840', fontFamily: "'Atkinson Hyperlegible', sans-serif" }}
                  >
                    <span 
                      className="w-2 h-2 mt-1.5 shrink-0" 
                      style={{ backgroundColor: '#E3A41B', borderRadius: '1px' }}
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Case Study Detailed Breakdown */}
          <div className="space-y-4 pt-2 border-t" style={{ borderColor: '#B5A993' }}>
            
            {/* The Problem */}
            {selectedProject.problem && (
              <div 
                className="p-5 border space-y-2"
                style={{
                  backgroundColor: '#E3D7C6',
                  borderColor: '#B5A993',
                  borderRadius: '2px',
                  borderWidth: '1.5px'
                }}
              >
                <div 
                  className="flex items-center gap-2 font-bold text-sm"
                  style={{ color: '#222840', fontFamily: "'Atkinson Hyperlegible', sans-serif" }}
                >
                  <AlertTriangle className="w-4 h-4" style={{ color: '#E3A41B' }} />
                  <span>The Problem Statement</span>
                </div>
                <p 
                  className="text-sm leading-relaxed"
                  style={{ color: '#222840', fontFamily: "'Atkinson Hyperlegible', sans-serif" }}
                >
                  {selectedProject.problem}
                </p>
              </div>
            )}

            {/* Contribution & Architecture */}
            {selectedProject.contribution && (
              <div 
                className="p-5 border space-y-2"
                style={{
                  backgroundColor: '#E3D7C6',
                  borderColor: '#B5A993',
                  borderRadius: '2px',
                  borderWidth: '1.5px'
                }}
              >
                <div 
                  className="flex items-center gap-2 font-bold text-sm"
                  style={{ color: '#222840', fontFamily: "'Atkinson Hyperlegible', sans-serif" }}
                >
                  <UserCheck className="w-4 h-4" style={{ color: '#E3A41B' }} />
                  <span>Contribution &amp; Technical Architecture</span>
                </div>
                <p 
                  className="text-sm leading-relaxed"
                  style={{ color: '#222840', fontFamily: "'Atkinson Hyperlegible', sans-serif" }}
                >
                  {selectedProject.contribution}
                </p>
              </div>
            )}

            {/* Challenges & Solutions */}
            {selectedProject.challenges && (
              <div 
                className="p-5 border space-y-2"
                style={{
                  backgroundColor: '#E3D7C6',
                  borderColor: '#B5A993',
                  borderRadius: '2px',
                  borderWidth: '1.5px'
                }}
              >
                <div 
                  className="flex items-center gap-2 font-bold text-sm"
                  style={{ color: '#222840', fontFamily: "'Atkinson Hyperlegible', sans-serif" }}
                >
                  <Lightbulb className="w-4 h-4" style={{ color: '#E3A41B' }} />
                  <span>Challenges &amp; Technical Solutions</span>
                </div>
                <p 
                  className="text-sm leading-relaxed"
                  style={{ color: '#222840', fontFamily: "'Atkinson Hyperlegible', sans-serif" }}
                >
                  {selectedProject.challenges}
                </p>
              </div>
            )}

            {/* Lessons Learned */}
            {selectedProject.lessonsLearned && (
              <div 
                className="p-5 border space-y-2"
                style={{
                  backgroundColor: '#E3D7C6',
                  borderColor: '#B5A993',
                  borderRadius: '2px',
                  borderWidth: '1.5px'
                }}
              >
                <div 
                  className="flex items-center gap-2 font-bold text-sm"
                  style={{ color: '#222840', fontFamily: "'Atkinson Hyperlegible', sans-serif" }}
                >
                  <CheckCircle2 className="w-4 h-4" style={{ color: '#E3A41B' }} />
                  <span>Impact &amp; Lessons Learned</span>
                </div>
                <p 
                  className="text-sm leading-relaxed"
                  style={{ color: '#222840', fontFamily: "'Atkinson Hyperlegible', sans-serif" }}
                >
                  {selectedProject.lessonsLearned}
                </p>
              </div>
            )}

          </div>

        </div>

        {/* Footer with close */}
        <div 
          className="p-4 border-t flex justify-end"
          style={{
            backgroundColor: '#E3D7C6',
            borderColor: '#B5A993'
          }}
        >
          <button
            onClick={() => setSelectedProject(null)}
            className="px-6 py-2.5 text-sm font-bold border transition-colors cursor-pointer"
            style={{
              backgroundColor: '#222840',
              borderColor: '#222840',
              color: '#FFFFFF',
              borderRadius: '2px',
              fontFamily: "'Atkinson Hyperlegible', sans-serif"
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#E3A41B';
              e.currentTarget.style.borderColor = '#E3A41B';
              e.currentTarget.style.color = '#222840';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#222840';
              e.currentTarget.style.borderColor = '#222840';
              e.currentTarget.style.color = '#FFFFFF';
            }}
          >
            Close Case Study
          </button>
        </div>

      </div>
    </div>
  );
};
