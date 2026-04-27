import { CreditCard, Download, DollarSign, TrendingUp, AlertCircle } from 'lucide-react';

export const AdminBillingPage = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-truemark-navy tracking-tight">Subscriptions & Billing</h1>
          <p className="text-sm font-medium text-gray-500 mt-1">Manage plans, invoicing, and platform revenue.</p>
        </div>
        <button className="bg-truemark-blue text-white px-6 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-truemark-blue-dark transition-all shadow-lg shadow-truemark-blue/20">
          <Download size={18} />
          Export Revenue Report
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600">
             <DollarSign size={28} />
          </div>
          <div>
            <div className="text-sm font-bold text-gray-400 mb-1">MRR (Monthly Recurring)</div>
            <div className="text-2xl font-black text-truemark-navy">$245,000</div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center text-truemark-blue">
             <TrendingUp size={28} />
          </div>
          <div>
            <div className="text-sm font-bold text-gray-400 mb-1">Active Subscriptions</div>
            <div className="text-2xl font-black text-truemark-navy">1,102</div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="w-14 h-14 bg-orange-50 rounded-2xl flex items-center justify-center text-orange-600">
             <AlertCircle size={28} />
          </div>
          <div>
            <div className="text-sm font-bold text-gray-400 mb-1">Failed Payments</div>
            <div className="text-2xl font-black text-truemark-navy">14</div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-8 mt-6">
         <h2 className="text-lg font-black text-truemark-navy mb-6 flex items-center gap-2">
            <CreditCard size={20} className="text-truemark-blue" /> Recent Invoices
         </h2>
         <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50/50">
                  <th className="py-4 px-6 text-xs font-black text-gray-400 uppercase tracking-widest border-b border-gray-100">Invoice ID</th>
                  <th className="py-4 px-6 text-xs font-black text-gray-400 uppercase tracking-widest border-b border-gray-100">Organization</th>
                  <th className="py-4 px-6 text-xs font-black text-gray-400 uppercase tracking-widest border-b border-gray-100">Amount</th>
                  <th className="py-4 px-6 text-xs font-black text-gray-400 uppercase tracking-widest border-b border-gray-100">Date</th>
                  <th className="py-4 px-6 text-xs font-black text-gray-400 uppercase tracking-widest border-b border-gray-100">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                <tr className="hover:bg-gray-50/50 transition-colors">
                  <td className="py-4 px-6 text-sm font-bold text-gray-600">INV-2026-104</td>
                  <td className="py-4 px-6 text-sm font-bold text-truemark-navy">Acme Corporation</td>
                  <td className="py-4 px-6 text-sm font-bold text-gray-600">$1,200.00</td>
                  <td className="py-4 px-6 text-sm font-medium text-gray-500">Oct 24, 2026</td>
                  <td className="py-4 px-6">
                    <span className="text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-xl bg-emerald-100 text-emerald-700">Paid</span>
                  </td>
                </tr>
                <tr className="hover:bg-gray-50/50 transition-colors">
                  <td className="py-4 px-6 text-sm font-bold text-gray-600">INV-2026-103</td>
                  <td className="py-4 px-6 text-sm font-bold text-truemark-navy">Wayne Financial</td>
                  <td className="py-4 px-6 text-sm font-bold text-gray-600">$450.00</td>
                  <td className="py-4 px-6 text-sm font-medium text-gray-500">Oct 24, 2026</td>
                  <td className="py-4 px-6">
                    <span className="text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-xl bg-orange-100 text-orange-700">Pending</span>
                  </td>
                </tr>
              </tbody>
            </table>
         </div>
      </div>
    </div>
  );
};
