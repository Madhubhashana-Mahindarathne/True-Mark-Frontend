import { Cpu, Palette } from 'lucide-react';

export const AdminSettingsPage = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-truemark-navy tracking-tight">System Settings</h1>
          <p className="text-sm font-medium text-gray-500 mt-1">Core platform configuration, branding, and integrations.</p>
        </div>
        <button className="bg-truemark-blue text-white px-6 py-2.5 rounded-xl text-sm font-bold shadow-lg shadow-truemark-blue/20">
          Save Settings
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
         <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-8">
            <h2 className="text-lg font-black text-truemark-navy mb-6 flex items-center gap-2">
               <Palette size={20} className="text-truemark-blue" /> Global Branding
            </h2>
            <div className="space-y-4">
               <div className="space-y-2">
                 <label className="text-sm font-bold text-truemark-navy">Platform Name</label>
                 <input type="text" defaultValue="TrueMark Flow" className="w-full bg-gray-50 border border-gray-200 px-4 py-3 rounded-xl outline-none focus:border-truemark-blue" />
               </div>
               <div className="space-y-2">
                 <label className="text-sm font-bold text-truemark-navy">Support Email</label>
                 <input type="email" defaultValue="support@truemark.com" className="w-full bg-gray-50 border border-gray-200 px-4 py-3 rounded-xl outline-none focus:border-truemark-blue" />
               </div>
            </div>
         </div>

         <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-8">
            <h2 className="text-lg font-black text-truemark-navy mb-6 flex items-center gap-2">
               <Cpu size={20} className="text-truemark-blue" /> Infrastructure
            </h2>
            <div className="space-y-4">
               <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-2xl flex items-center justify-between">
                  <div>
                     <div className="font-bold text-emerald-800">Storage Backend</div>
                     <div className="text-xs text-emerald-600 mt-1">AWS S3 (us-east-1) Connected</div>
                  </div>
                  <button className="text-sm font-bold text-emerald-700 hover:underline">Configure</button>
               </div>
               <div className="p-4 bg-gray-50 border border-gray-100 rounded-2xl flex items-center justify-between">
                  <div>
                     <div className="font-bold text-truemark-navy">SMTP Relay</div>
                     <div className="text-xs text-gray-500 mt-1">SendGrid Connected</div>
                  </div>
                  <button className="text-sm font-bold text-truemark-blue hover:underline">Configure</button>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
};
