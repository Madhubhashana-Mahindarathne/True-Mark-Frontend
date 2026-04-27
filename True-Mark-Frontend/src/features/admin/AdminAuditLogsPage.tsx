import { useState } from 'react';
import { Search, Filter, Download } from 'lucide-react';
import { cn } from '../../shared/utils/cn';

export const AdminAuditLogsPage = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const logs = [
    { id: 'AL-9021', event: 'Failed Login Attempt', user: 'unknown', ip: '192.168.1.45', time: 'Oct 24, 14:32:01', severity: 'High' },
    { id: 'AL-9022', event: 'Organization Created', user: 'Admin User', ip: '10.0.0.1', time: 'Oct 24, 12:15:22', severity: 'Info' },
    { id: 'AL-9023', event: 'API Key Generated', user: 'System', ip: 'internal', time: 'Oct 24, 11:00:00', severity: 'Medium' },
    { id: 'AL-9024', event: 'User Suspended', user: 'Admin User', ip: '10.0.0.1', time: 'Oct 23, 09:45:11', severity: 'Medium' },
    { id: 'AL-9025', event: 'Password Policy Changed', user: 'Super Admin', ip: '10.0.0.5', time: 'Oct 21, 16:20:00', severity: 'High' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-truemark-navy tracking-tight">System Audit Logs</h1>
          <p className="text-sm font-medium text-gray-500 mt-1">Immutable record of system administration and security events.</p>
        </div>
        <div className="flex items-center gap-4">
          <button className="bg-truemark-navy text-white px-6 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-truemark-blue transition-all shadow-lg shadow-truemark-navy/20">
            <Download size={18} />
            Export CSV
          </button>
        </div>
      </div>

      <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between">
        <div className="relative w-96 group">
          <input 
            type="text" 
            placeholder="Search by event, IP, or user..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-gray-50 border border-gray-100 px-10 py-2 rounded-xl text-sm outline-none focus:bg-white focus:border-truemark-blue transition-all"
          />
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-truemark-blue transition-colors" size={18} />
        </div>
        <div className="flex items-center gap-4 text-sm font-bold text-gray-500">
           <Filter size={18} /> Date Range: Last 7 Days
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/50">
                <th className="py-4 px-6 text-xs font-black text-gray-400 uppercase tracking-widest border-b border-gray-100">Event ID</th>
                <th className="py-4 px-6 text-xs font-black text-gray-400 uppercase tracking-widest border-b border-gray-100">Event Type</th>
                <th className="py-4 px-6 text-xs font-black text-gray-400 uppercase tracking-widest border-b border-gray-100">Actor</th>
                <th className="py-4 px-6 text-xs font-black text-gray-400 uppercase tracking-widest border-b border-gray-100">IP Address</th>
                <th className="py-4 px-6 text-xs font-black text-gray-400 uppercase tracking-widest border-b border-gray-100">Timestamp</th>
                <th className="py-4 px-6 text-xs font-black text-gray-400 uppercase tracking-widest border-b border-gray-100">Severity</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {logs.map((log) => (
                <tr key={log.id} className="hover:bg-gray-50/50 transition-colors font-mono text-sm">
                  <td className="py-4 px-6 text-gray-400 font-bold">{log.id}</td>
                  <td className="py-4 px-6 font-bold text-truemark-navy">{log.event}</td>
                  <td className="py-4 px-6 text-gray-500">{log.user}</td>
                  <td className="py-4 px-6 text-gray-500">{log.ip}</td>
                  <td className="py-4 px-6 text-gray-500">{log.time}</td>
                  <td className="py-4 px-6">
                    <span className={cn(
                      "text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-xl font-sans",
                      log.severity === 'Info' && "bg-blue-100 text-blue-700",
                      log.severity === 'Medium' && "bg-orange-100 text-orange-700",
                      log.severity === 'High' && "bg-red-100 text-red-700"
                    )}>
                      {log.severity}
                    </span>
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
