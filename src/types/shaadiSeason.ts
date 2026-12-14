export interface ShaadiSeasonCard {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  href: string;
  cardType: 'image' | 'cta';
  buttonLabel: string;
  sortOrder: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ShaadiSeasonSectionData {
  isEnabled: boolean;
  title: string;
  description: string;
  cards: ShaadiSeasonCard[];
}

export interface ShaadiSeasonCardInput {
  title: string;
  subtitle: string;
  image: string;
  href: string;
  cardType: 'image' | 'cta';
  buttonLabel: string;
  sortOrder?: number;
  isActive: boolean;
}
