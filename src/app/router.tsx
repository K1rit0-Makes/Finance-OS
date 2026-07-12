import { Navigate, createBrowserRouter } from "react-router-dom";

import { AppShell } from "@/components/layout/app-shell";

import { AccountsPage } from "@/features/accounts/accounts-page";
import NewAccountPage from "@/features/accounts/new-account-page";

import { DashboardPage } from "@/features/dashboard/dashboard-page";
import { GoalsPage } from "@/features/goals/goals-page";
import { InsightsPage } from "@/features/insights/insights-page";
import { InvestmentsPage } from "@/features/investments/investments-page";
import { ReceivablesPage } from "@/features/receivables/receivables-page";
import { ReportsPage } from "@/features/reports/reports-page";
import { SettingsPage } from "@/features/settings/settings-page";

import TransactionsPage from "@/features/transactions/transactions-page";
import NewTransactionPage from "@/features/transactions/new-transaction-page";
import { EditTransactionPage } from "@/features/transactions/edit-transaction-page";
import { QuickAddTransactionPage } from "@/features/transactions/quick-add-transaction-page";
import { TransactionDetailPage } from "@/features/transactions/transaction-detail-page";

export const router = createBrowserRouter([
  {
    element: <AppShell />,
    children: [
      { index: true, element: <DashboardPage /> },

      // Transactions
      { path: "transactions", element: <TransactionsPage /> },
      { path: "transactions/new", element: <NewTransactionPage /> },
      { path: "transactions/quick-add", element: <QuickAddTransactionPage /> },
      { path: "transactions/:id", element: <TransactionDetailPage /> },
      { path: "transactions/:id/edit", element: <EditTransactionPage /> },

      // Accounts
      { path: "accounts", element: <AccountsPage /> },
      { path: "accounts/new", element: <NewAccountPage /> },

      // Other pages
      { path: "receivables", element: <ReceivablesPage /> },
      { path: "investments", element: <InvestmentsPage /> },
      { path: "reports", element: <ReportsPage /> },
      { path: "insights", element: <InsightsPage /> },
      { path: "goals", element: <GoalsPage /> },
      { path: "settings", element: <SettingsPage /> },

      { path: "*", element: <Navigate to="/" replace /> },
    ],
  },
]);