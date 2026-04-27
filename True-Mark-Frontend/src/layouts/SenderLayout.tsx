import { useState, useEffect, useRef } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import {
  FileText,
  UserCircle,
  Settings,
  Briefcase,
  Users,
  BarChart3,
  Plus,
  Clock,
  Archive,
  Trash2,
  LayoutTemplate,
  ChevronRight,
  FileUp,
  Cloud,
  Link as LinkIcon,
  Library,
  Info,
  ChevronDown,
  Share2,
  LayoutDashboard
} from 'lucide-react';
import { cn } from '../shared/utils/cn';

export const SenderLayout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [hoveredCreateItem, setHoveredCreateItem] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsCreateOpen(false);
        setHoveredCreateItem(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const mainNavItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/sender/dashboard' },
    { icon: FileText, label: 'Documents', path: '/sender/documents' },
    { icon: Users, label: 'Contacts', path: '/sender/contacts' },
    { icon: BarChart3, label: 'Reports', path: '/sender/reports' },
  ];

  const documentSubItems = {
    personal: [
      { icon: Clock, label: 'Quick Access', path: '/sender/documents/quick-access', count: 0 },
      { icon: FileText, label: 'Documents', path: '/sender/documents', count: 3 },
      { icon: LayoutTemplate, label: 'Templates', path: '/sender/documents/templates', count: 0 },
      { icon: Archive, label: 'Archive', path: '/sender/documents/archive', count: 1 },
      { icon: Trash2, label: 'Trash', path: '/sender/documents/trash', count: 0 },
    ],
    team: [
      { icon: FileText, label: 'Documents', path: '/sender/documents/team', count: 0 },
      { icon: LayoutTemplate, label: 'Templates', path: '/sender/documents/team-templates', count: 0 },
    ]
  };

  const contactSubItems = [
    { icon: Users, label: 'All Contacts', path: '/sender/contacts', count: 2 },
    { icon: UserCircle, label: 'Owned by Me', path: '/sender/contacts/owned', count: 2 },
    { icon: Share2, label: 'Shared with Me', path: '/sender/contacts/shared', count: 0 },
  ];

  const isDocumentsSection = location.pathname.startsWith('/sender/documents');
  const isContactsSection = location.pathname.startsWith('/sender/contacts');

  return (
    <div className='flex min-h-screen bg-truemark-bg-light'>
      {/* Primary Sidebar (Narrow - Icons Only) */}
      <aside className='w-20 bg-truemark-navy text-white flex flex-col fixed inset-y-0 z-50'>
        <div className='h-20 flex items-center justify-center border-b border-white/5'>
          <Link to="/sender/dashboard" className="w-12 h-12 flex items-center justify-center rounded-xl bg-truemark-blue/10 hover:bg-truemark-blue/20 transition-colors">
            <span className="text-xl font-black text-truemark-blue">TM</span>
          </Link>
        </div>

        <nav className='flex-grow py-6 flex flex-col items-center gap-4'>
          {mainNavItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                'w-12 h-12 flex flex-col items-center justify-center rounded-xl transition-all duration-200 relative group',
                location.pathname.startsWith(item.path)
                  ? 'bg-truemark-blue text-white shadow-lg shadow-truemark-blue/20'
                  : 'text-white/40 hover:text-white hover:bg-white/5'
              )}
            >
              <item.icon size={24} />
              <span className="absolute left-full ml-4 px-2 py-1 bg-truemark-navy text-white text-[10px] font-bold rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-[60]">
                {item.label}
              </span>
            </Link>
          ))}
        </nav>

        <div className='p-4 border-t border-white/5 flex flex-col items-center gap-4'>
          <Link to="/sender/profiles" className={cn(
            'w-12 h-12 flex items-center justify-center rounded-xl transition-all',
            location.pathname === '/sender/profiles' ? 'text-truemark-blue' : 'text-white/40 hover:text-white'
          )}>
            <UserCircle size={24} />
          </Link>
          <Link to="/sender/settings" className='w-12 h-12 flex items-center justify-center text-white/40 hover:text-white rounded-xl transition-all'>
            <Settings size={24} />
          </Link>
        </div>
      </aside>

      {/* Secondary Sidebar (Documents) */}
      {isDocumentsSection && (
        <aside className='w-64 bg-white border-r border-gray-100 flex flex-col fixed inset-y-0 left-20 z-40'>
          <div className='h-20 p-6 flex items-center border-b border-gray-50'>
            <h2 className='text-xl font-black text-truemark-navy'>Documents</h2>
          </div>

          <div className='p-6 flex-grow overflow-visible'>
            <div className='relative mb-8' ref={dropdownRef}>
              <button
                onClick={() => setIsCreateOpen(!isCreateOpen)}
                className='w-full bg-truemark-blue text-white py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-truemark-blue/20 hover:bg-truemark-blue-dark transition-all active:scale-95'
              >
                <Plus size={20} />
                Create
              </button>

              {/* Create Dropdown */}
              {isCreateOpen && (
                <div className='absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-2xl border border-gray-100 py-3 z-[100] animate-in fade-in zoom-in-95 duration-200 overflow-visible'>
                  <div className='relative'>
                    <button
                      onMouseEnter={() => setHoveredCreateItem('document')}
                      className='w-full px-4 py-4 text-left hover:bg-gray-50 flex items-center gap-4 transition-colors group'
                    >
                      <div className='w-12 h-12 rounded-xl bg-truemark-blue/10 flex items-center justify-center text-truemark-blue shrink-0 relative'>
                        <FileUp size={24} />
                      </div>
                      <div className='flex-grow min-w-0'>
                        <div className='font-bold text-truemark-navy text-sm'>Document</div>
                        <div className='text-[10px] text-gray-400 font-medium truncate'>Upload a file to get it signed</div>
                      </div>
                      <ChevronRight size={16} className='text-gray-300 group-hover:text-truemark-blue transition-colors' />
                    </button>

                    {/* Nested Document Sub-menu */}
                    {hoveredCreateItem === 'document' && (
                      <div
                        className='absolute left-[102%] top-[-12px] w-64 bg-white rounded-2xl shadow-2xl border border-gray-100 py-2 animate-in fade-in slide-in-from-left-2 duration-200'
                        onMouseLeave={() => setHoveredCreateItem(null)}
                      >
                        {[
                          { icon: FileUp, label: 'Upload', onClick: () => navigate('/sender/documents/prepare') },
                          { icon: Briefcase, label: 'Create Document Group' },
                          { icon: Cloud, label: 'Import from Cloud Storage' },
                          { icon: LinkIcon, label: 'Import via URL' },
                          { icon: Library, label: 'Add from Forms Library' },
                        ].map((subItem) => (
                          <button
                            key={subItem.label}
                            onClick={subItem.onClick}
                            className='w-full px-4 py-3 text-left hover:bg-gray-50 flex items-center gap-3 transition-colors text-truemark-navy group'
                          >
                            <subItem.icon size={18} className='text-gray-400 group-hover:text-truemark-blue transition-colors' />
                            <span className='text-sm font-bold'>{subItem.label}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  <button
                    onMouseEnter={() => setHoveredCreateItem('template')}
                    className='w-full px-4 py-4 text-left hover:bg-gray-50 flex items-center gap-4 transition-colors group'
                  >
                    <div className='w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center text-green-600 shrink-0 relative'>
                      <div className='relative'>
                        <FileUp size={24} />
                        <span className='absolute inset-0 flex items-center justify-center text-[10px] font-black mt-0.5 ml-0.5'>T</span>
                      </div>
                    </div>
                    <div className='flex-grow min-w-0'>
                      <div className='font-bold text-truemark-navy text-sm'>Template</div>
                      <div className='text-[10px] text-gray-400 font-medium truncate'>Upload a file to resend it multiple times</div>
                    </div>
                    <ChevronRight size={16} className='text-gray-300 group-hover:text-green-600 transition-colors' />
                  </button>
                </div>
              )}
            </div>

            <div className='space-y-8'>
              {/* Personal Section */}
              <div>
                <h3 className='text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4'>Personal</h3>
                <div className='space-y-1'>
                  {documentSubItems.personal.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      className={cn(
                        'flex items-center justify-between px-3 py-2.5 rounded-lg transition-all group',
                        location.pathname === item.path
                          ? 'bg-gray-100 text-truemark-navy'
                          : 'text-gray-500 hover:bg-gray-50'
                      )}
                    >
                      <div className='flex items-center gap-3'>
                        {item.label === 'Quick Access' && <ChevronRight size={14} className="text-gray-300" />}
                        <item.icon size={18} className={cn(
                          location.pathname === item.path ? 'text-truemark-navy' : 'text-gray-400 group-hover:text-truemark-navy'
                        )} />
                        <span className='text-sm font-bold'>{item.label}</span>
                      </div>
                      <span className='text-xs font-bold text-gray-400'>{item.count}</span>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Team Section */}
              <div>
                <div className='flex items-center justify-between mb-4'>
                  <h3 className='text-[10px] font-black text-gray-400 uppercase tracking-widest'>Team</h3>
                  <div className='flex -space-x-2'>
                    <div className='w-6 h-6 rounded-full bg-truemark-blue text-[10px] flex items-center justify-center text-white border-2 border-white font-bold'>M</div>
                    <button className='w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 border-2 border-white'>
                      <Plus size={12} />
                    </button>
                  </div>
                </div>
                <div className='space-y-1'>
                  {documentSubItems.team.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      className={cn(
                        'flex items-center justify-between px-3 py-2.5 rounded-lg transition-all group',
                        location.pathname === item.path
                          ? 'bg-gray-100 text-truemark-navy'
                          : 'text-gray-500 hover:bg-gray-50'
                      )}
                    >
                      <div className='flex items-center gap-3'>
                        <item.icon size={18} className={cn(
                          location.pathname === item.path ? 'text-truemark-navy' : 'text-gray-400 group-hover:text-truemark-navy'
                        )} />
                        <span className='text-sm font-bold'>{item.label}</span>
                      </div>
                      <span className='text-xs font-bold text-gray-400'>{item.count}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className='p-6 border-t border-gray-50'>
            <button className='p-2 text-gray-400 hover:text-truemark-navy transition-colors'>
              <Settings size={20} />
            </button>
          </div>
        </aside>
      )}

      {/* Secondary Sidebar (Contacts) */}
      {isContactsSection && (
        <aside className='w-64 bg-white border-r border-gray-100 flex flex-col fixed inset-y-0 left-20 z-40'>
          <div className='h-20 p-6 flex items-center border-b border-gray-50 gap-2'>
            <h2 className='text-xl font-black text-truemark-navy'>Contacts</h2>
            <Info size={14} className="text-gray-300" />
          </div>

          <div className='p-6 flex-grow overflow-visible'>
            <div className='relative mb-8'>
              <div className="flex">
                <button
                  className='flex-grow bg-truemark-blue text-white py-3.5 rounded-l-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-truemark-blue/20 hover:bg-truemark-blue-dark transition-all active:scale-95'
                >
                  <Plus size={20} />
                  Create Contact
                </button>
                <button className="bg-truemark-blue text-white px-3 rounded-r-xl border-l border-white/10 hover:bg-truemark-blue-dark transition-all">
                  <ChevronDown size={18} />
                </button>
              </div>
            </div>

            <div className='space-y-1'>
              {contactSubItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={cn(
                    'flex items-center justify-between px-3 py-3 rounded-xl transition-all group',
                    location.pathname === item.path
                      ? 'bg-gray-50 text-truemark-navy'
                      : 'text-gray-500 hover:bg-gray-50'
                  )}
                >
                  <div className='flex items-center gap-3'>
                    <item.icon size={18} className={cn(
                      location.pathname === item.path ? 'text-truemark-navy' : 'text-gray-400 group-hover:text-truemark-navy'
                    )} />
                    <span className='text-sm font-bold'>{item.label}</span>
                  </div>
                  <span className='text-xs font-black text-gray-400'>{item.count}</span>
                </Link>
              ))}
            </div>
          </div>

          <div className='p-6 border-t border-gray-50'>
            <button className='p-2 text-gray-400 hover:text-truemark-navy transition-colors'>
              <Settings size={20} />
            </button>
          </div>
        </aside>
      )}

      <main className={cn(
        'flex-grow transition-all duration-300',
        (isDocumentsSection || isContactsSection) ? 'ml-[336px]' : 'ml-20'
      )}>
        <header className='h-20 bg-white border-b border-gray-100 flex items-center justify-between px-10 sticky top-0 z-40'>
          <div className='flex items-center gap-6 flex-grow max-w-2xl'>
            <div className='relative flex-grow'>
              <input
                type="text"
                placeholder="Search documents and forms"
                className='w-full bg-gray-50 border border-gray-100 px-10 py-2.5 rounded-xl text-sm outline-none focus:bg-white focus:border-truemark-blue transition-all'
              />
              <FileText className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            </div>
          </div>
          <div className='flex items-center gap-4'>
            <Button variant="outline" size="sm">Contact Sales</Button>
            <div className='bg-truemark-navy text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2'>
              <span className='w-2 h-2 rounded-full bg-truemark-gold animate-pulse' />
              Upgrade Plan: 6 Days Left
            </div>
            <button className='p-2 text-gray-400 hover:text-truemark-navy'>
              <Settings size={20} />
            </button>
          </div>
        </header>
        <div className='p-8'>
          <Outlet />
        </div>
      </main>
    </div>
  );
};

const Button = ({ children, variant = 'primary', size = 'md', className, ...props }: any) => {
  const variants: any = {
    primary: 'bg-truemark-blue text-white hover:bg-truemark-blue-dark',
    outline: 'border border-gray-200 text-truemark-navy hover:bg-gray-50',
  };
  const sizes: any = {
    sm: 'px-4 py-2 text-xs font-bold',
    md: 'px-6 py-3 text-sm font-bold',
  };

  return (
    <button
      className={cn('rounded-xl transition-all active:scale-95', variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </button>
  );
};

