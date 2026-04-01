import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Skill } from '../../models/skill.model';
import { SkillService } from '../../services/skill.service';
import { RequestService } from '../../services/request.service';
import { SkillCardComponent } from '../../components/skill-card/skill-card.component';

@Component({
  selector: 'app-catalog',
  standalone: true,
  imports: [CommonModule, FormsModule, SkillCardComponent],
  template: `
    <div class="catalog-page">
      <div class="catalog-header">
        <h1>Skill Catalog</h1>
        <p>Discover sessions taught by experienced mentors across a range of domains.</p>
      </div>

      <div class="catalog-container">
        <div class="catalog-toolbar">
          <div class="search-box">
            <span class="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search by title, mentor, or category…"
              [(ngModel)]="searchQuery"
              (ngModelChange)="applyFilters()"
              class="search-input"
            />
          </div>
          <div class="filter-buttons">
            <button
              class="filter-btn"
              [class.active]="selectedCategory === 'All'"
              (click)="setCategory('All')">All</button>
            <button
              *ngFor="let cat of categories"
              class="filter-btn"
              [class.active]="selectedCategory === cat"
              (click)="setCategory(cat)">{{ cat }}</button>
          </div>
        </div>

        <div class="results-info" *ngIf="!loading">
          <span>Showing <strong>{{ filteredSkills.length }}</strong> of {{ skills.length }} sessions</span>
        </div>

        <div class="loading-state" *ngIf="loading">
          <div class="spinner"></div>
          <p>Loading skill catalog…</p>
        </div>

        <div class="skills-grid" *ngIf="!loading">
          <app-skill-card
            *ngFor="let skill of filteredSkills"
            [skill]="skill"
            (selected)="onSkillSelected($event)">
          </app-skill-card>
        </div>

        <div class="empty-state" *ngIf="!loading && filteredSkills.length === 0">
          <div class="empty-icon">🔎</div>
          <h3>No sessions found</h3>
          <p>Try adjusting your search or filter criteria.</p>
          <button class="btn-clear" (click)="clearFilters()">Clear Filters</button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .catalog-page {
      min-height: calc(100vh - 120px);
    }
    .catalog-header {
      background: linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%);
      color: #fff;
      padding: 3rem 1.5rem 2.5rem;
      text-align: center;
    }
    .catalog-header h1 {
      font-size: 2.2rem;
      font-weight: 800;
      margin: 0 0 0.5rem;
    }
    .catalog-header p { font-size: 1rem; opacity: 0.9; margin: 0; }
    .catalog-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 2rem 1.5rem;
    }
    .catalog-toolbar {
      display: flex;
      flex-direction: column;
      gap: 1rem;
      margin-bottom: 1.5rem;
    }
    .search-box {
      position: relative;
      max-width: 460px;
    }
    .search-icon {
      position: absolute;
      left: 0.85rem;
      top: 50%;
      transform: translateY(-50%);
      font-size: 1rem;
    }
    .search-input {
      width: 100%;
      padding: 0.7rem 1rem 0.7rem 2.5rem;
      border: 1px solid #dde3ec;
      border-radius: 8px;
      font-size: 0.9rem;
      outline: none;
      transition: border-color 0.2s;
      box-sizing: border-box;
    }
    .search-input:focus { border-color: var(--primary); }
    .filter-buttons {
      display: flex;
      gap: 0.5rem;
      flex-wrap: wrap;
    }
    .filter-btn {
      padding: 0.45rem 1rem;
      border-radius: 20px;
      border: 1.5px solid #dde3ec;
      background: #fff;
      color: #555;
      font-size: 0.85rem;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.2s;
    }
    .filter-btn:hover { border-color: var(--primary); color: var(--primary); }
    .filter-btn.active {
      background: var(--primary);
      border-color: var(--primary);
      color: #fff;
    }
    .results-info {
      font-size: 0.88rem;
      color: #666;
      margin-bottom: 1.25rem;
    }
    .loading-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 4rem;
      color: #888;
    }
    .spinner {
      width: 36px;
      height: 36px;
      border: 3px solid #e8edf2;
      border-top-color: var(--primary);
      border-radius: 50%;
      animation: spin 0.7s linear infinite;
      margin-bottom: 1rem;
    }
    @keyframes spin { to { transform: rotate(360deg); } }
    .skills-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1.5rem;
    }
    .empty-state {
      text-align: center;
      padding: 4rem 1rem;
      color: #888;
    }
    .empty-icon { font-size: 3rem; margin-bottom: 1rem; }
    .empty-state h3 { font-size: 1.2rem; color: var(--dark); margin-bottom: 0.5rem; }
    .btn-clear {
      margin-top: 1rem;
      padding: 0.55rem 1.25rem;
      background: var(--primary);
      color: #fff;
      border: none;
      border-radius: 8px;
      font-size: 0.9rem;
      font-weight: 600;
      cursor: pointer;
    }
    @media (max-width: 900px) {
      .skills-grid { grid-template-columns: repeat(2, 1fr); }
    }
    @media (max-width: 600px) {
      .skills-grid { grid-template-columns: 1fr; }
      .catalog-header h1 { font-size: 1.6rem; }
    }
  `]
})
export class CatalogComponent implements OnInit {
  skills: Skill[] = [];
  filteredSkills: Skill[] = [];
  categories: string[] = [];
  selectedCategory = 'All';
  searchQuery = '';
  loading = true;

  constructor(
    private skillService: SkillService,
    private requestService: RequestService,
    private router: Router
  ) {}

  async ngOnInit(): Promise<void> {
    this.skills = await this.skillService.getSkills();
    this.categories = this.skillService.getCategories();
    this.loading = false;
    this.applyFilters();
  }

  setCategory(cat: string): void {
    this.selectedCategory = cat;
    this.applyFilters();
  }

  applyFilters(): void {
    let result = this.skills;
    if (this.selectedCategory !== 'All') {
      result = result.filter(s => s.category === this.selectedCategory);
    }
    const q = this.searchQuery.trim().toLowerCase();
    if (q) {
      result = result.filter(s =>
        s.title.toLowerCase().includes(q) ||
        s.mentor.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q)
      );
    }
    this.filteredSkills = result;
  }

  clearFilters(): void {
    this.searchQuery = '';
    this.selectedCategory = 'All';
    this.applyFilters();
  }

  onSkillSelected(skill: Skill): void {
    this.requestService.setSelectedSkillId(skill.id);
    this.router.navigate(['/request']);
  }
}
