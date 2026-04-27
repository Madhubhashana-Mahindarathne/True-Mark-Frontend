import { useState } from 'react';
import { Search, Filter, Plus, MoreHorizontal, CheckCircle2, AlertCircle, ShieldAlert } from 'lucide-react';
import { cn } from '../../shared/utils/cn';

export const AdminOrganizationsPage = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const organizations = [
    { id: 1, name: 'Acme Corporation', plan: 'Enterprise', users: 145, docs: '12.4k', status: 'Active', domain: 'acme.com' },
    { id: 2, name: 'GlobalTech Industries', plan: 'Business', users: 45, docs: '8.2k', status: 'Active', domain: 'globaltech.io' },
    { id: 3, name: 'Stark Enterprises', plan: 'Enterprise', users: 890, docs: '45.1k', status: 'Warning', domain: 'stark.com' },
    { id: 4, name: 'Wayne Financial', plan: 'Starter', users: 12, docs: '1.4k', status: 'Active', domain: 'wayne.co' },
    { id: 5, name: 'Oscorp Labs', plan: 'Business', users: 67, docs: '9.8k', status: 'Suspended', domain: 'oscorp.net' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-truemark-navy tracking-tight">Organizations</h1>
          <p className="text-sm font-medium text-gray-500 mt-1">Manage tenant workspaces, plans, and statuses.</p>
        </div>
        <div className="flex items-center gap-4">
          <button className="bg-white border border-gray-200 text-truemark-navy px-4 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 hover:border-truemark-blue transition-all shadow-sm">
            <Filter size={18} />
            Filters
          </button>
          <button className="bg-truemark-blue text-white px-6 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-truemark-blue-dark transition-all shadow-lg shadow-truemark-blue/20">
            <Plus size={18} />
            New Organization
          </button>
        </div>
      </div>

      {/* Toolbar */}
      <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between">
        <div className="relative w-96 group">
          <input 
            type="text" 
            placeholder="Search organizations by name or domain..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-gray-50 border border-gray-100 px-10 py-2 rounded-xl text-sm outline-none focus:bg-white focus:border-truemark-blue transition-all"
          />
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-truemark-blue transition-colors" size={18} />
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-gray-400 uppercase tracking-widest mr-2">Status:</span>
          {['All', 'Active', 'Warning', 'Suspended'].map(status => (
            <button key={status} className={cn(
              "px-3 py-1.5 rounded-lg text-xs font-bold transition-all",
              status === 'All' ? "bg-truemark-navy text-white" : "text-gray-500 hover:bg-gray-100"
            )}>
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/50">
                <th className="py-4 px-6 text-xs font-black text-gray-400 uppercase tracking-widest border-b border-gray-100">Organization</th>
                <th className="py-4 px-6 text-xs font-black text-gray-400 uppercase tracking-widest border-b border-gray-100">Domain</th>
                <th className="py-4 px-6 text-xs font-black text-gray-400 uppercase tracking-widest border-b border-gray-100">Plan</th>
                <th className="py-4 px-6 text-xs font-black text-gray-400 uppercase tracking-widest border-b border-gray-100">Users</th>
                <th className="py-4 px-6 text-xs font-black text-gray-400 uppercase tracking-widest border-b border-gray-100">Volume</th>
                <th className="py-4 px-6 text-xs font-black text-gray-400 uppercase tracking-widest border-b border-gray-100">Status</th>
                <th className="py-4 px-6 text-xs font-black text-gray-400 uppercase tracking-widest border-b border-gray-100 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {organizations.map((org) => (
                <tr key={org.id} className="hover:bg-gray-50/50 transition-colors group cursor-pointer">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center text-truemark-navy font-black shadow-sm">
                        {org.name.charAt(0)}
                      </div>
                      <span className="text-sm font-bold text-truemark-navy group-hover:text-truemark-blue transition-colors">{org.name}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-sm font-medium text-gray-500">{org.domain}</td>
                  <td className="py-4 px-6">
                    <span className="text-xs font-black text-truemark-navy bg-gray-100 px-2.5 py-1 rounded-lg">{org.plan}</span>
                  </td>
                  <td className="py-4 px-6 text-sm font-medium text-gray-500">{org.users}</td>
                  <td className="py-4 px-6 text-sm font-medium text-gray-500">{org.docs}</td>
                  <td className="py-4 px-6">
                    <span className={cn(
                      "text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-xl flex items-center gap-1.5 w-fit",
                      org.status === 'Active' && "bg-emerald-100 text-emerald-700",
                      org.status === 'Warning' && "bg-orange-100 text-orange-700",
                      org.status === 'Suspended' && "bg-red-100 text-red-700"
                    )}>
                      {org.status === 'Active' && <CheckCircle2 size={12} />}
                      {org.status === 'Warning' && <AlertCircle size={12} />}
                      {org.status === 'Suspended' && <ShieldAlert size={12} />}
                      {org.status}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <button className="p-2 text-gray-400 hover:text-truemark-navy rounded-lg transition-colors">
                      <MoreHorizontal size={20} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="p-4 border-t border-gray-100 flex items-center justify-between text-sm">
          <span className="text-gray-500 font-medium">Showing 1 to 5 of 1,248 entries</span>
          <div className="flex gap-1">
            <button className="px-3 py-1 text-gray-400 hover:text-truemark-navy font-bold disabled:opacity-50" disabled>Prev</button>
            <button className="px-3 py-1 bg-truemark-navy text-white rounded-lg font-bold">1</button>
            <button className="px-3 py-1 text-gray-500 hover:text-truemark-navy font-bold">2</button>
            <button className="px-3 py-1 text-gray-500 hover:text-truemark-navy font-bold">3</button>
            <span className="px-2 py-1 text-gray-400">...</span>
            <button className="px-3 py-1 text-gray-500 hover:text-truemark-navy font-bold">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
};
