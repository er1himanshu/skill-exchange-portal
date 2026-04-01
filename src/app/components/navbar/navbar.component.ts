import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <nav class="navbar">
      <div class="nav-container">
        <a class="nav-brand" routerLink="/">
          <span class="brand-icon">🔗</span>
          SkillBridge
        </a>
        <div class="nav-links">
          <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact:true}">Home</a>
          <a routerLink="/catalog" routerLinkActive="active">Catalog</a>
          <a routerLink="/request" routerLinkActive="active">Request</a>
        </div>
      </div>
    </nav>
  `,
  styles: [`
    .navbar {
      background: var(--primary);
      padding: 0 1rem;
      position: sticky;
      top: 0;
      z-index: 100;
      box-shadow: 0 2px 8px rgba(0,0,0,0.15);
    }
    .nav-container {
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      align-items: center;
      justify-content: space-between;
      height: 60px;
    }
    .nav-brand {
      color: #fff;
      font-size: 1.4rem;
      font-weight: 700;
      text-decoration: none;
      display: flex;
      align-items: center;
      gap: 0.4rem;
      letter-spacing: 0.5px;
    }
    .brand-icon { font-size: 1.2rem; }
    .nav-links {
      display: flex;
      gap: 1.5rem;
    }
    .nav-links a {
      color: rgba(255,255,255,0.85);
      text-decoration: none;
      font-weight: 500;
      font-size: 0.95rem;
      padding: 0.3rem 0;
      border-bottom: 2px solid transparent;
      transition: color 0.2s, border-color 0.2s;
    }
    .nav-links a:hover,
    .nav-links a.active {
      color: #fff;
      border-bottom-color: var(--accent);
    }
    @media (max-width: 600px) {
      .nav-links { gap: 1rem; }
      .nav-brand { font-size: 1.1rem; }
    }
  `]
})
export class NavbarComponent {}
