import { Topbar } from '../components/Topbar';
import { Settings, Users, Building, DollarSign, Shield, Bell, Database } from 'lucide-react';

export function Admin() {
  const settingsGroups = [
    {
      title: 'Business Settings',
      icon: Building,
      color: '#2f6f3e',
      items: [
        { label: 'Business Name', value: 'BillSwift Store', editable: true },
        { label: 'GST Number', value: '29ABCDE1234F1Z5', editable: true },
        { label: 'Address', value: '123 Market Street, City', editable: true },
        { label: 'Phone', value: '+91 98765 43210', editable: true },
      ]
    },
    {
      title: 'User Management',
      icon: Users,
      color: '#1b7f79',
      items: [
        { label: 'Total Users', value: '3 Active', editable: false },
        { label: 'Admin Users', value: '1', editable: false },
        { label: 'Manager Users', value: '2', editable: false },
      ]
    },
    {
      title: 'Tax & Currency',
      icon: DollarSign,
      color: '#e07a1f',
      items: [
        { label: 'Default Tax Rate', value: '5%', editable: true },
        { label: 'Currency', value: 'INR (₹)', editable: true },
        { label: 'GST Enabled', value: 'Yes', editable: true },
      ]
    },
  ];

  return (
    <div>
      <Topbar
        kicker="SYSTEM"
        title="Admin Settings"
        subtitle="Manage your system configuration"
      />

      <div className="p-8">
        {/* Settings Groups */}
        <div className="space-y-6">
          {settingsGroups.map((group, idx) => {
            const Icon = group.icon;
            return (
              <div key={idx} className="bg-card rounded-[14px] shadow-[0_8px_20px_rgba(28,52,31,0.08)] overflow-hidden">
                <div 
                  className="px-6 py-4 flex items-center gap-3"
                  style={{ backgroundColor: `${group.color}15` }}
                >
                  <div 
                    className="w-10 h-10 rounded-[10px] flex items-center justify-center"
                    style={{ backgroundColor: `${group.color}25` }}
                  >
                    <Icon className="w-5 h-5" style={{ color: group.color }} />
                  </div>
                  <h3 style={{ fontFamily: 'var(--font-heading)' }}>{group.title}</h3>
                </div>
                <div className="p-6">
                  <div className="space-y-4">
                    {group.items.map((item, itemIdx) => (
                      <div key={itemIdx} className="flex items-center justify-between py-3 border-b border-border last:border-0">
                        <div className="text-sm text-muted-foreground">{item.label}</div>
                        <div className="flex items-center gap-3">
                          <span className="text-sm font-semibold" style={{ fontFamily: 'var(--font-heading)' }}>
                            {item.value}
                          </span>
                          {item.editable && (
                            <button className="text-xs text-primary hover:underline font-medium">
                              Edit
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick Actions */}
        <div className="mt-8 grid grid-cols-4 gap-4">
          {[
            { icon: Shield, label: 'Security', color: '#2c5aa0' },
            { icon: Bell, label: 'Notifications', color: '#e07a1f' },
            { icon: Database, label: 'Backup', color: '#4d9c5d' },
            { icon: Settings, label: 'Advanced', color: '#637364' },
          ].map((action, idx) => {
            const Icon = action.icon;
            return (
              <button
                key={idx}
                className="bg-card rounded-[14px] p-6 shadow-[0_8px_20px_rgba(28,52,31,0.08)] hover:shadow-[0_12px_28px_rgba(28,52,31,0.12)] transition-all text-center"
              >
                <div 
                  className="w-12 h-12 mx-auto rounded-full flex items-center justify-center mb-3"
                  style={{ backgroundColor: `${action.color}15` }}
                >
                  <Icon className="w-6 h-6" style={{ color: action.color }} />
                </div>
                <div className="text-sm font-medium">{action.label}</div>
              </button>
            );
          })}
        </div>

        {/* System Info */}
        <div className="mt-8 bg-gradient-to-r from-primary to-primary-hover text-white rounded-[14px] p-6 shadow-[0_8px_20px_rgba(28,52,31,0.08)]">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="mb-2" style={{ fontFamily: 'var(--font-heading)' }}>System Information</h3>
              <div className="space-y-1 text-sm text-white/90">
                <div>Version: 2.1.0</div>
                <div>Last Updated: March 24, 2026</div>
                <div>Database: Connected</div>
              </div>
            </div>
            <button className="h-[40px] px-6 bg-white text-primary rounded-[10px] font-semibold hover:bg-white/90 transition-all">
              Check for Updates
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
