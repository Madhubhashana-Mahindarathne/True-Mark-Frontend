import { 
  LayoutTemplate, 
  Search, 
  Filter, 
  MoreVertical,
  Plus,
  Users
} from 'lucide-react';

const templates = [
  { id: 1, name: 'Standard NDA', category: 'Legal', uses: 1245, createdBy: 'Legal Dept', date: 'Oct 12, 2025' },
  { id: 2, name: 'Employee Onboarding', category: 'HR', uses: 450, createdBy: 'HR Dept', date: 'Nov 05, 2025' },
  { id: 3, name: 'Vendor Agreement', category: 'Operations', uses: 890, createdBy: 'Admin User', date: 'Jan 15, 2026' },
  { id: 4, name: 'Sales Contract', category: 'Sales', uses: 2100, createdBy: 'Sales Lead', date: 'Feb 20, 2026' },
];

export const OrgAdminTemplatesPage = () => {
  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-10">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-truemark-navy tracking-tight">Template Management</h1>
          <p className="text-gray-500 text-sm mt-1">Manage shared organization templates and approval workflows.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-truemark-blue text-white text-sm font-semibold rounded-xl hover:bg-truemark-blue-dark transition-all shadow-md shadow-truemark-blue/20">
          <Plus size={16} /> Create Template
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
              placeholder="Search templates..." 
              className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-xl text-sm outline-none focus:border-truemark-blue focus:ring-2 focus:ring-truemark-blue/10 transition-all shadow-sm"
            />
          </div>
          <div className="flex gap-2 w-full sm:w-auto">
            <select className="bg-white border border-gray-200 text-sm font-medium text-gray-700 rounded-xl px-4 py-2 outline-none focus:border-truemark-blue shadow-sm">
              <option>All Categories</option>
              <option>Legal</option>
              <option>HR</option>
              <option>Sales</option>
            </select>
            <button className="flex items-center justify-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-600 text-sm font-medium rounded-xl hover:bg-gray-50 transition-all shadow-sm">
              <Filter size={16} /> Filters
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="bg-white border-b border-gray-100 text-gray-400 text-xs uppercase tracking-wider">
                <th className="px-6 py-4 font-bold">Template Name</th>
                <th className="px-6 py-4 font-bold">Category</th>
                <th className="px-6 py-4 font-bold">Total Uses</th>
                <th className="px-6 py-4 font-bold">Created By</th>
                <th className="px-6 py-4 font-bold">Last Updated</th>
                <th className="px-6 py-4 font-bold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 text-sm">
              {templates.map((template) => (
                <tr key={template.id} className="hover:bg-gray-50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3 font-bold text-truemark-navy">
                      <div className="w-8 h-8 rounded-lg bg-truemark-blue/5 text-truemark-blue flex items-center justify-center shrink-0">
                        <LayoutTemplate size={16} />
                      </div>
                      {template.name}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-bold bg-gray-100 text-gray-600 border border-gray-200">
                      {template.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-semibold text-gray-700 flex items-center gap-1.5 mt-2.5">
                    <Users size={14} className="text-gray-400" /> {template.uses.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 text-gray-500 font-medium">{template.createdBy}</td>
                  <td className="px-6 py-4 text-gray-500">{template.date}</td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-1.5 text-gray-400 hover:text-truemark-navy hover:bg-gray-100 rounded-lg transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100">
                      <MoreVertical size={16} />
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
