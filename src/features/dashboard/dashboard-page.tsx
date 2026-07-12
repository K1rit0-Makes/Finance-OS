import { PageHeader } from "@/components/layout/page-header";
import DashboardOverview from "./components/DashboardOverview";

export function DashboardPage() {
  return (
    <>
      <PageHeader title="Dashboard" />
      <DashboardOverview />
    </>
  );
}