export type CareLevel = 'easy' | 'moderate' | 'difficult';
export type Category = 'succulent' | 'fern' | 'flowering' | 'tropical' | 'bonsai' | 'other';

export interface Plant {
  id: string;
  image: string;
  name: string;
  category: Category;
  description: string;
  careLevel: CareLevel;
  wateringFrequency: string;
  lastWateredDate: string;
  nextWateringDate: string;
  healthStatus: string;
  userEmail: string;
  userName: string;
  createdAt: number;
}

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  photoURL: string;
  role: 'user' | 'admin';
}
