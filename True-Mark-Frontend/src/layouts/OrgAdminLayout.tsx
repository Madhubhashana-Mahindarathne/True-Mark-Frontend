import { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  UsersRound, 
  KeyRound, 
  Settings, 
  LayoutTemplate, 
  FileSearch, 
  ShieldCheck, 
  BellRing, 
  CreditCard, 
  Blocks, 
  FileText,
  Search,
  ChevronDown,
  LogOut,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { cn } from '../shared/utils/cn';

export const OrgAdminLayout = () => {
  const location = useLocation();
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  const navGroups = [
    {
      title: "Overview",
      items: [
        { icon: LayoutDashboard, label: 'Dashboard', path: '/org-admin/dashboard' },
        { icon: FileSearch, label: 'Document Monitoring', path: '/org-admin/documents' },
        { icon: LayoutTemplate, label: 'Template Management', path: '/org-admin/templates' },
      ]
    },
    {
      title: "Access & Security",
      items: [
        { icon: Users, label: 'User Management', path: '/org-admin/users' },
        { icon: UsersRound, label: 'Team Management', path: '/org-admin/teams' },
        { icon: KeyRound, label: 'Roles & Permissions', path: '/org-admin/roles' },
        { icon: ShieldCheck, label: 'Security Center', path: '/org-admin/security' },
        { icon: FileText, label: 'Audit Logs', path: '/org-admin/audit' },
      ]
    },
    {
      title: "Configuration",
      items: [
        { icon: Settings, label: 'Organization Settings', path: '/org-admin/settings' },
        { icon: Blocks, label: 'Integrations', path: '/org-admin/integrations' },
        { icon: BellRing, label: 'Notifications', path: '/org-admin/notifications' },
        { icon: CreditCard, label: 'Billing & Subscription', path: '/org-admin/billing' },
      ]
    }
  ];

  return (
    <div className="flex h-screen bg-[#F8FAFC] overflow-hidden font-sans text-truemark-navy">
      {/* Sidebar */}
      <aside 
        className={cn(
          "bg-truemark-navy text-white flex flex-col transition-all duration-300 relative border-r border-white/5",
          isSidebarCollapsed ? "w-20" : "w-72"
        )}
      >
        <div className="h-20 flex items-center justify-between px-6 border-b border-white/10">
          {!isSidebarCollapsed && (
            <div className="flex items-center gap-3 animate-in fade-in">
              <div className="w-8 h-8 bg-truemark-blue rounded-lg flex items-center justify-center font-black text-lg shadow-lg shadow-truemark-blue/20">
                <span className="text-white">O</span><span className="text-truemark-gold">A</span>
              </div>
              <div className="flex flex-col">
                <span className="font-black text-lg tracking-tight text-white leading-tight">TrueMark</span>
                <span className="text-[10px] font-bold text-truemark-gold uppercase tracking-widest leading-tight">Org Admin</span>
              </div>
            </div>
          )}
          {isSidebarCollapsed && (
            <div className="w-full flex justify-center">
              <div className="w-8 h-8 bg-truemark-blue rounded-lg flex items-center justify-center font-black text-lg shadow-lg shadow-truemark-blue/20">
                <span className="text-white">O</span><span className="text-truemark-gold">A</span>
              </div>
            </div>
          )}
          <button 
            onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
            className="absolute -right-4 top-6 bg-truemark-blue text-white p-1 rounded-full shadow-lg border-4 border-[#F8FAFC] hover:bg-truemark-gold hover:text-truemark-navy transition-all z-50"
          >
            {isSidebarCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
          </button>
        </div>

        <div className="flex-grow overflow-y-auto overflow-x-hidden custom-scrollbar py-6 flex flex-col gap-6 px-4">
          {navGroups.map((group, idx) => (
            <div key={idx} className="space-y-1">
              {!isSidebarCollapsed && (
                <h3 className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em] mb-4 px-2">
                  {group.title}
                </h3>
              )}
              {group.items.map((item) => {
                const isActive = location.pathname.startsWith(item.path);
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={cn(
                      "flex items-center gap-3 px-3 py-3 rounded-xl transition-all group relative",
                      isActive 
                        ? "bg-truemark-blue text-white shadow-lg shadow-truemark-blue/20" 
                        : "text-white/60 hover:bg-white/5 hover:text-white"
                    )}
                    title={isSidebarCollapsed ? item.label : undefined}
                  >
                    <item.icon 
                      size={20} 
                      className={cn(
                        "shrink-0 transition-colors", 
                        isActive ? "text-white" : "text-white/40 group-hover:text-truemark-gold"
                      )} 
                    />
                    {!isSidebarCollapsed && (
                      <span className="font-bold text-sm whitespace-nowrap">{item.label}</span>
                    )}
                    {isActive && !isSidebarCollapsed && (
                      <div className="absolute right-3 w-1.5 h-1.5 rounded-full bg-truemark-gold animate-pulse" />
                    )}
                  </Link>
                );
              })}
            </div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="p-4 border-t border-white/10 space-y-1">
          <button className="w-full flex items-center gap-3 px-3 py-3 rounded-xl text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-all group">
             <LogOut size={20} className="shrink-0" />
             {!isSidebarCollapsed && <span className="font-bold text-sm whitespace-nowrap">Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="h-20 bg-white border-b border-gray-200 flex items-center justify-between px-8 shrink-0 shadow-sm z-30 relative">
          <div className="flex items-center gap-6 flex-1 max-w-2xl">
            {/* Global Search */}
            <div className="relative w-full group">
              <input 
                type="text" 
                placeholder="Search users, documents, or settings... (Press '/')"
                className="w-full bg-[#F8FAFC] border border-gray-200 px-11 py-2.5 rounded-xl text-sm outline-none focus:bg-white focus:border-truemark-blue focus:ring-4 focus:ring-truemark-blue/10 transition-all text-truemark-navy font-medium placeholder:text-gray-400"
              />
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-truemark-blue transition-colors" size={18} />
              <div className="absolute right-4 top-1/2 -translate-y-1/2 border border-gray-200 bg-white rounded px-2 py-0.5 text-[10px] font-bold text-gray-400 shadow-sm">
                 /
              </div>
            </div>
          </div>

          <div className="flex items-center gap-6 ml-6">
            {/* Notifications */}
            <button className="relative p-2 text-gray-400 hover:text-truemark-blue transition-colors rounded-full hover:bg-truemark-blue/5">
              <BellRing size={20} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
            </button>

            <div className="h-8 w-px bg-gray-200" />

            {/* Profile Dropdown */}
            <button className="flex items-center gap-3 group">
              <div className="text-right hidden md:block">
                <div className="text-sm font-bold text-truemark-navy leading-none">Acme Corp</div>
                <div className="text-[11px] font-semibold text-gray-500 mt-1">Org Administrator</div>
              </div>
              <div className="w-10 h-10 rounded-full bg-truemark-bg-light border border-gray-200 p-0.5 shadow-sm group-hover:border-truemark-blue transition-colors">
                 <div className="w-full h-full rounded-full bg-truemark-blue flex items-center justify-center text-white font-bold text-sm">
                    AC
                 </div>
              </div>
              <ChevronDown size={16} className="text-gray-400 group-hover:text-truemark-navy transition-colors hidden md:block" />
            </button>
          </div>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-auto bg-[#F8FAFC]">
          <div className="p-8 max-w-[1600px] mx-auto">
            <Outlet />
          </div>
        </div>
      </main>
    </div>
  );
};
