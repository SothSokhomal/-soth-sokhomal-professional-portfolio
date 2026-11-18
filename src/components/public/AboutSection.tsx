import React from 'react';
import { 
  Code2, 
  Layout, 
  Palette, 
  BrainCircuit, 
  Search, 
  Users2, 
  ArrowRight, 
  GraduationCap
} from 'lucide-react';

export const AboutSection: React.FC = () => {
  const focusAreas = [
    {
      icon: <Code2 className="w-5 h-5" style={{ color: '#E3A41B' }} />,
      title: 'Software Engineering',
      description: 'Building reliable and maintainable software with clean code, SOLID principles, modular architecture, and Agile practices.',
      tag: 'Architecture'
    },
    {
      icon: <Layout className="w-5 h-5" style={{ color: '#E3A41B' }} />,
      title: 'Web Development',
      description: 'Developing full-stack applications with React, Next.js, TypeScript, Node.js, and RESTful APIs.',
      tag: 'Full-Stack'
    },
    {
      icon: <Palette className="w-5 h-5" style={{ color: '#E3A41B' }} />,
      title: 'UX/UI Design',
      description: 'Creating intuitive interfaces in Figma with strong visual hierarchy, consistency, and accessibility.',
      tag: 'User Experience'
    },
    {
      icon: <BrainCircuit className="w-5 h-5" style={{ color: '#E3A41B' }} />,
      title: 'AI & Machine Learning',
      description: 'Applying NLP, computer vision, Dialogflow, OpenCV, and Python to practical software projects.',
      tag: 'Intelligent Systems'
    },
    {
      icon: <Search className="w-5 h-5" style={{ color: '#E3A41B' }} />,
      title: 'Research & Innovation',
      description: 'Exploring emerging technologies and developing solutions for real-world challenges, including sustainable and flood-management technology.',
      tag: 'Applied Research'
    },
    {
      icon: <Users2 className="w-5 h-5" style={{ color: '#E3A41B' }} />,
      title: 'Leadership & Community',
      description: 'Contributing to STEM communities through mentorship, youth engagement, and regional initiatives.',
      tag: 'Community & Mentorship'
    },
  ];

  return (
    <section 
      id="about" 
      className="py-20 md:py-28 relative border-t"
      style={{ backgroundColor: '#E3D7C6', borderColor: '#B5A993' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header Badge */}
        <div className="flex items-center gap-2 mb-4">
          <div 
            className="inline-flex items-center gap-2 px-3.5 py-1.5 border"
            style={{
              backgroundColor: '#F1EBDF',
              borderColor: '#B5A993',
              color: '#222840',
              borderRadius: '2px',
              fontFamily: "'Atkinson Hyperlegible', sans-serif"
            }}
          >
            <GraduationCap className="w-4 h-4" style={{ color: '#E3A41B' }} />
            <span className="text-xs font-bold">Profile &amp; Core Disciplines</span>
          </div>
        </div>

        {/* Split Layout Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          
          {/* Left Column: Personal Story & Value Proposition */}
          <div className="lg:col-span-5 space-y-6">
            <h2 
              className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight"
              style={{ color: '#222840', fontFamily: "'Besley', Georgia, serif" }}
            >
              Software Engineering Student | Researcher | AI &amp; Full-Stack Developer
            </h2>

            <div 
              className="space-y-4 text-base sm:text-lg leading-relaxed font-normal"
              style={{ 
                color: '#222840', 
                fontFamily: "'Atkinson Hyperlegible', sans-serif",
                lineHeight: 1.65 
              }}
            >
              <p>
                I'm <span className="font-bold" style={{ color: '#222840' }}>Soth Vannak RothChansokhomal (Rose)</span>, a Software Engineering student at <span className="font-bold" style={{ color: '#222840' }}>CamTech University</span> in Phnom Penh, Cambodia.
              </p>
              <p>
                I'm passionate about building reliable, user-focused software across backend development, web applications, UI/UX, and artificial intelligence. I enjoy breaking down complex problems and turning them into practical, intuitive solutions.
              </p>
              <p>
                I'm always looking to learn, build, and improve through real-world projects, new technologies, and meaningful challenges.
              </p>
            </div>

            {/* Key Quick Highlights */}
            <div className="grid grid-cols-2 gap-3.5 pt-2">
              <div 
                className="p-4 border"
                style={{
                  backgroundColor: '#F1EBDF',
                  borderColor: '#B5A993',
                  borderRadius: '2px',
                  borderWidth: '2px'
                }}
              >
                <div 
                  className="text-2xl font-extrabold tracking-tight"
                  style={{ color: '#222840', fontFamily: "'Besley', Georgia, serif" }}
                >
                  CamTech
                </div>
                <div 
                  className="text-xs font-semibold mt-1"
                  style={{ color: '#3A4160', fontFamily: "'Atkinson Hyperlegible', sans-serif" }}
                >
                  Software Engineering (75% Scholarship)
                </div>
              </div>

              <div 
                className="p-4 border"
                style={{
                  backgroundColor: '#F1EBDF',
                  borderColor: '#B5A993',
                  borderRadius: '2px',
                  borderWidth: '2px'
                }}
              >
                <div 
                  className="text-2xl font-extrabold tracking-tight"
                  style={{ color: '#E3A41B', fontFamily: "'Besley', Georgia, serif" }}
                >
                  Scrum Master
                </div>
                <div 
                  className="text-xs font-semibold mt-1"
                  style={{ color: '#3A4160', fontFamily: "'Atkinson Hyperlegible', sans-serif" }}
                >
                  Certified Agile Coach (London, UK)
                </div>
              </div>
            </div>

            {/* Action CTA */}
            <div className="pt-2">
              <a
                href="#experience"
                id="about-more-journey-btn"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-base font-bold transition-colors border cursor-pointer"
                style={{
                  backgroundColor: '#FFFFFF',
                  borderColor: '#222840',
                  color: '#222840',
                  borderRadius: '2px',
                  borderWidth: '2px',
                  fontFamily: "'Atkinson Hyperlegible', sans-serif"
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#222840';
                  e.currentTarget.style.color = '#FFFFFF';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = '#FFFFFF';
                  e.currentTarget.style.color = '#222840';
                }}
              >
                <span>Explore My Education &amp; Experience</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Column: 6 Compact Specialty Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {focusAreas.map((area, index) => (
              <div
                key={index}
                className="p-5 border flex flex-col justify-between transition-colors"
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
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3.5">
                    <div 
                      className="p-2.5 border"
                      style={{
                        backgroundColor: '#222840',
                        borderColor: '#222840',
                        borderRadius: '2px'
                      }}
                    >
                      {area.icon}
                    </div>
                    <span 
                      className="text-xs font-bold px-2.5 py-1 border"
                      style={{
                        backgroundColor: '#E3D7C6',
                        borderColor: '#B5A993',
                        color: '#222840',
                        borderRadius: '2px',
                        fontFamily: "'Atkinson Hyperlegible', sans-serif"
                      }}
                    >
                      {area.tag}
                    </span>
                  </div>

                  <h3 
                    className="text-lg font-bold tracking-tight mb-2"
                    style={{ color: '#222840', fontFamily: "'Besley', Georgia, serif" }}
                  >
                    {area.title}
                  </h3>

                  <p 
                    className="text-sm leading-relaxed"
                    style={{ 
                      color: '#222840', 
                      fontFamily: "'Atkinson Hyperlegible', sans-serif",
                      lineHeight: 1.6 
                    }}
                  >
                    {area.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};
