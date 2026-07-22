import { Bell, Search } from 'lucide-react';

interface TopbarProps {
  kicker?: string;
  title: string;
  subtitle?: string;
  metaPills?: { label: string; value: string; color?: string }[];
  action?: React.ReactNode;
}

export function Topbar({ kicker, title, subtitle, metaPills, action }: TopbarProps) {
  return (
    <div className="h-[72px] bg-white border-b border-border px-8 flex items-center justify-between">
      {/* Left Section */}
      <div>
        {kicker && (
          <div className="text-xs text-muted-foreground tracking-wider mb-1" style={{ fontFamily: 'var(--font-heading)' }}>
            {kicker}
          </div>
        )}
        <h1 className="text-2xl" style={{ fontFamily: 'var(--font-heading)' }}>{title}</h1>
        {subtitle && (
          <p className="text-sm text-muted-foreground mt-0.5">{subtitle}</p>
        )}
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-3">
        {/* Meta Pills */}
        {metaPills && metaPills.length > 0 && (
          <div className="flex items-center gap-2">
            {metaPills.map((pill, idx) => (
              <div
                key={idx}
                className="px-4 py-2 rounded-full bg-secondary border border-border"
              >
                <div className="text-xs text-muted-foreground">{pill.label}</div>
                <div className="text-sm font-semibold text-foreground" style={{ fontFamily: 'var(--font-heading)' }}>
                  {pill.value}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Action Button */}
        {action && action}

        {/* Notification Icon */}
        <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-secondary transition-colors">
          <Bell className="w-5 h-5 text-muted-foreground" />
        </button>
      </div>
    </div>
  );
}
