import { Topbar } from '../components/Topbar';
import { BookOpen, Video, FileText, HelpCircle } from 'lucide-react';

export function HowToUse() {
  const tutorials = [
    { title: 'Getting Started', description: 'Learn the basics of BillSwift POS', duration: '5 min', icon: BookOpen },
    { title: 'Creating Your First Bill', description: 'Step-by-step billing process', duration: '8 min', icon: Video },
    { title: 'Managing Inventory', description: 'Stock management best practices', duration: '12 min', icon: FileText },
    { title: 'Customer Management', description: 'Building customer relationships', duration: '10 min', icon: Video },
    { title: 'Reports & Analytics', description: 'Understanding your business data', duration: '15 min', icon: BookOpen },
    { title: 'Khata Accounts', description: 'Managing credit and debit', duration: '7 min', icon: FileText },
  ];

  return (
    <div>
      <Topbar
        kicker="SUPPORT"
        title="How To Use"
        subtitle="Tutorials and guides to help you get started"
      />

      <div className="p-8">
        {/* Quick Help Section */}
        <div className="mb-8 bg-gradient-to-r from-primary to-primary-hover text-white rounded-[14px] p-8 shadow-[0_8px_20px_rgba(28,52,31,0.08)]">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
              <HelpCircle className="w-8 h-8" />
            </div>
            <div className="flex-1">
              <h2 className="mb-2" style={{ fontFamily: 'var(--font-heading)' }}>Need Help?</h2>
              <p className="text-white/90 text-sm">
                Watch our video tutorials or read our comprehensive guides to master BillSwift POS
              </p>
            </div>
            <button className="h-[40px] px-6 bg-white text-primary rounded-[10px] font-semibold hover:bg-white/90 transition-all">
              Contact Support
            </button>
          </div>
        </div>

        {/* Tutorials Grid */}
        <div className="grid grid-cols-3 gap-6">
          {tutorials.map((tutorial, idx) => {
            const Icon = tutorial.icon;
            return (
              <div
                key={idx}
                className="bg-card rounded-[14px] p-6 shadow-[0_8px_20px_rgba(28,52,31,0.08)] hover:shadow-[0_12px_28px_rgba(28,52,31,0.12)] transition-all cursor-pointer"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-[10px] flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
                  {tutorial.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {tutorial.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">{tutorial.duration}</span>
                  <button className="text-sm text-primary hover:underline font-medium">
                    Start Learning →
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* FAQ Section */}
        <div className="mt-8 bg-card rounded-[14px] p-6 shadow-[0_8px_20px_rgba(28,52,31,0.08)]">
          <h3 className="mb-4" style={{ fontFamily: 'var(--font-heading)' }}>Frequently Asked Questions</h3>
          <div className="space-y-3">
            {[
              'How do I add new products to inventory?',
              'Can I generate GST-compliant invoices?',
              'How do I track customer payments?',
              'What reports are available?'
            ].map((question, idx) => (
              <div key={idx} className="p-4 border border-border rounded-[10px] hover:border-primary transition-colors cursor-pointer">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">{question}</span>
                  <span className="text-muted-foreground">→</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
