import OverviewStats from "@/components/overview-stats";
import ReportCharts from "@/components/report-charts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">
          Dashboard
        </h1>
        <p className="text-muted-foreground">
          An overview of your pharmaceutical inventory.
        </p>
      </div>

      <OverviewStats />

      <Card>
        <CardHeader>
          <CardTitle>Products per Laboratory</CardTitle>
        </CardHeader>
        <CardContent>
          <ReportCharts />
        </CardContent>
      </Card>
    </div>
  );
}
