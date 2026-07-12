import { useNavigate, useParams } from "react-router-dom";

import { PageHeader } from "@/components/layout/page-header";
import TransactionForm from "./components/TransactionForm";
import { useTransactionStore } from "@/store/transactions";

export function EditTransactionPage() {
  const { id } = useParams();

  const navigate = useNavigate();

  const transaction = useTransactionStore((state) =>
    state.getTransaction(id!)
  );

  const updateTransaction = useTransactionStore(
    (state) => state.updateTransaction
  );

  if (!transaction) {
    return (
      <>
        <PageHeader title="Transaction Not Found" />

        <div className="p-6 text-red-400">
          Transaction not found.
        </div>
      </>
    );
  }

  return (
    <>
      <PageHeader title="Edit Transaction" />

      <div className="p-6">
        <TransactionForm
          initial={transaction}
          onSubmit={(updated) => {
            updateTransaction(transaction.id, updated);

            navigate(`/transactions/${transaction.id}`);
          }}
        />
      </div>
    </>
  );
}