import type { Transaction } from "@/types";

export const mockTransactions: Transaction[] = [
  {
    id: "TXN001",
    title: "July Salary",
    amount: 68000,
    type: "income",
    category: "Salary",
    account: "SBI",
    date: "2026-07-01",
  },

  {
    id: "TXN002",
    title: "Hostel Rent",
    amount: 8000,
    type: "expense",
    category: "Housing",
    account: "SBI",
    date: "2026-07-02",
  },

  {
    id: "TXN003",
    title: "Mess Food",
    amount: 2400,
    type: "expense",
    category: "Food",
    account: "Indian Bank",
    date: "2026-07-03",
  },

  {
    id: "TXN004",
    title: "Steam Purchase",
    amount: 1200,
    type: "expense",
    category: "Entertainment",
    account: "SBI",
    date: "2026-07-03",
  },

  {
    id: "TXN005",
    title: "Laptop SSD",
    amount: 6500,
    type: "expense",
    category: "Electronics",
    account: "Indian Bank",
    date: "2026-07-04",
  },

  {
    id: "TXN006",
    title: "Freelance Payment",
    amount: 15000,
    type: "income",
    category: "Freelancing",
    account: "Indian Bank",
    date: "2026-07-05",
  },

  {
    id: "TXN007",
    title: "Mutual Fund SIP",
    amount: 5000,
    type: "investment",
    category: "Investment",
    account: "SBI",
    date: "2026-07-05",
  },

  {
    id: "TXN008",
    title: "NIFTY ETF",
    amount: 3000,
    type: "investment",
    category: "Investment",
    account: "Indian Bank",
    date: "2026-07-06",
  },

  {
    id: "TXN009",
    title: "Fuel",
    amount: 1200,
    type: "expense",
    category: "Transport",
    account: "SBI",
    date: "2026-07-06",
  },

  {
    id: "TXN010",
    title: "Amazon Shopping",
    amount: 3200,
    type: "expense",
    category: "Shopping",
    account: "Indian Bank",
    date: "2026-07-07",
  },

  {
    id: "TXN011",
    title: "Internet Recharge",
    amount: 999,
    type: "expense",
    category: "Utilities",
    account: "SBI",
    date: "2026-07-07",
  },

  {
    id: "TXN012",
    title: "Medical Expense",
    amount: 1500,
    type: "expense",
    category: "Healthcare",
    account: "Indian Bank",
    date: "2026-07-08",
  },

  {
    id: "TXN013",
    title: "Loan to Rahul",
    amount: 2000,
    type: "loan-given",
    category: "Loan",
    account: "SBI",
    date: "2026-07-09",
  },

  {
    id: "TXN014",
    title: "Borrowed from Vinay",
    amount: 5000,
    type: "loan-taken",
    category: "Loan",
    account: "Indian Bank",
    date: "2026-07-09",
  },
];