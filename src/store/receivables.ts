import { create } from "zustand";

import type { Receivable } from "@/types";
import { mockReceivables } from "@/features/receivables/data/mock-receivables";

interface ReceivableStore {
  receivables: Receivable[];

  addReceivable: (receivable: Receivable) => void;

  updateReceivable: (id: string, updated: Receivable) => void;

  getReceivable: (id: string) => Receivable | undefined;
}

export const useReceivableStore = create<ReceivableStore>((set, get) => ({
  receivables: mockReceivables,

  addReceivable: (receivable) =>
    set((state) => ({
      receivables: [...state.receivables, receivable],
    })),

  updateReceivable: (id, updated) =>
    set((state) => ({
      receivables: state.receivables.map((r) =>
        r.id === id ? updated : r
      ),
    })),

  getReceivable: (id) =>
    get().receivables.find((r) => r.id === id),
}));