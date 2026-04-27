import { Download, TrendingUp, Users } from 'lucide-react';

export const AdminReportsPage = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-truemark-navy tracking-tight">Reports & Analytics</h1>
          <p className="text-sm font-medium text-gray-500 mt-1">Generate deep insights on platform utilization and performance.</p>
        </div>
        <button className="bg-truemark-blue text-white px-6 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 shadow-lg shadow-truemark-blue/20">
          <Download size={18} />
          Custom Report Builder
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
         <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-8 hover:shadow-md transition-shadow cursor-pointer">
            <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-truemark-blue mb-6">
               <TrendingUp size={24} />
            </div>
            <h3 className="text-lg font-black text-truemark-navy mb-2">Completion Funnel</h3>
            <p className="text-sm text-gray-500 mb-6">Analyze drop-off rates from sent to signed across all documents.</p>
            <div className="text-sm font-bold text-truemark-blue">View Report &rarr;</div>
         </div>
         
         <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-8 hover:shadow-md transition-shadow cursor-pointer">
            <div className="w-12 h-12 bg-gold-50 rounded-2xl flex items-center justify-center text-truemark-gold mb-6 bg-yellow-50">
               <Users size={24} />
            </div>
            <h3 className="text-lg font-black text-truemark-navy mb-2">Signer Demographics</h3>
            <p className="text-sm text-gray-500 mb-6">Device, browser, and geographic analytics for signers.</p>
            <div className="text-sm font-bold text-truemark-blue">View Report &rarr;</div>
         </div>
      </div>
    </div>
  );
};
