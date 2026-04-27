import { 
  Cloud, 
  Settings, 
  CheckCircle2,
  ExternalLink
} from 'lucide-react';

const integrations = [
  { id: 1, name: 'Google Drive', category: 'Cloud Storage', description: 'Automatically export completed documents to Google Drive.', connected: true, icon: 'bg-blue-100 text-blue-600' },
  { id: 2, name: 'Microsoft 365', category: 'Cloud Storage', description: 'Sync TrueMark with OneDrive and SharePoint.', connected: false, icon: 'bg-blue-50 text-blue-800' },
  { id: 3, name: 'Dropbox', category: 'Cloud Storage', description: 'Save signed PDFs directly to your Dropbox folders.', connected: false, icon: 'bg-indigo-50 text-indigo-600' },
  { id: 4, name: 'Salesforce', category: 'CRM', description: 'Send contracts and track statuses natively within Salesforce.', connected: true, icon: 'bg-sky-50 text-sky-500' },
];

export const OrgAdminIntegrationsPage = () => {
  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-truemark-navy tracking-tight">Integrations & API</h1>
          <p className="text-gray-500 text-sm mt-1">Connect TrueMark with your favorite tools and manage webhooks.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {integrations.map((app) => (
          <div key={app.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 flex flex-col hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-black text-xl shadow-sm ${app.icon}`}>
                {app.name[0]}
              </div>
              {app.connected ? (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold bg-green-50 text-green-700 border border-green-200">
                  <CheckCircle2 size={12} /> Connected
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold bg-gray-100 text-gray-500 border border-gray-200">
                  Not Connected
                </span>
              )}
            </div>
            <h3 className="font-bold text-truemark-navy text-lg">{app.name}</h3>
            <span className="text-xs text-truemark-blue font-semibold mb-2">{app.category}</span>
            <p className="text-sm text-gray-500 flex-1">{app.description}</p>
            
            <div className="mt-6 pt-4 border-t border-gray-100">
              {app.connected ? (
                <button className="flex items-center justify-center gap-2 w-full py-2 bg-gray-50 text-gray-700 text-sm font-semibold rounded-xl hover:bg-gray-100 transition-colors">
                  <Settings size={16} /> Configure
                </button>
              ) : (
                <button className="w-full py-2 bg-truemark-navy text-white text-sm font-semibold rounded-xl hover:bg-truemark-navy/90 transition-colors shadow-sm">
                  Connect
                </button>
              )}
            </div>
          </div>
        ))}
        
        {/* Webhooks Card */}
        <div className="bg-gradient-to-br from-truemark-navy to-truemark-blue rounded-2xl shadow-sm p-6 flex flex-col text-white relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-700"></div>
          <div className="flex justify-between items-start mb-4 relative z-10">
            <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center backdrop-blur-sm">
              <Cloud size={24} className="text-white" />
            </div>
          </div>
          <h3 className="font-bold text-white text-lg relative z-10">Webhooks</h3>
          <span className="text-xs text-truemark-gold font-bold mb-2 uppercase tracking-wider relative z-10">Developer</span>
          <p className="text-sm text-white/80 flex-1 relative z-10">Listen to real-time events and trigger custom business logic on your servers.</p>
          
          <div className="mt-6 pt-4 border-t border-white/20 relative z-10">
            <button className="flex items-center justify-center gap-2 w-full py-2 bg-white/10 text-white text-sm font-semibold rounded-xl hover:bg-white/20 transition-colors">
              Manage Webhooks <ExternalLink size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
