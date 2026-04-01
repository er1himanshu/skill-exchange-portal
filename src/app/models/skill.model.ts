export interface Skill {
  id: number;
  mentor: string;
  category: string;
  title: string;
  description: string;
  experience: string;
  slots: number;
  mode: string;
  contact: string;
  available: boolean;
}

export interface SkillRequest {
  name: string;
  age: number;
  email: string;
  phone: string;
  skillId: number;
  skillTitle: string;
  mentor: string;
  slot: string;
  mode: string;
  goal: string;
  refCode?: string;
  submittedAt?: string;
}
