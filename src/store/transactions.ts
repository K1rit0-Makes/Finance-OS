import { create } from "zustand";

import { mockTransactions } from "@/features/transactions/data/mock-transactions";

import type { Transaction } from "@/types";

interface TransactionStore {
  transactions: Transaction[];

  addTransaction: (
    transaction: Transaction
  ) => void;

  updateTransaction: (
    id: string,
    updated: Transaction
  ) => void;

  getTransaction: (
    id: string
  ) => Transaction | undefined;

  updateLoanPayment: (
    id: string,
    amount: number
  ) => void;

  markLoanCompleted: (
    id: string
  ) => void;
}

export const useTransactionStore =
create<TransactionStore>((set, get) => ({

  transactions: mockTransactions,

  addTransaction: (transaction) =>
    set((state) => ({

      transactions: [
        transaction,
        ...state.transactions,
      ],

    })),

  updateTransaction: (id, updated) =>
    set((state) => ({

      transactions: state.transactions.map((t) =>
        t.id === id
          ? updated
          : t
      ),

    })),

  getTransaction: (id) =>
    get().transactions.find(
      (t) => t.id === id
    ),

  updateLoanPayment: (
    id,
    amount
  ) =>
    set((state) => ({

      transactions: state.transactions.map((t) => {

        if (t.id !== id) return t;

        const paid =
          (t.paidAmount ?? 0) + amount;

        const completed =
          paid >= t.amount;

        return {

          ...t,

          paidAmount: Math.min(
            paid,
            t.amount
          ),

          status: completed
            ? "Completed"
            : "Pending",

          completedAt: completed
            ? new Date().toISOString()
            : undefined,

        };

      }),

    })),

  markLoanCompleted: (
    id
  ) =>
    set((state) => ({

      transactions: state.transactions.map((t) => {

        if (t.id !== id)
          return t;

        return {

          ...t,

          paidAmount: t.amount,

          status: "Completed",

          completedAt:
            new Date().toISOString(),

        };

      }),

    })),

}));