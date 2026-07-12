export type TransactionType =
  | "income"
  | "expense"
  | "investment"
  | "loan-given"
  | "loan-taken";

export type LoanStatus =
  | "Pending"
  | "Completed";

export interface Transaction {
  id: string;

  title: string;

  amount: number;

  type: TransactionType;

  category: string;

  account: string;

  date: string;

  notes?: string;

  /*
   * Loan fields
   */

  person?: string;

  paidAmount?: number;

  status?: LoanStatus;

  completedAt?: string;
}