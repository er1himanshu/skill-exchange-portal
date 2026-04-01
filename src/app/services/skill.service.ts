import { Injectable } from '@angular/core';
import { Skill } from '../models/skill.model';

export const SKILLS_DATA: Skill[] = [
  {
    id: 1,
    mentor: 'Alice Johnson',
    category: 'Programming',
    title: 'Python for Beginners',
    description: 'Learn Python programming from scratch. Covers variables, loops, functions, and basic OOP concepts with hands-on projects.',
    experience: '5 years',
    slots: 3,
    mode: 'Online',
    contact: 'alice@example.com',
    available: true
  },
  {
    id: 2,
    mentor: 'Bob Martinez',
    category: 'Programming',
    title: 'JavaScript & React',
    description: 'Master modern JavaScript and build dynamic UIs with React. Covers hooks, state management, and REST API integration.',
    experience: '7 years',
    slots: 2,
    mode: 'Online',
    contact: 'bob@example.com',
    available: true
  },
  {
    id: 3,
    mentor: 'Carol White',
    category: 'Design',
    title: 'UI/UX Design Fundamentals',
    description: 'Understand design thinking, wireframing, and prototyping using Figma. Learn about user research and usability testing.',
    experience: '6 years',
    slots: 4,
    mode: 'In-person',
    contact: 'carol@example.com',
    available: true
  },
  {
    id: 4,
    mentor: 'David Lee',
    category: 'Design',
    title: 'Graphic Design with Adobe Suite',
    description: 'Master Photoshop, Illustrator, and InDesign for professional graphic design. Create logos, brochures, and digital assets.',
    experience: '8 years',
    slots: 0,
    mode: 'In-person',
    contact: 'david@example.com',
    available: false
  },
  {
    id: 5,
    mentor: 'Eva Chen',
    category: 'Marketing',
    title: 'Digital Marketing Essentials',
    description: 'Learn SEO, SEM, social media marketing, and email campaigns. Analyze performance using Google Analytics and build a marketing plan.',
    experience: '4 years',
    slots: 5,
    mode: 'Online',
    contact: 'eva@example.com',
    available: true
  },
  {
    id: 6,
    mentor: 'Frank Brown',
    category: 'Marketing',
    title: 'Content Strategy & Copywriting',
    description: 'Craft compelling content for blogs, ads, and social media. Learn storytelling, brand voice, and content calendar planning.',
    experience: '5 years',
    slots: 0,
    mode: 'Online',
    contact: 'frank@example.com',
    available: false
  },
  {
    id: 7,
    mentor: 'Grace Kim',
    category: 'Data Science',
    title: 'Data Analysis with Python',
    description: 'Use pandas, numpy, and matplotlib for data analysis and visualization. Work with real-world datasets and derive actionable insights.',
    experience: '6 years',
    slots: 3,
    mode: 'Online',
    contact: 'grace@example.com',
    available: true
  },
  {
    id: 8,
    mentor: 'Henry Park',
    category: 'Data Science',
    title: 'Machine Learning Basics',
    description: 'Introduction to supervised and unsupervised learning using scikit-learn. Build and evaluate regression, classification, and clustering models.',
    experience: '5 years',
    slots: 2,
    mode: 'Online',
    contact: 'henry@example.com',
    available: true
  },
  {
    id: 9,
    mentor: 'Irene Scott',
    category: 'Business',
    title: 'Entrepreneurship & Startup',
    description: 'Learn how to validate ideas, create business models, and pitch to investors. Covers lean startup methodology and growth hacking.',
    experience: '10 years',
    slots: 6,
    mode: 'In-person',
    contact: 'irene@example.com',
    available: true
  },
  {
    id: 10,
    mentor: 'James Taylor',
    category: 'Business',
    title: 'Project Management (PMP)',
    description: 'Prepare for PMP certification with Agile, Scrum, and Waterfall methodologies. Manage scope, time, cost, and team effectively.',
    experience: '9 years',
    slots: 0,
    mode: 'Online',
    contact: 'james@example.com',
    available: false
  },
  {
    id: 11,
    mentor: 'Karen Davis',
    category: 'Language',
    title: 'Spanish for Beginners',
    description: 'Start speaking Spanish from day one. Covers greetings, daily conversations, grammar essentials, and cultural insights.',
    experience: '8 years',
    slots: 4,
    mode: 'Online',
    contact: 'karen@example.com',
    available: true
  },
  {
    id: 12,
    mentor: 'Liam Wilson',
    category: 'Language',
    title: 'Business English Communication',
    description: 'Enhance your professional English for emails, presentations, and meetings. Improve vocabulary, grammar, and communication confidence.',
    experience: '7 years',
    slots: 3,
    mode: 'Online',
    contact: 'liam@example.com',
    available: true
  }
];

@Injectable({
  providedIn: 'root'
})
export class SkillService {
  getSkills(): Promise<Skill[]> {
    return new Promise(resolve => {
      setTimeout(() => resolve(SKILLS_DATA), 300);
    });
  }

  getSkillById(id: number): Promise<Skill | undefined> {
    return new Promise(resolve => {
      setTimeout(() => resolve(SKILLS_DATA.find(s => s.id === id)), 100);
    });
  }

  getCategories(): string[] {
    return [...new Set(SKILLS_DATA.map(s => s.category))];
  }
}
