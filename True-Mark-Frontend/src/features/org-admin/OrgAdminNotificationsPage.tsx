import { 
  Mail, 
  Clock, 
  AlertCircle,
  Save
} from 'lucide-react';

export const OrgAdminNotificationsPage = () => {
  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-truemark-navy tracking-tight">Notification Center</h1>
          <p className="text-gray-500 text-sm mt-1">Configure email templates and automatic reminder schedules.</p>
        </div>
        <button className="flex items-center gap-2 px-6 py-2.5 bg-truemark-blue text-white text-sm font-semibold rounded-xl hover:bg-truemark-blue-dark transition-all shadow-md shadow-truemark-blue/20">
          <Save size={16} /> Save Preferences
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Email Templates */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-blue-50 text-blue-600 rounded-lg"><Mail size={20} /></div>
            <h2 className="text-lg font-bold text-truemark-navy">Email Templates</h2>
          </div>
          <div className="space-y-4">
            {['Signature Request', 'Document Completed', 'Document Declined', 'Signature Reminder'].map((tmpl, idx) => (
              <div key={idx} className="p-4 border border-gray-100 rounded-xl hover:border-truemark-blue/30 transition-colors flex items-center justify-between group cursor-pointer">
                <div>
                  <h3 className="font-bold text-gray-800">{tmpl}</h3>
                  <p className="text-xs text-gray-500 mt-1">Customize the email sent to recipients.</p>
                </div>
                <button className="text-sm font-semibold text-truemark-blue opacity-0 group-hover:opacity-100 transition-opacity">Edit</button>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-8">
          {/* Reminders */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-amber-50 text-amber-600 rounded-lg"><Clock size={20} /></div>
              <h2 className="text-lg font-bold text-truemark-navy">Automatic Reminders</h2>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-gray-800 text-sm">First Reminder</h3>
                  <p className="text-xs text-gray-500">Days after initial request</p>
                </div>
                <input type="number" defaultValue={3} className="w-20 px-3 py-1.5 bg-gray-50 border border-gray-200 rounded-lg text-sm text-center focus:border-truemark-blue outline-none" />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-gray-800 text-sm">Subsequent Reminders</h3>
                  <p className="text-xs text-gray-500">Days between reminders</p>
                </div>
                <input type="number" defaultValue={2} className="w-20 px-3 py-1.5 bg-gray-50 border border-gray-200 rounded-lg text-sm text-center focus:border-truemark-blue outline-none" />
              </div>
            </div>
          </div>

          {/* Alerts */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-red-50 text-red-600 rounded-lg"><AlertCircle size={20} /></div>
              <h2 className="text-lg font-bold text-truemark-navy">Expiry Alerts</h2>
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked />
                  <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-truemark-blue"></div>
                </label>
                <span className="text-sm font-semibold text-gray-700">Warn Sender 2 days before expiry</span>
              </div>
              <div className="flex items-center gap-3">
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked />
                  <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-truemark-blue"></div>
                </label>
                <span className="text-sm font-semibold text-gray-700">Warn Recipient 1 day before expiry</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
