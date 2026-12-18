export const CATEGORY_AUDIENCES = ['Women', 'Men', 'Youth', 'Curated'] as const;

export type CategoryAudience = (typeof CATEGORY_AUDIENCES)[number];

export const MAX_CATEGORY_CHILDREN = 50;
