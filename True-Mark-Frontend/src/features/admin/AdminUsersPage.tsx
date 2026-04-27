import { useState } from 'react';
import { Search, Filter, UserPlus, Shield, MoreHorizontal, CheckCircle2, XCircle } from 'lucide-react';
import { cn } from '../../shared/utils/cn';

export const AdminUsersPage = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const users = [
    { id: 1, name: 'Alice Smith', email: 'alice@acme.com', org: 'Acme Corporation', role: 'Org Admin', status: 'Active', lastLogin: '2 mins ago' },
    { id: 2, name: 'Bob Jones', email: 'bob@globaltech.io', org: 'GlobalTech Industries', role: 'User', status: 'Active', lastLogin: '1 hour ago' },
    { id: 3, name: 'Charlie Brown', email: 'charlie@stark.com', org: 'Stark Enterprises', role: 'Viewer', status: 'Inactive', lastLogin: '5 days ago' },
    { id: 4, name: 'Diana Prince', email: 'diana@wayne.co', org: 'Wayne Financial', role: 'Org Admin', status: 'Active', lastLogin: 'Just now' },
    { id: 5, name: 'Edward Norton', email: 'edward@oscorp.net', org: 'Oscorp Labs', role: 'User', status: 'Suspended', lastLogin: '2 months ago' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-truemark-navy tracking-tight">User Management</h1>
          <p className="text-sm font-medium text-gray-500 mt-1">Manage global users, roles, and access controls.</p>
        </div>
        <div className="flex items-center gap-4">
          <button className="bg-white border border-gray-200 text-truemark-navy px-4 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 hover:border-truemark-blue transition-all shadow-sm">
            <Filter size={18} />
            Filters
          </button>
          <button className="bg-truemark-blue text-white px-6 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-truemark-blue-dark transition-all shadow-lg shadow-truemark-blue/20">
            <UserPlus size={18} />
            Add User
          </button>
        </div>
      </div>

      {/* Toolbar */}
      <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between">
        <div className="relative w-96 group">
          <input 
            type="text" 
            placeholder="Search users by name, email, or org..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-gray-50 border border-gray-100 px-10 py-2 rounded-xl text-sm outline-none focus:bg-white focus:border-truemark-blue transition-all"
          />
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-truemark-blue transition-colors" size={18} />
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-gray-400 uppercase tracking-widest mr-2">Role:</span>
          {['All', 'Org Admin', 'User', 'Viewer'].map(role => (
            <button key={role} className={cn(
              "px-3 py-1.5 rounded-lg text-xs font-bold transition-all",
              role === 'All' ? "bg-truemark-navy text-white" : "text-gray-500 hover:bg-gray-100"
            )}>
              {role}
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
                <th className="py-4 px-6 text-xs font-black text-gray-400 uppercase tracking-widest border-b border-gray-100">User</th>
                <th className="py-4 px-6 text-xs font-black text-gray-400 uppercase tracking-widest border-b border-gray-100">Organization</th>
                <th className="py-4 px-6 text-xs font-black text-gray-400 uppercase tracking-widest border-b border-gray-100">Role</th>
                <th className="py-4 px-6 text-xs font-black text-gray-400 uppercase tracking-widest border-b border-gray-100">Last Login</th>
                <th className="py-4 px-6 text-xs font-black text-gray-400 uppercase tracking-widest border-b border-gray-100">Status</th>
                <th className="py-4 px-6 text-xs font-black text-gray-400 uppercase tracking-widest border-b border-gray-100 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50/50 transition-colors group cursor-pointer">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-truemark-blue to-truemark-navy text-white flex items-center justify-center font-bold shadow-sm">
                        {user.name.charAt(0)}
                      </div>
                      <div>
                        <div className="text-sm font-bold text-truemark-navy group-hover:text-truemark-blue transition-colors">{user.name}</div>
                        <div className="text-xs font-medium text-gray-500">{user.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-sm font-bold text-gray-600">{user.org}</td>
                  <td className="py-4 px-6">
                    <span className="flex items-center gap-1.5 text-xs font-black text-truemark-navy bg-gray-100 px-2.5 py-1 rounded-lg w-fit">
                      <Shield size={12} className="text-truemark-gold" />
                      {user.role}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-sm font-medium text-gray-500">{user.lastLogin}</td>
                  <td className="py-4 px-6">
                    <span className={cn(
                      "text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-xl flex items-center gap-1.5 w-fit",
                      user.status === 'Active' && "bg-emerald-100 text-emerald-700",
                      user.status === 'Inactive' && "bg-gray-100 text-gray-600",
                      user.status === 'Suspended' && "bg-red-100 text-red-700"
                    )}>
                      {user.status === 'Active' && <CheckCircle2 size={12} />}
                      {user.status === 'Suspended' && <XCircle size={12} />}
                      {user.status}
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
      </div>
    </div>
  );
};
