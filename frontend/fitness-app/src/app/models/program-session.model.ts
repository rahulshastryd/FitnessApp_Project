export interface ProgramSession {
    id: string;
    name: string;
    description: string;
    startTime:string; 
    endTime:string;// Duration in minutes
    trainerId: string;
    price: number;
    imageUrl?: string;
}
  