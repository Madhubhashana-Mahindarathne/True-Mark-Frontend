import { 
  ShieldAlert, 
  KeyRound, 
  Check, 
  X,
  Plus
} from 'lucide-react';

const roles = [
  { id: 1, name: 'Org Admin', description: 'Full access to organization settings, billing, users, and all documents.', count: 3, isCustom: false },
  { id: 2, name: 'Template Editor', description: 'Can create and modify templates, but cannot change org settings.', count: 12, isCustom: true },
  { id: 3, name: 'Sender', description: 'Can send documents for signature using approved templates.', count: 85, isCustom: false },
  { id: 4, name: 'Viewer', description: 'Read-only access to completed documents within their team.', count: 28, isCustom: false },
];

const permissions = [
  { module: 'User Management', items: ['View Users', 'Invite Users', 'Edit Roles', 'Deactivate Users'] },
  { module: 'Document Control', items: ['View All Documents', 'Send Documents', 'Delete Documents', 'Void Envelopes'] },
  { module: 'Templates', items: ['Use Templates', 'Create Templates', 'Share Templates'] },
  { module: 'Settings', items: ['Manage Billing', 'Organization Branding', 'Security Settings'] },
];

export const OrgAdminRolesPage = () => {
  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-truemark-navy tracking-tight">Roles & Permissions</h1>
          <p className="text-gray-500 text-sm mt-1">Configure access control and feature permissions for your organization.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-truemark-blue text-white text-sm font-semibold rounded-xl hover:bg-truemark-blue-dark transition-all shadow-md shadow-truemark-blue/20">
          <Plus size={16} /> Create Custom Role
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Roles List */}
        <div className="lg:col-span-1 space-y-4">
          {roles.map(role => (
            <div key={role.id} className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm cursor-pointer hover:border-truemark-blue/30 transition-all relative overflow-hidden group">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-truemark-navy flex items-center justify-center text-white shadow-sm">
                    {role.isCustom ? <KeyRound size={18} /> : <ShieldAlert size={18} />}
                  </div>
                  <div>
                    <h3 className="font-bold text-truemark-navy">{role.name}</h3>
                    <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">{role.count} Users</span>
                  </div>
                </div>
              </div>
              <p className="text-sm text-gray-500 mt-3 line-clamp-2">{role.description}</p>
              {role.isCustom && <span className="absolute top-4 right-4 bg-gray-100 text-gray-500 text-[10px] font-bold px-2 py-0.5 rounded uppercase">Custom</span>}
            </div>
          ))}
        </div>

        {/* Permission Matrix */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm flex flex-col">
          <div className="p-6 border-b border-gray-100 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-truemark-navy">Permission Matrix</h2>
              <p className="text-sm text-gray-500">Currently viewing: <span className="font-bold text-truemark-blue">Template Editor</span></p>
            </div>
            <button className="text-sm font-semibold text-truemark-blue hover:text-truemark-navy transition-colors">Edit Permissions</button>
          </div>
          
          <div className="flex-1 overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <tbody className="divide-y divide-gray-100">
                {permissions.map((group, idx) => (
                  <tr key={idx}>
                    <td className="px-6 py-4 align-top w-1/3">
                      <div className="font-bold text-truemark-navy">{group.module}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-4">
                        {group.items.map((item, i) => {
                          const hasPermission = group.module === 'Templates' || (group.module === 'Document Control' && item === 'View All Documents');
                          return (
                            <div key={i} className="flex items-center gap-3">
                              {hasPermission ? (
                                <div className="w-5 h-5 rounded bg-green-50 text-green-600 flex items-center justify-center shrink-0">
                                  <Check size={14} strokeWidth={3} />
                                </div>
                              ) : (
                                <div className="w-5 h-5 rounded bg-gray-50 text-gray-300 flex items-center justify-center shrink-0">
                                  <X size={14} strokeWidth={3} />
                                </div>
                              )}
                              <span className={`text-sm ${hasPermission ? 'text-gray-700 font-medium' : 'text-gray-400'}`}>{item}</span>
                            </div>
                          );
                        })}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
