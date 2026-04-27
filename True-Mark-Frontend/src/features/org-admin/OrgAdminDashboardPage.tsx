import { 
  Users, 
  FileText, 
  PenTool, 
  Clock, 
  ArrowUpRight, 
  ArrowDownRight,
  MoreVertical,
  Search,
  Filter,
  CheckCircle2,
  XCircle,
  AlertCircle,
  UserPlus,
  LayoutTemplate,
  ShieldCheck,
  FileSearch,
  Activity,
  AlertTriangle
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, BarChart, Bar, Legend } from 'recharts';

const usageData = [
  { name: 'Jan', documents: 400, signatures: 240 },
  { name: 'Feb', documents: 300, signatures: 139 },
  { name: 'Mar', documents: 200, signatures: 980 },
  { name: 'Apr', documents: 278, signatures: 390 },
  { name: 'May', documents: 189, signatures: 480 },
  { name: 'Jun', documents: 239, signatures: 380 },
  { name: 'Jul', documents: 349, signatures: 430 },
];

const teamData = [
  { name: 'Sales', completed: 420, pending: 45 },
  { name: 'HR', completed: 310, pending: 20 },
  { name: 'Legal', completed: 580, pending: 80 },
  { name: 'IT', completed: 120, pending: 5 },
];

const recentActivity = [
  { id: 1, user: 'Sarah Jenkins', action: 'completed signature', document: 'NDA - TechCorp', time: '10 mins ago', status: 'completed' },
  { id: 2, user: 'Michael Chen', action: 'sent for signature', document: 'Q3 Vendor Agreement', time: '1 hour ago', status: 'pending' },
  { id: 3, user: 'Emma Davis', action: 'declined to sign', document: 'Employee Handbook', time: '3 hours ago', status: 'declined' },
  { id: 4, user: 'Alex Thompson', action: 'expired', document: 'Partnership Contract', time: '1 day ago', status: 'expired' },
  { id: 5, user: 'Sarah Jenkins', action: 'viewed document', document: 'NDA - TechCorp', time: '1 day ago', status: 'viewed' },
];

const getStatusBadge = (status: string) => {
  switch (status) {
    case 'completed':
      return <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold bg-green-50 text-green-700 border border-green-200"><CheckCircle2 size={12} /> Completed</span>;
    case 'pending':
      return <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200"><Clock size={12} /> Pending</span>;
    case 'declined':
      return <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold bg-red-50 text-red-700 border border-red-200"><XCircle size={12} /> Declined</span>;
    case 'expired':
      return <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold bg-gray-100 text-gray-700 border border-gray-300"><AlertCircle size={12} /> Expired</span>;
    case 'viewed':
      return <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold bg-blue-50 text-blue-700 border border-blue-200"><FileText size={12} /> Viewed</span>;
    default:
      return null;
  }
};

export const OrgAdminDashboardPage = () => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-10">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-truemark-navy tracking-tight">Organization Overview</h1>
          <p className="text-gray-500 text-sm mt-1">Monitor organization metrics and manage operations.</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-truemark-navy text-sm font-semibold rounded-xl hover:bg-gray-50 hover:border-gray-300 transition-all shadow-sm">
            <LayoutTemplate size={16} /> Create Template
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-truemark-navy text-white text-sm font-semibold rounded-xl hover:bg-truemark-navy/90 transition-all shadow-md">
            <ShieldCheck size={16} /> Manage Security
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-truemark-blue text-white text-sm font-semibold rounded-xl hover:bg-truemark-blue-dark transition-all shadow-md shadow-truemark-blue/20">
            <UserPlus size={16} /> Invite User
          </button>
        </div>
      </div>

      {/* Quick Actions Bar */}
      <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex flex-wrap gap-4 items-center">
        <span className="text-sm font-bold text-gray-500 uppercase tracking-wider px-2">Quick Actions:</span>
        <button className="flex items-center gap-2 px-3 py-1.5 text-sm font-semibold text-gray-700 hover:text-truemark-blue hover:bg-truemark-blue/5 rounded-lg transition-all"><FileSearch size={16}/> View Audit Logs</button>
        <button className="flex items-center gap-2 px-3 py-1.5 text-sm font-semibold text-gray-700 hover:text-truemark-blue hover:bg-truemark-blue/5 rounded-lg transition-all"><Activity size={16}/> Team Performance</button>
        <button className="flex items-center gap-2 px-3 py-1.5 text-sm font-semibold text-red-600 hover:bg-red-50 rounded-lg transition-all ml-auto"><AlertTriangle size={16}/> Pending Approval Alerts (3)</button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-4">
        {[
          { title: "Total Users", value: "128", trend: "+12%", trendUp: true, icon: Users, color: "blue" },
          { title: "Active Documents", value: "1,452", trend: "+24%", trendUp: true, icon: FileText, color: "indigo" },
          { title: "Pending Signatures", value: "84", trend: "-5%", trendUp: false, icon: Clock, color: "amber" },
          { title: "Completed (This Month)", value: "892", trend: "+18%", trendUp: true, icon: PenTool, color: "emerald" },
          { title: "Expired Documents", value: "24", trend: "-2%", trendUp: true, icon: AlertCircle, color: "red" },
        ].map((stat, idx) => (
          <div key={idx} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
            <div className={`absolute top-0 right-0 w-20 h-20 bg-${stat.color}-50 rounded-full blur-2xl -mr-8 -mt-8 group-hover:scale-150 transition-transform duration-700 opacity-50`} />
            <div className="flex items-start justify-between relative z-10">
              <div>
                <p className="text-gray-500 text-xs font-bold uppercase tracking-wider">{stat.title}</p>
                <h3 className="text-2xl font-black text-truemark-navy mt-1.5">{stat.value}</h3>
              </div>
              <div className={`p-2.5 rounded-xl bg-${stat.color}-50 text-${stat.color}-600`}>
                <stat.icon size={18} />
              </div>
            </div>
            <div className="mt-3 flex items-center gap-2 text-xs relative z-10">
              <span className={`flex items-center gap-0.5 font-bold ${stat.trendUp ? 'text-green-600' : 'text-red-500'}`}>
                {stat.trendUp ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                {stat.trend}
              </span>
              <span className="text-gray-400 font-medium">vs last month</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Chart Section - Monthly Usage Analytics */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm p-6 flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-bold text-truemark-navy">Monthly Usage Analytics</h2>
              <p className="text-sm text-gray-500">Document generation and signature completion trends</p>
            </div>
            <select className="bg-gray-50 border border-gray-200 text-sm font-medium rounded-lg px-3 py-1.5 outline-none focus:border-truemark-blue focus:ring-2 focus:ring-truemark-blue/10">
              <option>Last 6 Months</option>
              <option>This Year</option>
              <option>All Time</option>
            </select>
          </div>
          <div className="h-[280px] w-full flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={usageData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorDocs" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0056b3" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#0056b3" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorSigs" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#eeb415" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#eeb415" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                <RechartsTooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  itemStyle={{ fontWeight: 'bold' }}
                />
                <Area type="monotone" dataKey="documents" name="Documents Created" stroke="#0056b3" strokeWidth={3} fillOpacity={1} fill="url(#colorDocs)" />
                <Area type="monotone" dataKey="signatures" name="Signatures Completed" stroke="#eeb415" strokeWidth={3} fillOpacity={1} fill="url(#colorSigs)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Team Performance Summary */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-bold text-truemark-navy">Team Performance</h2>
              <p className="text-sm text-gray-500">Document completion rate</p>
            </div>
          </div>
          <div className="h-[280px] w-full flex-1">
             <ResponsiveContainer width="100%" height="100%">
              <BarChart data={teamData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                <RechartsTooltip 
                  cursor={{fill: '#f8fafc'}}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Legend iconType="circle" wrapperStyle={{fontSize: '12px', paddingTop: '10px'}} />
                <Bar dataKey="completed" name="Completed" fill="#0056b3" radius={[4, 4, 0, 0]} barSize={20} />
                <Bar dataKey="pending" name="Pending" fill="#eeb415" radius={[4, 4, 0, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Pending Documents Table */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col">
          <div className="p-6 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
               <h2 className="text-lg font-bold text-truemark-navy flex items-center gap-2">Needs Attention <span className="bg-red-100 text-red-600 text-xs px-2 py-0.5 rounded-full">3 Alerts</span></h2>
               <p className="text-sm text-gray-500">Pending approval alerts and expired documents.</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                <input type="text" placeholder="Search documents..." className="pl-9 pr-4 py-2 border border-gray-200 rounded-xl text-sm outline-none focus:border-truemark-blue focus:ring-2 focus:ring-truemark-blue/10" />
              </div>
              <button className="p-2 border border-gray-200 rounded-xl hover:bg-gray-50 text-gray-500 transition-colors">
                <Filter size={18} />
              </button>
            </div>
          </div>
          <div className="overflow-x-auto flex-1">
            <table className="w-full text-left border-collapse min-w-[700px]">
              <thead>
                <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider border-b border-gray-100">
                  <th className="px-6 py-4 font-bold">Document Name</th>
                  <th className="px-6 py-4 font-bold">Sender</th>
                  <th className="px-6 py-4 font-bold">Recipient</th>
                  <th className="px-6 py-4 font-bold">Status</th>
                  <th className="px-6 py-4 font-bold">Date</th>
                  <th className="px-6 py-4 font-bold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-sm">
                {[
                  { name: "Vendor Contract 2026", sender: "Admin User", recipient: "vendor@example.com", status: "pending", date: "Apr 27, 2026" },
                  { name: "Q2 Financial Report", sender: "Finance Dept", recipient: "board@example.com", status: "declined", date: "Apr 26, 2026" },
                  { name: "Office Lease Renewal", sender: "Operations", recipient: "management@example.com", status: "expired", date: "Apr 20, 2026" },
                  { name: "Employee Handbook", sender: "HR Dept", recipient: "newhires@example.com", status: "viewed", date: "Apr 28, 2026" },
                ].map((doc, idx) => (
                  <tr key={idx} className="hover:bg-gray-50/50 transition-colors group">
                    <td className="px-6 py-4 font-semibold text-truemark-navy flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-truemark-blue/5 text-truemark-blue flex items-center justify-center shrink-0">
                        <FileText size={16} />
                      </div>
                      {doc.name}
                    </td>
                    <td className="px-6 py-4 text-gray-600 font-medium">{doc.sender}</td>
                    <td className="px-6 py-4 text-gray-500">{doc.recipient}</td>
                    <td className="px-6 py-4">{getStatusBadge(doc.status)}</td>
                    <td className="px-6 py-4 text-gray-500 whitespace-nowrap">{doc.date}</td>
                    <td className="px-6 py-4 text-right">
                      <button className="p-1.5 text-gray-400 hover:text-truemark-blue hover:bg-truemark-blue/5 rounded-lg transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100">
                        <MoreVertical size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 flex flex-col h-[500px]">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-bold text-truemark-navy">Recent Activity</h2>
              <p className="text-sm text-gray-500">Timeline of organization events</p>
            </div>
            <button className="text-truemark-blue text-sm font-semibold hover:text-truemark-navy transition-colors">View All</button>
          </div>
          <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar space-y-6">
            {recentActivity.map((activity, idx) => (
              <div key={idx} className="flex gap-4 relative">
                {idx !== recentActivity.length - 1 && (
                  <div className="absolute left-4 top-10 bottom-0 w-px bg-gray-100 -ml-px" />
                )}
                <div className="w-8 h-8 rounded-full bg-truemark-bg-light border border-gray-200 flex items-center justify-center shrink-0 text-truemark-navy font-bold text-[10px] z-10 shadow-sm">
                  {activity.user.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <p className="text-sm text-gray-800 font-medium">
                    <span className="font-bold text-truemark-navy">{activity.user}</span> {activity.action}
                  </p>
                  <p className="text-sm font-semibold text-truemark-blue mt-0.5">{activity.document}</p>
                  <div className="flex items-center gap-3 mt-1.5">
                    <span className="text-xs text-gray-400 flex items-center gap-1"><Clock size={10} /> {activity.time}</span>
                    {getStatusBadge(activity.status)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
};
