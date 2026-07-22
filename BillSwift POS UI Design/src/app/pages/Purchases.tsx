import { Topbar } from '../components/Topbar';
import { Package, Plus } from 'lucide-react';

export function Purchases() {
  const purchases = [
    { id: 'PO-001', vendor: 'ABC Suppliers', date: '2026-03-24', items: 15, amount: 12500, status: 'Completed' },
    { id: 'PO-002', vendor: 'XYZ Distributors', date: '2026-03-23', items: 8, amount: 8200, status: 'Completed' },
    { id: 'PO-003', vendor: 'Global Traders', date: '2026-03-22', items: 12, amount: 15600, status: 'Pending' },
    { id: 'PO-004', vendor: 'Metro Wholesalers', date: '2026-03-21', items: 20, amount: 22400, status: 'Completed' },
  ];

  return (
    <div>
      <Topbar
        kicker="INVENTORY"
        title="Purchases"
        subtitle="Manage your purchase orders"
        action={
          <button className="h-[40px] px-4 bg-primary hover:bg-primary-hover text-primary-foreground rounded-[10px] transition-all flex items-center gap-2 font-medium">
            <Plus className="w-4 h-4" />
            New Purchase
          </button>
        }
      />

      <div className="p-8">
        <div className="bg-card rounded-[14px] shadow-[0_8px_20px_rgba(28,52,31,0.08)] overflow-hidden">
          <div className="bg-gradient-to-r from-primary to-primary-hover text-white px-6 py-3">
            <div className="grid grid-cols-6 gap-4 text-sm font-semibold" style={{ fontFamily: 'var(--font-heading)' }}>
              <div>PO Number</div>
              <div>Vendor</div>
              <div>Date</div>
              <div className="text-right">Items</div>
              <div className="text-right">Amount</div>
              <div className="text-center">Status</div>
            </div>
          </div>

          <div>
            {purchases.map((purchase, idx) => (
              <div
                key={purchase.id}
                className={`grid grid-cols-6 gap-4 px-6 py-4 items-center border-b border-border hover:bg-secondary transition-colors ${
                  idx % 2 === 0 ? 'bg-white' : 'bg-background'
                }`}
              >
                <div className="font-semibold text-sm" style={{ fontFamily: 'var(--font-heading)' }}>{purchase.id}</div>
                <div className="text-sm">{purchase.vendor}</div>
                <div className="text-sm text-muted-foreground">{purchase.date}</div>
                <div className="text-sm text-right">{purchase.items}</div>
                <div className="text-sm text-right font-semibold" style={{ fontFamily: 'var(--font-heading)' }}>₹{purchase.amount}</div>
                <div className="text-center">
                  <span className={`text-xs px-3 py-1 rounded-full ${
                    purchase.status === 'Completed' 
                      ? 'bg-[#4d9c5d]/10 text-[#4d9c5d]' 
                      : 'bg-[#e07a1f]/10 text-[#e07a1f]'
                  }`}>
                    {purchase.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
