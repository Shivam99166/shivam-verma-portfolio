import React from 'react';
import { Code, Layout, Server, Database, Cpu, Wrench, Terminal, Shield } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { Card } from '../components/Card';
import { skillCategories } from '../data/skills';

// Helper to safely render category icon
const getCategoryIcon = (iconName: string) => {
  switch (iconName) {
    case 'Code':
      return <Code className="w-4 h-4 text-[#93B4FF]" />;
    case 'Layout':
      return <Layout className="w-4 h-4 text-[#93B4FF]" />;
    case 'Server':
      return <Server className="w-4 h-4 text-[#93B4FF]" />;
    case 'Database':
      return <Database className="w-4 h-4 text-[#93B4FF]" />;
    case 'Cpu':
      return <Cpu className="w-4 h-4 text-[#93B4FF]" />;
    case 'Wrench':
      return <Wrench className="w-4 h-4 text-[#93B4FF]" />;
    case 'Terminal':
      return <Terminal className="w-4 h-4 text-[#93B4FF]" />;
    case 'Shield':
      return <Shield className="w-4 h-4 text-[#93B4FF]" />;
    default:
      return <Code className="w-4 h-4 text-[#93B4FF]" />;
  }
};

export const SkillsSection: React.FC = () => {
  return (
    <section id="skills" aria-labelledby="skills-title" className="py-16 sm:py-24 border-b border-[#262930]">
      <SectionHeader
        kicker="TECHNICAL SKILLS"
        title="Skills Supported by Practical Experience"
        description="Organized by technical domain. Technologies listed reflect actual use across full-stack applications, enterprise backends, machine learning challenges, and algorithmic problem solving."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {skillCategories.map((category) => (
          <Card key={category.id} padding="md" className="flex flex-col justify-between">
            <div>
              {/* Category Header */}
              <div className="flex items-center gap-2.5 mb-4 pb-3 border-b border-[#262930]">
                <div className="w-7 h-7 rounded-md bg-[#93B4FF]/10 border border-[#93B4FF]/25 flex items-center justify-center shrink-0">
                  {getCategoryIcon(category.iconName)}
                </div>
                <h3 className="text-sm font-semibold text-[#F5F5F5] tracking-tight">
                  {category.title}
                </h3>
              </div>

              {/* Skills List */}
              <ul className="space-y-2.5" role="list">
                {category.skills.map((skill) => (
                  <li key={skill.name} className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 text-xs">
                    <span className="font-medium text-[#F5F5F5]">{skill.name}</span>
                    {skill.context && (
                      <span className="font-mono text-[11px] text-[#71717A] text-right truncate">
                        {skill.context}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
};
