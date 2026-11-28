import React from 'react';
import { GraduationCap, BookOpen, Award } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { Card } from '../components/Card';
import { Badge } from '../components/Badge';
import { developerProfile } from '../data/profile';

export const EducationSection: React.FC = () => {
  const { education } = developerProfile;

  const relevantCoursework = [
    'Data Structures & Algorithms',
    'Object-Oriented Programming',
    'Computer Networks',
    'Operating Systems',
    'Database Management Systems',
    'Digital Electronics & Systems',
  ];

  return (
    <section id="education" aria-labelledby="education-title" className="py-16 sm:py-24 border-b border-[#262930]">
      <SectionHeader
        kicker="EDUCATION"
        title="Academic Background & Foundation"
        description="Engineering coursework combining computer science principles with communications systems and hardware fundamentals."
      />

      <Card padding="lg">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
          <div className="space-y-4 max-w-2xl">
            {/* Degree & Major */}
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#93B4FF]/10 border border-[#93B4FF]/25 flex items-center justify-center text-[#93B4FF] shrink-0 mt-0.5">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#F5F5F5]">{education.degree}</h3>
                <div className="text-sm font-semibold text-[#93B4FF] mt-0.5">{education.field}</div>
              </div>
            </div>

            {/* Institution & University */}
            <div className="text-sm text-[#A1A1AA] space-y-1 pl-13">
              <div className="font-medium text-[#F5F5F5]">{education.institution}</div>
              <div className="text-xs text-[#71717A]">{education.university}</div>
              {education.notes && (
                <p className="text-xs text-[#A1A1AA] pt-2 leading-relaxed">
                  {education.notes}
                </p>
              )}
            </div>

            {/* Relevant Coursework */}
            <div className="pt-4 border-t border-[#262930]">
              <div className="flex items-center gap-2 mb-2.5 text-xs font-mono text-[#F5F5F5] font-semibold">
                <BookOpen className="w-3.5 h-3.5 text-[#93B4FF]" />
                <span>Relevant Coursework:</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {relevantCoursework.map((course) => (
                  <Badge key={course} variant="neutral" size="sm">
                    {course}
                  </Badge>
                ))}
              </div>
            </div>
          </div>

          {/* Academic Metric Box */}
          <div className="lg:w-64 p-5 rounded-xl bg-[#101114] border border-[#262930] flex flex-col items-center justify-center text-center shrink-0 self-stretch lg:self-auto">
            <Award className="w-6 h-6 text-[#93B4FF] mb-2" />
            <span className="font-mono text-xs uppercase tracking-wider text-[#71717A] mb-1">
              Reported Cumulative GPA
            </span>
            <span className="text-3xl sm:text-4xl font-bold text-[#F5F5F5] tracking-tight">
              {education.cgpa}
            </span>
            <span className="font-mono text-[11px] text-[#A1A1AA] mt-1">
              Scale: 10.0
            </span>
          </div>
        </div>
      </Card>
    </section>
  );
};
