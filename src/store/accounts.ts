import { create } from "zustand";
import type { Account } from "@/types";
import { mockAccounts } from "@/features/accounts/data/mock-accounts";

interface AccountStore {
  accounts: Account[];

  addAccount: (account: Account) => void;

  updateAccount: (id: string, updated: Account) => void;

  getAccount: (id: string) => Account | undefined;
}

export const useAccountStore = create<AccountStore>((set, get) => ({
  accounts: mockAccounts,

  addAccount: (account) =>
    set((state) => ({
      accounts: [...state.accounts, account],
    })),

  updateAccount: (id, updated) =>
    set((state) => ({
      accounts: state.accounts.map((a) =>
        a.id === id ? updated : a
      ),
    })),

  getAccount: (id) =>
    get().accounts.find((a) => a.id === id),
}));