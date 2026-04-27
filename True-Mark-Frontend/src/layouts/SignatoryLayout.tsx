import { Outlet } from 'react-router-dom';
import { ShieldCheck, HelpCircle, Clock, FileText } from 'lucide-react';

export const SignatoryLayout = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      {/* Top Header — matches /sender/documents/prepare dark navy theme */}
      <header className="h-16 bg-truemark-navy text-white flex items-center justify-between px-8 shrink-0 z-50 sticky top-0 shadow-xl">
        {/* Left: Sender info + document name */}
        <div className="flex items-center gap-5">
           <div className="w-10 h-10 bg-gradient-to-br from-truemark-blue to-truemark-navy border border-white/20 rounded-xl flex items-center justify-center text-white font-black text-lg shadow-lg">
              A
           </div>
           <div>
              <div className="flex items-center gap-2 mb-0.5">
                 <span className="text-xs font-black text-white/60 uppercase tracking-widest">Acme Corporation</span>
                 <span className="bg-truemark-blue/30 text-truemark-blue border border-truemark-blue/40 text-[9px] px-2 py-0.5 rounded-full uppercase tracking-widest font-black">Sender</span>
              </div>
              <div className="flex items-center gap-2">
                 <FileText size={14} className="text-truemark-gold shrink-0" />
                 <h1 className="text-sm font-bold text-white/90 tracking-wide">Enterprise Service Agreement 2026.pdf</h1>
              </div>
           </div>
        </div>

        {/* Center: Status info */}
        <div className="hidden md:flex items-center gap-8">
           <div className="flex flex-col items-center">
              <div className="text-[9px] font-black text-white/30 uppercase tracking-widest mb-1">Status</div>
              <div className="flex items-center gap-1.5 text-xs font-bold text-orange-300 bg-orange-500/15 border border-orange-500/25 px-3 py-1.5 rounded-lg">
                 <Clock size={13} />
                 Action Required
              </div>
           </div>
           <div className="w-px h-8 bg-white/10" />
           <div className="flex flex-col items-center">
              <div className="text-[9px] font-black text-white/30 uppercase tracking-widest mb-1">Expires In</div>
              <div className="text-xs font-black text-truemark-gold">14 Days</div>
           </div>
        </div>

        {/* Right: Help + security badge */}
        <div className="flex items-center gap-4 border-l border-white/10 pl-8">
           <button className="flex items-center gap-2 text-sm font-bold text-white/50 hover:text-white transition-colors">
              <HelpCircle size={17} />
              Help
           </button>
           <div className="flex items-center gap-2 text-xs font-black text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-4 py-2 rounded-xl cursor-default">
              <ShieldCheck size={15} />
              Verified Secure
           </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 flex overflow-hidden">
        <Outlet />
      </main>
    </div>
  );
};
