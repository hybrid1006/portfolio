export interface Project {
    id: number;
    title: string;
    company: string;
    period: string;
    stack: string[];
    description: string[];
    summary: string;
}

export interface Skill {
    category: string;
    items: string[];
}