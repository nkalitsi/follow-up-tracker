export interface Interaction {
    id: string;
    name: string; 
    lastInteractionAt: string;
    followUpAt: string;
    summary?: string;
    notes?: string;
    followedUp: boolean;
}