import { Topbar } from '../components/Topbar';
import { Download, FileText, Calendar } from 'lucide-react';

export function Reports() {
  const reports = [
    { name: 'Sales Report', description: 'Daily sales summary and trends', icon: FileText, color: '#2f6f3e' },
    { name: 'Inventory Report', description: 'Stock levels and movements', icon: FileText, color: '#1b7f79' },
    { name: 'Purchase Report', description: 'Purchase order history', icon: FileText, color: '#e07a1f' },
    { name: 'Customer Report', description: 'Customer analytics and insights', icon: FileText, color: '#2c5aa0' },
    { name: 'Financial Report', description: 'Revenue and profit analysis', icon: FileText, color: '#4d9c5d' },
    { name: 'Tax Report', description: 'GST and tax calculations', icon: FileText, color: '#e07a1f' },
  ];

  return (
    <div>
      <Topbar
        kicker="ANALYTICS"
        title="Reports"
        subtitle="Generate and download business reports"
      />

      <div className="p-8">
        <div className="grid grid-cols-3 gap-6">
          {reports.map((report, idx) => {
            const Icon = report.icon;
            return (
              <div
                key={idx}
                className="bg-card rounded-[14px] p-6 shadow-[0_8px_20px_rgba(28,52,31,0.08)] border-t-4 hover:shadow-[0_12px_28px_rgba(28,52,31,0.12)] transition-all"
                style={{ borderTopColor: report.color }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div
                    className="w-12 h-12 rounded-[10px] flex items-center justify-center"
                    style={{ backgroundColor: `${report.color}15` }}
                  >
                    <Icon className="w-6 h-6" style={{ color: report.color }} />
                  </div>
                  <button className="w-9 h-9 flex items-center justify-center rounded-md hover:bg-secondary transition-colors">
                    <Download className="w-4 h-4 text-muted-foreground" />
                  </button>
                </div>
                <h3 className="mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
                  {report.name}
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {report.description}
                </p>
                <button className="w-full h-[36px] border-2 border-border hover:border-primary hover:bg-secondary rounded-[8px] transition-all text-sm font-medium">
                  Generate Report
                </button>
              </div>
            );
          })}
        </div>

        {/* Date Range Selector */}
        <div className="mt-8 bg-card rounded-[14px] p-6 shadow-[0_8px_20px_rgba(28,52,31,0.08)]">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="mb-1" style={{ fontFamily: 'var(--font-heading)' }}>Custom Date Range</h3>
              <p className="text-sm text-muted-foreground">Select a date range for your reports</p>
            </div>
            <div className="flex items-center gap-4">
              <div>
                <label className="block text-xs text-muted-foreground mb-1">From</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    type="date"
                    className="w-[160px] h-[36px] pl-10 pr-3 rounded-[8px] border border-input bg-input-background focus:outline-none focus:ring-2 focus:ring-ring text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs text-muted-foreground mb-1">To</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    type="date"
                    className="w-[160px] h-[36px] pl-10 pr-3 rounded-[8px] border border-input bg-input-background focus:outline-none focus:ring-2 focus:ring-ring text-sm"
                  />
                </div>
              </div>
              <button className="h-[36px] px-6 bg-primary hover:bg-primary-hover text-primary-foreground rounded-[8px] transition-all font-medium mt-5">
                Apply
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
