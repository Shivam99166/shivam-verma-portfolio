import React, { useState, useEffect } from 'react';
import { Menu, X, Github, Linkedin, FileDown } from 'lucide-react';
import { developerProfile } from '../data/profile';
import { Button } from './Button';

interface NavItem {
  label: string;
  href: string;
}

const navItems: NavItem[] = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    if (mobileMenuOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const githubUrl = developerProfile.socials.find((s) => s.platform === 'github')?.url;
  const linkedinUrl = developerProfile.socials.find((s) => s.platform === 'linkedin')?.url;
  const resumeUrl = developerProfile.resumeUrl;

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-200 ${
        scrolled
          ? 'bg-[#101114]/90 backdrop-blur-md border-b border-[#262930] shadow-sm'
          : 'bg-[#101114]/70 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 h-16 flex items-center justify-between">
        {/* Brand Link */}
        <a
          href="#hero"
          className="flex items-center gap-2.5 text-[#F5F5F5] font-semibold tracking-tight hover:text-[#93B4FF] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#93B4FF] rounded-md px-1 py-0.5"
        >
          <div className="w-8 h-8 rounded-lg bg-[#191B20] border border-[#262930] flex items-center justify-center font-mono text-xs font-bold text-[#93B4FF]">
            SV
          </div>
          <span className="hidden sm:inline font-mono text-sm tracking-normal">shivam.verma</span>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-2 text-xs font-medium text-[#A1A1AA]" aria-label="Main Navigation">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="px-3 py-1.5 rounded-md hover:text-[#F5F5F5] hover:bg-[#191B20] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#93B4FF]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Desktop External Actions */}
        <div className="hidden md:flex items-center gap-3">
          {resumeUrl && (
            <Button
              variant="outline"
              size="sm"
              href={resumeUrl}
              isExternal
              icon={<FileDown className="w-3.5 h-3.5 text-[#93B4FF]" />}
            >
              Resume
            </Button>
          )}

          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-lg text-[#A1A1AA] hover:text-[#F5F5F5] hover:bg-[#191B20] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#93B4FF]"
              aria-label="GitHub Profile"
            >
              <Github className="w-4 h-4" />
            </a>
          )}

          {linkedinUrl && (
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-lg text-[#A1A1AA] hover:text-[#F5F5F5] hover:bg-[#191B20] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#93B4FF]"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-4 h-4" />
            </a>
          )}
        </div>

        {/* Mobile Hamburger Toggle */}
        <div className="flex items-center gap-3 md:hidden">
          {resumeUrl && (
            <Button
              variant="outline"
              size="sm"
              href={resumeUrl}
              isExternal
              icon={<FileDown className="w-3 h-3 text-[#93B4FF]" />}
            >
              CV
            </Button>
          )}

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2.5 rounded-lg text-[#A1A1AA] hover:text-[#F5F5F5] hover:bg-[#191B20] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#93B4FF]"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5 text-[#F5F5F5]" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-menu"
          className="md:hidden border-b border-[#262930] bg-[#101114]/98 backdrop-blur-lg px-6 py-5 transition-all"
        >
          <nav className="flex flex-col space-y-1 mb-5" aria-label="Mobile Navigation">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-lg text-sm font-medium text-[#A1A1AA] hover:text-[#F5F5F5] hover:bg-[#191B20] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#93B4FF]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="pt-4 border-t border-[#262930] flex items-center justify-between">
            <div className="flex items-center gap-3">
              {githubUrl && (
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-xs text-[#A1A1AA] hover:text-[#F5F5F5] p-1"
                >
                  <Github className="w-4 h-4 text-[#93B4FF]" />
                  <span>GitHub</span>
                </a>
              )}
              {linkedinUrl && (
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-xs text-[#A1A1AA] hover:text-[#F5F5F5] p-1"
                >
                  <Linkedin className="w-4 h-4 text-[#93B4FF]" />
                  <span>LinkedIn</span>
                </a>
              )}
            </div>

            {resumeUrl && (
              <Button
                variant="primary"
                size="sm"
                href={resumeUrl}
                isExternal
                icon={<FileDown className="w-3.5 h-3.5" />}
              >
                Resume PDF
              </Button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
