import { useState } from 'react';
import { 
  ChevronLeft, 
  Mail, 
  ChevronDown, 
  Settings, 
  FileText,
  User,
  Shield,
  Smartphone,
  Globe,
  HelpCircle,
  Contact
} from 'lucide-react';
import { cn } from '../../shared/utils/cn';
import { Button } from '../../shared/components/ui/Button';
import { useNavigate } from 'react-router-dom';

export const SendInvitePage = () => {
  const navigate = useNavigate();
  const [activePreview, setActivePreview] = useState<'email' | 'signing'>('email');

  const recipients = [
    { id: '1', name: 'Recipient 1', email: 'intern02@fintechasiapacific.com', role: 'Signer' }
  ];

  return (
    <div className="h-screen flex flex-col bg-[#F8FAFC] overflow-hidden font-sans">
      {/* Top Header */}
      <header className="h-16 bg-truemark-navy text-white flex items-center justify-between px-6 shrink-0 z-50 shadow-xl">
        <div className="flex items-center gap-6">
          <button 
            onClick={() => navigate('/sender/documents/prepare')}
            className="p-2 hover:bg-white/10 rounded-xl transition-all active:scale-95"
          >
            <ChevronLeft size={22} />
          </button>
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white/10 rounded-lg">
              <FileText className="text-truemark-gold" size={20} />
            </div>
            <span className="font-bold text-sm tracking-wide">employment_contract_final.pdf</span>
          </div>
        </div>

        {/* Stepper */}
        <div className="hidden lg:flex items-center gap-12">
          <div className="flex items-center gap-3 opacity-40">
            <div className="w-8 h-8 rounded-full border-2 border-white/20 flex items-center justify-center">
              <CheckIcon size={14} className="text-white" />
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] font-black uppercase tracking-widest">Step 01</span>
              <span className="text-xs font-bold text-white">Prepare Document</span>
            </div>
          </div>
          <div className="w-16 h-px bg-truemark-blue/30" />
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-truemark-blue flex items-center justify-center shadow-lg shadow-truemark-blue/20">
              <span className="text-xs font-black">2</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] font-black text-truemark-blue uppercase tracking-widest">Step 02</span>
              <span className="text-xs font-bold text-white">Set Up and Send</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="bg-truemark-gold/20 px-4 py-1.5 rounded-full border border-truemark-gold/30">
             <span className="text-[10px] font-black text-truemark-gold uppercase tracking-tighter">Upgrade Plan: 5 Days Left</span>
          </div>
          <Button variant="outline" size="sm" className="bg-transparent border-white/20 text-white hover:bg-white/10 px-5 border-2">
            Save and Close
          </Button>
          <Button variant="primary" size="sm" onClick={() => navigate('/signatory/otp')} className="px-8 bg-truemark-blue hover:bg-truemark-blue-dark shadow-lg shadow-truemark-blue/30 border-none">
            Send Invite
          </Button>
        </div>
      </header>

      <div className="flex-grow flex overflow-hidden">
        {/* Left Side: Configuration */}
        <div className="flex-grow flex flex-col bg-white overflow-y-auto">
          <div className="max-w-4xl mx-auto w-full p-12">
            <div className="flex items-center justify-between mb-12">
               <h1 className="text-3xl font-black text-truemark-navy">Send Invite</h1>
               <button 
                 onClick={() => navigate('/sender/documents/prepare')}
                 className="text-truemark-blue font-bold text-sm hover:underline"
               >
                 Edit Document
               </button>
            </div>

            <div className="space-y-10">
              {/* From Section */}
              <div className="flex items-start gap-12">
                 <span className="text-sm font-black text-truemark-navy w-20 pt-2">From:</span>
                 <span className="text-sm font-medium text-gray-500 pt-2">madhubhashana99@gmail.com</span>
              </div>

              {/* To Section */}
              <div className="flex items-start gap-12">
                 <span className="text-sm font-black text-truemark-navy w-20 pt-6">To:</span>
                 <div className="flex-grow space-y-6">
                    {recipients.map((r, i) => (
                      <div key={r.id} className="border border-gray-100 rounded-3xl p-8 bg-gray-50/30">
                         <div className="flex items-center justify-between mb-6">
                            <div className="flex items-center gap-3">
                               <div className="w-10 h-10 rounded-full bg-truemark-blue/10 flex items-center justify-center text-truemark-blue">
                                  <User size={20} />
                               </div>
                               <span className="font-black text-truemark-navy text-sm">Recipient {i + 1}</span>
                            </div>
                            <button className="text-[10px] font-black text-truemark-blue hover:text-truemark-navy uppercase tracking-widest transition-colors">
                               Invite in Bulk
                            </button>
                         </div>
                         
                         <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-4">Invite via Email</p>
                         
                         <div className="flex items-center gap-4">
                            <div className="relative min-w-[120px]">
                               <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                                  <Mail size={16} />
                               </div>
                               <select className="w-full bg-white border border-gray-200 pl-11 pr-8 py-3 rounded-2xl text-sm appearance-none outline-none font-bold text-truemark-navy focus:border-truemark-blue transition-all">
                                  <option>Email</option>
                                  <option>SMS</option>
                               </select>
                               <ChevronDown size={14} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                            </div>
                            
                            <div className="flex-grow relative group">
                               <input 
                                 type="text" 
                                 defaultValue={r.email}
                                 className="w-full bg-white border border-gray-200 px-5 py-3 rounded-2xl text-sm outline-none focus:border-truemark-blue focus:shadow-lg focus:shadow-truemark-blue/5 transition-all"
                               />
                               <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-2">
                                  <div className="w-px h-4 bg-gray-100 mx-1" />
                                  <ChevronDown size={16} className="text-gray-400" />
                               </div>
                            </div>

                            <button className="flex items-center gap-2 px-6 py-3 bg-white border border-gray-200 rounded-2xl font-black text-truemark-navy text-sm hover:border-truemark-blue hover:text-truemark-blue transition-all group shadow-sm">
                               <span>Customize Message</span>
                            </button>

                            <button className="p-3 bg-white border border-gray-200 rounded-2xl text-gray-400 hover:text-truemark-navy hover:border-gray-300 transition-all shadow-sm">
                               <Settings size={20} />
                            </button>
                         </div>

                         <button className="mt-6 text-[11px] font-bold text-truemark-blue hover:underline">
                            Add Payment Request
                         </button>
                      </div>
                    ))}
                 </div>
              </div>

              {/* CC Recipients Section */}
              <div className="flex items-start gap-12 pt-10 border-t border-gray-50">
                 <div className="w-20 pt-2">
                    <div className="flex items-center gap-1.5">
                       <span className="text-sm font-black text-truemark-navy whitespace-nowrap">CC Recipients</span>
                       <HelpCircle size={14} className="text-gray-300 cursor-help" />
                    </div>
                 </div>
                 <div className="flex-grow">
                    <div className="relative group max-w-2xl">
                       <input 
                         type="text" 
                         placeholder="Enter Email(s)"
                         className="w-full bg-white border border-gray-200 px-6 py-3.5 rounded-2xl text-sm outline-none focus:border-truemark-blue focus:shadow-lg focus:shadow-truemark-blue/5 transition-all"
                       />
                       <div className="absolute right-6 top-1/2 -translate-y-1/2">
                          <Contact size={20} className="text-gray-300 group-focus-within:text-truemark-blue transition-colors" />
                       </div>
                    </div>
                 </div>
              </div>
            </div>

            <div className="mt-20 flex justify-end">
               <div className="relative group">
                  <Button variant="primary" onClick={() => navigate('/signatory/otp')} className="px-12 py-4 bg-truemark-blue hover:bg-truemark-blue-dark rounded-2xl shadow-xl shadow-truemark-blue/20 text-lg flex items-center gap-3">
                    <span>Send Invite</span>
                    <div className="bg-truemark-gold text-truemark-navy text-[10px] font-black px-1.5 py-0.5 rounded leading-none">NEW</div>
                    <ChevronDown size={20} />
                  </Button>
               </div>
            </div>
          </div>
        </div>

        {/* Right Side: Preview */}
        <aside className="w-[500px] border-l border-gray-100 bg-[#F1F5F9] flex flex-col shrink-0 overflow-y-auto z-40">
           {/* Email Preview Accordion */}
           <div className="border-b border-gray-200 bg-white">
              <button 
                onClick={() => setActivePreview('email')}
                className="w-full p-6 flex items-center justify-between group"
              >
                 <div className="flex items-center gap-4">
                    <span className="text-sm font-black text-truemark-navy/40 group-hover:text-truemark-blue transition-colors">1</span>
                    <span className="text-sm font-black text-truemark-navy">Email Preview</span>
                 </div>
                 <ChevronDown className={cn("text-gray-400 transition-transform", activePreview === 'email' ? "rotate-180" : "")} size={20} />
              </button>
              
              {activePreview === 'email' && (
                <div className="p-8 pt-0 animate-in slide-in-from-top-2 duration-300">
                   <div className="bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden">
                      <div className="p-6 bg-gray-50 border-b border-gray-100 space-y-2">
                         <p className="text-[10px] text-gray-400">From: <span className="text-truemark-navy font-bold">madhubhashana99@truemark.com</span></p>
                         <p className="text-[10px] text-gray-400">To: <span className="text-truemark-navy font-bold">intern02@fintechasiapacific.com</span></p>
                         <p className="text-[10px] text-gray-400">Subject: <span className="text-truemark-navy font-bold">Signature Request from madhubhashana99</span></p>
                      </div>
                      
                      <div className="p-10 text-center flex flex-col items-center">
                         <div className="text-3xl font-black text-truemark-blue mb-10 tracking-tight">TrueMark</div>
                         <h2 className="text-xl font-black text-truemark-navy mb-4">You were invited to review and sign a document</h2>
                         <p className="text-xs text-gray-400 leading-relaxed mb-8 max-w-[300px] mx-auto">
                           madhubhashana99 has sent you "employment_contract_final.pdf" to review and sign.
                         </p>
                         
                         <button className="px-10 py-3.5 bg-truemark-blue text-white rounded-xl font-bold shadow-lg shadow-truemark-blue/20 mb-10">
                            View Document
                         </button>
                         
                         <div className="pt-8 border-t border-gray-100 w-full flex flex-col items-center gap-6">
                            <p className="text-[10px] text-gray-400">Did you receive this email by mistake? <span className="text-truemark-blue cursor-pointer">Contact Sender</span></p>
                            
                            <div className="flex items-center gap-4">
                               <div className="w-24 h-8 bg-gray-900 rounded-lg flex items-center justify-center text-white text-[10px] font-bold gap-2">
                                  <Smartphone size={14} /> App Store
                               </div>
                               <div className="w-24 h-8 bg-gray-900 rounded-lg flex items-center justify-center text-white text-[10px] font-bold gap-2">
                                  <Globe size={14} /> Google Play
                               </div>
                            </div>
                            
                            <p className="text-[9px] text-gray-400 opacity-60">
                               2026 TrueMark, Inc. All rights reserved.<br />
                               123 Business Street, Tech Tower, Silicon Valley
                            </p>
                         </div>
                      </div>
                   </div>
                </div>
              )}
           </div>

           {/* Signing Preview Accordion */}
           <div className="border-b border-gray-200 bg-white">
              <button 
                onClick={() => setActivePreview('signing')}
                className="w-full p-6 flex items-center justify-between group"
              >
                 <div className="flex items-center gap-4">
                    <span className="text-sm font-black text-truemark-navy/40 group-hover:text-truemark-blue transition-colors">2</span>
                    <span className="text-sm font-black text-truemark-navy">Document Signing Preview</span>
                 </div>
                 <ChevronDown className={cn("text-gray-400 transition-transform", activePreview === 'signing' ? "rotate-180" : "")} size={20} />
              </button>

              {activePreview === 'signing' && (
                <div className="p-8 pt-0 animate-in slide-in-from-top-2 duration-300">
                   <div className="bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden aspect-[1/1.414] relative">
                      {/* Scaled down version of the editor canvas */}
                      <div className="absolute inset-0 p-8 scale-[0.6] origin-top">
                         <div className="h-6 w-32 bg-truemark-gold/20 rounded-full mb-8" />
                         <h1 className="text-4xl font-black text-truemark-navy mb-4 leading-tight">Electronic signature for your entire organization</h1>
                         <div className="w-16 h-1 bg-truemark-gold mb-8 rounded-full" />
                         <p className="text-sm text-gray-400 leading-relaxed mb-10">Simplify complex document workflows with elite-level security.</p>
                         
                         <div className="mt-20 p-8 border-2 border-dashed border-truemark-blue/30 rounded-3xl bg-truemark-blue/5 flex items-center justify-center">
                            <span className="text-truemark-blue font-black text-sm uppercase tracking-widest">Signature Field</span>
                         </div>
                      </div>
                   </div>
                </div>
              )}
           </div>

           <div className="p-8 mt-auto">
              <div className="bg-truemark-navy p-6 rounded-3xl text-white">
                 <div className="flex items-center gap-3 mb-4">
                    <Shield className="text-truemark-gold" size={20} />
                    <span className="text-xs font-black uppercase tracking-widest">Enterprise Security</span>
                 </div>
                 <p className="text-[11px] leading-relaxed text-white/60 mb-6">
                    This document is protected by TrueMark's military-grade encryption and verifiable audit trails.
                 </p>
                 <button className="w-full py-2.5 bg-white/10 hover:bg-white/20 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition-all">
                    View Security Details
                 </button>
              </div>
           </div>
        </aside>
      </div>

    </div>
  );
};

const CheckIcon = ({ size, className }: { size?: number, className?: string }) => (
  <svg 
    width={size || 24} 
    height={size || 24} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="3" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <polyline points="20 6 9 17 4 12" />
  </svg>
);
