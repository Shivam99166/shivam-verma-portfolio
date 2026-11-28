import React from 'react';
import { Server, Database, Code, ShieldCheck } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { Card } from '../components/Card';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" aria-labelledby="about-title" className="py-16 sm:py-24 border-b border-[#262930]">
      <SectionHeader
        kicker="ABOUT ME"
        title="Software Engineering & Technical Background"
        description="Focused on backend engineering, full-stack systems, secure API design, and practical AI solutions backed by strong computer science fundamentals."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Narrative Biography Column */}
        <div className="lg:col-span-7 space-y-4 text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
          <p>
            I am a third-year undergraduate in{' '}
            <span className="text-[#F5F5F5] font-medium">
              Electronics and Communication Engineering (ECE)
            </span>{' '}
            at{' '}
            <span className="text-[#F5F5F5] font-medium">
              ABES Engineering College (AKTU)
            </span>
            , focused on backend systems and full-stack development.
          </p>
          <p>
            I architect database-driven applications and secure RESTful services across{' '}
            <span className="text-[#F5F5F5] font-medium">Java Spring Boot, Node.js/Express, and Python FastAPI</span>, paired with relational (PostgreSQL) and document-oriented (MongoDB) stores.
          </p>
          <p>
            During my internship at <span className="text-[#93B4FF] font-medium">Amdox Technologies</span>, I developed backend verification logic and client/server QR scanning workflows. In my flagship project, the <span className="text-[#F5F5F5] font-medium">Retail Inventory Management System</span>, I engineered multi-warehouse stock tracking with Spring Security JWT and transactional JPA operations.
          </p>
          <p>
            With over <span className="text-[#F5F5F5] font-medium">300+ LeetCode problems</span> and active competitive programming on CodeChef, I combine strong algorithmic foundations with applied engineering—including Groq/Llama 3 integration in HireSense AI and candidate blocking for entity resolution in the Amazon ML Challenge.
          </p>
        </div>

        {/* Core Technical Pillars Column */}
        <div className="lg:col-span-5 space-y-3.5">
          <Card padding="md">
            <div className="flex items-start gap-3.5">
              <div className="w-9 h-9 rounded-lg bg-[#93B4FF]/10 border border-[#93B4FF]/25 flex items-center justify-center text-[#93B4FF] shrink-0 mt-0.5">
                <Server className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[#F5F5F5] mb-1">
                  Backend Systems & REST APIs
                </h3>
                <p className="text-xs text-[#A1A1AA] leading-relaxed">
                  Building scalable backend services using Java Spring Boot, FastAPI, and Node.js with clean architectural patterns.
                </p>
              </div>
            </div>
          </Card>

          <Card padding="md">
            <div className="flex items-start gap-3.5">
              <div className="w-9 h-9 rounded-lg bg-[#93B4FF]/10 border border-[#93B4FF]/25 flex items-center justify-center text-[#93B4FF] shrink-0 mt-0.5">
                <Database className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[#F5F5F5] mb-1">
                  Database-Driven Applications
                </h3>
                <p className="text-xs text-[#A1A1AA] leading-relaxed">
                  Designing relational schemas with PostgreSQL and document models in MongoDB with referential integrity.
                </p>
              </div>
            </div>
          </Card>

          <Card padding="md">
            <div className="flex items-start gap-3.5">
              <div className="w-9 h-9 rounded-lg bg-[#93B4FF]/10 border border-[#93B4FF]/25 flex items-center justify-center text-[#93B4FF] shrink-0 mt-0.5">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[#F5F5F5] mb-1">
                  Application Security & Auth
                </h3>
                <p className="text-xs text-[#A1A1AA] leading-relaxed">
                  Implementing stateless JWT authentication, Role-Based Access Control (RBAC), and BCrypt password encryption.
                </p>
              </div>
            </div>
          </Card>

          <Card padding="md">
            <div className="flex items-start gap-3.5">
              <div className="w-9 h-9 rounded-lg bg-[#93B4FF]/10 border border-[#93B4FF]/25 flex items-center justify-center text-[#93B4FF] shrink-0 mt-0.5">
                <Code className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[#F5F5F5] mb-1">
                  DSA & Algorithmic Problem Solving
                </h3>
                <p className="text-xs text-[#A1A1AA] leading-relaxed">
                  Strong computer science problem-solving across data structures, graph theory, and dynamic programming (300+ problems).
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};
