import { 
  CreditCard, 
  Download, 
  CheckCircle2,
  Zap
} from 'lucide-react';

export const OrgAdminBillingPage = () => {
  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-truemark-navy tracking-tight">Billing & Subscription</h1>
          <p className="text-gray-500 text-sm mt-1">Manage your enterprise plan, payment methods, and invoices.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Current Plan */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-truemark-navy text-white rounded-3xl p-8 relative overflow-hidden shadow-xl">
            <div className="absolute top-0 right-0 w-64 h-64 bg-truemark-blue rounded-full blur-3xl opacity-50 -mr-20 -mt-20"></div>
            <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <span className="inline-block px-3 py-1 bg-truemark-gold text-truemark-navy text-xs font-black uppercase tracking-widest rounded-full mb-4">Enterprise Plan</span>
                <h2 className="text-3xl font-black mb-2">$899<span className="text-lg text-white/60 font-medium">/month</span></h2>
                <p className="text-white/80 text-sm">Billed annually on Nov 12, 2026</p>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm font-medium"><CheckCircle2 size={16} className="text-truemark-gold" /> Unlimited Users</div>
                <div className="flex items-center gap-2 text-sm font-medium"><CheckCircle2 size={16} className="text-truemark-gold" /> 50,000 Envelopes / year</div>
                <div className="flex items-center gap-2 text-sm font-medium"><CheckCircle2 size={16} className="text-truemark-gold" /> Advanced API Access</div>
              </div>
              <div>
                <button className="w-full md:w-auto px-6 py-3 bg-white text-truemark-navy font-bold rounded-xl hover:bg-gray-100 transition-colors shadow-lg">
                  Change Plan
                </button>
              </div>
            </div>
          </div>

          {/* Usage */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h3 className="font-bold text-truemark-navy text-lg mb-6 flex items-center gap-2"><Zap size={20} className="text-amber-500"/> Plan Usage</h3>
            <div className="space-y-6">
              <div>
                <div className="flex justify-between text-sm font-bold text-gray-700 mb-2">
                  <span>Envelopes Sent</span>
                  <span>14,230 / 50,000</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2.5">
                  <div className="bg-truemark-blue h-2.5 rounded-full" style={{ width: '28%' }}></div>
                </div>
                <p className="text-xs text-gray-500 mt-2">Resets on Nov 12, 2026</p>
              </div>
            </div>
          </div>
        </div>

        {/* Invoices */}
        <div className="lg:col-span-1 bg-white rounded-2xl border border-gray-100 shadow-sm p-6 flex flex-col">
          <div className="flex items-center justify-between mb-6">
             <h3 className="font-bold text-truemark-navy text-lg flex items-center gap-2"><CreditCard size={20}/> Payment History</h3>
          </div>
          <div className="flex-1 space-y-4">
            {[
              { date: 'Nov 12, 2025', amount: '$10,788.00', status: 'Paid' },
              { date: 'Nov 12, 2024', amount: '$10,788.00', status: 'Paid' },
              { date: 'Nov 12, 2023', amount: '$8,990.00', status: 'Paid' },
            ].map((invoice, i) => (
              <div key={i} className="p-4 border border-gray-100 rounded-xl flex items-center justify-between group hover:border-truemark-blue/30 transition-colors cursor-pointer">
                <div>
                  <p className="font-bold text-gray-800 text-sm">{invoice.date}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{invoice.amount}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[10px] font-bold bg-green-50 text-green-700 px-2 py-0.5 rounded uppercase tracking-wider">{invoice.status}</span>
                  <button className="text-gray-400 group-hover:text-truemark-blue transition-colors">
                    <Download size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-4 py-2 text-sm font-semibold text-truemark-blue hover:bg-truemark-blue/5 rounded-xl transition-colors">View All Invoices</button>
        </div>

      </div>
    </div>
  );
};
