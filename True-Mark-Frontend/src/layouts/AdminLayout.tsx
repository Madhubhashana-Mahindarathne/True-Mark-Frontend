import { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Building2, 
  Users, 
  FileText, 
  LayoutTemplate, 
  GitMerge, 
  ShieldAlert, 
  CreditCard, 
  Lock, 
  Bell, 
  BarChart3, 
  LifeBuoy, 
  Settings,
  Search,
  ChevronDown,
  LogOut,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { cn } from '../shared/utils/cn';

export const AdminLayout = () => {
  const location = useLocation();
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  const mainNavItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/admin/dashboard' },
    { icon: Building2, label: 'Organizations', path: '/admin/organizations' },
    { icon: Users, label: 'Users', path: '/admin/users' },
    { icon: FileText, label: 'Documents', path: '/admin/documents' },
    { icon: LayoutTemplate, label: 'Templates', path: '/admin/templates' },
    { icon: GitMerge, label: 'Workflows', path: '/admin/workflows' },
  ];

  const systemNavItems = [
    { icon: ShieldAlert, label: 'Audit Logs', path: '/admin/audit-logs' },
    { icon: CreditCard, label: 'Billing', path: '/admin/billing' },
    { icon: Lock, label: 'Security', path: '/admin/security' },
    { icon: BarChart3, label: 'Reports', path: '/admin/reports' },
    { icon: Bell, label: 'Notifications', path: '/admin/notifications' },
  ];

  const bottomNavItems = [
    { icon: LifeBuoy, label: 'Support', path: '/admin/support' },
    { icon: Settings, label: 'Settings', path: '/admin/settings' },
  ];

  return (
    <div className="flex h-screen bg-[#F8FAFC] overflow-hidden font-sans">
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
                M
              </div>
              <span className="font-black text-xl tracking-tight text-white">TrueMark <span className="text-truemark-gold">Admin</span></span>
            </div>
          )}
          {isSidebarCollapsed && (
            <div className="w-full flex justify-center">
              <div className="w-8 h-8 bg-truemark-blue rounded-lg flex items-center justify-center font-black text-lg">
                M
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

        <div className="flex-grow overflow-y-auto overflow-x-hidden custom-scrollbar py-6 flex flex-col gap-8 px-4">
          
          {/* Main Section */}
          <div className="space-y-1">
            {!isSidebarCollapsed && <h3 className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em] mb-4 px-2">Overview</h3>}
            {mainNavItems.map((item) => {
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
                  <item.icon size={20} className={cn("shrink-0", isActive ? "text-white" : "text-white/40 group-hover:text-truemark-gold transition-colors")} />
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

          {/* System Section */}
          <div className="space-y-1">
            {!isSidebarCollapsed && <h3 className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em] mb-4 px-2">System</h3>}
            {systemNavItems.map((item) => {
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
                  <item.icon size={20} className={cn("shrink-0", isActive ? "text-white" : "text-white/40 group-hover:text-truemark-gold transition-colors")} />
                  {!isSidebarCollapsed && (
                    <span className="font-bold text-sm whitespace-nowrap">{item.label}</span>
                  )}
                </Link>
              );
            })}
          </div>
        </div>

        {/* Bottom Section */}
        <div className="p-4 border-t border-white/10 space-y-1">
          {bottomNavItems.map((item) => {
             const isActive = location.pathname.startsWith(item.path);
             return (
               <Link
                 key={item.path}
                 to={item.path}
                 className={cn(
                   "flex items-center gap-3 px-3 py-3 rounded-xl transition-all group relative",
                   isActive 
                     ? "bg-white/10 text-white" 
                     : "text-white/60 hover:bg-white/5 hover:text-white"
                 )}
                 title={isSidebarCollapsed ? item.label : undefined}
               >
                 <item.icon size={20} className="shrink-0 text-white/40 group-hover:text-white transition-colors" />
                 {!isSidebarCollapsed && (
                   <span className="font-bold text-sm whitespace-nowrap">{item.label}</span>
                 )}
               </Link>
             );
          })}
          
          <button className="w-full flex items-center gap-3 px-3 py-3 rounded-xl text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-all group">
             <LogOut size={20} className="shrink-0" />
             {!isSidebarCollapsed && <span className="font-bold text-sm whitespace-nowrap">Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="h-20 bg-white border-b border-gray-100 flex items-center justify-between px-8 shrink-0 shadow-sm z-30">
          <div className="flex items-center gap-6 flex-1 max-w-2xl">
            {/* Global Search */}
            <div className="relative w-full group">
              <input 
                type="text" 
                placeholder="Search organizations, users, or documents... (Press '/')"
                className="w-full bg-gray-50 border border-transparent px-11 py-3 rounded-2xl text-sm outline-none focus:bg-white focus:border-truemark-blue focus:shadow-lg focus:shadow-truemark-blue/5 transition-all text-truemark-navy font-medium placeholder:text-gray-400"
              />
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-truemark-blue transition-colors" size={18} />
              <div className="absolute right-4 top-1/2 -translate-y-1/2 border border-gray-200 rounded px-2 py-0.5 text-[10px] font-bold text-gray-400">
                 /
              </div>
            </div>
          </div>

          <div className="flex items-center gap-6 ml-6">
            {/* Notifications */}
            <button className="relative p-2 text-gray-400 hover:text-truemark-blue transition-colors rounded-full hover:bg-truemark-blue/5">
              <Bell size={22} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white animate-pulse" />
            </button>

            <div className="h-8 w-px bg-gray-100" />

            {/* Profile Dropdown */}
            <button className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-truemark-navy to-truemark-blue p-0.5 shadow-md">
                 <div className="w-full h-full rounded-full border-2 border-white bg-truemark-navy flex items-center justify-center text-white font-bold text-sm">
                    AD
                 </div>
              </div>
              <div className="text-left hidden md:block">
                <div className="text-sm font-bold text-truemark-navy leading-none">Admin User</div>
                <div className="text-[10px] font-bold text-truemark-gold uppercase tracking-widest mt-1">Super Admin</div>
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
