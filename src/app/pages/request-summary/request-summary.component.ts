import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { SkillRequest } from '../../models/skill.model';
import { RequestService } from '../../services/request.service';

@Component({
  selector: 'app-request-summary',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="summary-page">
      <div class="summary-header">
        <h1>🎉 Request Submitted!</h1>
        <p>Your skill session has been successfully requested.</p>
      </div>

      <div class="summary-container" *ngIf="request; else noRequest">

        <div class="ref-banner">
          <div class="ref-label">Reference Code</div>
          <div class="ref-code">{{ request.refCode }}</div>
          <div class="ref-note">Please save this code for future reference.</div>
        </div>

        <div class="summary-cards">
          <div class="summary-card">
            <h3>👤 Participant Details</h3>
            <div class="detail-grid">
              <span class="detail-label">Name</span>
              <span class="detail-value">{{ request.name }}</span>
              <span class="detail-label">Age</span>
              <span class="detail-value">{{ request.age }}</span>
              <span class="detail-label">Email</span>
              <span class="detail-value">{{ request.email }}</span>
              <span class="detail-label">Phone</span>
              <span class="detail-value">{{ request.phone }}</span>
            </div>
          </div>

          <div class="summary-card">
            <h3>📚 Session Details</h3>
            <div class="detail-grid">
              <span class="detail-label">Skill</span>
              <span class="detail-value">{{ request.skillTitle }}</span>
              <span class="detail-label">Mentor</span>
              <span class="detail-value">{{ request.mentor }}</span>
              <span class="detail-label">Slot</span>
              <span class="detail-value">{{ request.slot }}</span>
              <span class="detail-label">Mode</span>
              <span class="detail-value">
                {{ request.mode === 'Online' ? '💻' : '🏢' }} {{ request.mode }}
              </span>
              <span class="detail-label">Submitted</span>
              <span class="detail-value">{{ request.submittedAt }}</span>
            </div>
          </div>
        </div>

        <div class="summary-card goal-card">
          <h3>🎯 Learning Goal</h3>
          <p class="goal-text">{{ request.goal }}</p>
        </div>

        <div class="summary-actions">
          <a routerLink="/catalog" class="btn btn-outline">← Browse Catalog</a>
          <button class="btn btn-primary" (click)="newRequest()">+ New Request</button>
        </div>
      </div>

      <ng-template #noRequest>
        <div class="no-request">
          <div class="empty-icon">📭</div>
          <h3>No request found</h3>
          <p>It looks like you haven't submitted a request yet.</p>
          <a routerLink="/request" class="btn btn-primary">Make a Request</a>
        </div>
      </ng-template>
    </div>
  `,
  styles: [`
    .summary-page { min-height: calc(100vh - 120px); }
    .summary-header {
      background: linear-gradient(135deg, #10b981 0%, #059669 100%);
      color: #fff;
      padding: 3rem 1.5rem 2.5rem;
      text-align: center;
    }
    .summary-header h1 { font-size: 2.2rem; font-weight: 800; margin: 0 0 0.5rem; }
    .summary-header p { font-size: 1rem; opacity: 0.9; margin: 0; }
    .summary-container {
      max-width: 800px;
      margin: 2rem auto;
      padding: 0 1.5rem 3rem;
    }
    .ref-banner {
      background: linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%);
      color: #fff;
      border-radius: 14px;
      padding: 2rem;
      text-align: center;
      margin-bottom: 1.75rem;
    }
    .ref-label { font-size: 0.88rem; opacity: 0.8; margin-bottom: 0.3rem; }
    .ref-code {
      font-size: 2rem;
      font-weight: 800;
      letter-spacing: 3px;
      margin-bottom: 0.4rem;
      font-family: 'Courier New', monospace;
    }
    .ref-note { font-size: 0.82rem; opacity: 0.75; }
    .summary-cards {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1.25rem;
      margin-bottom: 1.25rem;
    }
    .summary-card {
      background: #fff;
      border: 1px solid #e8edf2;
      border-radius: 12px;
      padding: 1.5rem;
      box-shadow: 0 2px 8px rgba(0,0,0,0.05);
    }
    .summary-card h3 {
      font-size: 1rem;
      font-weight: 700;
      color: var(--primary);
      margin: 0 0 1rem;
    }
    .detail-grid {
      display: grid;
      grid-template-columns: auto 1fr;
      gap: 0.5rem 1rem;
      align-items: start;
    }
    .detail-label {
      font-size: 0.82rem;
      font-weight: 600;
      color: #888;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .detail-value { font-size: 0.9rem; color: var(--dark); word-break: break-word; }
    .goal-card { margin-bottom: 1.75rem; }
    .goal-text {
      font-size: 0.95rem;
      color: #444;
      line-height: 1.7;
      margin: 0;
      background: #f8fafc;
      padding: 1rem;
      border-radius: 8px;
      border-left: 4px solid var(--primary);
    }
    .summary-actions {
      display: flex;
      gap: 1rem;
      justify-content: center;
      flex-wrap: wrap;
    }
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
    .btn-primary { background: var(--primary); color: #fff; border-color: var(--primary); }
    .btn-primary:hover { background: var(--primary-dark); border-color: var(--primary-dark); }
    .btn-outline {
      background: transparent;
      color: var(--primary);
      border-color: var(--primary);
    }
    .btn-outline:hover { background: var(--primary); color: #fff; }
    .no-request {
      text-align: center;
      padding: 5rem 1.5rem;
      color: #888;
    }
    .empty-icon { font-size: 3rem; margin-bottom: 1rem; }
    .no-request h3 { font-size: 1.3rem; color: var(--dark); margin-bottom: 0.5rem; }
    .no-request p { margin-bottom: 1.5rem; }
    @media (max-width: 600px) {
      .summary-cards { grid-template-columns: 1fr; }
      .ref-code { font-size: 1.5rem; letter-spacing: 2px; }
    }
  `]
})
export class RequestSummaryComponent implements OnInit {
  request: SkillRequest | null = null;

  constructor(
    private requestService: RequestService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.request = this.requestService.submittedRequest;
  }

  newRequest(): void {
    this.requestService.clearRequest();
    this.router.navigate(['/request']);
  }
}
