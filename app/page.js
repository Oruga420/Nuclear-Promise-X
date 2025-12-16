'use client';

import { useRef } from 'react';
import PdfDownloadButton from '../components/PdfDownloadButton';
import WebGLEffect from '../components/WebGLEffect';

const resume = {
  name: 'Alejandro De La Mora',
  role: 'AI Solutions Architect & Senior Developer',
  summary:
    'AI Solutions Architect and Senior Developer with extensive experience at the intersection of GenAI, automation, and production delivery. Proven track record of shipping over 120 GenAI applications and architecture that saved a single enterprise 20,000+ man-hours annually. Skilled in Next.js, Python, and Cloud platforms with a focus on agentic workflows, RAG systems, and internal tooling.',
  contact: {
    phone: '+1 437 243 3693',
    email: 'alex@seshwithfriends.org',
    linkedin: 'https://www.linkedin.com/in/amorac/',
    website: 'http://www.eloruga.com',
    github: 'https://github.com/Oruga420',
  },
  expertise: [
    'GenAI Architecture',
    'Agentic Workflows',
    'RAG Systems',
    'Next.js & React',
    'Python & Node.js',
    'Cloud (GCP, AWS, Vercel)',
    'MCP Servers',
    'Automation & Internal Tooling',
    'Salesforce & Agentforce',
    'Team Leadership & Enablement',
  ],
  experience: [
    {
      role: 'AI Solutions Architect',
      company: 'Assent',
      location: 'Toronto, Ontario (Remote)',
      dates: 'Feb 2025 - Present',
      points: [
        'Saved over 20,000 man-hours annually by architecting and deploying GenAI systems with live RAG and agentic workflows.',
        'Drove AI adoption from 47% to 97% by building internal tools that enabled proficiency and productivity gains.',
        'Built and integrated custom MCP servers and GenAI stacks across OpenAI and Anthropic with strong safety and auditability.',
        'Established development patterns and governance to move securely from prototype to production.',
      ],
    },
    {
      role: 'AI Solutions Architect',
      company: 'Sesh | AI Solutions',
      location: 'Toronto, Ontario',
      dates: 'Nov 2021 - Present',
      points: [
        'Designed architecture for over 120 GenAI applications across 30+ clients now in production stages.',
        'Built more than 90 chatbots that solved day-to-day business problems on Next.js and cloud infrastructure.',
        'Led a community of 100+ members through classes, tutorials, and demos to extend AI into daily tasks.',
        'Regular speaker and mentor for groups such as Latinas in Tech and Somos Latinos in Tech Ottawa.',
      ],
    },
    {
      role: 'Salesforce Consultant',
      company: 'Online Business Systems',
      location: 'Toronto, Ontario',
      dates: 'Jun 2024 - Nov 2024',
      points: [
        'Delivered Salesforce engagements with a focus on Agentforce, configuring AI assistants and copilot-style experiences.',
        'Defined use cases, secured data access, and tuned prompts so agents fit existing workflows safely.',
      ],
    },
    {
      role: 'Salesforce Manager',
      company: 'Globalization Partners',
      location: 'Ontario, Canada',
      dates: 'Nov 2018 - Nov 2023',
      points: [
        'Led a GenAI-focused stream to build GIA, an internal chatbot, and GenAI workflows for Jira ticket handling.',
        'Managed a Salesforce environment for 1,000+ users, balancing platform stability with AI-driven automation.',
      ],
    },
  ],
  education: [
    {
      school: 'Universidad Marista de MAcrida',
      degree: 'LISI, Ingenieria en Sistemas',
      dates: '2004 - 2007',
    },
  ],
};

export default function Page() {
  const resumeRef = useRef(null);

  return (
    <div className="page-shell">
      <div className="effect-wrap">
        <WebGLEffect />
      </div>

      <div className="actions">
        <PdfDownloadButton targetRef={resumeRef} />
      </div>

      <main className="resume" ref={resumeRef} id="resume-page">
        <section className="hero">
          <div className="name-block">
            <p className="eyebrow">Role</p>
            <h1>{resume.name}</h1>
            <div className="role-chip">{resume.role}</div>
            <div className="summary-card">
              <p className="eyebrow">Professional Summary</p>
              <p className="summary-text">{resume.summary}</p>
            </div>
          </div>

          <div className="contact-card">
            <p className="eyebrow">Contact</p>
            <h3>Let us build together</h3>
            <ul className="contact-list">
              <li>{resume.contact.phone}</li>
              <li>
                <a href={`mailto:${resume.contact.email}`}>{resume.contact.email}</a>
              </li>
              <li>
                <a href={resume.contact.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href={resume.contact.website} target="_blank" rel="noreferrer">
                  Website
                </a>
              </li>
              <li>
                <a href={resume.contact.github} target="_blank" rel="noreferrer">
                  GitHub
                </a>
              </li>
            </ul>
          </div>
        </section>

        <section className="section" aria-labelledby="expertise-title">
          <h2 id="expertise-title">Areas of Expertise</h2>
          <div className="tag-grid">
            {resume.expertise.map((item) => (
              <span className="tag" key={item}>
                {item}
              </span>
            ))}
          </div>
        </section>

        <div className="divider" />

        <section className="section" aria-labelledby="experience-title">
          <h2 id="experience-title">Work Experience</h2>
          <div className="experience-list">
            {resume.experience.map((item) => (
              <article className="experience-card" key={`${item.company}-${item.role}`}>
                <div className="exp-header">
                  <div>
                    <p className="exp-title">{item.role}</p>
                    <p className="exp-company">{item.company}</p>
                  </div>
                  <div className="exp-meta">
                    <div>{item.location}</div>
                    <div>{item.dates}</div>
                  </div>
                </div>
                <ul className="bullet-list">
                  {item.points.map((point, idx) => (
                    <li key={idx}>{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <div className="divider" />

        <section className="section" aria-labelledby="education-title">
          <h2 id="education-title">Education</h2>
          <div className="education-card">
            {resume.education.map((item) => (
              <div className="edu-item" key={item.school}>
                <h3>{item.school}</h3>
                <p>{item.degree}</p>
                <p>{item.dates}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
