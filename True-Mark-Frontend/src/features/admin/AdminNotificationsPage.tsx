import { Bell } from 'lucide-react';

export const AdminNotificationsPage = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-truemark-navy tracking-tight">Notification Center</h1>
          <p className="text-sm font-medium text-gray-500 mt-1">Configure global email templates, webhooks, and system alerts.</p>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-12 text-center flex flex-col items-center justify-center">
        <div className="w-20 h-20 bg-blue-50 rounded-3xl flex items-center justify-center text-truemark-blue mb-6">
          <Bell size={40} />
        </div>
        <h2 className="text-xl font-black text-truemark-navy mb-2">Notification Settings Hub</h2>
        <p className="text-gray-500 max-w-md mx-auto text-sm">Design responsive email templates and configure delivery guarantees across all tenant workspaces.</p>
        <button className="mt-8 bg-white border border-gray-200 text-truemark-navy px-6 py-3 rounded-xl font-bold shadow-sm hover:border-truemark-blue transition-all">
          Manage Email Templates
        </button>
      </div>
    </div>
  );
};
