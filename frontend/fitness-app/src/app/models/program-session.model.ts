export interface ProgramSession {
    id: string;
    name: string;
    description: string;
    duration: number; // Duration in minutes
    trainerId: string;
    price: number;
    imageUrl?: string;
}
  