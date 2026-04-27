import { LayoutTemplate, MoreHorizontal, Globe, Lock, BarChart2 } from 'lucide-react';

export const AdminTemplatesPage = () => {

  const templates = [
    { id: 1, name: 'Standard NDA', org: 'Global Templates', type: 'Global', uses: '14.2k', lastUpdated: 'Oct 10, 2026' },
    { id: 2, name: 'Employee Onboarding', org: 'Stark Enterprises', type: 'Org Specific', uses: '890', lastUpdated: 'Oct 22, 2026' },
    { id: 3, name: 'Vendor Agreement', org: 'Acme Corporation', type: 'Org Specific', uses: '4.1k', lastUpdated: 'Sep 15, 2026' },
    { id: 4, name: 'Mutual Consent Form', org: 'Global Templates', type: 'Global', uses: '22.8k', lastUpdated: 'Aug 05, 2026' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-truemark-navy tracking-tight">Template Library</h1>
          <p className="text-sm font-medium text-gray-500 mt-1">Manage global and organization-specific templates.</p>
        </div>
        <div className="flex items-center gap-4">
          <button className="bg-truemark-blue text-white px-6 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-truemark-blue-dark transition-all shadow-lg shadow-truemark-blue/20">
            <LayoutTemplate size={18} />
            Create Global Template
          </button>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {templates.map(template => (
          <div key={template.id} className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 group hover:shadow-md hover:border-gray-200 transition-all cursor-pointer">
            <div className="flex justify-between items-start mb-6">
              <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform text-truemark-blue">
                <LayoutTemplate size={24} />
              </div>
              <button className="p-2 text-gray-300 hover:text-truemark-navy transition-colors">
                <MoreHorizontal size={20} />
              </button>
            </div>
            <h3 className="text-lg font-bold text-truemark-navy mb-1">{template.name}</h3>
            <p className="text-xs font-medium text-gray-500 mb-4 flex items-center gap-1.5">
              {template.type === 'Global' ? <Globe size={12} className="text-truemark-blue" /> : <Lock size={12} className="text-truemark-gold" />}
              {template.org}
            </p>
            <div className="pt-4 border-t border-gray-50 flex justify-between items-center text-sm">
              <div className="flex items-center gap-1.5 text-gray-500 font-bold">
                <BarChart2 size={16} className="text-gray-400" />
                {template.uses} uses
              </div>
              <span className="text-xs text-gray-400 font-medium">{template.lastUpdated}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
