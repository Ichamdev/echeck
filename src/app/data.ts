import { Budgets } from "./type";

const budgets: Budgets[] = [
  {
    id: "budget-001",
    createdAt: new Date("2026-11-01"),
    name: "Alimentation",
    amount: 150000,
    emoji: "🍔",
    transactions: [
      {
        id: "trans-001",
        amount: 15000,
        emoji: "🛒",
        description: "Courses au supermarché",
        createdAt: new Date("2026-11-02"),
        budgetName: "Alimentation",
        budgetId: "budget-001"
      },
      {
        id: "trans-002",
        amount: 8500,
        emoji: "🥖",
        description: "Achat de pain et lait",
        createdAt: new Date("2026-11-05"),
        budgetName: "Alimentation",
        budgetId: "budget-001"
      }
    ]
  },
  {
    id: "budget-002",
    createdAt: new Date("2026-11-01"),
    name: "Transport",
    amount: 50000,
    emoji: "🚗",
    transactions: [
      {
        id: "trans-003",
        amount: 3000,
        emoji: "🚕",
        description: "Course en taxi",
        createdAt: new Date("2026-11-03"),
        budgetName: "Transport",
        budgetId: "budget-002"
      },
      {
        id: "trans-004",
        amount: 10000,
        emoji: "⛽",
        description: "Carburant",
        createdAt: new Date("2026-11-07"),
        budgetName: "Transport",
        budgetId: "budget-002"
      }
    ]
  },
  {
    id: "budget-003",
    createdAt: new Date("2026-11-02"),
    name: "Divertissement",
    amount: 75000,
    emoji: "🎮",
    transactions: [
      {
        id: "trans-005",
        amount: 10000,
        emoji: "🎬",
        description: "Sortie au cinéma",
        createdAt: new Date("2026-11-09"),
        budgetName: "Divertissement",
        budgetId: "budget-003"
      },
      {
        id: "trans-006",
        amount: 7500,
        emoji: "🎮",
        description: "Abonnement jeux vidéo",
        createdAt: new Date("2026-11-12"),
        budgetName: "Divertissement",
        budgetId: "budget-003"
      }
    ]
  },
  {
    id: "budget-004",
    createdAt: new Date("2026-11-03"),
    name: "Santé",
    amount: 100000,
    emoji: "🏥",
    transactions: [
      {
        id: "trans-007",
        amount: 15000,
        emoji: "💊",
        description: "Achat de médicaments",
        createdAt: new Date("2026-11-10"),
        budgetName: "Santé",
        budgetId: "budget-004"
      },
      {
        id: "trans-008",
        amount: 10000,
        emoji: "🩺",
        description: "Consultation médicale",
        createdAt: new Date("2026-11-15"),
        budgetName: "Santé",
        budgetId: "budget-004"
      }
    ]
  },
  {
    id: "budget-005",
    createdAt: new Date("2026-11-04"),
    name: "Épargne",
    amount: 200000,
    emoji: "💰",
    transactions: [
      {
        id: "trans-009",
        amount: 50000,
        emoji: "🏦",
        description: "Versement mensuel",
        createdAt: new Date("2026-11-16"),
        budgetName: "Épargne",
        budgetId: "budget-005"
      }
    ]
  },
  {
    id: "budget-006",
    createdAt: new Date("2026-11-05"),
    name: "Shopping",
    amount: 120000,
    emoji: "🛍️",
    transactions: [
      {
        id: "trans-010",
        amount: 25000,
        emoji: "👕",
        description: "Achat de vêtements",
        createdAt: new Date("2026-11-17"),
        budgetName: "Shopping",
        budgetId: "budget-006"
      },
      {
        id: "trans-011",
        amount: 18000,
        emoji: "👟",
        description: "Achat de chaussures",
        createdAt: new Date("2026-11-20"),
        budgetName: "Shopping",
        budgetId: "budget-006"
      }
    ]
  }
];

export default budgets;