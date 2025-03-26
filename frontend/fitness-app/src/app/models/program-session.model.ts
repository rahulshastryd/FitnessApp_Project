import { Trainer } from "./trainer.model";

export interface ProgramSession {
    id: string;
    name: string;
    description: string;
    startTime:string; 
    endTime:string;// Duration in minutes
    trainerId: string;
    trainer: Trainer
    price: number;
    imageUrl?: string;
}
  