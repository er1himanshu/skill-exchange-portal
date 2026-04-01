import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Skill } from '../../models/skill.model';

@Component({
  selector: 'app-skill-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="skill-card" [class.unavailable]="!skill.available" (click)="onSelect()">
      <div class="card-header">
        <span class="category-badge" [class]="'cat-' + skill.category.toLowerCase().replace(' ', '-')">
          {{ skill.category }}
        </span>
        <span class="availability-badge" [class.avail-yes]="skill.available" [class.avail-no]="!skill.available">
          {{ skill.available ? 'Available' : 'Full' }}
        </span>
      </div>
      <h3 class="card-title">{{ skill.title }}</h3>
      <p class="card-mentor">
        <span class="mentor-avatar">{{ skill.mentor.charAt(0) }}</span>
        {{ skill.mentor }}
      </p>
      <p class="card-desc">{{ skill.description }}</p>
      <div class="card-meta">
        <span class="meta-item">📅 {{ skill.experience }} exp</span>
        <span class="meta-item">🎯 {{ skill.slots }} slots</span>
        <span class="meta-item">{{ skill.mode === 'Online' ? '💻' : '🏢' }} {{ skill.mode }}</span>
      </div>
      <button
        class="btn-request"
        [disabled]="!skill.available"
        (click)="onSelect(); $event.stopPropagation()">
        {{ skill.available ? 'Request Session' : 'Session Full' }}
      </button>
    </div>
  `,
  styles: [`
    .skill-card {
      background: #fff;
      border-radius: 12px;
      padding: 1.4rem;
      box-shadow: 0 2px 12px rgba(0,0,0,0.08);
      border: 1px solid #e8edf2;
      transition: transform 0.2s, box-shadow 0.2s;
      cursor: pointer;
      display: flex;
      flex-direction: column;
      gap: 0.6rem;
    }
    .skill-card:hover:not(.unavailable) {
      transform: translateY(-3px);
      box-shadow: 0 6px 20px rgba(0,0,0,0.12);
    }
    .skill-card.unavailable {
      opacity: 0.65;
      cursor: default;
    }
    .card-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .category-badge {
      font-size: 0.75rem;
      font-weight: 600;
      padding: 0.2rem 0.6rem;
      border-radius: 20px;
      background: var(--primary-light);
      color: var(--primary);
    }
    .cat-data-science { background: #e0f2fe; color: #0369a1; }
    .cat-programming { background: #dcfce7; color: #15803d; }
    .cat-design { background: #fef9c3; color: #854d0e; }
    .cat-marketing { background: #ffe4e6; color: #9f1239; }
    .cat-business { background: #ede9fe; color: #6d28d9; }
    .cat-language { background: #ffedd5; color: #c2410c; }
    .availability-badge {
      font-size: 0.72rem;
      font-weight: 600;
      padding: 0.2rem 0.6rem;
      border-radius: 20px;
    }
    .avail-yes { background: #dcfce7; color: #15803d; }
    .avail-no { background: #fee2e2; color: #991b1b; }
    .card-title {
      font-size: 1.05rem;
      font-weight: 700;
      color: var(--dark);
      margin: 0;
      line-height: 1.3;
    }
    .card-mentor {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      font-size: 0.88rem;
      color: #555;
      margin: 0;
    }
    .mentor-avatar {
      width: 26px;
      height: 26px;
      border-radius: 50%;
      background: var(--primary);
      color: #fff;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 0.75rem;
      font-weight: 700;
      flex-shrink: 0;
    }
    .card-desc {
      font-size: 0.85rem;
      color: #666;
      line-height: 1.5;
      margin: 0;
      display: -webkit-box;
      -webkit-line-clamp: 3;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
    .card-meta {
      display: flex;
      gap: 0.75rem;
      flex-wrap: wrap;
      margin-top: 0.2rem;
    }
    .meta-item {
      font-size: 0.78rem;
      color: #888;
    }
    .btn-request {
      margin-top: auto;
      padding: 0.55rem 1rem;
      border-radius: 8px;
      border: none;
      background: var(--primary);
      color: #fff;
      font-size: 0.88rem;
      font-weight: 600;
      cursor: pointer;
      transition: background 0.2s;
      width: 100%;
    }
    .btn-request:hover:not(:disabled) {
      background: var(--primary-dark);
    }
    .btn-request:disabled {
      background: #ccc;
      cursor: not-allowed;
    }
  `]
})
export class SkillCardComponent {
  @Input() skill!: Skill;
  @Output() selected = new EventEmitter<Skill>();

  onSelect(): void {
    if (this.skill.available) {
      this.selected.emit(this.skill);
    }
  }
}
