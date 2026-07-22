import { Topbar } from '../components/Topbar';
import { Plus, Phone, Mail } from 'lucide-react';

export function Customers() {
  const customers = [
    { id: 1, name: 'Rajesh Kumar', phone: '+91 98765 43210', email: 'rajesh@example.com', totalPurchases: 45230, visits: 12 },
    { id: 2, name: 'Priya Sharma', phone: '+91 98765 43211', email: 'priya@example.com', totalPurchases: 32150, visits: 8 },
    { id: 3, name: 'Amit Patel', phone: '+91 98765 43212', email: 'amit@example.com', totalPurchases: 28900, visits: 10 },
    { id: 4, name: 'Sneha Reddy', phone: '+91 98765 43213', email: 'sneha@example.com', totalPurchases: 19500, visits: 6 },
    { id: 5, name: 'Vikram Singh', phone: '+91 98765 43214', email: 'vikram@example.com', totalPurchases: 15800, visits: 5 },
  ];

  return (
    <div>
      <Topbar
        kicker="CRM"
        title="Customers"
        subtitle="Manage your customer relationships"
        metaPills={[
          { label: 'Total Customers', value: '89' },
        ]}
        action={
          <button className="h-[40px] px-4 bg-primary hover:bg-primary-hover text-primary-foreground rounded-[10px] transition-all flex items-center gap-2 font-medium">
            <Plus className="w-4 h-4" />
            Add Customer
          </button>
        }
      />

      <div className="p-8">
        <div className="bg-card rounded-[14px] shadow-[0_8px_20px_rgba(28,52,31,0.08)] overflow-hidden">
          <div className="bg-gradient-to-r from-primary to-primary-hover text-white px-6 py-3">
            <div className="grid grid-cols-6 gap-4 text-sm font-semibold" style={{ fontFamily: 'var(--font-heading)' }}>
              <div className="col-span-2">Customer Name</div>
              <div>Contact</div>
              <div className="text-right">Total Purchases</div>
              <div className="text-center">Visits</div>
              <div className="text-center">Actions</div>
            </div>
          </div>

          <div>
            {customers.map((customer, idx) => (
              <div
                key={customer.id}
                className={`grid grid-cols-6 gap-4 px-6 py-4 items-center border-b border-border hover:bg-secondary transition-colors ${
                  idx % 2 === 0 ? 'bg-white' : 'bg-background'
                }`}
              >
                <div className="col-span-2">
                  <div className="font-semibold text-sm" style={{ fontFamily: 'var(--font-heading)' }}>{customer.name}</div>
                  <div className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
                    <Mail className="w-3 h-3" />
                    {customer.email}
                  </div>
                </div>
                <div className="text-sm flex items-center gap-1">
                  <Phone className="w-3 h-3 text-muted-foreground" />
                  {customer.phone}
                </div>
                <div className="text-sm text-right font-semibold" style={{ fontFamily: 'var(--font-heading)' }}>
                  ₹{customer.totalPurchases.toLocaleString()}
                </div>
                <div className="text-center">
                  <span className="text-xs px-3 py-1 rounded-full bg-[#2c5aa0]/10 text-[#2c5aa0]">
                    {customer.visits} visits
                  </span>
                </div>
                <div className="text-center">
                  <button className="text-xs text-primary hover:underline font-medium">
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
