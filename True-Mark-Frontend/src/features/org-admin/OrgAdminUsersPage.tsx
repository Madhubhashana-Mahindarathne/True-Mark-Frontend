import { 
  Search, 
  Filter, 
  UserPlus, 
  MoreVertical, 
  ShieldCheck, 
  ShieldAlert,
  CheckCircle2,
  XCircle,
  Mail,
  KeyRound,
  Download,
  Clock
} from 'lucide-react';

const users = [
  { id: 1, name: 'Alice Smith', email: 'alice.s@company.com', role: 'Org Admin', team: 'Management', status: 'active', lastLogin: '2 mins ago', mfa: true },
  { id: 2, name: 'Bob Johnson', email: 'bob.j@company.com', role: 'Editor', team: 'Sales', status: 'active', lastLogin: '1 hour ago', mfa: true },
  { id: 3, name: 'Charlie Davis', email: 'charlie.d@company.com', role: 'Viewer', team: 'HR', status: 'inactive', lastLogin: '5 days ago', mfa: false },
  { id: 4, name: 'Diana Prince', email: 'diana.p@company.com', role: 'Editor', team: 'Legal', status: 'active', lastLogin: '10 mins ago', mfa: true },
  { id: 5, name: 'Evan Wright', email: 'evan.w@company.com', role: 'Viewer', team: 'IT', status: 'pending', lastLogin: 'Never', mfa: false },
];

export const OrgAdminUsersPage = () => {
  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-10">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-truemark-navy tracking-tight">User Management</h1>
          <p className="text-gray-500 text-sm mt-1">Manage organization members, roles, and access.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-truemark-navy text-sm font-semibold rounded-xl hover:bg-gray-50 hover:border-gray-300 transition-all shadow-sm">
            <Download size={16} /> Export
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-truemark-blue text-white text-sm font-semibold rounded-xl hover:bg-truemark-blue-dark transition-all shadow-md shadow-truemark-blue/20">
            <UserPlus size={16} /> Invite User
          </button>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        {[
          { label: 'Total Users', value: '128', color: 'text-truemark-navy' },
          { label: 'Active', value: '112', color: 'text-green-600' },
          { label: 'Pending Invite', value: '12', color: 'text-amber-500' },
          { label: 'MFA Disabled', value: '4', color: 'text-red-500' },
        ].map((metric, i) => (
          <div key={i} className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex flex-col justify-center">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">{metric.label}</span>
            <span className={`text-2xl font-black mt-1 ${metric.color}`}>{metric.value}</span>
          </div>
        ))}
      </div>

      {/* Main Table Card */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col">
        {/* Toolbar */}
        <div className="p-4 border-b border-gray-100 flex flex-col sm:flex-row gap-4 justify-between items-center bg-gray-50/50">
          <div className="relative w-full sm:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Search by name or email..." 
              className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-xl text-sm outline-none focus:border-truemark-blue focus:ring-2 focus:ring-truemark-blue/10 transition-all shadow-sm"
            />
          </div>
          <div className="flex gap-2 w-full sm:w-auto">
            <select className="bg-white border border-gray-200 text-sm font-medium text-gray-700 rounded-xl px-4 py-2 outline-none focus:border-truemark-blue shadow-sm">
              <option>All Roles</option>
              <option>Org Admin</option>
              <option>Editor</option>
              <option>Viewer</option>
            </select>
            <button className="flex items-center justify-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-600 text-sm font-medium rounded-xl hover:bg-gray-50 transition-all shadow-sm">
              <Filter size={16} /> Filters
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[900px]">
            <thead>
              <tr className="bg-white border-b border-gray-100 text-gray-400 text-xs uppercase tracking-wider">
                <th className="px-6 py-4 font-bold">User</th>
                <th className="px-6 py-4 font-bold">Role & Team</th>
                <th className="px-6 py-4 font-bold">Status</th>
                <th className="px-6 py-4 font-bold">Last Login</th>
                <th className="px-6 py-4 font-bold text-center">MFA</th>
                <th className="px-6 py-4 font-bold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 text-sm">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-truemark-navy to-truemark-blue flex items-center justify-center text-white font-bold text-xs shadow-sm">
                        {user.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <div className="font-bold text-truemark-navy">{user.name}</div>
                        <div className="text-xs text-gray-500 font-medium flex items-center gap-1 mt-0.5"><Mail size={10} /> {user.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-semibold text-gray-700">{user.role}</div>
                    <div className="text-xs text-gray-500 mt-0.5">{user.team}</div>
                  </td>
                  <td className="px-6 py-4">
                    {user.status === 'active' && <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold bg-green-50 text-green-700 border border-green-200"><CheckCircle2 size={12} /> Active</span>}
                    {user.status === 'inactive' && <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold bg-gray-100 text-gray-600 border border-gray-300"><XCircle size={12} /> Inactive</span>}
                    {user.status === 'pending' && <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200"><Clock size={12} /> Pending</span>}
                  </td>
                  <td className="px-6 py-4 text-gray-500 font-medium">{user.lastLogin}</td>
                  <td className="px-6 py-4 text-center">
                    {user.mfa ? (
                      <div className="mx-auto w-7 h-7 rounded-full bg-green-50 flex items-center justify-center text-green-600" title="MFA Enabled">
                        <ShieldCheck size={16} />
                      </div>
                    ) : (
                      <div className="mx-auto w-7 h-7 rounded-full bg-red-50 flex items-center justify-center text-red-500" title="MFA Disabled">
                        <ShieldAlert size={16} />
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-1.5 text-gray-400 hover:text-truemark-blue hover:bg-truemark-blue/10 rounded-lg transition-colors" title="Manage Roles">
                        <KeyRound size={16} />
                      </button>
                      <button className="p-1.5 text-gray-400 hover:text-truemark-navy hover:bg-gray-100 rounded-lg transition-colors">
                        <MoreVertical size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* Pagination */}
        <div className="p-4 border-t border-gray-100 flex items-center justify-between text-sm text-gray-500 bg-gray-50/30">
          <div>Showing 1 to 5 of 128 users</div>
          <div className="flex gap-1">
            <button className="px-3 py-1 border border-gray-200 rounded-lg hover:bg-white disabled:opacity-50 font-medium bg-gray-50" disabled>Previous</button>
            <button className="px-3 py-1 border border-gray-200 rounded-lg bg-white text-truemark-blue font-bold shadow-sm">1</button>
            <button className="px-3 py-1 border border-transparent rounded-lg hover:bg-gray-100 font-medium">2</button>
            <button className="px-3 py-1 border border-transparent rounded-lg hover:bg-gray-100 font-medium">3</button>
            <span className="px-2 py-1">...</span>
            <button className="px-3 py-1 border border-gray-200 rounded-lg hover:bg-white font-medium bg-gray-50">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
};
