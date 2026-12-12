import React from 'react';
import { User, GraduationCap, MapPin, Briefcase } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="about-section">
      <div className="container">
        <div className="section-title-wrapper">
          <h2 className="section-title">About <span>Me</span></h2>
        </div>

        <div className="about-grid">
          <div className="about-bio">
            <h3 className="bio-greeting font-display">
              Building robust systems and efficient APIs from the ground up.
            </h3>
            <p className="bio-text">
              I am a passionate <strong>Backend Developer</strong> with hands-on experience in Java (Spring Boot), Go, and Python. My work spans REST API development, RAG systems with vector databases, cloud-native deployments on AWS & Kubernetes, and data visualization with Metabase.
            </p>
            <p className="bio-text">
              During my internship at Virtusa Software Systems, I migrated legacy Express.js backends to Spring Boot, reducing maintenance by 30% and cutting deployment time by 40% via CI/CD pipelines. At PB Health, I built Go backend services and Metabase dashboards for data-driven monitoring.
            </p>

            <div className="info-bullets">
              <div className="bullet-item">
                <MapPin className="bullet-icon text-green" />
                <div>
                  <h4 className="bullet-title">Location</h4>
                  <p className="bullet-desc">Ghaziabad, Uttar Pradesh, India</p>
                </div>
              </div>
              <div className="bullet-item">
                <GraduationCap className="bullet-icon text-blue" />
                <div>
                  <h4 className="bullet-title">Education</h4>
                  <p className="bullet-desc">B.Tech EEE – AKTU (Jul 2027) | CGPA: 8.27</p>
                </div>
              </div>
              <div className="bullet-item">
                <Briefcase className="bullet-icon text-blue" />
                <div>
                  <h4 className="bullet-title">Open to</h4>
                  <p className="bullet-desc">Full-time Backend Roles · Internships</p>
                </div>
              </div>
            </div>
          </div>

          <div className="about-code-card">
            <div className="terminal-window green-hover">
              <div className="terminal-header">
                <div className="terminal-dots">
                  <span className="terminal-dot red"></span>
                  <span className="terminal-dot yellow"></span>
                  <span className="terminal-dot green"></span>
                </div>
                <div className="terminal-title">DeveloperProfile.java</div>
                <span className="text-xs text-muted font-mono">JDK 17</span>
              </div>
              <div className="terminal-body font-mono text-sm">
                <div className="code-line"><span className="text-keyword">package</span> com.vansh.portfolio;</div>
                <div className="code-line"><span className="text-keyword">import</span> com.vansh.skills.Backend;</div>
                <div className="code-line"><span className="text-keyword">import</span> com.vansh.ai.RAG;</div>
                <div className="code-line"><span className="text-keyword">import</span> com.aws.cloud.CloudPractitioner;</div>
                <br />
                <div className="code-line"><span className="text-keyword">public class</span> <span className="text-class">DeveloperProfile</span> <span className="text-keyword">implements</span> <span className="text-interface">BackendDeveloper</span> &#123;</div>
                <div className="code-line">&nbsp;&nbsp;<span className="text-keyword">private final</span> String name = <span className="text-string">"Vansh Agrawal"</span>;</div>
                <div className="code-line">&nbsp;&nbsp;<span className="text-keyword">private final</span> String title = <span className="text-string">"Backend Developer"</span>;</div>
                <div className="code-line">&nbsp;&nbsp;<span className="text-keyword">private final</span> double gpa = <span className="text-number">8.27</span>;</div>
                <div className="code-line">&nbsp;&nbsp;<span className="text-keyword">private final</span> String status = <span className="text-string">"Active_Coding"</span>;</div>
                <br />
                <div className="code-line">&nbsp;&nbsp;<span className="text-annotation">@Override</span></div>
                <div className="code-line">&nbsp;&nbsp;<span className="text-keyword">public</span> List&lt;String&gt; getCoreFocus() &#123;</div>
                <div className="code-line">&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-keyword">return</span> List.of(</div>
                <div className="code-line">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-string">"Spring Boot & Go REST APIs"</span>,</div>
                <div className="code-line">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-string">"RAG & Vector Search (pgvector)"</span>,</div>
                <div className="code-line">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-string">"Cloud-Native (AWS, K8s, K3s)"</span>,</div>
                <div className="code-line">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-string">"CI/CD Pipelines (Jenkins, GH Actions)"</span>,</div>
                <div className="code-line">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-string">"Microservices Architecture"</span></div>
                <div className="code-line">&nbsp;&nbsp;&nbsp;&nbsp;);</div>
                <div className="code-line">&nbsp;&nbsp;&#125;</div>
                <div className="code-line">&#125;</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
