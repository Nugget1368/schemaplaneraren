export enum Role{
    Fastis = 'fastis',
    Sekond = 'sekond',
    Guide = 'guide',
    Logistic = 'värd'
}

export interface Employee {
    id: number;
    name: string;
    role: Role;
}

export interface Task {
    id: number;
    name: string;
    allowedRoles: Role[] | 'all';
    probability: number;
    color: string;
}