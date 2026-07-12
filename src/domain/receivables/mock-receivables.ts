import type { Receivable } from "@/types";

export const mockReceivables: Receivable[] = [
  {
    id: "REC001",
    person: "Arun",
    amount: 1600,
    dueDate: "2026-07-20",
    status: "Pending",
    notes: "Keyboard + Mouse payment",
  },
  {
    id: "REC002",
    person: "Karthik",
    amount: 362,
    dueDate: "2026-07-18",
    status: "Pending",
    notes: "Remaining amount after refund",
  },
];