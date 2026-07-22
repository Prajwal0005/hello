import { Topbar } from '../components/Topbar';

export function Khata() {
  const accounts = [
    { id: 1, name: 'Ramesh Trading Co.', type: 'Supplier', balance: -15000, status: 'Pending' },
    { id: 2, name: 'Suresh Grocery', type: 'Customer', balance: 8500, status: 'Due' },
    { id: 3, name: 'Krishna Distributors', type: 'Supplier', balance: -22000, status: 'Pending' },
    { id: 4, name: 'Lakshmi Stores', type: 'Customer', balance: 3200, status: 'Due' },
  ];

  return (
    <div>
      <Topbar
        kicker="ACCOUNTS"
        title="Khata"
        subtitle="Track credit and debit accounts"
        metaPills={[
          { label: 'Total Receivable', value: '₹11,700' },
          { label: 'Total Payable', value: '₹37,000' },
        ]}
      />

      <div className="p-8">
        <div className="bg-card rounded-[14px] shadow-[0_8px_20px_rgba(28,52,31,0.08)] overflow-hidden">
          <div className="bg-gradient-to-r from-primary to-primary-hover text-white px-6 py-3">
            <div className="grid grid-cols-5 gap-4 text-sm font-semibold" style={{ fontFamily: 'var(--font-heading)' }}>
              <div className="col-span-2">Account Name</div>
              <div>Type</div>
              <div className="text-right">Balance</div>
              <div className="text-center">Status</div>
            </div>
          </div>

          <div>
            {accounts.map((account, idx) => (
              <div
                key={account.id}
                className={`grid grid-cols-5 gap-4 px-6 py-4 items-center border-b border-border hover:bg-secondary transition-colors ${
                  idx % 2 === 0 ? 'bg-white' : 'bg-background'
                }`}
              >
                <div className="col-span-2 font-semibold text-sm" style={{ fontFamily: 'var(--font-heading)' }}>
                  {account.name}
                </div>
                <div className="text-sm">
                  <span className={`px-2 py-0.5 rounded-full text-xs ${
                    account.type === 'Supplier' 
                      ? 'bg-[#2c5aa0]/10 text-[#2c5aa0]' 
                      : 'bg-[#1b7f79]/10 text-[#1b7f79]'
                  }`}>
                    {account.type}
                  </span>
                </div>
                <div className={`text-sm text-right font-semibold ${account.balance < 0 ? 'text-[#d4183d]' : 'text-[#4d9c5d]'}`} style={{ fontFamily: 'var(--font-heading)' }}>
                  {account.balance < 0 ? '-' : '+'}₹{Math.abs(account.balance).toLocaleString()}
                </div>
                <div className="text-center">
                  <span className={`text-xs px-3 py-1 rounded-full ${
                    account.balance < 0 
                      ? 'bg-[#d4183d]/10 text-[#d4183d]' 
                      : 'bg-[#e07a1f]/10 text-[#e07a1f]'
                  }`}>
                    {account.status}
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
