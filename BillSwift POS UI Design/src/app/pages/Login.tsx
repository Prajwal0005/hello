import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Lock, User, Store } from 'lucide-react';

export function Login() {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock login - in real app, validate credentials
    navigate('/app');
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="w-full max-w-[420px]">
        {/* Login Card */}
        <div className="bg-card rounded-[14px] shadow-[0_8px_20px_rgba(28,52,31,0.08)] p-8">
          {/* Badge */}
          <div className="flex justify-center mb-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-primary to-primary-hover">
              <Store className="w-4 h-4 text-primary-foreground" />
              <span className="text-sm font-semibold text-primary-foreground tracking-wide" style={{ fontFamily: 'var(--font-heading)' }}>
                BILLSWIFT POS
              </span>
            </div>
          </div>

          {/* Title Section */}
          <div className="text-center mb-8">
            <h2 className="mb-2" style={{ fontFamily: 'var(--font-heading)' }}>Sign In</h2>
            <p className="text-muted-foreground text-sm">
              Fast Billing. Smart Inventory.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Username Field */}
            <div className="space-y-2">
              <label htmlFor="username" className="block text-sm text-foreground">
                Username
              </label>
              <div className="relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                  <User className="w-5 h-5" />
                </div>
                <input
                  id="username"
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter your username"
                  className="w-full h-[40px] pl-10 pr-4 rounded-[10px] border border-input bg-input-background focus:outline-none focus:ring-2 focus:ring-ring transition-all"
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <label htmlFor="password" className="block text-sm text-foreground">
                Password
              </label>
              <div className="relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                  <Lock className="w-5 h-5" />
                </div>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full h-[40px] pl-10 pr-4 rounded-[10px] border border-input bg-input-background focus:outline-none focus:ring-2 focus:ring-ring transition-all"
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full h-[40px] bg-primary hover:bg-primary-hover text-primary-foreground rounded-[10px] transition-all duration-200 mt-6"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Sign In
            </button>

            {/* Hint Text */}
            <p className="text-xs text-muted-foreground text-center mt-4">
              Use any credentials to access the demo
            </p>
          </form>
        </div>

        {/* Footer */}
        <div className="text-center mt-6">
          <p className="text-xs text-muted-foreground">
            BillSwift POS © 2026 • Secure & Reliable
          </p>
        </div>
      </div>
    </div>
  );
}
