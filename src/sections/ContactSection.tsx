import React from 'react';
import { Mail, Github, Linkedin, ExternalLink, Code2, ArrowUpRight, FileDown } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { developerProfile } from '../data/profile';

export const ContactSection: React.FC = () => {
  const githubUrl = developerProfile.socials.find((s) => s.platform === 'github')?.url;
  const linkedinUrl = developerProfile.socials.find((s) => s.platform === 'linkedin')?.url;
  const leetcodeUrl = developerProfile.socials.find((s) => s.platform === 'leetcode')?.url;
  const resumeUrl = developerProfile.resumeUrl;

  return (
    <section id="contact" aria-labelledby="contact-title" className="py-16 sm:py-24">
      <SectionHeader
        kicker="CONTACT"
        title="Let's Connect"
        description="I am actively seeking Software Engineering (SDE) and Full-Stack Development internship & entry-level roles. Let's discuss open opportunities, technical architectures, or collaborative projects."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
        {/* LinkedIn Card */}
        {linkedinUrl && (
          <Card padding="md" className="flex flex-col justify-between hover:border-[#383D48]">
            <div>
              <div className="w-10 h-10 rounded-lg bg-[#93B4FF]/10 border border-[#93B4FF]/25 flex items-center justify-center text-[#93B4FF] mb-4">
                <Linkedin className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-[#F5F5F5] mb-1">LinkedIn</h3>
              <p className="text-xs text-[#A1A1AA] leading-relaxed mb-4">
                Connect professionally for internships, opportunities, and direct messaging.
              </p>
            </div>
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#93B4FF] hover:text-[#B6CDFF] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#93B4FF] rounded px-1 py-0.5"
            >
              <span>Connect on LinkedIn</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </Card>
        )}

        {/* GitHub Card */}
        {githubUrl && (
          <Card padding="md" className="flex flex-col justify-between hover:border-[#383D48]">
            <div>
              <div className="w-10 h-10 rounded-lg bg-[#93B4FF]/10 border border-[#93B4FF]/25 flex items-center justify-center text-[#93B4FF] mb-4">
                <Github className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-[#F5F5F5] mb-1">GitHub</h3>
              <p className="text-xs text-[#A1A1AA] leading-relaxed mb-4">
                Explore source code repositories, commits, and open-source contributions.
              </p>
            </div>
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#93B4FF] hover:text-[#B6CDFF] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#93B4FF] rounded px-1 py-0.5"
            >
              <span>View Repositories</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </Card>
        )}

        {/* LeetCode Card */}
        {leetcodeUrl && (
          <Card padding="md" className="flex flex-col justify-between hover:border-[#383D48]">
            <div>
              <div className="w-10 h-10 rounded-lg bg-[#93B4FF]/10 border border-[#93B4FF]/25 flex items-center justify-center text-[#93B4FF] mb-4">
                <Code2 className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-[#F5F5F5] mb-1">LeetCode</h3>
              <p className="text-xs text-[#A1A1AA] leading-relaxed mb-4">
                Review data structures and algorithmic problem solving activity (Arc_4i).
              </p>
            </div>
            <a
              href={leetcodeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#93B4FF] hover:text-[#B6CDFF] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#93B4FF] rounded px-1 py-0.5"
            >
              <span>View Problem Profile</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </Card>
        )}
      </div>

      {/* Direct Communication Note & Resume Status */}
      <Card padding="lg" className="bg-[#101114]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h4 className="text-sm font-semibold text-[#F5F5F5] mb-1">
              Resume & Direct Inquiries
            </h4>
            <p className="text-xs text-[#A1A1AA] leading-relaxed max-w-xl">
              {developerProfile.contactEmail
                ? `You can reach me directly at ${developerProfile.contactEmail}, or via LinkedIn messaging.`
                : 'Direct messaging via LinkedIn is preferred. You can also download my verified SDE resume directly below.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {resumeUrl && (
              <Button
                variant="primary"
                size="md"
                href={resumeUrl}
                isExternal
                icon={<FileDown className="w-4 h-4" />}
              >
                Download Resume PDF
              </Button>
            )}

            {developerProfile.contactEmail ? (
              <Button
                variant="secondary"
                size="md"
                href={`mailto:${developerProfile.contactEmail}`}
                icon={<Mail className="w-4 h-4" />}
              >
                Send Email
              </Button>
            ) : (
              linkedinUrl && (
                <Button
                  variant="outline"
                  size="md"
                  href={linkedinUrl}
                  isExternal
                  icon={<ExternalLink className="w-4 h-4" />}
                >
                  Message on LinkedIn
                </Button>
              )
            )}
          </div>
        </div>
      </Card>
    </section>
  );
};
