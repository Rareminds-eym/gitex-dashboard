import Card from '@/components/ui/Card';

export default function AnalyticsPage() {
  return (
    <div className="py-6">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">Analytics</h1>
        <p className="mt-1 text-sm text-gray-500">
          Detailed analytics and insights for your GITEX dashboard.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Visitor Statistics">
          <div className="h-64 flex items-center justify-center">
            <p className="text-gray-500">Visitor chart will be displayed here</p>
          </div>
        </Card>

        <Card title="Exhibitor Performance">
          <div className="h-64 flex items-center justify-center">
            <p className="text-gray-500">Exhibitor performance chart will be displayed here</p>
          </div>
        </Card>
      </div>

      <div className="mt-6">
        <Card title="Detailed Reports">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Metric
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Value
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Change
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    Total Visitors
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    12,361
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-green-600">
                    +12%
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    Exhibitors
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    1,248
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-green-600">
                    +5%
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    Revenue
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    $24,569
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-green-600">
                    +8%
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
}