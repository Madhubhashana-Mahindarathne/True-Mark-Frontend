
import { 
  Building2, 
  Users, 
  FileText, 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  DollarSign, 
  Activity,
  MoreVertical,
  ArrowUpRight,
  ShieldCheck,
  Check,
  X,
  CreditCard,
  ShieldAlert
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

const chartData = [
  { name: 'Jan', documents: 4000, revenue: 2400 },
  { name: 'Feb', documents: 3000, revenue: 1398 },
  { name: 'Mar', documents: 2000, revenue: 9800 },
  { name: 'Apr', documents: 2780, revenue: 3908 },
  { name: 'May', documents: 1890, revenue: 4800 },
  { name: 'Jun', documents: 2390, revenue: 3800 },
  { name: 'Jul', documents: 3490, revenue: 4300 },
];

export const AdminDashboardPage = () => {
  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-truemark-navy tracking-tight">Platform Overview</h1>
          <p className="text-sm font-medium text-gray-500 mt-1">Real-time metrics and system health for TrueMark.</p>
        </div>
        <div className="flex items-center gap-4">
          <select className="bg-white border border-gray-200 text-sm font-bold text-truemark-navy px-4 py-2.5 rounded-xl outline-none focus:border-truemark-blue shadow-sm">
            <option>Last 30 Days</option>
            <option>Last 7 Days</option>
            <option>This Year</option>
          </select>
          <button className="bg-truemark-blue text-white px-6 py-2.5 rounded-xl text-sm font-bold hover:bg-truemark-blue-dark transition-all shadow-lg shadow-truemark-blue/20">
            Download Report
          </button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard 
          title="Total Organizations" 
          value="1,248" 
          trend="+12%" 
          icon={<Building2 size={24} className="text-truemark-blue" />} 
          bg="bg-blue-50"
        />
        <KPICard 
          title="Active Users" 
          value="45,912" 
          trend="+8%" 
          icon={<Users size={24} className="text-green-600" />} 
          bg="bg-green-50"
        />
        <KPICard 
          title="Documents Sent" 
          value="892.4K" 
          trend="+24%" 
          icon={<FileText size={24} className="text-purple-600" />} 
          bg="bg-purple-50"
        />
        <KPICard 
          title="Monthly Revenue" 
          value="$124.5K" 
          trend="+18%" 
          icon={<DollarSign size={24} className="text-truemark-gold" />} 
          bg="bg-yellow-50"
        />
        
        <KPICard 
          title="Documents Completed" 
          value="645.2K" 
          trend="+21%" 
          icon={<CheckCircle2 size={24} className="text-emerald-600" />} 
          bg="bg-emerald-50"
        />
        <KPICard 
          title="Pending Signatures" 
          value="142.1K" 
          trend="-2%" 
          trendType="neutral"
          icon={<Clock size={24} className="text-orange-500" />} 
          bg="bg-orange-50"
        />
        <KPICard 
          title="Expired Documents" 
          value="12.4K" 
          trend="+5%" 
          trendType="negative"
          icon={<AlertCircle size={24} className="text-red-500" />} 
          bg="bg-red-50"
        />
        <KPICard 
          title="Active Organizations" 
          value="1,102" 
          trend="+10%" 
          icon={<Activity size={24} className="text-truemark-blue" />} 
          bg="bg-blue-50"
        />
      </div>

      {/* Charts & Activity */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        
        {/* Main Chart */}
        <div className="xl:col-span-2 bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-lg font-black text-truemark-navy">Monthly Usage Analytics</h2>
              <p className="text-xs font-bold text-gray-400 mt-1 uppercase tracking-widest">Document Volume vs Revenue</p>
            </div>
            <button className="p-2 text-gray-400 hover:text-truemark-navy rounded-lg transition-colors">
              <MoreVertical size={20} />
            </button>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorDocs" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0B4070" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#0B4070" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12, fontWeight: 700 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12, fontWeight: 700 }} />
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  itemStyle={{ fontWeight: 700 }}
                />
                <Area type="monotone" dataKey="documents" stroke="#0B4070" strokeWidth={3} fillOpacity={1} fill="url(#colorDocs)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Activity Feed */}
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm flex flex-col">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-lg font-black text-truemark-navy">Recent Activity</h2>
              <p className="text-xs font-bold text-gray-400 mt-1 uppercase tracking-widest">System-wide events</p>
            </div>
            <button className="text-xs font-bold text-truemark-blue hover:underline">View All</button>
          </div>
          <div className="space-y-6 flex-grow overflow-y-auto pr-2 custom-scrollbar">
            <ActivityItem 
              icon={<Building2 size={16} className="text-blue-600" />} 
              bg="bg-blue-50"
              title="New Organization Registered"
              desc="Acme Corp has upgraded to Enterprise plan."
              time="10 min ago"
            />
            <ActivityItem 
              icon={<ShieldAlert size={16} className="text-red-600" />} 
              bg="bg-red-50"
              title="Security Alert"
              desc="Multiple failed login attempts from IP 192.168.1.1"
              time="45 min ago"
            />
            <ActivityItem 
              icon={<FileText size={16} className="text-emerald-600" />} 
              bg="bg-emerald-50"
              title="Large Batch Sent"
              desc="GlobalTech sent 500+ documents in a single batch."
              time="2 hours ago"
            />
            <ActivityItem 
              icon={<CreditCard size={16} className="text-purple-600" />} 
              bg="bg-purple-50"
              title="Payment Processed"
              desc="Monthly subscription processed for 120 orgs."
              time="5 hours ago"
            />
             <ActivityItem 
              icon={<Users size={16} className="text-truemark-gold" />} 
              bg="bg-yellow-50"
              title="Admin Access Granted"
              desc="Support Agent added to Admin role by SuperAdmin."
              time="1 day ago"
            />
          </div>
        </div>
      </div>

      {/* Bottom Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Organization Performance Table */}
        <div className="lg:col-span-2 bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="p-8 border-b border-gray-50 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-black text-truemark-navy">Top Organizations</h2>
              <p className="text-xs font-bold text-gray-400 mt-1 uppercase tracking-widest">By volume & activity</p>
            </div>
            <button className="text-sm font-bold text-truemark-navy hover:text-truemark-blue flex items-center gap-1 transition-colors">
              Full Report <ArrowUpRight size={16} />
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50/50">
                  <th className="py-4 px-8 text-xs font-black text-gray-400 uppercase tracking-widest border-b border-gray-100">Organization</th>
                  <th className="py-4 px-8 text-xs font-black text-gray-400 uppercase tracking-widest border-b border-gray-100">Plan</th>
                  <th className="py-4 px-8 text-xs font-black text-gray-400 uppercase tracking-widest border-b border-gray-100">Volume</th>
                  <th className="py-4 px-8 text-xs font-black text-gray-400 uppercase tracking-widest border-b border-gray-100 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                <TableRow org="Acme Corporation" plan="Enterprise" volume="12,450" status="Active" statusColor="bg-emerald-100 text-emerald-700" />
                <TableRow org="GlobalTech Industries" plan="Business" volume="8,230" status="Active" statusColor="bg-emerald-100 text-emerald-700" />
                <TableRow org="Stark Enterprises" plan="Enterprise" volume="7,100" status="Warning" statusColor="bg-orange-100 text-orange-700" />
                <TableRow org="Wayne Financial" plan="Starter" volume="1,450" status="Active" statusColor="bg-emerald-100 text-emerald-700" />
              </tbody>
            </table>
          </div>
        </div>

        {/* System Health & Approvals */}
        <div className="space-y-8">
           {/* System Health */}
           <div className="bg-truemark-navy rounded-3xl p-8 text-white relative overflow-hidden shadow-xl shadow-truemark-navy/20">
              <div className="relative z-10 flex items-start justify-between">
                <div>
                  <h2 className="text-lg font-black">System Health</h2>
                  <p className="text-xs font-bold text-white/60 mt-1 uppercase tracking-widest">All services operational</p>
                </div>
                <div className="w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                  <ShieldCheck size={24} />
                </div>
              </div>
              <div className="relative z-10 mt-8 space-y-4">
                 <HealthItem label="API Gateway" status="99.99%" />
                 <HealthItem label="Document Processing" status="99.98%" />
                 <HealthItem label="Email Delivery" status="100%" />
                 <HealthItem label="Database Cluster" status="99.99%" />
              </div>
              {/* Decorative elements */}
              <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-truemark-blue/20 rounded-full blur-[50px]" />
           </div>

           {/* Pending Approval Queue */}
           <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
             <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-lg font-black text-truemark-navy">Approvals Queue</h2>
                  <p className="text-xs font-bold text-gray-400 mt-1 uppercase tracking-widest">Requires admin action</p>
                </div>
                <div className="w-6 h-6 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center text-xs font-black">3</div>
             </div>
             <div className="space-y-4">
                <ApprovalItem title="Plan Upgrade: Stark Ent." desc="Requesting Enterprise features" />
                <ApprovalItem title="Custom Domain SSL" desc="Pending verification for global.com" />
                <ApprovalItem title="API Limit Increase" desc="Acme Corp requested 10k/day" />
             </div>
           </div>
        </div>
      </div>
    </div>
  );
};

// --- Subcomponents ---

const KPICard = ({ title, value, trend, trendType = 'positive', icon, bg }: any) => {
  const trendColors = {
    positive: 'text-emerald-600 bg-emerald-50',
    negative: 'text-red-600 bg-red-50',
    neutral: 'text-gray-600 bg-gray-50'
  };
  
  return (
    <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md hover:border-gray-200 transition-all group">
      <div className="flex justify-between items-start mb-4">
        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${bg} group-hover:scale-110 transition-transform`}>
          {icon}
        </div>
        <div className={`px-2.5 py-1 rounded-lg text-xs font-black ${trendColors[trendType as keyof typeof trendColors]}`}>
          {trend}
        </div>
      </div>
      <div>
        <h3 className="text-gray-400 text-sm font-bold mb-1">{title}</h3>
        <div className="text-3xl font-black text-truemark-navy">{value}</div>
      </div>
    </div>
  );
};

const ActivityItem = ({ icon, bg, title, desc, time }: any) => (
  <div className="flex items-start gap-4 group">
    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${bg} mt-1`}>
      {icon}
    </div>
    <div className="flex-grow min-w-0">
      <h4 className="text-sm font-bold text-truemark-navy">{title}</h4>
      <p className="text-xs text-gray-500 font-medium truncate mt-0.5">{desc}</p>
      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1.5 block">{time}</span>
    </div>
  </div>
);

const TableRow = ({ org, plan, volume, status, statusColor }: any) => (
  <tr className="hover:bg-gray-50/50 transition-colors group">
    <td className="py-4 px-8 border-b border-gray-50">
      <span className="text-sm font-bold text-truemark-navy">{org}</span>
    </td>
    <td className="py-4 px-8 border-b border-gray-50">
      <span className="text-xs font-black text-truemark-navy bg-gray-100 px-2.5 py-1 rounded-lg">{plan}</span>
    </td>
    <td className="py-4 px-8 border-b border-gray-50">
      <span className="text-sm font-medium text-gray-500">{volume}</span>
    </td>
    <td className="py-4 px-8 border-b border-gray-50 text-right">
      <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-xl ${statusColor}`}>
        {status}
      </span>
    </td>
  </tr>
);

const HealthItem = ({ label, status }: any) => (
  <div className="flex items-center justify-between">
    <span className="text-sm font-bold text-white/80">{label}</span>
    <div className="flex items-center gap-2">
      <span className="text-sm font-black text-emerald-400">{status}</span>
      <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
    </div>
  </div>
);

const ApprovalItem = ({ title, desc }: any) => (
  <div className="flex items-center justify-between p-3 rounded-2xl hover:bg-gray-50 border border-transparent hover:border-gray-100 transition-all group">
    <div>
      <h4 className="text-sm font-bold text-truemark-navy">{title}</h4>
      <p className="text-xs text-gray-500 font-medium">{desc}</p>
    </div>
    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
      <button className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center hover:bg-emerald-100 transition-colors">
        <Check size={14} strokeWidth={3} />
      </button>
      <button className="w-8 h-8 rounded-full bg-red-50 text-red-600 flex items-center justify-center hover:bg-red-100 transition-colors">
        <X size={14} strokeWidth={3} />
      </button>
    </div>
  </div>
);
