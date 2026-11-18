import React, { useState, useMemo } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { 
  ExternalLink, 
  AlertCircle, 
  FolderGit2, 
  Search, 
  ArrowRight,
  Lightbulb
} from 'lucide-react';
import { GithubIcon } from '../common/BrandIcons';
import { ProjectData } from '../../types';

export const ProjectsBento: React.FC = () => {
  const { projects, setSelectedProject } = usePortfolio();
  const [selectedFilter, setSelectedFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filterCategories = ['All', 'AI & Full-Stack', 'Frontend Design', 'Web App (CRUD)', 'UI Cloning', 'Computer Vision', 'Game Dev'];

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesCategory =
        selectedFilter === 'All' ||
        project.category.toLowerCase().includes(selectedFilter.toLowerCase()) ||
        (selectedFilter === 'Development' && !project.category.includes('Design')) ||
        (selectedFilter === 'AI/ML' && (project.category.includes('AI') || project.category.includes('Vision')));

      const matchesSearch =
        project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (project.technologies && project.technologies.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase())));

      return matchesCategory && matchesSearch;
    });
  }, [projects, selectedFilter, searchQuery]);

  return (
    <section 
      id="projects" 
      className="py-20 md:py-28 relative border-t"
      style={{ backgroundColor: '#E3D7C6', borderColor: '#B5A993' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div 
              className="inline-flex items-center gap-2 px-3.5 py-1.5 border mb-3"
              style={{
                backgroundColor: '#F1EBDF',
                borderColor: '#B5A993',
                color: '#222840',
                borderRadius: '2px',
                fontFamily: "'Atkinson Hyperlegible', sans-serif"
              }}
            >
              <FolderGit2 className="w-4 h-4" style={{ color: '#E3A41B' }} />
              <span className="text-xs font-bold">Case Studies, Projects &amp; Startups</span>
            </div>
            <h2 
              className="text-3xl sm:text-4xl font-extrabold tracking-tight"
              style={{ color: '#222840', fontFamily: "'Besley', Georgia, serif" }}
            >
              Featured Projects
            </h2>
          </div>

          {/* Quick Search */}
          <div className="relative w-full md:w-80">
            <Search 
              className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" 
              style={{ color: '#222840' }}
            />
            <input
              type="text"
              placeholder="Search stack or title..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 text-sm border focus:outline-none transition-colors"
              style={{
                backgroundColor: '#FFFFFF',
                borderColor: '#B5A993',
                color: '#222840',
                borderRadius: '2px',
                borderWidth: '2px',
                fontFamily: "'Atkinson Hyperlegible', sans-serif"
              }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = '#222840';
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = '#B5A993';
              }}
            />
          </div>
        </div>

        {/* Filter Tabs Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 no-scrollbar">
          {filterCategories.map((cat) => {
            const isActive = selectedFilter === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedFilter(cat)}
                className="px-4 py-2.5 text-xs sm:text-sm font-bold border shrink-0 cursor-pointer transition-colors"
                style={{
                  backgroundColor: isActive ? '#222840' : '#F1EBDF',
                  borderColor: isActive ? '#222840' : '#B5A993',
                  color: isActive ? '#FFFFFF' : '#222840',
                  borderRadius: '2px',
                  borderWidth: '2px',
                  fontFamily: "'Atkinson Hyperlegible', sans-serif"
                }}
                onMouseEnter={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.backgroundColor = '#FFFFFF';
                    e.currentTarget.style.borderColor = '#222840';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.backgroundColor = '#F1EBDF';
                    e.currentTarget.style.borderColor = '#B5A993';
                  }
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Featured Projects Showcase */}
        {filteredProjects.length === 0 ? (
          <div 
            className="text-center py-16 p-8 border"
            style={{
              backgroundColor: '#F1EBDF',
              borderColor: '#B5A993',
              borderRadius: '2px',
              borderWidth: '2px'
            }}
          >
            <Search className="w-8 h-8 mx-auto mb-3" style={{ color: '#222840' }} />
            <h3 
              className="text-lg font-bold"
              style={{ color: '#222840', fontFamily: "'Besley', Georgia, serif" }}
            >
              No projects found
            </h3>
            <p 
              className="text-sm mt-1"
              style={{ color: '#3A4160', fontFamily: "'Atkinson Hyperlegible', sans-serif" }}
            >
              Try adjusting your search query or switching category filters.
            </p>
          </div>
        ) : (
          <div key={`${selectedFilter}-${searchQuery}`} className="space-y-12 animate-ux-fade">
            {filteredProjects.map((project: ProjectData, index: number) => {
              const isEven = index % 2 === 0;
              return (
                <div
                  key={project.id}
                  id={`project-card-${project.id}`}
                  className="p-6 sm:p-8 md:p-10 border transition-colors"
                  style={{
                    backgroundColor: '#F1EBDF',
                    borderColor: '#B5A993',
                    borderRadius: '2px',
                    borderWidth: '2px'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = '#222840';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = '#B5A993';
                  }}
                >
                  <div className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center ${isEven ? '' : 'lg:flex-row-reverse'}`}>
                    
                    {/* Visual Media Column */}
                    <div className={`lg:col-span-6 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                      <div 
                        className="relative overflow-hidden border"
                        style={{
                          borderColor: '#B5A993',
                          borderRadius: '2px',
                          borderWidth: '2px',
                          backgroundColor: '#222840'
                        }}
                      >
                        {/* Aspect Ratio Box */}
                        <div className="aspect-[16/10] w-full overflow-hidden">
                          <img
                            src={project.image || 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80'}
                            alt={project.title}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        {/* Top Category Tag */}
                        <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                          <span 
                            className="px-3 py-1 text-xs font-bold border"
                            style={{
                              backgroundColor: '#222840',
                              borderColor: '#B5A993',
                              color: '#FFFFFF',
                              borderRadius: '2px',
                              fontFamily: "'Atkinson Hyperlegible', sans-serif"
                            }}
                          >
                            {project.category}
                          </span>
                          {project.featured && (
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
                              Featured
                            </span>
                          )}
                        </div>

                        {/* Bottom Overlay Info on Photo */}
                        <div 
                          className="absolute bottom-0 left-0 right-0 p-3 border-t flex items-center justify-between"
                          style={{
                            backgroundColor: 'rgba(34, 40, 64, 0.95)',
                            borderColor: '#B5A993',
                            color: '#FFFFFF'
                          }}
                        >
                          <span 
                            className="text-xs font-semibold"
                            style={{ color: '#D6CCBA', fontFamily: "'Atkinson Hyperlegible', sans-serif" }}
                          >
                            {project.technologies.slice(0, 3).join(' • ')}
                          </span>
                          <button
                            onClick={() => setSelectedProject(project)}
                            className="px-3 py-1.5 text-xs font-bold border cursor-pointer transition-colors"
                            style={{
                              backgroundColor: '#E3A41B',
                              borderColor: '#E3A41B',
                              color: '#222840',
                              borderRadius: '2px',
                              fontFamily: "'Atkinson Hyperlegible', sans-serif"
                            }}
                          >
                            Case Study Preview
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Information Details Column */}
                    <div className={`lg:col-span-6 space-y-4 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                      <div>
                        <div 
                          className="text-xs font-bold uppercase tracking-wider mb-1"
                          style={{ color: '#E3A41B', fontFamily: "'Besley', Georgia, serif" }}
                        >
                          Project #{index + 1}
                        </div>
                        <h3 
                          className="text-2xl sm:text-3xl font-extrabold tracking-tight"
                          style={{ color: '#222840', fontFamily: "'Besley', Georgia, serif" }}
                        >
                          {project.title}
                        </h3>
                      </div>

                      {/* Problem & Solution Mini Split */}
                      <div className="space-y-3 pt-1">
                        {project.problem && (
                          <div 
                            className="p-4 border"
                            style={{
                              backgroundColor: '#E3D7C6',
                              borderColor: '#B5A993',
                              borderRadius: '2px',
                              borderWidth: '1.5px'
                            }}
                          >
                            <div 
                              className="flex items-center gap-1.5 text-xs font-bold mb-1"
                              style={{ color: '#222840', fontFamily: "'Atkinson Hyperlegible', sans-serif" }}
                            >
                              <AlertCircle className="w-4 h-4 shrink-0" style={{ color: '#E3A41B' }} />
                              <span>The Problem</span>
                            </div>
                            <p 
                              className="text-sm leading-relaxed"
                              style={{ color: '#222840', fontFamily: "'Atkinson Hyperlegible', sans-serif" }}
                            >
                              {project.problem}
                            </p>
                          </div>
                        )}

                        {project.description && (
                          <div 
                            className="p-4 border"
                            style={{
                              backgroundColor: '#E3D7C6',
                              borderColor: '#B5A993',
                              borderRadius: '2px',
                              borderWidth: '1.5px'
                            }}
                          >
                            <div 
                              className="flex items-center gap-1.5 text-xs font-bold mb-1"
                              style={{ color: '#222840', fontFamily: "'Atkinson Hyperlegible', sans-serif" }}
                            >
                              <Lightbulb className="w-4 h-4 shrink-0" style={{ color: '#E3A41B' }} />
                              <span>The Solution &amp; Architecture</span>
                            </div>
                            <p 
                              className="text-sm leading-relaxed"
                              style={{ color: '#222840', fontFamily: "'Atkinson Hyperlegible', sans-serif" }}
                            >
                              {project.description}
                            </p>
                          </div>
                        )}
                      </div>

                      {/* Tech Stack Badges */}
                      <div className="pt-1">
                        <div 
                          className="text-xs font-bold mb-2"
                          style={{ color: '#222840', fontFamily: "'Atkinson Hyperlegible', sans-serif" }}
                        >
                          Technologies Used
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-1 text-xs font-bold border"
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

                      {/* Action CTAs */}
                      <div className="flex flex-wrap items-center gap-3 pt-3">
                        <button
                          onClick={() => setSelectedProject(project)}
                          id={`btn-case-study-${project.id}`}
                          className="flex items-center gap-2 px-5 py-3 text-sm font-bold border transition-colors cursor-pointer"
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
                          <span>View Full Case Study</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>

                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 px-4 py-3 text-sm font-bold border transition-colors cursor-pointer"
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
                            <ExternalLink className="w-4 h-4" style={{ color: '#E3A41B' }} />
                            <span>Live Demo</span>
                          </a>
                        )}

                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 px-4 py-3 text-sm font-bold border transition-colors cursor-pointer"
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
                            <span>GitHub</span>
                          </a>
                        )}
                      </div>

                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>
    </section>
  );
};
