import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="hero">
      <div class="hero-content">
        <div class="hero-text">
          <span class="hero-badge">🌟 Peer-to-Peer Learning Platform</span>
          <h1>Unlock Your Potential with <span class="accent">SkillBridge</span></h1>
          <p>Connect with experienced mentors, exchange skills, and grow together. Browse our catalog of sessions across programming, design, marketing, and more.</p>
          <div class="hero-actions">
            <a routerLink="/catalog" class="btn btn-primary">Browse Skills</a>
            <a routerLink="/request" class="btn btn-outline">Request a Session</a>
          </div>
        </div>
        <div class="hero-visual">
          <div class="skill-orbs">
            <div class="orb orb-1">💻 Programming</div>
            <div class="orb orb-2">🎨 Design</div>
            <div class="orb orb-3">📊 Data Science</div>
            <div class="orb orb-4">📣 Marketing</div>
            <div class="orb orb-5">💼 Business</div>
            <div class="orb orb-6">🌐 Language</div>
          </div>
        </div>
      </div>
    </section>

    <section class="stats">
      <div class="stats-container">
        <div class="stat-card">
          <div class="stat-number">12+</div>
          <div class="stat-label">Expert Mentors</div>
        </div>
        <div class="stat-card">
          <div class="stat-number">6</div>
          <div class="stat-label">Skill Categories</div>
        </div>
        <div class="stat-card">
          <div class="stat-number">32</div>
          <div class="stat-label">Available Slots</div>
        </div>
        <div class="stat-card">
          <div class="stat-number">500+</div>
          <div class="stat-label">Learners Served</div>
        </div>
      </div>
    </section>

    <section class="features">
      <div class="features-container">
        <h2 class="section-title">Why Choose SkillBridge?</h2>
        <div class="features-grid">
          <div class="feature-card">
            <div class="feature-icon">🎯</div>
            <h3>Expert Mentors</h3>
            <p>Connect with verified professionals with years of real-world experience in their field.</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">🔄</div>
            <h3>Flexible Learning</h3>
            <p>Choose between online and in-person sessions that fit your schedule and learning style.</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">💡</div>
            <h3>Diverse Skills</h3>
            <p>From programming to design, marketing to business — find the skill you need to advance.</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">⚡</div>
            <h3>Quick Booking</h3>
            <p>Simple request form with instant confirmation. Get started in minutes, not days.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="cta-section">
      <div class="cta-content">
        <h2>Ready to Start Learning?</h2>
        <p>Browse our skill catalog and book a session with an expert mentor today.</p>
        <a routerLink="/catalog" class="btn btn-primary btn-lg">Explore Skill Catalog →</a>
      </div>
    </section>
  `,
  styles: [`
    .hero {
      background: linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%);
      color: #fff;
      padding: 5rem 1.5rem;
    }
    .hero-content {
      max-width: 1200px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 3rem;
      align-items: center;
    }
    .hero-badge {
      display: inline-block;
      background: rgba(255,255,255,0.15);
      padding: 0.3rem 0.9rem;
      border-radius: 20px;
      font-size: 0.85rem;
      margin-bottom: 1rem;
      backdrop-filter: blur(4px);
    }
    .hero-text h1 {
      font-size: 2.8rem;
      font-weight: 800;
      line-height: 1.2;
      margin: 0.5rem 0 1rem;
    }
    .hero-text h1 .accent { color: var(--accent); }
    .hero-text p {
      font-size: 1.05rem;
      opacity: 0.9;
      line-height: 1.7;
      margin-bottom: 2rem;
    }
    .hero-actions { display: flex; gap: 1rem; flex-wrap: wrap; }
    .btn {
      display: inline-block;
      padding: 0.75rem 1.75rem;
      border-radius: 8px;
      font-size: 0.95rem;
      font-weight: 600;
      text-decoration: none;
      transition: all 0.2s;
      cursor: pointer;
      border: 2px solid transparent;
    }
    .btn-primary {
      background: var(--accent);
      color: #fff;
      border-color: var(--accent);
    }
    .btn-primary:hover { background: #e65c00; border-color: #e65c00; }
    .btn-outline {
      background: transparent;
      color: #fff;
      border-color: rgba(255,255,255,0.6);
    }
    .btn-outline:hover { background: rgba(255,255,255,0.15); border-color: #fff; }
    .btn-lg { padding: 0.9rem 2.2rem; font-size: 1.05rem; }
    .skill-orbs {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
    }
    .orb {
      background: rgba(255,255,255,0.12);
      backdrop-filter: blur(8px);
      border: 1px solid rgba(255,255,255,0.2);
      border-radius: 12px;
      padding: 1rem;
      font-size: 0.9rem;
      font-weight: 600;
      text-align: center;
      transition: transform 0.3s;
    }
    .orb:hover { transform: scale(1.05); }
    .stats {
      background: #f8fafc;
      padding: 3rem 1.5rem;
      border-bottom: 1px solid #e8edf2;
    }
    .stats-container {
      max-width: 1200px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 1.5rem;
    }
    .stat-card {
      text-align: center;
      padding: 1.5rem;
      background: #fff;
      border-radius: 12px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.06);
    }
    .stat-number {
      font-size: 2.2rem;
      font-weight: 800;
      color: var(--primary);
      line-height: 1;
      margin-bottom: 0.4rem;
    }
    .stat-label { font-size: 0.9rem; color: #666; font-weight: 500; }
    .features {
      padding: 4rem 1.5rem;
      background: #fff;
    }
    .features-container { max-width: 1200px; margin: 0 auto; }
    .section-title {
      text-align: center;
      font-size: 2rem;
      font-weight: 700;
      color: var(--dark);
      margin-bottom: 2.5rem;
    }
    .features-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 1.5rem;
    }
    .feature-card {
      padding: 1.75rem 1.5rem;
      border-radius: 12px;
      border: 1px solid #e8edf2;
      text-align: center;
      transition: box-shadow 0.2s;
    }
    .feature-card:hover { box-shadow: 0 4px 16px rgba(0,0,0,0.1); }
    .feature-icon { font-size: 2rem; margin-bottom: 0.75rem; }
    .feature-card h3 { font-size: 1.05rem; font-weight: 700; color: var(--dark); margin: 0 0 0.5rem; }
    .feature-card p { font-size: 0.88rem; color: #666; line-height: 1.5; margin: 0; }
    .cta-section {
      background: linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%);
      color: #fff;
      padding: 4rem 1.5rem;
      text-align: center;
    }
    .cta-content h2 { font-size: 2rem; font-weight: 700; margin-bottom: 0.75rem; }
    .cta-content p { font-size: 1.05rem; opacity: 0.9; margin-bottom: 1.75rem; }
    @media (max-width: 900px) {
      .hero-content { grid-template-columns: 1fr; }
      .hero-visual { display: none; }
      .hero-text h1 { font-size: 2rem; }
      .stats-container { grid-template-columns: repeat(2, 1fr); }
      .features-grid { grid-template-columns: repeat(2, 1fr); }
    }
    @media (max-width: 600px) {
      .stats-container { grid-template-columns: 1fr 1fr; }
      .features-grid { grid-template-columns: 1fr; }
    }
  `]
})
export class HomeComponent {}
