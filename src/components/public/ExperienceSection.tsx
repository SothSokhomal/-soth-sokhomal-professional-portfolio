import React, { useState } from 'react';
import {
  educationData,
  leadershipData,
  scholarshipsData,
  certificatesData,
  languagesData,
} from '../../data/initialData';
import { usePortfolio } from '../../context/PortfolioContext';
import {
  Download,
  GraduationCap,
  Award,
  Users,
  Calendar,
  Sparkles,
  Languages,
  CheckCircle2,
  FileText,
  Check,
  Building2,
  ExternalLink,
} from 'lucide-react';
import { downloadFileDirectly } from '../../lib/downloadHelper';

type TabType = 'leadership' | 'education' | 'certificates' | 'scholarships' | 'languages';

export const ExperienceSection: React.FC = () => {
  const { experiences, achievements, languages, addToast } = usePortfolio();
  const [activeTab, setActiveTab] = useState<TabType>('leadership');
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownloadCV = async (e: React.MouseEvent) => {
    e.preventDefault();
    setIsDownloading(true);
    try {
      await downloadFileDirectly('/api/download-cv', 'Soth_Vannak_Rothchansokhomal_CV.pdf');
      addToast('success', 'CV Download Started', 'Saving CV directly to your computer.');
    } catch (err) {
      console.error('Download error:', err);
      window.open('/Soth_Vannak_Rothchansokhomal_CV.pdf', '_blank');
    } finally {
      setTimeout(() => setIsDownloading(false), 2000);
    }
  };

  // Dynamic filtering from context, combining experiences and achievements
  const leadershipExperiences = experiences.filter((e) => e.type === 'VOLUNTEER' || e.type === 'INNOVATION' || e.type === 'WORK');
  const leadershipAchievements = achievements.filter((a) => a.type === 'COMPETITION' || a.type === 'LEADERSHIP');
  
  const dynamicLeadership = [
    ...leadershipExperiences.map((e) => ({
      id: e.id,
      title: e.title,
      organization: e.organization,
      period: e.period,
      description: e.description,
      type: e.type,
      fileUrl: undefined as string | undefined,
    })),
    ...leadershipAchievements.map((a) => ({
      id: a.id,
      title: a.title,
      organization: a.issuer || 'Competition / Leadership',
      period: a.date || '2026',
      description: a.credentialId ? `Credential ID: ${a.credentialId}` : undefined,
      type: a.type,
      fileUrl: a.fileUrl || undefined,
    })),
  ];

  const displayLeadership = dynamicLeadership.length > 0
    ? dynamicLeadership
    : leadershipData.map(l => ({ id: l.title, title: l.title, organization: l.organization, period: l.period, description: l.description, type: 'VOLUNTEER' as const, fileUrl: undefined }));

  const dynamicEducation = experiences.filter((e) => e.type === 'EDUCATION');
  const displayEducation = dynamicEducation.length > 0
    ? dynamicEducation
    : educationData.map(e => ({ id: e.school, title: e.degree, organization: e.school, period: e.period, type: 'EDUCATION' as const }));

  const dynamicCertificates = achievements.filter((a) => a.type === 'CERTIFICATE' || a.type === 'COMPETITION' || a.type === 'LEADERSHIP' || !a.type);
  const displayCertificates = dynamicCertificates.length > 0
    ? dynamicCertificates
    : certificatesData.map(c => ({ id: c.name, title: c.name, issuer: c.provider, date: c.year, credentialId: c.credentialId, link: c.link, fileUrl: c.file, type: 'CERTIFICATE' as const }));

  const dynamicScholarships = achievements.filter((a) => a.type === 'ACADEMIC_HONOR');
  const displayScholarships = dynamicScholarships.length > 0
    ? dynamicScholarships
    : scholarshipsData.map(s => ({ id: s.name, title: s.name, issuer: s.provider, date: '2024', type: 'ACADEMIC_HONOR' as const }));

  const displayLanguages = languages.length > 0 ? languages : languagesData;

  const tabs: { id: TabType; label: string; icon: React.ReactNode; count: number }[] = [
    { id: 'leadership', label: 'Leadership & Competitions', icon: <Users className="w-4 h-4" />, count: displayLeadership.length },
    { id: 'education', label: 'Education', icon: <GraduationCap className="w-4 h-4" />, count: displayEducation.length },
    { id: 'certificates', label: 'Certifications', icon: <Award className="w-4 h-4" />, count: displayCertificates.length },
    { id: 'scholarships', label: 'Academic Honors', icon: <Sparkles className="w-4 h-4" />, count: displayScholarships.length },
    { id: 'languages', label: 'Languages', icon: <Languages className="w-4 h-4" />, count: displayLanguages.length },
  ];

  return (
    <section id="experience" className="py-20 md:py-28 relative bg-[#E3D7C6] border-t-2 border-[#B5A993]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#F1EBDF] text-[#222840] font-mono text-xs font-bold uppercase tracking-wider mb-3 border border-[#B5A993]">
              <Award className="w-4 h-4 text-[#222840]" />
              <span>Track Record & Experience</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#222840] tracking-tight leading-tight">
              Experience &amp; Achievements
            </h2>
            <p className="text-base font-medium text-[#222840] mt-2">
              Software engineering degree studies, international youth delegations, national innovation awards, and certified credentials.
            </p>
          </div>

          {/* Quick Resume Button */}
          <div className="flex items-center gap-3">
            <button
              onClick={handleDownloadCV}
              id="resume-download-cv-btn"
              disabled={isDownloading}
              className="flex items-center gap-2 px-5 py-3 text-sm font-bold text-white bg-[#222840] hover:bg-[#323A5C] border-2 border-[#222840] cursor-pointer transition-colors"
            >
              {isDownloading ? (
                <Check className="w-4 h-4 text-emerald-400" />
              ) : (
                <Download className="w-4 h-4 text-[#E3A41B]" />
              )}
              <span>{isDownloading ? 'Saving CV...' : 'Download Resume (PDF)'}</span>
            </button>
          </div>
        </div>

        {/* Tab Navigation (High Contrast Editorial Design) */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 no-scrollbar">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-bold border-2 shrink-0 cursor-pointer transition-colors ${
                  isActive
                    ? 'bg-[#222840] text-white border-[#222840]'
                    : 'bg-[#F1EBDF] hover:bg-white text-[#222840] border-[#B5A993]'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
                <span
                  className={`text-[11px] px-2 py-0.5 font-mono font-bold ${
                    isActive ? 'bg-[#E3A41B] text-[#222840]' : 'bg-[#E3D7C6] text-[#222840] border border-[#B5A993]'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Tab Content Panels (Structured Clean Cards Without Awkward Timeline Line) */}
        <div className="max-w-5xl">
          
          {/* 1. Leadership, Volunteering & Competitions */}
          {activeTab === 'leadership' && (
            <div key="leadership" className="space-y-4 animate-ux-fade">
              {displayLeadership.map((item, index) => (
                <div
                  key={item.id || index}
                  className="bg-[#F1EBDF] p-6 border-2 border-[#B5A993] hover:border-[#222840] transition-colors"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                    <h3 className="text-lg font-bold text-[#222840] tracking-tight">
                      {item.title}
                    </h3>
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#222840] bg-[#E3D7C6] border border-[#B5A993] px-3 py-1 self-start sm:self-auto">
                      <Calendar className="w-3.5 h-3.5 text-[#222840]" />
                      {item.period}
                    </span>
                  </div>

                  <div className="text-sm font-bold text-[#222840] mb-3 flex items-center gap-1.5">
                    <Building2 className="w-4 h-4 text-[#222840]" />
                    <span>{item.organization}</span>
                  </div>

                  {item.description && (
                    <p className="text-sm font-medium text-[#222840] leading-relaxed whitespace-pre-line">
                      {item.description}
                    </p>
                  )}

                  {item.fileUrl && (
                    <div className="mt-4 pt-3 border-t-2 border-[#B5A993] flex items-center">
                      <a
                        href={item.fileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-bold px-3 py-1.5 bg-[#222840] hover:bg-[#323A5C] border-2 border-[#222840] text-white flex items-center gap-1.5"
                      >
                        <FileText className="w-4 h-4 text-[#E3A41B]" />
                        <span>View Certificate Attachment</span>
                      </a>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* 2. Education */}
          {activeTab === 'education' && (
            <div key="education" className="space-y-4 animate-ux-fade">
              {displayEducation.map((item, index) => (
                <div
                  key={item.id || index}
                  className="bg-[#F1EBDF] p-6 border-2 border-[#B5A993] hover:border-[#222840] transition-colors"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                    <h3 className="text-lg font-bold text-[#222840] tracking-tight">
                      {item.organization || (item as any).school}
                    </h3>
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#222840] bg-[#E3D7C6] border border-[#B5A993] px-3 py-1 self-start sm:self-auto">
                      <Calendar className="w-3.5 h-3.5 text-[#222840]" />
                      {item.period}
                    </span>
                  </div>

                  <div className="text-sm font-bold text-[#222840]">
                    {item.title || (item as any).degree}
                  </div>

                  {item.description && (
                    <p className="text-sm font-medium text-[#222840] mt-2 leading-relaxed">
                      {item.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* 3. Certifications */}
          {activeTab === 'certificates' && (
            <div key="certificates" className="grid grid-cols-1 sm:grid-cols-2 gap-4 animate-ux-fade">
              {displayCertificates.map((item, index) => {
                const pdfUrl = item.fileUrl || (item as any).file;
                return (
                  <div
                    key={item.id || index}
                    className="bg-[#F1EBDF] p-6 border-2 border-[#B5A993] hover:border-[#222840] flex flex-col justify-between transition-colors"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-3">
                        <div className="p-2 bg-[#222840] text-[#E3A41B]">
                          <Award className="w-5 h-5" />
                        </div>
                        <span className="text-xs font-mono font-bold text-[#222840] bg-[#E3D7C6] px-2.5 py-1 border border-[#B5A993]">
                          {item.date || (item as any).year}
                        </span>
                      </div>

                      <h3 className="text-base font-bold text-[#222840] tracking-tight mb-1">
                        {item.title || (item as any).name}
                      </h3>
                      <p className="text-xs sm:text-sm font-semibold text-[#222840]">
                        {item.issuer || (item as any).provider}
                      </p>

                      {item.credentialId && (
                        <div className="mt-2 text-xs font-mono font-bold text-[#222840]">
                          Credential ID: <span>{item.credentialId}</span>
                        </div>
                      )}
                    </div>

                    <div className="mt-4 pt-3 border-t-2 border-[#B5A993] flex items-center justify-between">
                      {pdfUrl ? (
                        <a
                          href={pdfUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-bold px-3 py-1.5 bg-[#222840] hover:bg-[#323A5C] border-2 border-[#222840] text-white flex items-center gap-1.5"
                        >
                          <FileText className="w-4 h-4 text-[#E3A41B]" />
                          <span>View Certificate PDF</span>
                        </a>
                      ) : item.link ? (
                        <a
                          href={item.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-bold text-[#222840] hover:underline flex items-center gap-1.5"
                        >
                          <span>Credential Link</span>
                          <ExternalLink className="w-3.5 h-3.5 text-[#222840]" />
                        </a>
                      ) : (
                        <span className="text-xs font-mono font-bold text-[#222840]">Verified Course</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* 4. Scholarships & Honors */}
          {activeTab === 'scholarships' && (
            <div key="scholarships" className="grid grid-cols-1 sm:grid-cols-2 gap-4 animate-ux-fade">
              {displayScholarships.map((item, index) => (
                <div
                  key={item.id || index}
                  className="bg-[#F1EBDF] p-6 border-2 border-[#B5A993] hover:border-[#222840] flex flex-col justify-between transition-colors"
                >
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 bg-[#222840] flex items-center justify-center text-[#E3A41B] shrink-0">
                      <Award className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-[#222840] tracking-tight mb-1">
                        {item.title || (item as any).name}
                      </h3>
                      <p className="text-xs sm:text-sm font-semibold text-[#222840]">
                        {item.issuer || (item as any).provider}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t-2 border-[#B5A993] flex items-center gap-1.5 text-xs font-mono font-bold text-[#222840]">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Merit-Based Academic Scholarship</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* 5. Languages */}
          {activeTab === 'languages' && (
            <div key="languages" className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl animate-ux-fade">
              {displayLanguages.map((item, index) => (
                <div
                  key={item.id || index}
                  className="bg-[#F1EBDF] p-6 border-2 border-[#B5A993] hover:border-[#222840] flex items-center gap-4 transition-colors"
                >
                  <div className="w-12 h-12 bg-[#222840] flex items-center justify-center text-[#E3A41B] shrink-0">
                    <Languages className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#222840] tracking-tight">
                      {item.language}
                    </h3>
                    <p className="text-xs font-bold text-[#222840]">
                      {item.proficiency}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>

      </div>
    </section>
  );
};
