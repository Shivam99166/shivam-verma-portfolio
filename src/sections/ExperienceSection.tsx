import React from 'react';
import { Briefcase, CheckCircle2, ShieldCheck } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { Card } from '../components/Card';
import { Badge } from '../components/Badge';
import { experienceData } from '../data/experience';

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" aria-labelledby="experience-title" className="py-16 sm:py-24 border-b border-[#262930]">
      <SectionHeader
        kicker="WORK EXPERIENCE"
        title="Internship & Industry Experience"
        description="Engineering software for real-world use cases. Individual technical responsibilities are explicitly identified."
      />

      <div className="space-y-6">
        {experienceData.map((item) => (
          <Card key={item.id} padding="lg">
            {/* Header: Role, Company, and Period */}
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-4 pb-4 border-b border-[#262930]">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Briefcase className="w-4 h-4 text-[#93B4FF]" />
                  <h3 className="text-lg sm:text-xl font-bold text-[#F5F5F5]">{item.role}</h3>
                </div>
                <div className="text-sm font-semibold text-[#93B4FF]">{item.company}</div>
              </div>
              <div className="font-mono text-xs text-[#71717A]">{item.period}</div>
            </div>

            {/* Summary */}
            <p className="text-sm text-[#A1A1AA] leading-relaxed mb-6">{item.summary}</p>

            {/* Specific Technical Contributions */}
            <div className="mb-6">
              <h4 className="text-xs font-mono uppercase tracking-wider text-[#F5F5F5] font-semibold mb-3">
                Key Technical Contributions:
              </h4>
              <ul className="space-y-2.5" role="list">
                {item.responsibilities.map((resp, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-[#93B4FF] shrink-0 mt-0.5" />
                    <span>{resp}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Explicit Personal vs Team Contribution Disclaimer */}
            <div className="p-3.5 rounded-lg bg-[#101114] border border-[#262930] mb-6 flex items-start gap-2.5 text-xs text-[#A1A1AA]">
              <ShieldCheck className="w-4 h-4 text-[#93B4FF] shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-[#F5F5F5]">Attribution Note: </span>
                {item.attributionNote}
              </div>
            </div>

            {/* Technologies Applied */}
            <div className="flex flex-wrap gap-1.5 pt-4 border-t border-[#262930]">
              <span className="text-xs font-mono text-[#71717A] self-center mr-1">Stack:</span>
              {item.technologies.map((tech) => (
                <Badge key={tech} variant="neutral" size="sm">
                  {tech}
                </Badge>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
};
