export interface Account {
  id: string;
  name: string;
  type: "Savings" | "Current" | "Cash" | "Credit Card";
  balance: number;
  openingBalance: number;
  bank: string;
  accountNumber: string;
  ifsc: string;
  notes: string;
}