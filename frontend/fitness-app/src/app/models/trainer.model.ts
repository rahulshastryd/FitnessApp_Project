export interface Trainer {
    id: string;
    name: string;
    specialization: string;
    experience: number; // in years
    email: string;
    phone: string;
    imageUrl?: string;
}