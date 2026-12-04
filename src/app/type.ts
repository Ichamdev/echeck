export interface Transaction {
    id: string;
    amount: number;
    emoji: string | null;
    description: string;
    createdAt: Date;
    budgetName: string;
    budgetId: string;
}

export interface Budgets {
    id: string;
    createdAt: Date;
    name: string;
    amount: number;
    emoji: string | null;
    transactions: Transaction[];
}