import { MessageSquare } from 'lucide-react';

export const AdminSupportPage = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-truemark-navy tracking-tight">Support Tickets</h1>
          <p className="text-sm font-medium text-gray-500 mt-1">Manage platform issues and customer support requests.</p>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-gray-50 flex items-center gap-6">
           <div className="flex-1 bg-gray-50 p-4 rounded-2xl border border-gray-100 text-center">
              <div className="text-2xl font-black text-truemark-navy mb-1">12</div>
              <div className="text-xs font-bold text-gray-500 uppercase tracking-widest">Open Tickets</div>
           </div>
           <div className="flex-1 bg-orange-50 p-4 rounded-2xl border border-orange-100 text-center">
              <div className="text-2xl font-black text-orange-600 mb-1">3</div>
              <div className="text-xs font-bold text-orange-500 uppercase tracking-widest">High Priority</div>
           </div>
           <div className="flex-1 bg-emerald-50 p-4 rounded-2xl border border-emerald-100 text-center">
              <div className="text-2xl font-black text-emerald-600 mb-1">45</div>
              <div className="text-xs font-bold text-emerald-500 uppercase tracking-widest">Resolved (7d)</div>
           </div>
        </div>
        
        <div className="p-12 text-center flex flex-col items-center justify-center">
          <div className="w-20 h-20 bg-gray-50 rounded-3xl flex items-center justify-center text-gray-400 mb-6">
            <MessageSquare size={40} />
          </div>
          <h2 className="text-xl font-black text-truemark-navy mb-2">Ticket Queue Empty</h2>
          <p className="text-gray-500 text-sm">All high priority issues have been resolved.</p>
        </div>
      </div>
    </div>
  );
};
