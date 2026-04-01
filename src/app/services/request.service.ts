import { Injectable } from '@angular/core';
import { SkillRequest } from '../models/skill.model';

@Injectable({
  providedIn: 'root'
})
export class RequestService {
  private _selectedSkillId: number | null = null;
  private _submittedRequest: SkillRequest | null = null;

  get selectedSkillId(): number | null {
    return this._selectedSkillId;
  }

  setSelectedSkillId(id: number | null): void {
    this._selectedSkillId = id;
  }

  get submittedRequest(): SkillRequest | null {
    return this._submittedRequest;
  }

  submitRequest(request: SkillRequest): Promise<string> {
    return new Promise(resolve => {
      setTimeout(() => {
        const refCode = 'SKL-' + Math.random().toString(36).substring(2, 8).toUpperCase();
        request.refCode = refCode;
        request.submittedAt = new Date().toLocaleString();
        this._submittedRequest = request;
        resolve(refCode);
      }, 500);
    });
  }

  clearRequest(): void {
    this._selectedSkillId = null;
    this._submittedRequest = null;
  }
}
