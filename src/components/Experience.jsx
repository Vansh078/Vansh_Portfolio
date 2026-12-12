import React from 'react';
import { Calendar, Building, CheckCircle, Zap, Shield, GitCommit, Server, Database } from 'lucide-react';

const VIRTUSA_ACHIEVEMENTS = [
  {
    metric: '30%',
    title: 'Less Maintenance',
    desc: 'Migrated legacy Express.js backends to structured Spring Boot applications, reducing core codebase maintenance requirements.',
    icon: <Shield className="text-green" size={24} />
  },
  {
    metric: '40%',
    title: 'Faster Deployments',
    desc: 'Engineered streamlined CI/CD delivery pipelines utilizing Jenkins and GitHub Actions, speeding up release cycle speeds.',
    icon: <Zap className="text-blue" size={24} />
  },
  {
    metric: '1000+',
    title: 'Active Users',
    desc: 'Built, optimized, and tested robust Spring Boot RESTful APIs capable of scaling to over a thousand simultaneous active requests.',
    icon: <CheckCircle className="text-green" size={24} />
  }
];

const PBHEALTH_ACHIEVEMENTS = [
  {
    metric: 'Go',
    title: 'Backend Services',
    desc: 'Developed and maintained backend APIs and services using Go (Golang), improving system throughput and reliability.',
    icon: <Server className="text-blue" size={24} />
  },
  {
    metric: 'Metabase',
    title: 'Data Dashboards',
    desc: 'Created interactive dashboards and visualizations for data analysis, monitoring, and business intelligence.',
    icon: <Database className="text-green" size={24} />
  },
  {
    metric: 'Optimized',
    title: 'Lazy Loading',
    desc: 'Implemented lazy loading patterns to improve data loading efficiency and application responsiveness.',
    icon: <Zap className="text-green" size={24} />
  }
];

export default function Experience() {
  return (
    <section id="experience" className="experience-section">
      <div className="container">
        <div className="section-title-wrapper">
          <h2 className="section-title">Work <span>Experience</span></h2>
        </div>

        <div className="experience-timeline">
          {/* PB Health - Most Recent */}
          <div className="timeline-node">
            <div className="timeline-dot-wrapper">
              <span className="timeline-dot"></span>
              <span className="timeline-line"></span>
            </div>

            <div className="timeline-content glass-card">
              <div className="timeline-header-block">
                <div className="role-company">
                  <h3 className="role-title font-display">Intern – Engineering</h3>
                  <div className="company-details font-mono">
                    <Building size={14} className="text-green" />
                    <span>PB Health</span>
                  </div>
                </div>

                <div className="duration font-mono">
                  <Calendar size={14} className="text-blue" />
                  <span>Aug 2026 – Sep 2026 · Remote</span>
                </div>
              </div>

              <p className="timeline-description">
                Worked on Go backend development, data visualization, and frontend optimization for attribute-based access control systems.
              </p>

              {/* Achievements Grid */}
              <div className="achievements-grid">
                {PBHEALTH_ACHIEVEMENTS.map((item, idx) => (
                  <div key={idx} className="metric-card glass-card green-hover">
                    <div className="metric-icon-row">
                      {item.icon}
                      <span className="metric-number font-display text-gradient">{item.metric}</span>
                    </div>
                    <h4 className="metric-title font-display">{item.title}</h4>
                    <p className="metric-desc text-secondary">{item.desc}</p>
                  </div>
                ))}
              </div>

              {/* Responsibility Bullet Points */}
              <div className="responsibility-block">
                <ul className="resp-list font-mono">
                  <li>
                    <span className="text-blue">&gt;</span> Developed backend APIs and services using Go (Golang) for core platform functionality.
                  </li>
                  <li>
                    <span className="text-blue">&gt;</span> Built Metabase dashboards for data analysis, monitoring, and operational visibility.
                  </li>
                  <li>
                    <span className="text-blue">&gt;</span> Implemented lazy loading to improve data fetching efficiency and UI responsiveness.
                  </li>
                  <li>
                    <span className="text-blue">&gt;</span> Contributed to frontend development and optimization of the ABAC (Attribute-Based Access Control) server.
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Virtusa Software Systems */}
          <div className="timeline-node">
            <div className="timeline-dot-wrapper">
              <span className="timeline-dot"></span>
              <span className="timeline-line"></span>
            </div>

            <div className="timeline-content glass-card">
              <div className="timeline-header-block">
                <div className="role-company">
                  <h3 className="role-title font-display">Java Developer Intern</h3>
                  <div className="company-details font-mono">
                    <Building size={14} className="text-green" />
                    <span>Virtusa Software Systems</span>
                  </div>
                </div>

                <div className="duration font-mono">
                  <Calendar size={14} className="text-blue" />
                  <span>Aug 2024 – Dec 2025 · Virtual</span>
                </div>
              </div>

              <p className="timeline-description">
                As a backend engineering intern, I focused on migrating architecture, building performant endpoints, and orchestrating deployment infrastructure.
              </p>

              {/* Achievements Grid */}
              <div className="achievements-grid">
                {VIRTUSA_ACHIEVEMENTS.map((item, idx) => (
                  <div key={idx} className="metric-card glass-card green-hover">
                    <div className="metric-icon-row">
                      {item.icon}
                      <span className="metric-number font-display text-gradient">{item.metric}</span>
                    </div>
                    <h4 className="metric-title font-display">{item.title}</h4>
                    <p className="metric-desc text-secondary">{item.desc}</p>
                  </div>
                ))}
              </div>

              {/* Responsibility Bullet Points */}
              <div className="responsibility-block">
                <ul className="resp-list font-mono">
                  <li>
                    <span className="text-blue">&gt;</span> Developed and maintained Spring Boot REST APIs supporting 1,000+ active users.
                  </li>
                  <li>
                    <span className="text-blue">&gt;</span> Debugged and resolved production issues, improving application reliability and uptime.
                  </li>
                  <li>
                    <span className="text-blue">&gt;</span> Migrated backend services from Express.js to Spring Boot, reducing maintenance effort by 30%.
                  </li>
                  <li>
                    <span className="text-blue">&gt;</span> Deployed and monitored applications on AWS using EC2, S3, and CloudWatch.
                  </li>
                  <li>
                    <span className="text-blue">&gt;</span> Built and maintained CI/CD pipelines using Jenkins and GitHub Actions, reducing deployment time by 40%.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}