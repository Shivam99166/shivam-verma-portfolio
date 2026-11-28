import React from 'react';
import { Award, Trophy, Code2, Users, FileCheck, CheckCircle2 } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { Card } from '../components/Card';
import { Badge } from '../components/Badge';
import { developerProfile } from '../data/profile';

const getAchievementIcon = (id: string) => {
  switch (id) {
    case 'flipkart-grid':
      return <Trophy className="w-5 h-5 text-[#93B4FF]" />;
    case 'codechef':
    case 'leetcode-300':
      return <Code2 className="w-5 h-5 text-[#93B4FF]" />;
    case 'amazon-ml-2026':
    case 'aws-env-hacks':
      return <Award className="w-5 h-5 text-[#93B4FF]" />;
    case 'adobe-hackathon':
    case 'sih-2025':
      return <FileCheck className="w-5 h-5 text-[#93B4FF]" />;
    case 'ecsoc':
      return <Users className="w-5 h-5 text-[#93B4FF]" />;
    default:
      return <Award className="w-5 h-5 text-[#93B4FF]" />;
  }
};

const getCategoryBadgeVariant = (category?: string) => {
  switch (category) {
    case 'Qualification':
    case 'Milestone':
      return 'accent';
    case 'Shortlisted':
      return 'status-completed';
    default:
      return 'neutral';
  }
};

export const AchievementsSection: React.FC = () => {
  return (
    <section id="achievements" aria-labelledby="achievements-title" className="py-16 sm:py-24 border-b border-[#262930]">
      <SectionHeader
        kicker="ACHIEVEMENTS & MILESTONES"
        title="Competitions, Hackathons & Technical Milestones"
        description="Factual overview of competitive programming milestones, hackathons, and engineering competitions. Contributions, shortlistings, and qualifications are clearly distinguished."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {developerProfile.achievements.map((item) => (
          <Card key={item.id} padding="md" className="flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-2 mb-3">
                <div className="w-10 h-10 rounded-lg bg-[#93B4FF]/10 border border-[#93B4FF]/25 flex items-center justify-center shrink-0">
                  {getAchievementIcon(item.id)}
                </div>
                <div className="flex flex-col items-end gap-1">
                  <Badge variant={getCategoryBadgeVariant(item.category)} size="sm">
                    {item.category || item.event}
                  </Badge>
                  <span className="text-[10px] font-mono text-[#71717A]">{item.event}</span>
                </div>
              </div>

              <h3 className="text-base font-bold text-[#F5F5F5] mb-1.5">
                {item.title}
              </h3>
              <p className="text-xs text-[#A1A1AA] leading-relaxed">
                {item.highlight}
              </p>
            </div>

            <div className="pt-3 mt-4 border-t border-[#262930] flex items-center justify-between text-[11px] font-mono text-[#71717A]">
              <span>Record</span>
              <span className="text-emerald-400 inline-flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" /> Verified
              </span>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
};
