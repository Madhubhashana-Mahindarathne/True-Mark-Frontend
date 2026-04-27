import { Key, Server } from 'lucide-react';

export const AdminSecurityPage = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-truemark-navy tracking-tight">Security & Policies</h1>
          <p className="text-sm font-medium text-gray-500 mt-1">Global security controls, IP whitelisting, and authentication rules.</p>
        </div>
        <button className="bg-truemark-blue text-white px-6 py-2.5 rounded-xl text-sm font-bold shadow-lg shadow-truemark-blue/20">
          Save Changes
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Auth Policies */}
        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-8">
           <h2 className="text-lg font-black text-truemark-navy mb-6 flex items-center gap-2">
              <Key size={20} className="text-truemark-blue" /> Authentication Policies
           </h2>
           <div className="space-y-6">
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
                 <div>
                    <div className="font-bold text-truemark-navy">Enforce Two-Factor Authentication</div>
                    <div className="text-xs text-gray-500 mt-1">Require all organization admins to use 2FA.</div>
                 </div>
                 <div className="w-12 h-6 bg-truemark-blue rounded-full relative cursor-pointer shadow-inner">
                    <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full" />
                 </div>
              </div>
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
                 <div>
                    <div className="font-bold text-truemark-navy">Strict Password Complexity</div>
                    <div className="text-xs text-gray-500 mt-1">Requires 12+ chars, symbols, numbers.</div>
                 </div>
                 <div className="w-12 h-6 bg-truemark-blue rounded-full relative cursor-pointer shadow-inner">
                    <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full" />
                 </div>
              </div>
           </div>
        </div>

        {/* Access Controls */}
        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-8">
           <h2 className="text-lg font-black text-truemark-navy mb-6 flex items-center gap-2">
              <Server size={20} className="text-truemark-blue" /> Access Controls
           </h2>
           <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-truemark-navy">Global Session Timeout (Minutes)</label>
                <input type="number" defaultValue={60} className="w-full bg-gray-50 border border-gray-200 px-4 py-3 rounded-xl focus:border-truemark-blue outline-none" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-truemark-navy">Signer Link Expiry (Days)</label>
                <input type="number" defaultValue={7} className="w-full bg-gray-50 border border-gray-200 px-4 py-3 rounded-xl focus:border-truemark-blue outline-none" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-truemark-navy">Admin IP Whitelist (Comma separated)</label>
                <textarea rows={3} placeholder="192.168.1.1, 10.0.0.1" className="w-full bg-gray-50 border border-gray-200 px-4 py-3 rounded-xl focus:border-truemark-blue outline-none resize-none" />
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};
