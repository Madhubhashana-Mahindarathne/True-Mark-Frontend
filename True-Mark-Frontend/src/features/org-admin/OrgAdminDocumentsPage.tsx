import { 
  FileText, 
  Search, 
  Filter, 
  CheckCircle2,
  XCircle,
  Clock,
  Eye,
  Download,
  AlertCircle
} from 'lucide-react';

const documents = [
  { id: 'DOC-9921', name: 'Master Service Agreement', sender: 'Alice Smith', team: 'Management', status: 'completed', date: 'Today, 10:45 AM' },
  { id: 'DOC-9920', name: 'Q3 Financial Audit', sender: 'Bob Johnson', team: 'Finance', status: 'pending', date: 'Today, 09:15 AM' },
  { id: 'DOC-9919', name: 'Employee Handbook v2', sender: 'HR Dept', team: 'HR', status: 'viewed', date: 'Yesterday' },
  { id: 'DOC-9918', name: 'Vendor Contract', sender: 'Operations', team: 'Ops', status: 'declined', date: 'Apr 25, 2026' },
  { id: 'DOC-9917', name: 'NDA - TechCorp', sender: 'Legal Dept', team: 'Legal', status: 'expired', date: 'Apr 20, 2026' },
  { id: 'DOC-9916', name: 'Partnership Agreement', sender: 'Alice Smith', team: 'Management', status: 'completed', date: 'Apr 18, 2026' },
];

const getStatusBadge = (status: string) => {
  switch (status) {
    case 'completed':
      return <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold bg-green-50 text-green-700 border border-green-200"><CheckCircle2 size={12} /> Completed</span>;
    case 'pending':
      return <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200"><Clock size={12} /> Pending</span>;
    case 'declined':
      return <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold bg-red-50 text-red-700 border border-red-200"><XCircle size={12} /> Declined</span>;
    case 'expired':
      return <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold bg-gray-100 text-gray-700 border border-gray-300"><AlertCircle size={12} /> Expired</span>;
    case 'viewed':
      return <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold bg-blue-50 text-blue-700 border border-blue-200"><Eye size={12} /> Viewed</span>;
    default:
      return null;
  }
};

export const OrgAdminDocumentsPage = () => {
  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-10">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-truemark-navy tracking-tight">Document Monitoring</h1>
          <p className="text-gray-500 text-sm mt-1">Audit and track all document activity across the organization.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-truemark-navy text-sm font-semibold rounded-xl hover:bg-gray-50 hover:border-gray-300 transition-all shadow-sm">
          <Download size={16} /> Export Report
        </button>
      </div>

      {/* Main Container */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col">
        {/* Toolbar */}
        <div className="p-4 border-b border-gray-100 flex flex-col sm:flex-row gap-4 justify-between items-center bg-gray-50/50">
          <div className="relative w-full sm:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Search by ID, name, or sender..." 
              className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-xl text-sm outline-none focus:border-truemark-blue focus:ring-2 focus:ring-truemark-blue/10 transition-all shadow-sm"
            />
          </div>
          <div className="flex gap-2 w-full sm:w-auto">
            <select className="bg-white border border-gray-200 text-sm font-medium text-gray-700 rounded-xl px-4 py-2 outline-none focus:border-truemark-blue shadow-sm">
              <option>Any Status</option>
              <option>Completed</option>
              <option>Pending</option>
              <option>Declined</option>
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
                <th className="px-6 py-4 font-bold">ID</th>
                <th className="px-6 py-4 font-bold">Document Name</th>
                <th className="px-6 py-4 font-bold">Sender</th>
                <th className="px-6 py-4 font-bold">Team</th>
                <th className="px-6 py-4 font-bold">Status</th>
                <th className="px-6 py-4 font-bold">Date</th>
                <th className="px-6 py-4 font-bold text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 text-sm">
              {documents.map((doc) => (
                <tr key={doc.id} className="hover:bg-gray-50 transition-colors group">
                  <td className="px-6 py-4 font-mono text-xs text-gray-400 font-bold">{doc.id}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3 font-bold text-truemark-navy">
                      <div className="w-8 h-8 rounded-lg bg-gray-100 text-gray-500 flex items-center justify-center shrink-0">
                        <FileText size={16} />
                      </div>
                      {doc.name}
                    </div>
                  </td>
                  <td className="px-6 py-4 font-medium text-gray-700">{doc.sender}</td>
                  <td className="px-6 py-4 text-gray-500 text-xs font-semibold">{doc.team}</td>
                  <td className="px-6 py-4">{getStatusBadge(doc.status)}</td>
                  <td className="px-6 py-4 text-gray-500">{doc.date}</td>
                  <td className="px-6 py-4 text-center">
                    <button className="text-truemark-blue font-semibold text-xs hover:underline">View Trail</button>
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
