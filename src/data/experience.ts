import { ExperienceItem } from '../types/experience';

export const experienceData: ExperienceItem[] = [
  {
    id: 'amdox-technologies',
    company: 'Amdox Technologies',
    location: 'India',
    role: 'Full-Stack Developer Intern',
    period: 'June 2026 – September 2026',
    summary:
      'Engineered core components of a Digital Certificate Verification Platform enabling tamper-evident issuance and instant public verification.',
    responsibilities: [
      'Developed REST API endpoints using Node.js and Express.js for certificate record management and lifecycle status tracking.',
      'Integrated cryptographic certificate ID generation and QR code encoding/decoding workflows using html5-qrcode and qrcode.',
      'Implemented role-based protected routes and JWT authentication for organizations and certificate recipients.',
      'Collaborated on database schemas in MongoDB/Mongoose for organization-level certificate isolation.',
    ],
    technologies: ['React', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'REST APIs', 'QR Codes'],
    associatedProjectId: 'digital-certificate-verification',
    attributionNote:
      'Internship project at Amdox Technologies; personally responsible for backend verification logic, QR encoding/decoding integration, and verification interface.',
  },
];
