import React, { useState } from 'react';
import { Database, Cloud, Code, Settings, Server, Cpu, Brain, Network, HardDrive } from 'lucide-react';

const SKILLS_DATA = {
  languages: {
    title: 'Languages',
    icon: <Code size={20} className="text-green" />,
    skills: [
      { name: 'Java (17)', level: 90 },
      { name: 'Go (Golang)', level: 50 },
      { name: 'Python', level: 85 },
      { name: 'SQL', level: 85 }
    ]
  },
  backend: {
    title: 'Backend Frameworks',
    icon: <Server size={20} className="text-blue" />,
    skills: [
      { name: 'Spring Boot', level: 90 },
      { name: 'Spring MVC', level: 85 },
      { name: 'Hibernate / JPA', level: 85 },
      { name: 'FastAPI', level: 80 },
      { name: 'REST APIs', level: 95 },
      { name: 'Microservices Architecture', level: 80 }
    ]
  },
  aiRetrieval: {
    title: 'AI & Retrieval',
    icon: <Brain size={20} className="text-green" />,
    skills: [
      { name: 'RAG (Retrieval-Augmented Generation)', level: 85 },
      { name: 'OpenAI API (GPT-4.1, Whisper)', level: 85 },
      { name: 'text-embedding-3-large', level: 85 },
      { name: 'Vector Search (pgvector)', level: 85 },
      { name: 'Hybrid Retrieval (RRF)', level: 80 },
      { name: 'PostgreSQL Full-Text Search', level: 80 }
    ]
  },
  cloudDevops: {
    title: 'Cloud & DevOps',
    icon: <Cloud size={20} className="text-green" />,
    skills: [
      { name: 'AWS (EC2, S3, Lambda, CloudWatch)', level: 85 },
      { name: 'Docker', level: 85 },
      { name: 'Kubernetes / K3s', level: 80 },
      { name: 'Jenkins', level: 80 },
      { name: 'GitHub Actions', level: 85 },
      { name: 'CI/CD Pipelines', level: 85 }
    ]
  },
  databaseTools: {
    title: 'Databases & Tools',
    icon: <Database size={20} className="text-blue" />,
    skills: [
      { name: 'PostgreSQL (pgvector)', level: 85 },
      { name: 'MySQL', level: 85 },
      { name: 'Metabase (Visualization)', level: 80 },
      { name: 'Git & GitHub', level: 90 },
      { name: 'Agile & Scrum', level: 85 },
      { name: 'Troubleshooting & Debugging', level: 90 }
    ]
  }
};

export default function Skills() {
  const [activeTab, setActiveTab] = useState('languages');

  return (
    <section id="skills" className="skills-section">
      <div className="container">
        <div className="section-title-wrapper">
          <h2 className="section-title">Technical <span>Skills</span></h2>
        </div>

        <div className="skills-container">
          {/* Tab Navigation */}
          <div className="skills-tabs font-mono">
            {Object.keys(SKILLS_DATA).map((key) => (
              <button
                key={key}
                className={`skills-tab-btn ${activeTab === key ? 'active' : ''}`}
                onClick={() => setActiveTab(key)}
              >
                {SKILLS_DATA[key].icon}
                <span>{SKILLS_DATA[key].title}</span>
              </button>
            ))}
          </div>

          {/* Active Skills Panel */}
          <div className="skills-panel glass-card">
            <div className="panel-header font-mono">
              <Cpu size={16} className="text-green" />
              <span>ls -la /skills/{activeTab}/</span>
            </div>

            <div className="skills-grid">
              {SKILLS_DATA[activeTab].skills.map((skill, index) => (
                <div key={index} className="skill-card">
                  <div className="skill-info font-mono">
                    <span className="skill-name">{skill.name}</span>
                    <span className="skill-percent text-blue">{skill.level}%</span>
                  </div>
                  <div className="skill-progress-bg">
                    <div
                      className="skill-progress-bar"
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>

            <div className="panel-footer font-mono">
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}