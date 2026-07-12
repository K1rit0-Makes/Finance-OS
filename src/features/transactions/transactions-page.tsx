import { PageHeader } from "@/components/layout/page-header";

import TransactionStats from "./components/TransactionStats";
import TransactionTable from "./components/TransactionTable";

export default function TransactionsPage() {
  return (
    <>

      <PageHeader title="Transactions" />

      <div className="space-y-8 p-6">

        {/* ========================= */}
        {/* Top Statistics */}
        {/* ========================= */}

        <TransactionStats />

        {/* ========================= */}
        {/* Transactions Table */}
        {/* ========================= */}

        <TransactionTable />

      </div>

    </>
  );
}