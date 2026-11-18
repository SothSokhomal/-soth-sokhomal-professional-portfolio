import React from 'react';
import { 
  Code2, 
  Layout, 
  Server, 
  Database, 
  Cpu,
  Globe,
  Users,
  Terminal,
  Layers
} from 'lucide-react';
import { TechIcon } from '../common/TechIcons';
import { usePortfolio } from '../../context/PortfolioContext';

export const TechStackSection: React.FC = () => {
  const { techCategories } = usePortfolio();

  const getCategoryIcon = (iconName?: string) => {
    const iconStyle = { color: '#E3A41B' };
    switch (iconName?.toLowerCase()) {
      case 'globe':
      case 'web':
        return <Globe className="w-5 h-5" style={iconStyle} />;
      case 'layout':
      case 'frontend':
        return <Layout className="w-5 h-5" style={iconStyle} />;
      case 'server':
      case 'backend':
        return <Server className="w-5 h-5" style={iconStyle} />;
      case 'database':
        return <Database className="w-5 h-5" style={iconStyle} />;
      case 'cpu':
      case 'tools':
        return <Cpu className="w-5 h-5" style={iconStyle} />;
      case 'layers':
      case 'ai':
        return <Layers className="w-5 h-5" style={iconStyle} />;
      case 'users':
      case 'soft':
        return <Users className="w-5 h-5" style={iconStyle} />;
      default:
        return <Code2 className="w-5 h-5" style={iconStyle} />;
    }
  };

  const defaultSkillGroups = [
    {
      category: 'Web Development',
      iconName: 'Globe',
      items: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'TypeScript'],
    },
    {
      category: 'Frontend',
      iconName: 'Layout',
      items: ['React.js', 'Next.js 14', 'Tailwind CSS', 'Bootstrap', 'Framer Motion'],
    },
    {
      category: 'Backend & API',
      iconName: 'Server',
      items: ['Node.js', 'Express.js', 'RESTful APIs', 'Server Actions'],
    },
    {
      category: 'Database & ORM',
      iconName: 'Database',
      items: ['MongoDB', 'Prisma ORM', 'PostgreSQL', 'MySQL'],
    },
    {
      category: 'Algorithms & Languages',
      iconName: 'Code',
      items: ['Python', 'C++', 'Data Structures'],
    },
    {
      category: 'Developer Tools',
      iconName: 'Cpu',
      items: ['GitHub', 'Git', 'Figma', 'Postman', 'Vercel'],
    },
  ];

  const skillGroupsToRender = techCategories.length > 0 ? techCategories : defaultSkillGroups;

  return (
    <section 
      id="skills" 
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
            <Terminal className="w-4 h-4" style={{ color: '#E3A41B' }} />
            <span className="text-xs font-bold">Technical Skills &amp; Tools</span>
          </div>
          <h2 
            className="text-3xl sm:text-4xl font-extrabold tracking-tight"
            style={{ color: '#222840', fontFamily: "'Besley', Georgia, serif" }}
          >
            Technology Stack
          </h2>
        </div>

        {/* Dynamic Skill Category Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          {skillGroupsToRender.map((group, index) => (
            <div
              key={(group as any).id || index}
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
                {/* Category Header */}
                <div className="flex items-center gap-3.5 mb-5 pb-3 border-b" style={{ borderColor: '#B5A993' }}>
                  <div 
                    className="p-2.5 border"
                    style={{
                      backgroundColor: '#222840',
                      borderColor: '#222840',
                      borderRadius: '2px'
                    }}
                  >
                    {getCategoryIcon(group.iconName)}
                  </div>
                  <div>
                    <h3 
                      className="text-xl font-bold tracking-tight"
                      style={{ color: '#222840', fontFamily: "'Besley', Georgia, serif" }}
                    >
                      {group.category}
                    </h3>
                    <span 
                      className="text-xs font-semibold"
                      style={{ color: '#3A4160', fontFamily: "'Atkinson Hyperlegible', sans-serif" }}
                    >
                      {group.items.length} core tools
                    </span>
                  </div>
                </div>

                {/* Badges / Chips */}
                <div className="flex flex-wrap gap-2.5">
                  {group.items.map((skillName, sIdx) => (
                    <span
                      key={sIdx}
                      className="inline-flex items-center gap-2 px-3 py-2 text-sm font-bold border"
                      style={{
                        backgroundColor: '#FFFFFF',
                        borderColor: '#B5A993',
                        color: '#222840',
                        borderRadius: '2px',
                        fontFamily: "'Atkinson Hyperlegible', sans-serif"
                      }}
                    >
                      <TechIcon name={skillName} className="w-4 h-4 shrink-0" />
                      <span>{skillName}</span>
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
