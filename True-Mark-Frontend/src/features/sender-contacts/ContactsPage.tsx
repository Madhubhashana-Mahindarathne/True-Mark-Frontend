import React, { useState } from 'react';
import { 
  Users, 
  Search, 
  Plus, 
  ChevronDown, 
  Filter, 
  Share2, 
  FileText, 
  MessageSquare, 
  MoreHorizontal, 
  Mail, 
  Info,
  X,
  Check,
  UserPlus,
  Trash2,
  Edit2,
  Clock
} from 'lucide-react';
import { cn } from '../../shared/utils/cn';

export const ContactsPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedContacts, setSelectedContacts] = useState<string[]>([]);
  const [showShareAlert, setShowShareAlert] = useState(true);

  const contacts = [
    { 
      id: '1', 
      name: 'intern02@fint.com', 
      initials: 'I', 
      email: 'intern02@fint.com', 
      status: 'Sent 7 minutes ago', 
      docs: 3, 
      shared: true 
    },
    { 
      id: '2', 
      name: 'madhu... (You)', 
      initials: 'M', 
      email: 'madhu@truemark.com', 
      status: 'Sent 7 minutes ago', 
      docs: 6, 
      shared: false 
    }
  ];

  const toggleSelectAll = () => {
    if (selectedContacts.length === contacts.length) {
      setSelectedContacts([]);
    } else {
      setSelectedContacts(contacts.map(c => c.id));
    }
  };

  const toggleSelect = (id: string) => {
    if (selectedContacts.includes(id)) {
      setSelectedContacts(selectedContacts.filter(c => c !== id));
    } else {
      setSelectedContacts([...selectedContacts, id]);
    }
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
      {/* Page Header */}
      <div className="px-8 py-6 border-b border-gray-50 flex items-center justify-between bg-white sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <h1 className="text-xl font-black text-truemark-navy">All Contacts</h1>
          <div className="flex items-center gap-2 px-3 py-1 bg-gray-50 rounded-full">
            <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{contacts.length} contacts</span>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
           <div className="relative group">
              <input 
                type="text" 
                placeholder="Enter a name or email"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-72 bg-gray-50 border border-gray-100 px-10 py-2.5 rounded-xl text-sm outline-none focus:bg-white focus:border-truemark-blue transition-all"
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-truemark-blue transition-colors" size={18} />
           </div>
           <button className="flex items-center gap-2 bg-truemark-blue text-white px-6 py-2.5 rounded-xl font-bold hover:bg-truemark-blue-dark transition-all active:scale-95 shadow-lg shadow-truemark-blue/20">
              <Plus size={18} />
              <span>Create Contact</span>
           </button>
        </div>
      </div>

      {/* Share Alert */}
      {showShareAlert && (
        <div className="mx-8 mt-6 p-4 bg-blue-50/50 border border-blue-100 rounded-2xl flex items-center justify-between animate-in fade-in slide-in-from-top-2 duration-300">
          <div className="flex items-center gap-3">
             <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                <Users size={16} />
             </div>
             <p className="text-sm text-blue-800 font-medium">
               Share your contacts to collaborate with colleagues on interacting with your recipients
             </p>
          </div>
          <button onClick={() => setShowShareAlert(false)} className="text-blue-400 hover:text-blue-600 p-1">
             <X size={18} />
          </button>
        </div>
      )}

      {/* Toolbar */}
      <div className="px-8 py-4 flex items-center justify-between mt-2">
         <div className="flex items-center gap-6">
            <label className="flex items-center gap-3 cursor-pointer group">
               <div className={cn(
                 "w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all",
                 selectedContacts.length === contacts.length 
                 ? "bg-truemark-blue border-truemark-blue" 
                 : "border-gray-200 group-hover:border-truemark-blue"
               )} onClick={toggleSelectAll}>
                  {selectedContacts.length === contacts.length && <Check size={12} className="text-white" />}
               </div>
            </label>
            
            <button className="flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-truemark-navy transition-colors">
               <Filter size={16} />
               <span>Filter</span>
               <ChevronDown size={14} />
            </button>
         </div>
         
         <div className="flex items-center gap-4">
            <button className="flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-truemark-navy transition-colors">
               <span className="text-gray-400 font-medium">Sort by</span>
               <span>Name</span>
               <ChevronDown size={14} />
            </button>
         </div>
      </div>

      {/* Contacts List */}
      <div className="flex-grow overflow-y-auto px-8 pb-8">
         <div className="space-y-3">
            {contacts.map((contact) => (
               <div 
                 key={contact.id} 
                 className={cn(
                   "group p-4 rounded-2xl border transition-all flex items-center gap-6",
                   selectedContacts.includes(contact.id)
                   ? "bg-truemark-blue/5 border-truemark-blue/20 shadow-sm"
                   : "bg-white border-gray-50 hover:border-gray-200 hover:shadow-md"
                 )}
               >
                  <label className="flex items-center gap-3 cursor-pointer">
                    <div className={cn(
                      "w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all",
                      selectedContacts.includes(contact.id)
                      ? "bg-truemark-blue border-truemark-blue" 
                      : "border-gray-200 opacity-0 group-hover:opacity-100 transition-opacity"
                    )} onClick={() => toggleSelect(contact.id)}>
                        {selectedContacts.includes(contact.id) && <Check size={12} className="text-white" />}
                    </div>
                  </label>

                  <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-truemark-navy font-black text-lg border-2 border-white shadow-sm">
                     {contact.initials}
                  </div>

                  <div className="flex-grow min-w-0">
                     <div className="flex items-center gap-2">
                        <h3 className="font-bold text-truemark-navy truncate">{contact.name}</h3>
                        {contact.shared && <Share2 size={12} className="text-gray-400" />}
                     </div>
                     <div className="flex items-center gap-3 mt-1">
                        <span className="text-xs text-gray-400 flex items-center gap-1">
                           <Clock size={12} />
                           {contact.status}
                        </span>
                        <div className="w-1 h-1 rounded-full bg-gray-200" />
                        <span className="text-xs text-truemark-blue font-bold cursor-pointer hover:underline">screencapture-fil...</span>
                     </div>
                  </div>

                  <div className="flex items-center gap-6 pr-4">
                     <div className="flex items-center gap-1.5 text-gray-400 group-hover:text-truemark-navy transition-colors">
                        <FileText size={18} />
                        <span className="text-xs font-bold">{contact.docs}</span>
                     </div>
                     <button className="p-2 text-gray-400 hover:text-truemark-blue hover:bg-truemark-blue/5 rounded-lg transition-all">
                        <MessageSquare size={18} />
                     </button>
                     
                     <button className="bg-white border border-gray-200 px-4 py-2 rounded-xl text-xs font-bold text-truemark-navy hover:border-truemark-blue hover:text-truemark-blue transition-all shadow-sm">
                        Send Document
                     </button>

                     <button className="p-2 text-gray-400 hover:text-truemark-navy rounded-lg transition-all">
                        <MoreHorizontal size={20} />
                     </button>
                  </div>
               </div>
            ))}
         </div>

         {/* Pagination */}
         <div className="mt-8 flex items-center justify-between px-2">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">1 — 2 of 2</span>
            <div className="flex items-center gap-2">
               <button className="w-10 h-10 rounded-xl border border-gray-100 flex items-center justify-center text-gray-300 cursor-not-allowed">
                  <ChevronDown size={20} className="rotate-90" />
               </button>
               <button className="w-10 h-10 rounded-xl border border-gray-100 flex items-center justify-center text-gray-300 cursor-not-allowed">
                  <ChevronDown size={20} className="-rotate-90" />
               </button>
            </div>
         </div>
      </div>

      {/* Floating Action Bar (when selected) */}
      {selectedContacts.length > 0 && (
        <div className="fixed bottom-10 left-1/2 -translate-x-1/2 bg-truemark-navy text-white px-8 py-4 rounded-[2rem] shadow-2xl flex items-center gap-8 animate-in slide-in-from-bottom-10 duration-300 z-50">
           <div className="flex items-center gap-3 pr-8 border-r border-white/10">
              <span className="text-sm font-black text-truemark-gold">{selectedContacts.length}</span>
              <span className="text-sm font-bold opacity-60">Contacts Selected</span>
           </div>
           <div className="flex items-center gap-6">
              <button className="flex items-center gap-2 hover:text-truemark-gold transition-colors text-sm font-black">
                 <Share2 size={18} />
                 <span>Share</span>
              </button>
              <button className="flex items-center gap-2 hover:text-truemark-gold transition-colors text-sm font-black">
                 <Trash2 size={18} />
                 <span>Delete</span>
              </button>
              <button className="flex items-center gap-2 hover:text-truemark-gold transition-colors text-sm font-black">
                 <Mail size={18} />
                 <span>Email</span>
              </button>
           </div>
           <button onClick={() => setSelectedContacts([])} className="p-2 hover:bg-white/10 rounded-full transition-colors">
              <X size={20} />
           </button>
        </div>
      )}
    </div>
  );
};
