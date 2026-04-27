import { useState } from 'react';
import { Search, Filter, FileText, MoreHorizontal, CheckCircle2, Clock, XCircle, Download } from 'lucide-react';
import { cn } from '../../shared/utils/cn';

export const AdminDocumentsPage = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const documents = [
    { id: 'DOC-1029', name: 'Enterprise Service Agreement.pdf', sender: 'Alice Smith', org: 'Acme Corporation', status: 'Completed', date: 'Oct 24, 2026' },
    { id: 'DOC-1030', name: 'Q4 Financial Report signoff.pdf', sender: 'Diana Prince', org: 'Wayne Financial', status: 'Pending', date: 'Oct 24, 2026' },
    { id: 'DOC-1031', name: 'NDA - External Vendors.pdf', sender: 'Bob Jones', org: 'GlobalTech', status: 'Expired', date: 'Oct 20, 2026' },
    { id: 'DOC-1032', name: 'Employee Handbook v2.pdf', sender: 'Admin System', org: 'Stark Enterprises', status: 'Completed', date: 'Oct 19, 2026' },
    { id: 'DOC-1033', name: 'Supplier Contract 2027.pdf', sender: 'Charlie Brown', org: 'Stark Enterprises', status: 'Pending', date: 'Oct 18, 2026' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-truemark-navy tracking-tight">Global Document Monitoring</h1>
          <p className="text-sm font-medium text-gray-500 mt-1">Track and audit all document flows across tenants.</p>
        </div>
        <div className="flex items-center gap-4">
          <button className="bg-white border border-gray-200 text-truemark-navy px-4 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 hover:border-truemark-blue transition-all shadow-sm">
            <Filter size={18} />
            Advanced Filters
          </button>
          <button className="bg-truemark-navy text-white px-6 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-truemark-blue transition-all shadow-lg shadow-truemark-navy/20">
            <Download size={18} />
            Export Audit Report
          </button>
        </div>
      </div>

      {/* Toolbar */}
      <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between">
        <div className="relative w-96 group">
          <input 
            type="text" 
            placeholder="Search by Document ID, Name, or Sender..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-gray-50 border border-gray-100 px-10 py-2 rounded-xl text-sm outline-none focus:bg-white focus:border-truemark-blue transition-all"
          />
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-truemark-blue transition-colors" size={18} />
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-gray-400 uppercase tracking-widest mr-2">Status:</span>
          {['All', 'Completed', 'Pending', 'Expired'].map(status => (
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
                <th className="py-4 px-6 text-xs font-black text-gray-400 uppercase tracking-widest border-b border-gray-100">Doc ID</th>
                <th className="py-4 px-6 text-xs font-black text-gray-400 uppercase tracking-widest border-b border-gray-100">Document Name</th>
                <th className="py-4 px-6 text-xs font-black text-gray-400 uppercase tracking-widest border-b border-gray-100">Sender / Org</th>
                <th className="py-4 px-6 text-xs font-black text-gray-400 uppercase tracking-widest border-b border-gray-100">Date Created</th>
                <th className="py-4 px-6 text-xs font-black text-gray-400 uppercase tracking-widest border-b border-gray-100">Status</th>
                <th className="py-4 px-6 text-xs font-black text-gray-400 uppercase tracking-widest border-b border-gray-100 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {documents.map((doc) => (
                <tr key={doc.id} className="hover:bg-gray-50/50 transition-colors group cursor-pointer">
                  <td className="py-4 px-6 text-xs font-bold text-gray-400">{doc.id}</td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-truemark-blue font-black shadow-sm">
                        <FileText size={20} />
                      </div>
                      <span className="text-sm font-bold text-truemark-navy group-hover:text-truemark-blue transition-colors">{doc.name}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="text-sm font-bold text-truemark-navy">{doc.sender}</div>
                    <div className="text-xs font-medium text-gray-500">{doc.org}</div>
                  </td>
                  <td className="py-4 px-6 text-sm font-medium text-gray-500">{doc.date}</td>
                  <td className="py-4 px-6">
                    <span className={cn(
                      "text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-xl flex items-center gap-1.5 w-fit",
                      doc.status === 'Completed' && "bg-emerald-100 text-emerald-700",
                      doc.status === 'Pending' && "bg-orange-100 text-orange-700",
                      doc.status === 'Expired' && "bg-red-100 text-red-700"
                    )}>
                      {doc.status === 'Completed' && <CheckCircle2 size={12} />}
                      {doc.status === 'Pending' && <Clock size={12} />}
                      {doc.status === 'Expired' && <XCircle size={12} />}
                      {doc.status}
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
