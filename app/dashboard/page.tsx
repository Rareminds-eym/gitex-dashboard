import Card from '@/components/ui/Card';
import { formatCurrency, formatNumber } from '@/utils/format';

export default function DashboardPage() {
  // Mock data - in a real app, this would come from an API
  const dashboardData = {
    visitors: 12361,
    exhibitors: 1248,
    revenue: 24569,
  };

  return (
    <div className="py-6">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">Dashboard</h1>
        <p className="mt-1 text-sm text-gray-500">
          Welcome to your GITEX dashboard overview.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card title="Total Visitors">
          <p className="text-3xl font-bold text-blue-600">{formatNumber(dashboardData.visitors)}</p>
          <p className="mt-2 text-sm text-gray-500">+12% from last month</p>
        </Card>

        <Card title="Exhibitors">
          <p className="text-3xl font-bold text-green-600">{formatNumber(dashboardData.exhibitors)}</p>
          <p className="mt-2 text-sm text-gray-500">+5% from last month</p>
        </Card>

        <Card title="Revenue">
          <p className="text-3xl font-bold text-purple-600">{formatCurrency(dashboardData.revenue)}</p>
          <p className="mt-2 text-sm text-gray-500">+8% from last month</p>
        </Card>
      </div>

      <div className="mt-6">
        <Card title="Recent Activity" className="h-96">
          <div className="flex items-center justify-center h-full">
            <p className="text-gray-500">Activity chart will be displayed here</p>
          </div>
        </Card>
      </div>
    </div>
  );
}