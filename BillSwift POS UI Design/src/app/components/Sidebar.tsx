import { NavLink } from 'react-router';
import { 
  LayoutDashboard, 
  ShoppingCart, 
  Package, 
  Users, 
  BookOpen, 
  BarChart3, 
  HelpCircle, 
  Box,
  ClipboardList,
  Settings,
  Store
} from 'lucide-react';

const menuItems = [
  { path: '/app', label: 'Dashboard', icon: LayoutDashboard, exact: true },
  { path: '/app/billing', label: 'Billing', icon: ShoppingCart },
  { path: '/app/purchases', label: 'Purchases', icon: Package },
  { path: '/app/customers', label: 'Customers', icon: Users },
  { path: '/app/khata', label: 'Khata', icon: BookOpen },
  { path: '/app/reports', label: 'Reports', icon: BarChart3 },
  { path: '/app/how-to-use', label: 'How To Use', icon: HelpCircle },
  { path: '/app/products', label: 'Products', icon: Box },
  { path: '/app/stock-adjustments', label: 'Stock Adjustments', icon: ClipboardList },
  { path: '/app/admin', label: 'Admin', icon: Settings },
];

export function Sidebar() {
  return (
    <div className="w-[260px] h-screen bg-gradient-to-b from-[#295c34] via-[#2f6f3e] to-[#234e2c] flex flex-col fixed left-0 top-0 shadow-[2px_0_12px_rgba(0,0,0,0.08)]">
      {/* Brand Section */}
      <div className="px-5 py-6 border-b border-white/10">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-white/15 rounded-[10px] flex items-center justify-center backdrop-blur-sm">
            <Store className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="text-white text-[11px] font-semibold tracking-wider opacity-80" style={{ fontFamily: 'var(--font-heading)' }}>
              BILLSWIFT
            </div>
            <div className="text-white/70 text-[10px]">
              POS System
            </div>
          </div>
        </div>
      </div>

      {/* Menu Title */}
      <div className="px-5 py-4">
        <h3 className="text-white/50 text-xs tracking-wider" style={{ fontFamily: 'var(--font-heading)' }}>
          MAIN MENU
        </h3>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 pb-4 overflow-y-auto">
        <div className="space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.exact}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-[10px] transition-all duration-200 group ${
                    isActive
                      ? 'bg-white text-primary shadow-md'
                      : 'text-white/80 hover:bg-white/10 hover:text-white'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <Icon className={`w-5 h-5 ${isActive ? 'text-primary' : 'text-white/70 group-hover:text-white'}`} />
                    <span className="text-sm font-medium" style={{ fontFamily: 'var(--font-body)' }}>
                      {item.label}
                    </span>
                  </>
                )}
              </NavLink>
            );
          })}
        </div>
      </nav>

      {/* User Badge */}
      <div className="px-5 py-4 border-t border-white/10">
        <div className="flex items-center gap-3 px-3 py-2 rounded-[10px] bg-white/5">
          <div className="w-9 h-9 bg-white/15 rounded-full flex items-center justify-center">
            <span className="text-white text-sm font-semibold" style={{ fontFamily: 'var(--font-heading)' }}>
              AD
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-white text-sm font-medium truncate">
              Admin User
            </div>
            <div className="text-white/60 text-xs truncate">
              admin@billswift.com
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
