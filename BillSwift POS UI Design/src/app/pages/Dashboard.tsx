import { Topbar } from '../components/Topbar';
import { 
  DollarSign, 
  ShoppingCart, 
  Package, 
  Users, 
  TrendingUp, 
  TrendingDown,
  Box,
  AlertCircle
} from 'lucide-react';

interface StatCardProps {
  label: string;
  value: string;
  change?: string;
  trend?: 'up' | 'down';
  accentColor: string;
  icon: React.ReactNode;
}

function StatCard({ label, value, change, trend, accentColor, icon }: StatCardProps) {
  return (
    <div 
      className="bg-card rounded-[14px] p-6 shadow-[0_8px_20px_rgba(28,52,31,0.08)] border-t-4 transition-all hover:shadow-[0_12px_28px_rgba(28,52,31,0.12)]"
      style={{ borderTopColor: accentColor }}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="text-sm text-muted-foreground">{label}</div>
        <div 
          className="w-10 h-10 rounded-[10px] flex items-center justify-center"
          style={{ backgroundColor: `${accentColor}15` }}
        >
          <div style={{ color: accentColor }}>
            {icon}
          </div>
        </div>
      </div>
      <div className="text-3xl font-bold mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
        {value}
      </div>
      {change && (
        <div className="flex items-center gap-1">
          {trend === 'up' ? (
            <TrendingUp className="w-4 h-4 text-[#4d9c5d]" />
          ) : (
            <TrendingDown className="w-4 h-4 text-[#e07a1f]" />
          )}
          <span className={`text-sm ${trend === 'up' ? 'text-[#4d9c5d]' : 'text-[#e07a1f]'}`}>
            {change}
          </span>
          <span className="text-sm text-muted-foreground ml-1">vs last month</span>
        </div>
      )}
    </div>
  );
}

export function Dashboard() {
  const stats = [
    {
      label: 'Total Sales Today',
      value: '₹45,230',
      change: '+12.5%',
      trend: 'up' as const,
      accentColor: '#2f6f3e',
      icon: <DollarSign className="w-5 h-5" />
    },
    {
      label: 'Total Orders',
      value: '156',
      change: '+8.2%',
      trend: 'up' as const,
      accentColor: '#1b7f79',
      icon: <ShoppingCart className="w-5 h-5" />
    },
    {
      label: 'Products Sold',
      value: '432',
      change: '+15.3%',
      trend: 'up' as const,
      accentColor: '#e07a1f',
      icon: <Package className="w-5 h-5" />
    },
    {
      label: 'Active Customers',
      value: '89',
      change: '+5.7%',
      trend: 'up' as const,
      accentColor: '#2c5aa0',
      icon: <Users className="w-5 h-5" />
    },
    {
      label: 'Monthly Revenue',
      value: '₹12,45,600',
      change: '+18.9%',
      trend: 'up' as const,
      accentColor: '#4d9c5d',
      icon: <TrendingUp className="w-5 h-5" />
    },
    {
      label: 'Pending Orders',
      value: '12',
      change: '-3.2%',
      trend: 'down' as const,
      accentColor: '#e07a1f',
      icon: <AlertCircle className="w-5 h-5" />
    },
    {
      label: 'Low Stock Items',
      value: '8',
      accentColor: '#d4183d',
      icon: <Box className="w-5 h-5" />
    },
    {
      label: 'Total Products',
      value: '1,234',
      change: '+4.5%',
      trend: 'up' as const,
      accentColor: '#2c5aa0',
      icon: <Package className="w-5 h-5" />
    },
  ];

  return (
    <div>
      <Topbar
        kicker="WORKSPACE"
        title="Dashboard"
        subtitle="Overview of your business performance"
        metaPills={[
          { label: 'Today Sales', value: '₹45,230' },
          { label: 'Active Users', value: '3' },
        ]}
      />

      <div className="p-8">
        {/* Section Header */}
        <div className="mb-6">
          <div className="text-xs text-muted-foreground tracking-wider mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
            PERFORMANCE METRICS
          </div>
          <h2 className="text-xl" style={{ fontFamily: 'var(--font-heading)' }}>
            Today's Overview
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            Real-time insights into your business operations
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-4 gap-6">
          {stats.map((stat, idx) => (
            <StatCard key={idx} {...stat} />
          ))}
        </div>

        {/* Recent Activity Section */}
        <div className="mt-8">
          <div className="text-xs text-muted-foreground tracking-wider mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
            RECENT ACTIVITY
          </div>
          
          <div className="grid grid-cols-2 gap-6">
            {/* Recent Orders */}
            <div className="bg-card rounded-[14px] p-6 shadow-[0_8px_20px_rgba(28,52,31,0.08)]">
              <h3 className="mb-4" style={{ fontFamily: 'var(--font-heading)' }}>Recent Orders</h3>
              <div className="space-y-3">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="flex items-center justify-between py-3 border-b border-border last:border-0">
                    <div>
                      <div className="font-medium text-sm">Order #{1000 + i}</div>
                      <div className="text-xs text-muted-foreground">2 mins ago</div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-sm" style={{ fontFamily: 'var(--font-heading)' }}>
                        ₹{(Math.random() * 1000 + 200).toFixed(0)}
                      </div>
                      <div className="text-xs px-2 py-0.5 rounded-full bg-[#4d9c5d]/10 text-[#4d9c5d] inline-block">
                        Completed
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Top Products */}
            <div className="bg-card rounded-[14px] p-6 shadow-[0_8px_20px_rgba(28,52,31,0.08)]">
              <h3 className="mb-4" style={{ fontFamily: 'var(--font-heading)' }}>Top Products</h3>
              <div className="space-y-3">
                {['Rice (1kg)', 'Wheat Flour (5kg)', 'Sugar (1kg)', 'Cooking Oil (1L)', 'Tea Powder (250g)'].map((product, i) => (
                  <div key={i} className="flex items-center justify-between py-3 border-b border-border last:border-0">
                    <div>
                      <div className="font-medium text-sm">{product}</div>
                      <div className="text-xs text-muted-foreground">{50 - i * 5} units sold</div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-sm" style={{ fontFamily: 'var(--font-heading)' }}>
                        ₹{(Math.random() * 500 + 100).toFixed(0)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
