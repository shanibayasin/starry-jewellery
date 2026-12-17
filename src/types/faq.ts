export interface FaqCategory {
  id: string;
  name: string;
  displayOrder: number;
  isActive: boolean;
}

export interface FaqAnswerLink {
  label: string;
  href: string;
}

export interface FaqQuestion {
  id: string;
  categoryId: string;
  question: string;
  answer: string;
  links: FaqAnswerLink[];
  displayOrder: number;
  isActive: boolean;
  needsConfiguration: boolean;
}

export interface FaqContent {
  title: string;
  subtitle: string;
  categories: FaqCategory[];
  questions: FaqQuestion[];
  updatedAt?: string;
}
