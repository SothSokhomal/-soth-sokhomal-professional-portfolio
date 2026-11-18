import React from 'react';
import { 
  Lightbulb, 
  Search, 
  Layers, 
  Palette, 
  Code2, 
  Rocket, 
  Workflow
} from 'lucide-react';

export const ProcessSection: React.FC = () => {
  const steps = [
    {
      step: '01',
      title: 'Problem Discovery',
      phase: 'Empathize & Frame',
      icon: <Lightbulb className="w-5 h-5" style={{ color: '#E3A41B' }} />,
      description: 'Identifying real-world friction points, user frustrations, and technical constraints before writing a single line of code.',
      deliverables: ['User Interview', 'Problem Definition', 'Scope Mapping']
    },
    {
      step: '02',
      title: 'Research & Insights',
      phase: 'Explore & Analyze',
      icon: <Search className="w-5 h-5" style={{ color: '#E3A41B' }} />,
      description: 'Analyzing existing solutions, surveying target audiences, and formulating data-backed architectural hypotheses.',
      deliverables: ['Competitive Auditing', 'User Personas', 'Feature Matrix']
    },
    {
      step: '03',
      title: 'UX Architecture',
      phase: 'Structure & Flow',
      icon: <Layers className="w-5 h-5" style={{ color: '#E3A41B' }} />,
      description: 'Mapping out user journeys, information architecture, and establishing scalable database schemas and API contracts.',
      deliverables: ['Wireframing', 'User Flowcharts', 'API Contract Specs']
    },
    {
      step: '04',
      title: 'UI Design & Prototyping',
      phase: 'Design & Iterate',
      icon: <Palette className="w-5 h-5" style={{ color: '#E3A41B' }} />,
      description: 'Crafting pixel-perfect design systems in Figma with tokens, typography hierarchy, high contrast, and interactive prototypes.',
      deliverables: ['Design System Tokens', 'Figma High-Fi Mockups', 'Interactive Prototypes']
    },
    {
      step: '05',
      title: 'Agile Engineering',
      phase: 'Develop & Test',
      icon: <Code2 className="w-5 h-5" style={{ color: '#E3A41B' }} />,
      description: 'Translating designs into clean TypeScript/React code with full modularity, state management, and edge-case testing.',
      deliverables: ['React & Next.js Core', 'Node/API Integration', 'Unit & Validation Tests']
    },
    {
      step: '06',
      title: 'Ship & Iterate',
      phase: 'Deploy & Optimize',
      icon: <Rocket className="w-5 h-5" style={{ color: '#E3A41B' }} />,
      description: 'Deploying to cloud platforms, evaluating Core Web Vitals, and continuously gathering user feedback for continuous improvement.',
      deliverables: ['Production CI/CD', 'Performance Tuning', 'Post-Launch Analytics']
    },
  ];

  return (
    <section 
      id="process" 
      className="py-20 md:py-28 relative border-t"
      style={{ backgroundColor: '#E3D7C6', borderColor: '#B5A993' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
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
            <Workflow className="w-4 h-4" style={{ color: '#E3A41B' }} />
            <span className="text-xs font-bold">Product &amp; Engineering Process</span>
          </div>
          <h2 
            className="text-3xl sm:text-4xl font-extrabold tracking-tight"
            style={{ color: '#222840', fontFamily: "'Besley', Georgia, serif" }}
          >
            How I Build Digital Products
          </h2>
        </div>

        {/* Process Flow Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          {steps.map((item, index) => (
            <div
              key={index}
              className="p-6 border flex flex-col justify-between transition-colors"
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
                {/* Icon, Step Number & Phase Pill */}
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-2.5">
                    <div 
                      className="p-2.5 border"
                      style={{
                        backgroundColor: '#222840',
                        borderColor: '#222840',
                        borderRadius: '2px'
                      }}
                    >
                      {item.icon}
                    </div>
                    <span 
                      className="text-xs font-bold px-2.5 py-1.5 border"
                      style={{
                        backgroundColor: '#222840',
                        borderColor: '#222840',
                        color: '#E3A41B',
                        borderRadius: '2px',
                        fontFamily: "'Besley', Georgia, serif"
                      }}
                    >
                      {item.step}
                    </span>
                  </div>
                  <span 
                    className="text-xs font-bold px-3 py-1 border"
                    style={{
                      backgroundColor: '#E3D7C6',
                      borderColor: '#B5A993',
                      color: '#222840',
                      borderRadius: '2px',
                      fontFamily: "'Atkinson Hyperlegible', sans-serif"
                    }}
                  >
                    {item.phase}
                  </span>
                </div>

                {/* Title */}
                <h3 
                  className="text-xl font-bold tracking-tight mb-2"
                  style={{ color: '#222840', fontFamily: "'Besley', Georgia, serif" }}
                >
                  {item.title}
                </h3>

                {/* Description */}
                <p 
                  className="text-base leading-relaxed mb-5"
                  style={{ 
                    color: '#222840', 
                    fontFamily: "'Atkinson Hyperlegible', sans-serif",
                    lineHeight: 1.6 
                  }}
                >
                  {item.description}
                </p>
              </div>

              {/* Deliverable Tags */}
              <div 
                className="pt-3.5 border-t space-y-2"
                style={{ borderColor: '#B5A993' }}
              >
                <div 
                  className="text-xs font-bold"
                  style={{ color: '#222840', fontFamily: "'Atkinson Hyperlegible', sans-serif" }}
                >
                  Key Deliverables
                </div>
                <div className="flex flex-wrap gap-2">
                  {item.deliverables.map((del, dIdx) => (
                    <span
                      key={dIdx}
                      className="text-xs font-semibold px-2.5 py-1 border"
                      style={{
                        backgroundColor: '#E3D7C6',
                        borderColor: '#B5A993',
                        color: '#222840',
                        borderRadius: '2px',
                        fontFamily: "'Atkinson Hyperlegible', sans-serif"
                      }}
                    >
                      {del}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
