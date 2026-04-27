import { 
  Download, 
  Search, 
  Filter, 
  User, 
  Settings, 
  ShieldAlert, 
  FileText
} from 'lucide-react';

const logs = [
  { id: 'AL-10024', user: 'Alice Smith', action: 'Changed MFA Policy', module: 'Security', type: 'security', date: 'Today, 11:20 AM', ip: '192.168.1.45' },
  { id: 'AL-10023', user: 'Bob Johnson', action: 'Invited new user: evan.w@company.com', module: 'Users', type: 'user', date: 'Today, 09:15 AM', ip: '10.0.0.12' },
  { id: 'AL-10022', user: 'System', action: 'Generated Monthly Invoice', module: 'Billing', type: 'system', date: 'Yesterday, 12:00 PM', ip: 'internal' },
  { id: 'AL-10021', user: 'Alice Smith', action: 'Deleted Template: "Old Contract"', module: 'Templates', type: 'document', date: 'Apr 25, 2026', ip: '192.168.1.45' },
  { id: 'AL-10020', user: 'Diana Prince', action: 'Failed Login (Invalid Password)', module: 'Authentication', type: 'security', date: 'Apr 24, 2026', ip: '172.16.254.1' },
];

const getIconForType = (type: string) => {
  switch (type) {
    case 'security': return <ShieldAlert size={16} className="text-red-500" />;
    case 'user': return <User size={16} className="text-blue-500" />;
    case 'system': return <Settings size={16} className="text-gray-500" />;
    case 'document': return <FileText size={16} className="text-green-500" />;
    default: return <User size={16} className="text-gray-500" />;
  }
};

export const OrgAdminAuditPage = () => {
  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-truemark-navy tracking-tight">Audit Logs</h1>
          <p className="text-gray-500 text-sm mt-1">Immutable record of all administrative actions and security events.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-truemark-navy text-sm font-semibold rounded-xl hover:bg-gray-50 hover:border-gray-300 transition-all shadow-sm">
          <Download size={16} /> Export CSV
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col">
        <div className="p-4 border-b border-gray-100 flex flex-col sm:flex-row gap-4 justify-between items-center bg-gray-50/50">
          <div className="relative w-full sm:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Search audit events..." 
              className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-xl text-sm outline-none focus:border-truemark-blue focus:ring-2 focus:ring-truemark-blue/10 transition-all shadow-sm"
            />
          </div>
          <div className="flex gap-2 w-full sm:w-auto">
            <select className="bg-white border border-gray-200 text-sm font-medium text-gray-700 rounded-xl px-4 py-2 outline-none focus:border-truemark-blue shadow-sm">
              <option>All Modules</option>
              <option>Security</option>
              <option>Users</option>
              <option>Billing</option>
            </select>
            <button className="flex items-center justify-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-600 text-sm font-medium rounded-xl hover:bg-gray-50 transition-all shadow-sm">
              <Filter size={16} /> Filter Date
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[900px]">
            <thead>
              <tr className="bg-white border-b border-gray-100 text-gray-400 text-xs uppercase tracking-wider">
                <th className="px-6 py-4 font-bold">Event ID</th>
                <th className="px-6 py-4 font-bold">User / Actor</th>
                <th className="px-6 py-4 font-bold">Action Taken</th>
                <th className="px-6 py-4 font-bold">Module</th>
                <th className="px-6 py-4 font-bold">IP Address</th>
                <th className="px-6 py-4 font-bold">Date & Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 text-sm">
              {logs.map((log) => (
                <tr key={log.id} className="hover:bg-gray-50 transition-colors group">
                  <td className="px-6 py-4 font-mono text-xs text-gray-400 font-bold">{log.id}</td>
                  <td className="px-6 py-4 font-bold text-truemark-navy">{log.user}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-gray-800">
                      {getIconForType(log.type)}
                      {log.action}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">{log.module}</td>
                  <td className="px-6 py-4 font-mono text-xs text-gray-400">{log.ip}</td>
                  <td className="px-6 py-4 text-gray-500">{log.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
