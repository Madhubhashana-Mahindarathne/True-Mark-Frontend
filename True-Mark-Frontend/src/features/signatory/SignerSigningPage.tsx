import { useState } from 'react';
import { 
  CheckCircle2, 
  ZoomIn, 
  ZoomOut, 
  PenTool,
  Download,
  Type,
  Calendar,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';
import { SignatureModal } from './SignatureModal';
import { useDocumentStore } from '../document-editor/store/useDocumentStore';
import { cn } from '../../shared/utils/cn';

export const SignerSigningPage = () => {
  const [zoom, setZoom] = useState(100);
  const [completedFields, setCompletedFields] = useState<string[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeField, setActiveField] = useState<string | null>(null);
  const [isFinished, setIsFinished] = useState(false);

  // Fetch actual fields mapped by the sender from the store
  const { fields } = useDocumentStore();
  
  // Since this is the signer page, we only care about fields assigned to recipient-1
  const requiredFields = fields.filter(f => f.recipientId === 'recipient-1');

  const progress = requiredFields.length === 0 ? 100 : Math.round((completedFields.length / requiredFields.length) * 100);

  const handleFieldClick = (id: string, type: string) => {
    setActiveField(id);
    if (type === 'signature') {
      setIsModalOpen(true);
    } else {
      // Auto-complete text/date for demo purposes
      if (!completedFields.includes(id)) {
        setCompletedFields([...completedFields, id]);
      }
    }
  };

  const handleSignatureComplete = () => {
    if (activeField && !completedFields.includes(activeField)) {
      setCompletedFields([...completedFields, activeField]);
    }
    setIsModalOpen(false);
  };

  if (isFinished) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center bg-gray-50 p-8">
         <div className="bg-white p-12 rounded-3xl shadow-xl shadow-emerald-900/5 border border-emerald-100 max-w-lg w-full text-center animate-in zoom-in duration-500">
            <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
               <CheckCircle2 size={48} />
            </div>
            <h2 className="text-3xl font-black text-truemark-navy mb-4">You're All Set!</h2>
            <p className="text-gray-500 font-medium mb-8">
               You have successfully signed <strong>Enterprise Service Agreement 2026.pdf</strong>. A copy has been emailed to you for your records.
            </p>
            
            <div className="flex flex-col gap-3">
               <button className="w-full bg-truemark-navy text-white py-4 rounded-xl font-bold hover:bg-truemark-navy/90 transition-all shadow-lg shadow-truemark-navy/20 flex items-center justify-center gap-2">
                 <Download size={20} /> Download Signed PDF
               </button>
               <button className="w-full bg-white text-truemark-navy border border-gray-200 py-4 rounded-xl font-bold hover:border-truemark-blue transition-all">
                 View Audit Certificate
               </button>
            </div>

            <div className="mt-8 pt-8 border-t border-gray-100 flex items-center justify-center gap-2 text-sm font-bold text-gray-400">
               <ShieldCheck size={18} className="text-emerald-500" /> Securely powered by TrueMark
            </div>
         </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex w-full bg-gray-100 overflow-hidden">
      
      {/* Left Sidebar - Progress Tracker */}
      <div className="w-80 bg-white border-r border-gray-200 flex flex-col z-10 shadow-sm shrink-0">
        <div className="p-6 border-b border-gray-100">
           <div className="flex items-center justify-between mb-2">
              <h2 className="font-black text-truemark-navy text-lg">Signing Progress</h2>
              <span className="text-sm font-black text-truemark-blue">{progress}%</span>
           </div>
           
           {/* Progress Bar */}
           <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden mb-6">
              <div 
                className="h-full bg-truemark-blue transition-all duration-500 ease-out rounded-full" 
                style={{ width: `${progress}%` }} 
              />
           </div>

           <div className="bg-blue-50 border border-blue-100 p-4 rounded-xl">
              <h3 className="text-xs font-black text-truemark-blue uppercase tracking-widest mb-1">Required Action</h3>
              <p className="text-sm font-bold text-truemark-navy">Please complete all {requiredFields.length} required fields to finish signing.</p>
           </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-2">
           {requiredFields.map((field, idx) => {
             const isCompleted = completedFields.includes(field.id);
             return (
               <button 
                 key={field.id}
                 onClick={() => handleFieldClick(field.id, field.fieldType)}
                 className={cn(
                   "w-full text-left p-4 rounded-xl border transition-all flex items-center gap-4 group",
                   isCompleted 
                     ? "bg-emerald-50/50 border-emerald-100 text-emerald-800"
                     : activeField === field.id
                        ? "bg-truemark-blue/5 border-truemark-blue shadow-sm text-truemark-navy"
                        : "bg-white border-gray-100 hover:border-gray-300 text-gray-600"
                 )}
               >
                 <div className={cn(
                   "w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors",
                   isCompleted ? "bg-emerald-100 text-emerald-600" : "bg-gray-100 text-gray-400 group-hover:bg-truemark-blue/10 group-hover:text-truemark-blue"
                 )}>
                    {isCompleted ? <CheckCircle2 size={16} /> : (idx + 1)}
                 </div>
                 <div className="flex-1 min-w-0">
                    <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-0.5 flex items-center gap-1.5">
                       {field.fieldType === 'signature' && <PenTool size={10} />}
                       {field.fieldType === 'text' && <Type size={10} />}
                       {field.fieldType === 'date' && <Calendar size={10} />}
                       {field.fieldType}
                    </div>
                    <div className="font-bold truncate">{field.label}</div>
                 </div>
                 {!isCompleted && <ArrowRight size={16} className="text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity" />}
               </button>
             );
           })}
        </div>
      </div>

      {/* Center - PDF Viewer Area */}
      <div className="flex-1 flex flex-col relative min-w-0">
        {/* PDF Toolbar */}
        <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur-md px-4 py-2 rounded-2xl shadow-lg border border-gray-200/50 flex items-center gap-4 z-20">
           <button className="p-1.5 text-gray-500 hover:text-truemark-navy transition-colors" onClick={() => setZoom(Math.max(50, zoom - 10))}>
              <ZoomOut size={18} />
           </button>
           <span className="text-xs font-black text-truemark-navy w-12 text-center">{zoom}%</span>
           <button className="p-1.5 text-gray-500 hover:text-truemark-navy transition-colors" onClick={() => setZoom(Math.min(200, zoom + 10))}>
              <ZoomIn size={18} />
           </button>
           <div className="w-px h-6 bg-gray-200" />
           <span className="text-xs font-bold text-gray-500">Page 1 of 12</span>
        </div>

        {/* Scrollable PDF Container */}
        <div className="flex-1 overflow-auto p-12 flex justify-center bg-gray-100/50">
           {/* Placeholder PDF Page */}
           <div 
             className="bg-white shadow-2xl relative transition-transform duration-300 transform-gpu shrink-0"
             style={{ 
               width: '800px', 
               height: '1131px', 
               transform: `scale(${zoom / 100})`, 
               transformOrigin: 'top center' 
             }}
           >
              {/* Document Mock Content */}
              <div className="absolute inset-0 p-16 pointer-events-none opacity-40">
                 <div className="h-8 bg-gray-200 w-3/4 rounded mb-12"></div>
                 <div className="space-y-4 mb-12">
                   <div className="h-3 bg-gray-200 w-full rounded"></div>
                   <div className="h-3 bg-gray-200 w-full rounded"></div>
                   <div className="h-3 bg-gray-200 w-5/6 rounded"></div>
                 </div>
                 <div className="space-y-4 mb-24">
                   <div className="h-3 bg-gray-200 w-full rounded"></div>
                   <div className="h-3 bg-gray-200 w-4/5 rounded"></div>
                 </div>
                 <div className="h-4 bg-gray-200 w-1/3 rounded mb-8 mt-48"></div>
              </div>

              {/* Interactive Fields Overlay */}
              {requiredFields.map(field => {
                const isCompleted = completedFields.includes(field.id);
                return (
                  <button
                    key={field.id}
                    onClick={() => handleFieldClick(field.id, field.fieldType)}
                    className={cn(
                      "absolute flex items-center justify-center border-2 border-dashed rounded-[2px] transition-all overflow-hidden",
                      isCompleted 
                        ? "border-emerald-500 bg-emerald-500/10 text-emerald-700 border-solid" 
                        : "border-orange-400 bg-orange-400/20 text-orange-800 hover:bg-orange-400/30 hover:border-orange-500 animate-pulse"
                    )}
                    style={{ 
                      top: `${(field.y / (850 * 1.414)) * 100}%`, 
                      left: `${(field.x / 850) * 100}%`,
                      width: `${(field.width / 850) * 100}%`,
                      height: `${(field.height / (850 * 1.414)) * 100}%`
                    }}
                  >
                     {isCompleted ? (
                       <span className="font-black text-emerald-700 flex items-center justify-center gap-2 w-full h-full">
                         {field.fieldType === 'signature' ? <span className="font-cursive text-2xl">Signed</span> : <span className="text-xs truncate px-1">Completed</span>}
                       </span>
                     ) : (
                       <span className="font-bold flex items-center justify-center gap-2 text-xs shadow-sm w-full h-full truncate px-1">
                         {field.fieldType === 'signature' && <PenTool size={12} className="shrink-0" />}
                         {field.fieldType !== 'signature' && <span className="truncate">Click to {field.label}</span>}
                       </span>
                     )}
                  </button>
                )
              })}
           </div>
        </div>
      </div>

      {/* Right Sidebar - Action Panel */}
      <div className="w-80 bg-white border-l border-gray-200 flex flex-col z-10 shadow-sm shrink-0">
         <div className="p-6 flex-1 overflow-y-auto">
            <h2 className="text-xl font-black text-truemark-navy tracking-tight mb-6">Review & Finish</h2>
            
            <div className="space-y-4 mb-8">
               <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                  <div className="text-xs font-black text-gray-400 uppercase tracking-widest mb-1">Sender Note</div>
                  <p className="text-sm font-medium text-gray-600">"Please review the revised terms in section 4.2 before signing. Thanks!"</p>
               </div>
               
               <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                  <div className="text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Completion Status</div>
                  <div className="flex items-center gap-3">
                     <div className={cn(
                       "w-10 h-10 rounded-full flex items-center justify-center font-black text-lg",
                       progress === 100 ? "bg-emerald-100 text-emerald-600" : "bg-orange-100 text-orange-600"
                     )}>
                        {progress === 100 ? <CheckCircle2 size={20} /> : `${completedFields.length}/${requiredFields.length}`}
                     </div>
                     <div>
                        <div className="font-bold text-truemark-navy">
                          {progress === 100 ? "Ready to Finish" : "Incomplete Fields"}
                        </div>
                        <div className="text-xs text-gray-500 font-medium">
                          {progress === 100 ? "All required fields filled" : `${requiredFields.length - completedFields.length} fields remaining`}
                        </div>
                     </div>
                  </div>
               </div>
            </div>

            {progress === 100 && (
              <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-2xl mb-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                 <div className="flex items-start gap-3">
                    <ShieldCheck size={20} className="text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                       <div className="text-sm font-black text-emerald-800 mb-1">Legal Consent</div>
                       <p className="text-[11px] font-medium text-emerald-700 leading-relaxed">
                         By clicking "Complete Signing", you agree that this electronic signature is legally binding and enforceable, equivalent to a handwritten signature.
                       </p>
                    </div>
                 </div>
              </div>
            )}
         </div>

         {/* Fixed Bottom Action */}
         <div className="p-6 bg-white border-t border-gray-100 shadow-[0_-10px_30px_rgba(0,0,0,0.02)]">
            <button 
              onClick={() => setIsFinished(true)}
              disabled={progress < 100}
              className={cn(
                "w-full py-4 rounded-xl font-black text-lg transition-all flex items-center justify-center gap-2",
                progress === 100 
                  ? "bg-truemark-gold hover:bg-yellow-400 text-truemark-navy shadow-lg shadow-truemark-gold/20 hover:-translate-y-0.5" 
                  : "bg-gray-100 text-gray-400 cursor-not-allowed"
              )}
            >
              {progress === 100 ? "Complete Signing" : "Next Required Field"}
            </button>
            <div className="mt-4 flex justify-center">
               <button className="text-xs font-bold text-gray-400 hover:text-truemark-navy transition-colors">
                 Decline to Sign
               </button>
            </div>
         </div>
      </div>

      <SignatureModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onComplete={handleSignatureComplete} 
      />
    </div>
  );
};
