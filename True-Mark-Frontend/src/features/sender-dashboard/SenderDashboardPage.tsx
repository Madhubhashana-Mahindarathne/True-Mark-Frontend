import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FileText, CheckCircle2, Clock, AlertCircle, TrendingUp,
  Plus, ArrowRight, MoreHorizontal, Eye, Download, Send,
  Users, PenTool, Calendar, Star, Zap, BarChart3,
  ChevronRight, RefreshCw, Shield
} from 'lucide-react';
import { cn } from '../../shared/utils/cn';

/* ── Mock data ─────────────────────────────────────────────── */
const stats = [
  {
    label: 'Total Documents',
    value: '128',
    delta: '+12 this month',
    up: true,
    icon: FileText,
    color: 'text-truemark-blue',
    bg: 'bg-truemark-blue/10',
    border: 'border-truemark-blue/20',
  },
  {
    label: 'Completed',
    value: '94',
    delta: '+8 this week',
    up: true,
    icon: CheckCircle2,
    color: 'text-emerald-600',
    bg: 'bg-emerald-50',
    border: 'border-emerald-100',
  },
  {
    label: 'Awaiting Signature',
    value: '21',
    delta: '3 expiring soon',
    up: false,
    icon: Clock,
    color: 'text-amber-600',
    bg: 'bg-amber-50',
    border: 'border-amber-100',
  },
  {
    label: 'Declined / Voided',
    value: '13',
    delta: '-2 vs last month',
    up: true,
    icon: AlertCircle,
    color: 'text-red-500',
    bg: 'bg-red-50',
    border: 'border-red-100',
  },
];

type DocStatus = 'completed' | 'pending' | 'declined' | 'draft';

interface Document {
  id: string;
  name: string;
  recipient: string;
  date: string;
  status: DocStatus;
  starred: boolean;
}

const recentDocs: Document[] = [
  { id: 'd1', name: 'Enterprise Service Agreement 2026.pdf', recipient: 'John Doe', date: 'Apr 26, 2026', status: 'pending', starred: true },
  { id: 'd2', name: 'Employment Contract – Sarah K.pdf', recipient: 'Sarah Kim', date: 'Apr 25, 2026', status: 'completed', starred: false },
  { id: 'd3', name: 'NDA – Acme Vendor Partnership.pdf', recipient: 'Acme Corp', date: 'Apr 24, 2026', status: 'completed', starred: true },
  { id: 'd4', name: 'Sales Commission Agreement Q2.pdf', recipient: 'Mike Ross', date: 'Apr 22, 2026', status: 'declined', starred: false },
  { id: 'd5', name: 'Software License – CloudStack Pro.pdf', recipient: 'CloudStack', date: 'Apr 20, 2026', status: 'draft', starred: false },
];

const activityFeed = [
  { icon: CheckCircle2, color: 'text-emerald-500', bg: 'bg-emerald-50', text: 'Sarah Kim signed Employment Contract', time: '2h ago' },
  { icon: Send, color: 'text-truemark-blue', bg: 'bg-truemark-blue/10', text: 'You sent Enterprise Service Agreement to John Doe', time: '5h ago' },
  { icon: Eye, color: 'text-purple-500', bg: 'bg-purple-50', text: 'John Doe viewed Enterprise Service Agreement', time: '6h ago' },
  { icon: AlertCircle, color: 'text-red-500', bg: 'bg-red-50', text: 'Mike Ross declined Sales Commission Agreement', time: 'Yesterday' },
  { icon: FileText, color: 'text-amber-500', bg: 'bg-amber-50', text: 'You created NDA – Acme Vendor Partnership', time: 'Yesterday' },
  { icon: Users, color: 'text-indigo-500', bg: 'bg-indigo-50', text: 'Acme Corp signed NDA – Acme Vendor Partnership', time: '2 days ago' },
];

const quickActions = [
  { icon: Plus, label: 'New Document', desc: 'Upload & send for signing', color: 'bg-truemark-blue text-white', path: '/sender/documents/prepare' },
  { icon: Users, label: 'Manage Contacts', desc: 'View & add recipients', color: 'bg-truemark-navy text-white', path: '/sender/contacts' },
  { icon: BarChart3, label: 'View Reports', desc: 'Analytics & insights', color: 'bg-truemark-gold text-truemark-navy', path: '/sender/reports' },
  { icon: PenTool, label: 'Sender Profiles', desc: 'Edit your branding', color: 'bg-emerald-600 text-white', path: '/sender/profiles' },
];

const statusConfig: Record<DocStatus, { label: string; cls: string }> = {
  completed: { label: 'Completed', cls: 'bg-emerald-50 text-emerald-700 border border-emerald-100' },
  pending:   { label: 'Pending',   cls: 'bg-amber-50 text-amber-700 border border-amber-100' },
  declined:  { label: 'Declined',  cls: 'bg-red-50 text-red-600 border border-red-100' },
  draft:     { label: 'Draft',     cls: 'bg-gray-100 text-gray-500 border border-gray-200' },
};

/* ── Bar chart (simple CSS) ────────────────────────────────── */
const chartBars = [
  { label: 'Jan', sent: 8, signed: 6 },
  { label: 'Feb', sent: 14, signed: 10 },
  { label: 'Mar', sent: 11, signed: 9 },
  { label: 'Apr', sent: 18, signed: 14 },
  { label: 'May', sent: 22, signed: 17 },
  { label: 'Jun', sent: 19, signed: 15 },
  { label: 'Jul', sent: 25, signed: 21 },
];
const maxVal = Math.max(...chartBars.map((b) => b.sent));

/* ── Component ─────────────────────────────────────────────── */
export const SenderDashboardPage = () => {
  const navigate = useNavigate();
  const [starredIds, setStarredIds] = useState<string[]>(
    recentDocs.filter((d) => d.starred).map((d) => d.id)
  );

  const toggleStar = (id: string) =>
    setStarredIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );

  return (
    <div className="min-h-full bg-[#F8FAFC] p-8 space-y-8 font-sans">

      {/* ── Header ──────────────────────────────── */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-truemark-navy">Dashboard</h1>
          <p className="text-sm font-medium text-gray-400 mt-0.5">
            Welcome back, <span className="text-truemark-blue font-bold">Madhubhashana</span> — here's what's happening today.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 text-sm font-bold text-gray-400 hover:text-truemark-navy transition-colors px-4 py-2.5 rounded-xl border border-gray-200 bg-white hover:border-gray-300">
            <RefreshCw size={15} />
            Refresh
          </button>
          <button
            onClick={() => navigate('/sender/documents/prepare')}
            className="flex items-center gap-2 bg-truemark-blue text-white text-sm font-bold px-5 py-2.5 rounded-xl shadow-lg shadow-truemark-blue/20 hover:bg-truemark-blue-dark hover:-translate-y-0.5 transition-all active:translate-y-0"
          >
            <Plus size={16} />
            New Document
          </button>
        </div>
      </div>

      {/* ── Stat Cards ──────────────────────────── */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-5">
        {stats.map((s) => (
          <div
            key={s.label}
            className={cn(
              'bg-white rounded-2xl p-6 border shadow-sm hover:shadow-md transition-shadow',
              s.border
            )}
          >
            <div className="flex items-start justify-between mb-4">
              <div className={cn('w-11 h-11 rounded-xl flex items-center justify-center', s.bg)}>
                <s.icon size={22} className={s.color} />
              </div>
              <TrendingUp
                size={14}
                className={cn('mt-1', s.up ? 'text-emerald-500' : 'text-red-400 rotate-180')}
              />
            </div>
            <div className="text-3xl font-black text-truemark-navy mb-1">{s.value}</div>
            <div className="text-xs font-bold text-gray-400">{s.label}</div>
            <div className={cn('text-[11px] font-bold mt-1', s.up ? 'text-emerald-600' : 'text-red-500')}>
              {s.delta}
            </div>
          </div>
        ))}
      </div>

      {/* ── Middle row: Chart + Activity ────────── */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

        {/* Bar chart */}
        <div className="xl:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-base font-black text-truemark-navy">Signing Activity</h2>
              <p className="text-xs font-medium text-gray-400">Documents sent vs signed — last 7 months</p>
            </div>
            <div className="flex items-center gap-4 text-[11px] font-bold text-gray-400">
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-sm bg-truemark-blue/30 inline-block" /> Sent
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-sm bg-truemark-blue inline-block" /> Signed
              </span>
            </div>
          </div>

          <div className="flex items-end gap-4 h-40">
            {chartBars.map((bar) => (
              <div key={bar.label} className="flex-1 flex flex-col items-center gap-1.5">
                <div className="w-full flex items-end gap-1 h-32">
                  {/* Sent bar */}
                  <div
                    className="flex-1 bg-truemark-blue/20 rounded-t-lg transition-all duration-700"
                    style={{ height: `${(bar.sent / maxVal) * 100}%` }}
                  />
                  {/* Signed bar */}
                  <div
                    className="flex-1 bg-truemark-blue rounded-t-lg transition-all duration-700"
                    style={{ height: `${(bar.signed / maxVal) * 100}%` }}
                  />
                </div>
                <span className="text-[10px] font-bold text-gray-400">{bar.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Activity feed */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 flex flex-col">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-base font-black text-truemark-navy">Recent Activity</h2>
            <button className="text-xs font-bold text-truemark-blue hover:underline">View all</button>
          </div>

          <div className="space-y-4 flex-1 overflow-y-auto">
            {activityFeed.map((item, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className={cn('w-8 h-8 rounded-xl flex items-center justify-center shrink-0 mt-0.5', item.bg)}>
                  <item.icon size={15} className={item.color} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold text-truemark-navy leading-snug">{item.text}</p>
                  <span className="text-[10px] font-medium text-gray-400">{item.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Bottom row: Recent Docs + Quick Actions ── */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

        {/* Recent documents table */}
        <div className="xl:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-6 py-5 border-b border-gray-50">
            <h2 className="text-base font-black text-truemark-navy">Recent Documents</h2>
            <button
              onClick={() => navigate('/sender/documents')}
              className="text-xs font-bold text-truemark-blue hover:underline flex items-center gap-1"
            >
              View all <ArrowRight size={12} />
            </button>
          </div>

          <div className="divide-y divide-gray-50">
            {recentDocs.map((doc) => {
              const st = statusConfig[doc.status];
              return (
                <div
                  key={doc.id}
                  className="flex items-center gap-4 px-6 py-4 hover:bg-gray-50/70 transition-colors group"
                >
                  {/* Star */}
                  <button
                    onClick={() => toggleStar(doc.id)}
                    className="shrink-0 text-gray-300 hover:text-truemark-gold transition-colors"
                  >
                    <Star
                      size={15}
                      className={cn(
                        'transition-colors',
                        starredIds.includes(doc.id) ? 'fill-truemark-gold text-truemark-gold' : ''
                      )}
                    />
                  </button>

                  {/* Icon */}
                  <div className="w-9 h-9 rounded-xl bg-truemark-blue/8 border border-truemark-blue/10 flex items-center justify-center shrink-0">
                    <FileText size={16} className="text-truemark-blue" />
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-truemark-navy truncate">{doc.name}</p>
                    <p className="text-xs font-medium text-gray-400">
                      {doc.recipient} · <span className="text-gray-300">{doc.date}</span>
                    </p>
                  </div>

                  {/* Status */}
                  <span className={cn('text-[11px] font-black px-2.5 py-1 rounded-lg shrink-0', st.cls)}>
                    {st.label}
                  </span>

                  {/* Actions (hover) */}
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                    <button className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-400 hover:text-truemark-navy transition-colors">
                      <Eye size={14} />
                    </button>
                    <button className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-400 hover:text-truemark-navy transition-colors">
                      <Download size={14} />
                    </button>
                    <button className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-400 hover:text-truemark-navy transition-colors">
                      <MoreHorizontal size={14} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right column: Quick actions + Trial banner */}
        <div className="flex flex-col gap-5">

          {/* Quick actions */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="text-base font-black text-truemark-navy mb-5">Quick Actions</h2>
            <div className="space-y-3">
              {quickActions.map((a) => (
                <button
                  key={a.label}
                  onClick={() => navigate(a.path)}
                  className="w-full flex items-center gap-4 p-3.5 rounded-xl border border-gray-100 hover:border-truemark-blue/30 hover:bg-gray-50 transition-all group text-left"
                >
                  <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center shrink-0 shadow-sm', a.color)}>
                    <a.icon size={18} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-black text-truemark-navy">{a.label}</p>
                    <p className="text-[11px] font-medium text-gray-400">{a.desc}</p>
                  </div>
                  <ChevronRight size={14} className="text-gray-300 group-hover:text-truemark-blue transition-colors shrink-0" />
                </button>
              ))}
            </div>
          </div>

          {/* Trial / upgrade banner */}
          <div className="bg-truemark-navy rounded-2xl p-6 text-white relative overflow-hidden">
            {/* Decorative glow */}
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-truemark-blue/20 rounded-full blur-2xl pointer-events-none" />
            <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-truemark-gold/10 rounded-full blur-xl pointer-events-none" />

            <div className="relative">
              <div className="flex items-center gap-2 mb-3">
                <Zap size={16} className="text-truemark-gold" />
                <span className="text-[10px] font-black text-truemark-gold uppercase tracking-widest">Trial Plan</span>
              </div>
              <h3 className="text-lg font-black mb-2 leading-snug">6 Days Left on Your Trial</h3>
              <p className="text-[12px] text-white/50 leading-relaxed mb-5">
                Upgrade to unlock unlimited documents, advanced analytics, and team collaboration.
              </p>
              <div className="w-full bg-white/10 rounded-full h-1.5 mb-5">
                <div className="h-full bg-truemark-gold rounded-full" style={{ width: '20%' }} />
              </div>
              <button className="w-full bg-truemark-gold text-truemark-navy text-sm font-black py-3 rounded-xl hover:bg-yellow-400 transition-colors flex items-center justify-center gap-2 shadow-lg shadow-truemark-gold/20">
                <Shield size={15} /> Upgrade Now
              </button>
              <button className="w-full mt-2 text-[11px] font-bold text-white/30 hover:text-white/60 transition-colors">
                Compare Plans →
              </button>
            </div>
          </div>

          {/* Completion rate ring */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 flex items-center gap-5">
            {/* SVG donut */}
            <svg width="64" height="64" viewBox="0 0 64 64" className="shrink-0 -rotate-90">
              <circle cx="32" cy="32" r="26" fill="none" stroke="#F1F5F9" strokeWidth="8" />
              <circle
                cx="32" cy="32" r="26" fill="none"
                stroke="#2563EB" strokeWidth="8"
                strokeDasharray={`${2 * Math.PI * 26 * 0.735} ${2 * Math.PI * 26 * 0.265}`}
                strokeLinecap="round"
              />
            </svg>
            <div>
              <div className="text-2xl font-black text-truemark-navy">73.4%</div>
              <div className="text-xs font-bold text-gray-400">Completion Rate</div>
              <div className="text-[11px] font-medium text-emerald-600 mt-0.5 flex items-center gap-1">
                <TrendingUp size={11} /> +4.2% vs last month
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* ── Upcoming deadlines banner ────────────── */}
      <div className="bg-amber-50 border border-amber-100 rounded-2xl p-5 flex items-center gap-4">
        <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center shrink-0">
          <Calendar size={20} />
        </div>
        <div className="flex-1">
          <p className="text-sm font-black text-amber-800">3 documents are expiring within the next 7 days</p>
          <p className="text-xs font-medium text-amber-600">Remind signers before the deadline to avoid voided agreements.</p>
        </div>
        <button className="text-xs font-black text-amber-700 hover:text-amber-900 transition-colors flex items-center gap-1 shrink-0 bg-amber-100 hover:bg-amber-200 px-4 py-2 rounded-xl">
          View Expiring <ArrowRight size={12} />
        </button>
      </div>

    </div>
  );
};
