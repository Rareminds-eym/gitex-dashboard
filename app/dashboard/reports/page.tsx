import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';

export default function ReportsPage() {
  const reports = [
    { id: 1, name: 'Visitor Summary', date: '2023-06-01', status: 'Generated' },
    { id: 2, name: 'Exhibitor Performance', date: '2023-06-01', status: 'Generating' },
    { id: 3, name: 'Revenue Analysis', date: '2023-05-01', status: 'Generated' },
    { id: 4, name: 'Traffic Sources', date: '2023-05-01', status: 'Generated' },
  ];

  return (
    <div className="py-6">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">Reports</h1>
        <p className="mt-1 text-sm text-gray-500">
          Generate and download detailed reports for your GITEX dashboard.
        </p>
      </div>

      <div className="mb-6">
        <Button variant="primary">Generate New Report</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reports.map((report) => (
          <Card key={report.id} title={report.name} className="flex flex-col">
            <div className="flex-grow">
              <p className="text-sm text-gray-500 mb-2">Generated on: {report.date}</p>
              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                report.status === 'Generated' 
                  ? 'bg-green-100 text-green-800' 
                  : 'bg-yellow-100 text-yellow-800'
              }`}>
                {report.status}
              </span>
            </div>
            <div className="mt-4 flex space-x-2">
              <Button variant="secondary" className="text-sm">View</Button>
              <Button variant="secondary" className="text-sm">Download</Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}