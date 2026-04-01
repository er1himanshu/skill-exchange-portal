import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="footer">
      <div class="footer-container">
        <div class="footer-brand">
          <span>🔗 SkillBridge</span>
          <p>Connecting learners with skilled mentors to grow together.</p>
        </div>
        <div class="footer-links">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/catalog">Skill Catalog</a></li>
            <li><a href="/request">Request a Session</a></li>
          </ul>
        </div>
        <div class="footer-contact">
          <h4>Contact</h4>
          <p>📧 support&#64;skillbridge.io</p>
          <p>📞 +1 800 SKILL 42</p>
        </div>
      </div>
      <div class="footer-bottom">
        <p>&copy; 2024 SkillBridge. All rights reserved.</p>
      </div>
    </footer>
  `,
  styles: [`
    .footer {
      background: var(--dark);
      color: rgba(255,255,255,0.8);
      padding: 2.5rem 1rem 0;
      margin-top: auto;
    }
    .footer-container {
      max-width: 1200px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 2fr 1fr 1fr;
      gap: 2rem;
      padding-bottom: 2rem;
    }
    .footer-brand span {
      font-size: 1.3rem;
      font-weight: 700;
      color: #fff;
      display: block;
      margin-bottom: 0.5rem;
    }
    .footer-brand p { font-size: 0.9rem; line-height: 1.5; }
    .footer-links h4,
    .footer-contact h4 {
      color: #fff;
      margin-bottom: 0.75rem;
      font-size: 1rem;
    }
    .footer-links ul { list-style: none; padding: 0; margin: 0; }
    .footer-links li { margin-bottom: 0.4rem; }
    .footer-links a {
      color: rgba(255,255,255,0.7);
      text-decoration: none;
      font-size: 0.9rem;
      transition: color 0.2s;
    }
    .footer-links a:hover { color: var(--accent); }
    .footer-contact p { font-size: 0.9rem; margin-bottom: 0.4rem; }
    .footer-bottom {
      border-top: 1px solid rgba(255,255,255,0.1);
      text-align: center;
      padding: 1rem;
      font-size: 0.85rem;
    }
    @media (max-width: 768px) {
      .footer-container { grid-template-columns: 1fr; gap: 1.5rem; }
    }
  `]
})
export class FooterComponent {}
