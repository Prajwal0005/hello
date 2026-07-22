import { Topbar } from '../components/Topbar';
import { Plus, TrendingUp, TrendingDown } from 'lucide-react';

export function StockAdjustments() {
  const adjustments = [
    { id: 1, product: 'Rice (1kg)', type: 'Addition', quantity: 50, reason: 'New Stock Arrival', date: '2026-03-24', user: 'Admin' },
    { id: 2, product: 'Sugar (1kg)', type: 'Deduction', quantity: -15, reason: 'Damaged Goods', date: '2026-03-24', user: 'Manager' },
    { id: 3, product: 'Wheat Flour (5kg)', type: 'Addition', quantity: 30, reason: 'Purchase Order', date: '2026-03-23', user: 'Admin' },
    { id: 4, product: 'Cooking Oil (1L)', type: 'Deduction', quantity: -5, reason: 'Quality Issue', date: '2026-03-23', user: 'Manager' },
    { id: 5, product: 'Tea Powder (250g)', type: 'Addition', quantity: 40, reason: 'Restock', date: '2026-03-22', user: 'Admin' },
  ];

  return (
    <div>
      <Topbar
        kicker="INVENTORY"
        title="Stock Adjustments"
        subtitle="Track all inventory adjustments"
        action={
          <button className="h-[40px] px-4 bg-primary hover:bg-primary-hover text-primary-foreground rounded-[10px] transition-all flex items-center gap-2 font-medium">
            <Plus className="w-4 h-4" />
            New Adjustment
          </button>
        }
      />

      <div className="p-8">
        <div className="bg-card rounded-[14px] shadow-[0_8px_20px_rgba(28,52,31,0.08)] overflow-hidden">
          <div className="bg-gradient-to-r from-primary to-primary-hover text-white px-6 py-3">
            <div className="grid grid-cols-6 gap-4 text-sm font-semibold" style={{ fontFamily: 'var(--font-heading)' }}>
              <div className="col-span-2">Product</div>
              <div>Type</div>
              <div className="text-center">Quantity</div>
              <div>Reason</div>
              <div>Date & User</div>
            </div>
          </div>

          <div>
            {adjustments.map((adj, idx) => (
              <div
                key={adj.id}
                className={`grid grid-cols-6 gap-4 px-6 py-4 items-center border-b border-border hover:bg-secondary transition-colors ${
                  idx % 2 === 0 ? 'bg-white' : 'bg-background'
                }`}
              >
                <div className="col-span-2 font-semibold text-sm" style={{ fontFamily: 'var(--font-heading)' }}>
                  {adj.product}
                </div>
                <div>
                  <span className={`text-xs px-3 py-1 rounded-full flex items-center gap-1 w-fit ${
                    adj.type === 'Addition' 
                      ? 'bg-[#4d9c5d]/10 text-[#4d9c5d]' 
                      : 'bg-[#d4183d]/10 text-[#d4183d]'
                  }`}>
                    {adj.type === 'Addition' ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                    {adj.type}
                  </span>
                </div>
                <div className={`text-center font-semibold ${adj.quantity > 0 ? 'text-[#4d9c5d]' : 'text-[#d4183d]'}`} style={{ fontFamily: 'var(--font-heading)' }}>
                  {adj.quantity > 0 ? '+' : ''}{adj.quantity}
                </div>
                <div className="text-sm text-muted-foreground">{adj.reason}</div>
                <div>
                  <div className="text-sm">{adj.date}</div>
                  <div className="text-xs text-muted-foreground">by {adj.user}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-3 gap-6 mt-8">
          <div className="bg-card rounded-[14px] p-6 shadow-[0_8px_20px_rgba(28,52,31,0.08)] border-t-4 border-t-[#4d9c5d]">
            <div className="text-sm text-muted-foreground mb-2">Total Additions</div>
            <div className="text-3xl font-bold text-[#4d9c5d]" style={{ fontFamily: 'var(--font-heading)' }}>
              +120
            </div>
            <div className="text-xs text-muted-foreground mt-1">This month</div>
          </div>
          <div className="bg-card rounded-[14px] p-6 shadow-[0_8px_20px_rgba(28,52,31,0.08)] border-t-4 border-t-[#d4183d]">
            <div className="text-sm text-muted-foreground mb-2">Total Deductions</div>
            <div className="text-3xl font-bold text-[#d4183d]" style={{ fontFamily: 'var(--font-heading)' }}>
              -35
            </div>
            <div className="text-xs text-muted-foreground mt-1">This month</div>
          </div>
          <div className="bg-card rounded-[14px] p-6 shadow-[0_8px_20px_rgba(28,52,31,0.08)] border-t-4 border-t-[#2c5aa0]">
            <div className="text-sm text-muted-foreground mb-2">Net Change</div>
            <div className="text-3xl font-bold text-[#2c5aa0]" style={{ fontFamily: 'var(--font-heading)' }}>
              +85
            </div>
            <div className="text-xs text-muted-foreground mt-1">This month</div>
          </div>
        </div>
      </div>
    </div>
  );
}
