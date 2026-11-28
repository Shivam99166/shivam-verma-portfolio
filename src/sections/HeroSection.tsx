import React from 'react';
import { ArrowDown, Github, Linkedin, Mail, FileDown } from 'lucide-react';
import { Button } from '../components/Button';
import { developerProfile } from '../data/profile';

export const HeroSection: React.FC = () => {
  const githubUrl = developerProfile.socials.find((s) => s.platform === 'github')?.url;
  const linkedinUrl = developerProfile.socials.find((s) => s.platform === 'linkedin')?.url;
  const resumeUrl = developerProfile.resumeUrl;

  return (
    <section id="hero" aria-labelledby="hero-title" className="pt-12 sm:pt-20 pb-16 sm:pb-24 border-b border-[#262930]">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left Column: Headline and Positioning */}
        <div className="lg:col-span-8">
          {/* Availability Status Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#191B20] border border-[#262930] mb-6 select-none">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true" />
            <span className="font-mono text-xs text-[#A1A1AA]">
              Open to Software Engineering Internships
            </span>
          </div>

          {/* Primary Name & Heading */}
          <h1 id="hero-title" className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#F5F5F5] mb-4">
            Hi, I'm <span className="text-[#93B4FF]">{developerProfile.name}</span>.
          </h1>

          {/* Hero Headline (Clean statement without quotes) */}
          <p className="text-xl sm:text-2xl lg:text-3xl font-semibold text-[#F5F5F5] mb-4 tracking-tight">
            {developerProfile.tagline}
          </p>

          {/* Hero Description */}
          <p className="text-base sm:text-lg text-[#A1A1AA] leading-relaxed max-w-2xl mb-8">
            Third-year engineering student focused on backend systems, full-stack applications and problem solving. Building secure APIs, database-driven applications and AI-powered solutions.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-10">
            <Button
              variant="primary"
              size="lg"
              href="#projects"
              icon={<ArrowDown className="w-4 h-4" />}
              iconPosition="right"
            >
              View Projects
            </Button>

            {resumeUrl && (
              <Button
                variant="secondary"
                size="lg"
                href={resumeUrl}
                isExternal
                icon={<FileDown className="w-4 h-4 text-[#93B4FF]" />}
              >
                Download Resume
              </Button>
            )}

            {githubUrl && (
              <Button
                variant="outline"
                size="lg"
                href={githubUrl}
                isExternal
                icon={<Github className="w-4 h-4 text-[#93B4FF]" />}
              >
                GitHub
              </Button>
            )}

            {linkedinUrl && (
              <Button
                variant="outline"
                size="lg"
                href={linkedinUrl}
                isExternal
                icon={<Linkedin className="w-4 h-4 text-[#93B4FF]" />}
              >
                LinkedIn
              </Button>
            )}

            <Button
              variant="ghost"
              size="lg"
              href="#contact"
              icon={<Mail className="w-4 h-4 text-[#A1A1AA]" />}
            >
              Contact
            </Button>
          </div>

          {/* Specializations & Highlights Bar */}
          <div className="flex flex-wrap items-center gap-2.5 pt-6 border-t border-[#262930]/80">
            <span className="text-xs font-mono text-[#71717A] mr-2 uppercase tracking-wider">
              Specializations:
            </span>
            <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-[#93B4FF]/10 text-[#93B4FF] border border-[#93B4FF]/25">
              Backend Engineering
            </span>
            <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-[#191B20] text-[#E4E4E7] border border-[#262930]">
              Full-Stack Development
            </span>
            <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-[#191B20] text-[#E4E4E7] border border-[#262930]">
              Software Engineering
            </span>
            <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-mono text-[#A1A1AA] bg-[#191B20] border border-[#262930]">
              Third-Year B.Tech (ECE)
            </span>
          </div>
        </div>

        {/* Right Column: Professional Profile Photo (Clean frame without redundant name overlay) */}
        {developerProfile.avatarUrl && (
          <div className="lg:col-span-4 flex justify-center lg:justify-end">
            <div className="relative group">
              {/* Subtle background glow ring */}
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-tr from-[#93B4FF]/20 to-transparent opacity-70 group-hover:opacity-100 transition-opacity blur-sm" />
              
              {/* Photo Frame Container */}
              <div className="relative w-56 h-64 sm:w-64 sm:h-72 md:w-72 md:h-80 rounded-2xl overflow-hidden border-2 border-[#262930] bg-[#191B20] shadow-xl">
                <img
                  src={developerProfile.avatarUrl}
                  alt="Shivam Verma - Software Engineering Student"
                  width="320"
                  height="360"
                  fetchPriority="high"
                  className="w-full h-full object-cover object-center filter contrast-[1.02] brightness-[0.98]"
                  loading="eager"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
