import React from 'react';
import { ArrowUp, Github, Linkedin } from 'lucide-react';
import { developerProfile } from '../data/profile';

export const Footer: React.FC = () => {
  const githubUrl = developerProfile.socials.find((s) => s.platform === 'github')?.url;
  const linkedinUrl = developerProfile.socials.find((s) => s.platform === 'linkedin')?.url;

  return (
    <footer className="border-t border-[#262930] bg-[#101114] py-12 text-xs text-[#71717A]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 flex flex-col sm:flex-row items-center justify-between gap-6">
        {/* Branding & Positioning */}
        <div className="flex flex-col sm:items-start items-center text-center sm:text-left gap-1">
          <span className="font-semibold text-sm text-[#F5F5F5]">{developerProfile.name}</span>
          <span className="text-[#A1A1AA]">{developerProfile.title}</span>
          <span className="text-[11px] text-[#71717A]">
            ABES Engineering College • AKTU
          </span>
        </div>

        {/* Quick Back-to-Top Anchor & Links */}
        <div className="flex flex-col items-center gap-3">
          <a
            href="#hero"
            className="inline-flex items-center gap-1.5 text-[#A1A1AA] hover:text-[#93B4FF] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#93B4FF] rounded px-2 py-1"
          >
            <ArrowUp className="w-3.5 h-3.5 text-[#93B4FF]" />
            <span>Back to Top</span>
          </a>
          <div className="flex items-center gap-4 text-[#A1A1AA]">
            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#F5F5F5] transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
            )}
            {linkedinUrl && (
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#F5F5F5] transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>

        {/* Architecture & Tech Stack Disclosure */}
        <div className="flex flex-col sm:items-end items-center text-center sm:text-right gap-1 font-mono text-[11px]">
          <span className="text-[#A1A1AA]">
            Built with React 18, TypeScript & Tailwind CSS
          </span>
          <span>Client-rendered static application</span>
          <span className="text-[#71717A]">
            &copy; {new Date().getFullYear()} Shivam Verma. All rights reserved.
          </span>
        </div>
      </div>
    </footer>
  );
};
