import { 
  Building2, 
  Upload, 
  Globe, 
  Palette, 
  Mail, 
  Save
} from 'lucide-react';

export const OrgAdminSettingsPage = () => {
  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-10">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-truemark-navy tracking-tight">Organization Settings</h1>
          <p className="text-gray-500 text-sm mt-1">Manage your company profile, branding, and white-label settings.</p>
        </div>
        <button className="flex items-center gap-2 px-6 py-2.5 bg-truemark-blue text-white text-sm font-semibold rounded-xl hover:bg-truemark-blue-dark transition-all shadow-md shadow-truemark-blue/20">
          <Save size={16} /> Save Changes
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Navigation Sidebar (internal) */}
        <div className="lg:col-span-1 space-y-2">
          {[
            { label: 'Company Profile', icon: Building2, active: true },
            { label: 'Branding & Colors', icon: Palette, active: false },
            { label: 'Custom Domain', icon: Globe, active: false },
            { label: 'Email Templates', icon: Mail, active: false },
          ].map((nav, i) => (
            <button key={i} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${nav.active ? 'bg-white border border-gray-200 text-truemark-navy shadow-sm' : 'text-gray-500 hover:bg-gray-100'}`}>
              <nav.icon size={18} className={nav.active ? 'text-truemark-blue' : ''} />
              {nav.label}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Company Profile */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="text-lg font-bold text-truemark-navy mb-6">Company Profile</h2>
            <div className="space-y-6">
              
              <div className="flex items-center gap-6">
                <div className="w-24 h-24 rounded-2xl bg-gray-50 border-2 border-dashed border-gray-200 flex flex-col items-center justify-center text-gray-400 hover:border-truemark-blue hover:text-truemark-blue transition-colors cursor-pointer">
                  <Upload size={24} className="mb-1" />
                  <span className="text-[10px] font-bold uppercase">Upload Logo</span>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-700">Organization Logo</h3>
                  <p className="text-xs text-gray-500 mt-1">Recommended size: 256x256px. PNG or JPG.</p>
                  <p className="text-xs text-gray-500">This logo will appear on all signed documents.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-sm font-bold text-gray-700">Company Name</label>
                  <input type="text" defaultValue="Acme Corporation" className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:bg-white focus:border-truemark-blue focus:ring-2 focus:ring-truemark-blue/10 outline-none transition-all" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-bold text-gray-700">Industry</label>
                  <select className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:bg-white focus:border-truemark-blue focus:ring-2 focus:ring-truemark-blue/10 outline-none transition-all">
                    <option>Technology</option>
                    <option>Finance</option>
                    <option>Healthcare</option>
                  </select>
                </div>
                <div className="space-y-1.5 md:col-span-2">
                  <label className="text-sm font-bold text-gray-700">Headquarters Address</label>
                  <input type="text" defaultValue="123 Innovation Drive, Tech City, TC 90210" className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:bg-white focus:border-truemark-blue focus:ring-2 focus:ring-truemark-blue/10 outline-none transition-all" />
                </div>
              </div>
            </div>
          </div>

          {/* Branding */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="text-lg font-bold text-truemark-navy mb-6">Brand Colors</h2>
            <p className="text-sm text-gray-500 mb-4">These colors will be used in email notifications sent to your clients.</p>
            
            <div className="flex gap-6">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Primary Color</label>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#0056b3] shadow-inner border border-black/10" />
                  <input type="text" defaultValue="#0056b3" className="w-24 px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm font-mono focus:bg-white focus:border-truemark-blue outline-none" />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Accent Color</label>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#eeb415] shadow-inner border border-black/10" />
                  <input type="text" defaultValue="#eeb415" className="w-24 px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm font-mono focus:bg-white focus:border-truemark-blue outline-none" />
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
