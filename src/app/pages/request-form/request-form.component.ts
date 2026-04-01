import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { Skill, SkillRequest } from '../../models/skill.model';
import { SkillService, SKILLS_DATA } from '../../services/skill.service';
import { RequestService } from '../../services/request.service';

@Component({
  selector: 'app-request-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="form-page">
      <div class="form-header">
        <h1>Request a Session</h1>
        <p>Fill in your details and choose a skill session to get started.</p>
      </div>

      <div class="form-container">
        <div class="prefill-banner" *ngIf="prefilledSkill">
          <span>✅ Pre-filled from catalog: <strong>{{ prefilledSkill.title }}</strong> by {{ prefilledSkill.mentor }}</span>
        </div>

        <form #requestForm="ngForm" (ngSubmit)="onSubmit(requestForm)" novalidate>

          <fieldset class="form-section">
            <legend>Participant Details</legend>

            <div class="form-row">
              <div class="form-group">
                <label for="name">Full Name *</label>
                <input
                  id="name" name="name" type="text"
                  [(ngModel)]="formData.name"
                  required minlength="2"
                  #nameField="ngModel"
                  [class.invalid]="nameField.invalid && nameField.touched"
                  placeholder="e.g. Jane Smith"
                />
                <span class="error" *ngIf="nameField.invalid && nameField.touched">
                  Name is required (min 2 characters).
                </span>
              </div>

              <div class="form-group">
                <label for="age">Age *</label>
                <input
                  id="age" name="age" type="number"
                  [(ngModel)]="formData.age"
                  required min="10" max="99"
                  #ageField="ngModel"
                  [class.invalid]="ageField.invalid && ageField.touched"
                  placeholder="10–99"
                />
                <span class="error" *ngIf="ageField.invalid && ageField.touched">
                  Age must be between 10 and 99.
                </span>
              </div>
            </div>

            <div class="form-row">
              <div class="form-group">
                <label for="email">Email *</label>
                <input
                  id="email" name="email" type="email"
                  [(ngModel)]="formData.email"
                  required email
                  #emailField="ngModel"
                  [class.invalid]="emailField.invalid && emailField.touched"
                  placeholder="jane@example.com"
                />
                <span class="error" *ngIf="emailField.invalid && emailField.touched">
                  Please enter a valid email address.
                </span>
              </div>

              <div class="form-group">
                <label for="phone">Phone *</label>
                <input
                  id="phone" name="phone" type="tel"
                  [(ngModel)]="formData.phone"
                  required pattern="[0-9]{7,15}"
                  #phoneField="ngModel"
                  [class.invalid]="phoneField.invalid && phoneField.touched"
                  placeholder="7–15 digits"
                />
                <span class="error" *ngIf="phoneField.invalid && phoneField.touched">
                  Phone must be 7–15 digits.
                </span>
              </div>
            </div>
          </fieldset>

          <fieldset class="form-section">
            <legend>Session Details</legend>

            <div class="form-row">
              <div class="form-group">
                <label for="category">Category</label>
                <select
                  id="category" name="category"
                  [(ngModel)]="selectedCategory"
                  (ngModelChange)="onCategoryChange()">
                  <option value="">— All Categories —</option>
                  <option *ngFor="let cat of categories" [value]="cat">{{ cat }}</option>
                </select>
              </div>

              <div class="form-group">
                <label for="skillId">Skill / Session *</label>
                <select
                  id="skillId" name="skillId"
                  [(ngModel)]="formData.skillId"
                  required
                  (ngModelChange)="onSkillChange()"
                  #skillField="ngModel"
                  [class.invalid]="skillField.invalid && skillField.touched">
                  <option value="">— Select a skill —</option>
                  <option
                    *ngFor="let s of filteredSkills"
                    [value]="s.id"
                    [disabled]="!s.available">
                    {{ s.title }} ({{ s.mentor }}){{ !s.available ? ' — Full' : '' }}
                  </option>
                </select>
                <span class="error" *ngIf="skillField.invalid && skillField.touched">
                  Please select a skill session.
                </span>
              </div>
            </div>

            <div class="form-row" *ngIf="chosenSkill">
              <div class="chosen-skill-info">
                <span class="info-item">📅 Experience: {{ chosenSkill.experience }}</span>
                <span class="info-item">🎯 Slots: {{ chosenSkill.slots }}</span>
                <span class="info-item">{{ chosenSkill.mode === 'Online' ? '💻' : '🏢' }} {{ chosenSkill.mode }}</span>
                <span class="info-item">📧 {{ chosenSkill.contact }}</span>
              </div>
            </div>

            <div class="form-row">
              <div class="form-group">
                <label for="slot">Preferred Slot *</label>
                <select
                  id="slot" name="slot"
                  [(ngModel)]="formData.slot"
                  required
                  #slotField="ngModel"
                  [class.invalid]="slotField.invalid && slotField.touched">
                  <option value="">— Select a slot —</option>
                  <option value="Weekday Morning (9–12)">Weekday Morning (9–12)</option>
                  <option value="Weekday Afternoon (13–17)">Weekday Afternoon (13–17)</option>
                  <option value="Weekday Evening (18–21)">Weekday Evening (18–21)</option>
                  <option value="Weekend Morning (9–12)">Weekend Morning (9–12)</option>
                  <option value="Weekend Afternoon (13–17)">Weekend Afternoon (13–17)</option>
                </select>
                <span class="error" *ngIf="slotField.invalid && slotField.touched">
                  Please select a preferred slot.
                </span>
              </div>

              <div class="form-group">
                <label for="mode">Preferred Mode *</label>
                <select
                  id="mode" name="mode"
                  [(ngModel)]="formData.mode"
                  required
                  #modeField="ngModel"
                  [class.invalid]="modeField.invalid && modeField.touched">
                  <option value="">— Select mode —</option>
                  <option value="Online">Online</option>
                  <option value="In-person">In-person</option>
                </select>
                <span class="error" *ngIf="modeField.invalid && modeField.touched">
                  Please select a mode.
                </span>
              </div>
            </div>
          </fieldset>

          <fieldset class="form-section">
            <legend>Learning Goal</legend>
            <div class="form-group">
              <label for="goal">Describe your learning goal *</label>
              <textarea
                id="goal" name="goal"
                [(ngModel)]="formData.goal"
                required minlength="20"
                #goalField="ngModel"
                [class.invalid]="goalField.invalid && goalField.touched"
                rows="4"
                placeholder="What do you hope to achieve from this session? (min 20 characters)"
              ></textarea>
              <div class="goal-footer">
                <span class="error" *ngIf="goalField.invalid && goalField.touched">
                  Goal is required (min 20 characters).
                </span>
                <span class="char-count" [class.warn]="formData.goal.length < 20 && formData.goal.length > 0">
                  {{ formData.goal.length }} / 20 min
                </span>
              </div>
            </div>
          </fieldset>

          <div class="form-actions">
            <button type="button" class="btn-secondary" (click)="resetForm(requestForm)">Reset</button>
            <button type="submit" class="btn-primary" [disabled]="submitting">
              <span *ngIf="submitting" class="btn-spinner"></span>
              {{ submitting ? 'Submitting…' : 'Submit Request' }}
            </button>
          </div>

          <div class="form-error-banner" *ngIf="showValidationError">
            ⚠️ Please fix the errors above before submitting.
          </div>

        </form>
      </div>
    </div>
  `,
  styles: [`
    .form-page { min-height: calc(100vh - 120px); }
    .form-header {
      background: linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%);
      color: #fff;
      padding: 3rem 1.5rem 2.5rem;
      text-align: center;
    }
    .form-header h1 { font-size: 2rem; font-weight: 800; margin: 0 0 0.5rem; }
    .form-header p { font-size: 1rem; opacity: 0.9; margin: 0; }
    .form-container {
      max-width: 760px;
      margin: 2rem auto;
      padding: 0 1.5rem 3rem;
    }
    .prefill-banner {
      background: #dcfce7;
      border: 1px solid #86efac;
      border-radius: 8px;
      padding: 0.75rem 1rem;
      font-size: 0.9rem;
      color: #15803d;
      margin-bottom: 1.5rem;
    }
    .form-section {
      border: 1px solid #e8edf2;
      border-radius: 12px;
      padding: 1.5rem;
      margin-bottom: 1.5rem;
      background: #fff;
    }
    .form-section legend {
      font-size: 1rem;
      font-weight: 700;
      color: var(--primary);
      padding: 0 0.5rem;
    }
    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
      margin-bottom: 0.25rem;
    }
    .form-group {
      display: flex;
      flex-direction: column;
      gap: 0.35rem;
      margin-bottom: 0.75rem;
    }
    label { font-size: 0.88rem; font-weight: 600; color: #444; }
    input, select, textarea {
      padding: 0.65rem 0.85rem;
      border: 1.5px solid #dde3ec;
      border-radius: 8px;
      font-size: 0.9rem;
      outline: none;
      transition: border-color 0.2s;
      font-family: inherit;
      background: #fff;
    }
    input:focus, select:focus, textarea:focus { border-color: var(--primary); }
    input.invalid, select.invalid, textarea.invalid { border-color: #ef4444; }
    textarea { resize: vertical; }
    .error { font-size: 0.8rem; color: #ef4444; }
    .chosen-skill-info {
      grid-column: 1 / -1;
      background: #f0f7ff;
      border: 1px solid #bfdbfe;
      border-radius: 8px;
      padding: 0.75rem 1rem;
      display: flex;
      gap: 1.25rem;
      flex-wrap: wrap;
      font-size: 0.85rem;
      color: #1e40af;
      margin-bottom: 0.5rem;
    }
    .goal-footer {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
    }
    .char-count { font-size: 0.78rem; color: #aaa; }
    .char-count.warn { color: #f59e0b; }
    .form-actions {
      display: flex;
      justify-content: flex-end;
      gap: 1rem;
      margin-top: 0.5rem;
    }
    .btn-primary, .btn-secondary {
      padding: 0.7rem 1.75rem;
      border-radius: 8px;
      font-size: 0.95rem;
      font-weight: 600;
      cursor: pointer;
      border: none;
      transition: background 0.2s;
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }
    .btn-primary { background: var(--primary); color: #fff; }
    .btn-primary:hover:not(:disabled) { background: var(--primary-dark); }
    .btn-primary:disabled { background: #aaa; cursor: not-allowed; }
    .btn-secondary { background: #f1f5f9; color: #555; border: 1px solid #dde3ec; }
    .btn-secondary:hover { background: #e2e8f0; }
    .btn-spinner {
      width: 16px; height: 16px;
      border: 2px solid rgba(255,255,255,0.4);
      border-top-color: #fff;
      border-radius: 50%;
      animation: spin 0.7s linear infinite;
      display: inline-block;
    }
    @keyframes spin { to { transform: rotate(360deg); } }
    .form-error-banner {
      margin-top: 0.75rem;
      background: #fee2e2;
      border: 1px solid #fca5a5;
      border-radius: 8px;
      padding: 0.7rem 1rem;
      font-size: 0.88rem;
      color: #991b1b;
      text-align: center;
    }
    @media (max-width: 600px) {
      .form-row { grid-template-columns: 1fr; }
      .form-actions { flex-direction: column; }
      .btn-primary, .btn-secondary { width: 100%; justify-content: center; }
    }
  `]
})
export class RequestFormComponent implements OnInit {
  categories: string[] = [];
  allSkills: Skill[] = [];
  filteredSkills: Skill[] = [];
  selectedCategory = '';
  chosenSkill: Skill | null = null;
  prefilledSkill: Skill | null = null;
  submitting = false;
  showValidationError = false;

  formData: SkillRequest = {
    name: '',
    age: 0,
    email: '',
    phone: '',
    skillId: 0,
    skillTitle: '',
    mentor: '',
    slot: '',
    mode: '',
    goal: ''
  };

  constructor(
    private skillService: SkillService,
    private requestService: RequestService,
    private router: Router
  ) {}

  async ngOnInit(): Promise<void> {
    this.allSkills = await this.skillService.getSkills();
    this.categories = this.skillService.getCategories();
    this.filteredSkills = this.allSkills.filter(s => s.available);

    const preselectedId = this.requestService.selectedSkillId;
    if (preselectedId) {
      const skill = this.allSkills.find(s => s.id === preselectedId);
      if (skill) {
        this.prefilledSkill = skill;
        this.formData.skillId = skill.id;
        this.selectedCategory = skill.category;
        this.onCategoryChange();
        this.chosenSkill = skill;
        this.formData.mode = skill.mode;
      }
    }
  }

  onCategoryChange(): void {
    this.filteredSkills = this.selectedCategory
      ? this.allSkills.filter(s => s.category === this.selectedCategory)
      : this.allSkills.filter(s => s.available);

    if (this.formData.skillId && !this.filteredSkills.some(s => s.id === +this.formData.skillId)) {
      this.formData.skillId = 0;
      this.chosenSkill = null;
    } else {
      this.chosenSkill = this.filteredSkills.find(s => s.id === +this.formData.skillId) || null;
    }
  }

  onSkillChange(): void {
    this.chosenSkill = this.allSkills.find(s => s.id === +this.formData.skillId) || null;
    if (this.chosenSkill) {
      this.formData.mode = this.chosenSkill.mode;
    }
  }

  async onSubmit(form: NgForm): Promise<void> {
    if (form.invalid) {
      form.control.markAllAsTouched();
      this.showValidationError = true;
      return;
    }
    this.showValidationError = false;
    this.submitting = true;
    const skill = this.allSkills.find(s => s.id === +this.formData.skillId);
    if (skill) {
      this.formData.skillTitle = skill.title;
      this.formData.mentor = skill.mentor;
    }
    await this.requestService.submitRequest({ ...this.formData });
    this.submitting = false;
    this.router.navigate(['/summary']);
  }

  resetForm(form: NgForm): void {
    form.resetForm();
    this.formData = {
      name: '', age: 0, email: '', phone: '',
      skillId: 0, skillTitle: '', mentor: '',
      slot: '', mode: '', goal: ''
    };
    this.selectedCategory = '';
    this.chosenSkill = null;
    this.prefilledSkill = null;
    this.filteredSkills = this.allSkills.filter(s => s.available);
    this.showValidationError = false;
    this.requestService.clearRequest();
  }
}
