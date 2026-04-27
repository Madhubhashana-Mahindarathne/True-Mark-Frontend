import { 
  Smartphone, 
  Lock, 
  AlertTriangle,
  Key
} from 'lucide-react';

export const OrgAdminSecurityPage = () => {
  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-truemark-navy tracking-tight">Security Center</h1>
          <p className="text-gray-500 text-sm mt-1">Manage Multi-Factor Authentication, passwords, and security policies.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Toggles & Forms */}
        <div className="lg:col-span-2 space-y-6">
          
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                <Smartphone size={24} />
              </div>
              <div className="flex-1">
                <h2 className="text-lg font-bold text-truemark-navy">Multi-Factor Authentication (MFA)</h2>
                <p className="text-sm text-gray-500 mt-1 mb-4">Require all organization members to use MFA when logging in.</p>
                <div className="flex items-center gap-3">
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" defaultChecked />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-500"></div>
                  </label>
                  <span className="text-sm font-bold text-gray-700">Enforce MFA Organization-wide</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
                <Lock size={24} />
              </div>
              <div className="flex-1">
                <h2 className="text-lg font-bold text-truemark-navy">Password & Session Policy</h2>
                <p className="text-sm text-gray-500 mt-1 mb-6">Configure strict requirements for passwords and session timeouts.</p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">Minimum Password Length</label>
                    <select className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:bg-white focus:border-truemark-blue outline-none">
                      <option>8 Characters</option>
                      <option>12 Characters</option>
                      <option>16 Characters</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">Password Expiry (Days)</label>
                    <select className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:bg-white focus:border-truemark-blue outline-none">
                      <option>90 Days</option>
                      <option>180 Days</option>
                      <option>Never Expire</option>
                    </select>
                  </div>
                  <div className="space-y-2 sm:col-span-2">
                    <label className="text-sm font-bold text-gray-700">Session Idle Timeout</label>
                    <select className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:bg-white focus:border-truemark-blue outline-none">
                      <option>15 Minutes</option>
                      <option>30 Minutes</option>
                      <option>1 Hour</option>
                      <option>4 Hours</option>
                    </select>
                  </div>
                </div>
                <div className="mt-6">
                  <button className="px-4 py-2 bg-truemark-navy text-white text-sm font-semibold rounded-xl hover:bg-truemark-navy/90 transition-all shadow-md">
                    Save Policies
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Alerts & Logs */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
             <div className="flex items-center gap-3 mb-4">
               <AlertTriangle className="text-amber-500" size={20} />
               <h3 className="font-bold text-truemark-navy text-lg">Active Security Alerts</h3>
             </div>
             <div className="space-y-3">
               <div className="p-3 bg-red-50 border border-red-100 rounded-xl">
                 <p className="text-xs font-bold text-red-600 uppercase tracking-wider mb-1">Failed Login Attempts</p>
                 <p className="text-sm text-red-800">User <span className="font-bold">Evan Wright</span> has 5 failed login attempts in the last hour.</p>
                 <button className="text-xs font-bold text-truemark-blue mt-2 hover:underline">Review Activity</button>
               </div>
               <div className="p-3 bg-amber-50 border border-amber-100 rounded-xl">
                 <p className="text-xs font-bold text-amber-600 uppercase tracking-wider mb-1">New Device Login</p>
                 <p className="text-sm text-amber-800">A new device accessed <span className="font-bold">Alice Smith's</span> account from London, UK.</p>
               </div>
             </div>
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h3 className="font-bold text-truemark-navy text-lg mb-4 flex items-center gap-2"><Key size={18}/> API Tokens</h3>
            <p className="text-sm text-gray-500 mb-4">You have <span className="font-bold text-truemark-navy">2</span> active API access tokens.</p>
            <button className="w-full py-2 border border-gray-200 rounded-xl text-sm font-bold text-gray-700 hover:bg-gray-50 transition-colors">Manage Tokens</button>
          </div>
        </div>

      </div>
    </div>
  );
};
