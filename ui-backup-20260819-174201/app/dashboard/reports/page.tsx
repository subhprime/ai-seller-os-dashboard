import ReportsHeader from "@/components/reports/reports-header";
import ReportsFilters from "@/components/reports/reports-filters";
import ReportSummary from "@/components/reports/report-summary";
import ReportsTable from "@/components/reports/reports-table";
import ExportButtons from "@/components/reports/export-buttons";

export default function ReportsPage() {
  return (
    <div className="space-y-6 p-6">
      <ReportsHeader />
      <ReportsFilters />
      <ReportSummary />
      <ReportsTable />
      <ExportButtons />
    </div>
  );
}
