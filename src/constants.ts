import { Category, CareLevel } from './types';

export const CATEGORIES: { value: Category; label: string }[] = [
  { value: 'succulent', label: 'Succulent' },
  { value: 'fern', label: 'Fern' },
  { value: 'flowering', label: 'Flowering' },
  { value: 'tropical', label: 'Tropical' },
  { value: 'bonsai', label: 'Bonsai' },
  { value: 'other', label: 'Other' },
];

export const CARE_LEVELS: { value: CareLevel; label: string }[] = [
  { value: 'easy', label: 'Easy' },
  { value: 'moderate', label: 'Moderate' },
  { value: 'difficult', label: 'Difficult' },
];
