import { useNavigate } from "react-router-dom";

import { PageHeader } from "@/components/layout/page-header";

import TransactionForm from "./components/TransactionForm";

import { useTransactionStore } from "@/store/transactions";

export default function NewTransactionPage() {
  const navigate = useNavigate();

  const addTransaction = useTransactionStore(
    (state) => state.addTransaction
  );

  return (
    <>
      <PageHeader title="New Transaction" />

      <div className="p-6">

        <TransactionForm
          onSubmit={(transaction) => {
            addTransaction(transaction);

            navigate("/transactions");
          }}
        />

      </div>
    </>
  );
}