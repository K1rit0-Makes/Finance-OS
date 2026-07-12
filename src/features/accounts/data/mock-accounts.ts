import type { Account } from "@/types";

export const mockAccounts: Account[] = [
  {
    id: "acc-001",
    name: "SBI Savings",
    type: "Savings",
    balance: 50000,
    openingBalance: 50000,
    bank: "State Bank of India",
    accountNumber: "XXXX1234",
    ifsc: "",
    notes: "Reserved for LIC payment on 17 July",
  },
  {
    id: "acc-002",
    name: "Indian Bank",
    type: "Savings",
    balance: 693,
    openingBalance: 693,
    bank: "Indian Bank",
    accountNumber: "XXXX5678",
    ifsc: "",
    notes: "",
  },
];