import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ChevronLeft, 
  MoreHorizontal, 
  RotateCcw, 
  RotateCw, 
  Type, 
  Check, 
  Minus, 
  Calendar, 
  Eye, 
  Download, 
  Search, 
  User, 
  PenTool, 
  Hash, 
  ChevronDown,
  Plus,
  ZoomIn,
  ZoomOut,
  ChevronRight,
  X,
  Edit2,
  Trash2,
  Contact,
  Copy
} from 'lucide-react';
import { Rnd } from 'react-rnd';
import { cn } from '../../shared/utils/cn';
import { Button } from '../../shared/components/ui/Button';
import { useDocumentStore } from './store/useDocumentStore';
import type { DocumentField } from './store/useDocumentStore';

export const DocumentEditorPage = () => {
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(1);
  const [zoom, setZoom] = useState(100);
  const [activeRecipient, setActiveRecipient] = useState('recipient-1');
  const [showRecipientModal, setShowRecipientModal] = useState(false);
  
  // Drag and drop state
  const { fields, setFields } = useDocumentStore();
  const [selectedFieldId, setSelectedFieldId] = useState<string | null>(null);
  const [isDraggingNew, setIsDraggingNew] = useState(false);

  const recipients = [
    { id: 'me', name: 'Me (Fill Out Now)', icon: PenTool, email: 'me@truemark.com', role: 'Signer' },
    { id: 'recipient-1', name: 'Recipient 1', icon: User, email: '', role: 'Signer' },
  ];

  const fieldTypes = [
    { id: 'signature', label: 'Signature', icon: PenTool },
    { id: 'initials', label: 'Initials', icon: 'JS' },
    { id: 'text', label: 'Text', icon: Type },
    { id: 'number', label: 'Number', icon: Hash },
    { id: 'date', label: 'Date', icon: Calendar },
    { id: 'checkbox', label: 'Checkbox', icon: Check },
  ];

  const handleSave = (action: 'close' | 'continue') => {
    console.log('--- FINAL SAVED FIELDS CONFIGURATION ---');
    console.log(JSON.stringify(fields, null, 2));
    if (action === 'continue') {
      navigate('/sender/documents/send');
    }
  };

  const updateField = (id: string, updates: Partial<DocumentField>) => {
    setFields(prev => prev.map(f => f.id === id ? { ...f, ...updates } : f));
  };

  const duplicateField = (id: string) => {
    const fieldToDup = fields.find(f => f.id === id);
    if (!fieldToDup) return;
    const newField: DocumentField = {
      ...fieldToDup,
      id: crypto.randomUUID(),
      y: fieldToDup.y + 20,
      x: fieldToDup.x + 20
    };
    setFields(prev => [...prev, newField]);
    setSelectedFieldId(newField.id);
  };

  const deleteField = (id: string) => {
    setFields(prev => prev.filter(f => f.id !== id));
    if (selectedFieldId === id) setSelectedFieldId(null);
  };

  const selectedField = fields.find(f => f.id === selectedFieldId);

  return (
    <div className="h-screen flex flex-col bg-[#F8FAFC] overflow-hidden font-sans selection:bg-truemark-blue/10">
      {/* Top Header - Dark Mode Theme */}
      <header className="h-16 bg-truemark-navy text-white flex items-center justify-between px-6 shrink-0 z-50 shadow-xl">
        <div className="flex items-center gap-6">
          <button className="p-2 hover:bg-white/10 rounded-xl transition-all active:scale-95">
            <ChevronLeft size={22} />
          </button>
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="p-2 bg-white/10 rounded-lg">
              <FileTextIcon className="text-truemark-gold" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-sm tracking-wide max-w-[240px] truncate">
                employment_contract_final.pdf
              </span>
              <div className="flex items-center gap-1.5 opacity-60">
                 <span className="text-[10px] font-black uppercase tracking-tighter">Draft</span>
                 <div className="w-1 h-1 rounded-full bg-truemark-gold" />
                 <span className="text-[10px] font-medium">Auto-saved at 2:15 PM</span>
              </div>
            </div>
          </div>
        </div>

        {/* Stepper */}
        <div className="hidden lg:flex items-center gap-12">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-truemark-blue flex items-center justify-center shadow-lg shadow-truemark-blue/20">
              <span className="text-xs font-black">1</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] font-black text-truemark-blue uppercase tracking-widest">Step 01</span>
              <span className="text-xs font-bold text-white">Prepare Document</span>
            </div>
          </div>
          <div className="w-16 h-px bg-white/10" />
          <div className="flex items-center gap-3 opacity-40">
            <div className="w-8 h-8 rounded-full border-2 border-white/20 flex items-center justify-center">
              <span className="text-xs font-black">2</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] font-black uppercase tracking-widest">Step 02</span>
              <span className="text-xs font-bold">Set Up and Send</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button className="p-2.5 hover:bg-white/10 rounded-xl text-white/60 hover:text-white transition-colors">
            <MoreHorizontal size={22} />
          </button>
          <Button variant="outline" size="sm" className="bg-transparent border-white/20 text-white hover:bg-white/10 px-5 border-2" onClick={() => handleSave('close')}>
            Save and Close
          </Button>
          <Button 
            variant="primary" 
            size="sm" 
            className="px-8 bg-truemark-blue hover:bg-truemark-blue-dark shadow-lg shadow-truemark-blue/30 border-none"
            onClick={() => handleSave('continue')}
          >
            Continue
          </Button>
        </div>
      </header>

      {/* Toolbar - Glassmorphism style */}
      <div className="h-14 bg-white/80 backdrop-blur-md border-b border-gray-200 flex items-center justify-between px-8 shrink-0 z-40">
        <div className="flex items-center gap-2 pr-8 border-r border-gray-100">
          <button className="p-2 hover:bg-gray-100 rounded-lg text-gray-400 hover:text-truemark-navy transition-all active:scale-90">
            <RotateCcw size={20} />
          </button>
          <button className="p-2 hover:bg-gray-100 rounded-lg text-gray-400 hover:text-truemark-navy transition-all opacity-30">
            <RotateCw size={20} />
          </button>
        </div>

        <div className="flex items-center gap-3 px-8">
          {[
            { icon: Type, active: true },
            { icon: Check, active: false },
            { icon: Minus, active: false, rotate: true },
            { icon: Calendar, active: false }
          ].map((item, i) => (
            <button 
              key={i}
              className={cn(
                "p-2.5 rounded-xl transition-all active:scale-95",
                item.active ? "bg-truemark-blue text-white shadow-md" : "text-gray-500 hover:bg-gray-50"
              )}
            >
              <item.icon size={22} className={item.rotate ? "rotate-45" : ""} />
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <button className="flex items-center gap-2 px-4 py-2 hover:bg-gray-50 rounded-xl text-truemark-navy font-bold transition-all border border-transparent hover:border-gray-200 group">
            <Eye size={20} className="text-gray-400 group-hover:text-truemark-blue" />
            <span className="text-sm">Open Preview</span>
          </button>
          <div className="w-px h-6 bg-gray-100 mx-2" />
          <button className="p-2.5 hover:bg-gray-50 rounded-xl text-gray-400 hover:text-truemark-navy transition-all"><Download size={20} /></button>
        </div>
      </div>

      <div className="flex-grow flex overflow-hidden">
        {/* Left Sidebar - Fields */}
        <aside className="w-[300px] bg-white border-r border-gray-100 flex flex-col shrink-0 shadow-sm z-30">
          <div className="p-6 border-b border-gray-50">
            <div className="flex items-center justify-between mb-5">
               <h3 className="text-[10px] font-black text-truemark-navy uppercase tracking-[0.2em]">Recipients</h3>
               <button 
                 onClick={() => setShowRecipientModal(true)}
                 className="text-[10px] font-black text-truemark-blue hover:text-truemark-navy transition-colors"
               >
                 Manage All
               </button>
            </div>
            
            <div className="space-y-3">
              {recipients.map((r) => {
                const recipientFieldCount = fields.filter(f => f.recipientId === r.id).length;
                return (
                <button
                  key={r.id}
                  onClick={() => {
                    if (r.id === 'recipient-1') setShowRecipientModal(true);
                    setActiveRecipient(r.id);
                  }}
                  className={cn(
                    "w-full p-4 rounded-2xl flex items-center gap-4 transition-all text-left group relative",
                    activeRecipient === r.id 
                    ? "bg-truemark-navy text-white shadow-xl shadow-truemark-navy/20" 
                    : "bg-gray-50 hover:bg-white hover:shadow-md border border-transparent hover:border-gray-100"
                  )}
                >
                  <div className={cn(
                    "w-11 h-11 rounded-xl flex items-center justify-center font-black text-lg transition-colors shrink-0",
                    activeRecipient === r.id ? "bg-white/10 text-truemark-gold" : "bg-white text-gray-400 shadow-sm"
                  )}>
                    {r.id === 'me' ? <PenTool size={20} /> : 'R'}
                  </div>
                  <div className="flex-grow min-w-0">
                    <p className={cn("text-sm font-black truncate", activeRecipient === r.id ? "text-white" : "text-truemark-navy")}>
                      {r.name}
                    </p>
                    <p className={cn("text-[10px] font-bold uppercase tracking-wider", activeRecipient === r.id ? "text-white/40" : "text-gray-400")}>
                      {recipientFieldCount} fields assigned
                    </p>
                  </div>
                  {activeRecipient === r.id && (
                    <div className="absolute -left-1 top-1/2 -translate-y-1/2 w-2 h-8 bg-truemark-gold rounded-full" />
                  )}
                </button>
              )})}
            </div>
          </div>

          <div className="flex-grow flex flex-col min-h-0 bg-gray-50/50">
             <div className="flex p-2 bg-gray-100/50 m-4 rounded-xl">
                <button className="flex-1 py-2.5 text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-truemark-navy transition-colors rounded-lg">Favorites</button>
                <button className="flex-1 py-2.5 text-[10px] font-black uppercase tracking-widest text-truemark-navy bg-white shadow-sm rounded-lg">
                  All Fields
                </button>
             </div>

             <div className="px-4 pb-4">
                <div className="relative group">
                  <input 
                    type="text" 
                    placeholder="Search fields"
                    className="w-full bg-white border border-gray-200 pl-10 pr-4 py-3 rounded-xl text-xs outline-none focus:border-truemark-blue focus:shadow-lg focus:shadow-truemark-blue/5 transition-all"
                  />
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-truemark-blue transition-colors" size={16} />
                </div>
             </div>

             <div className="px-6 py-4 overflow-y-auto space-y-8">
                <div>
                   <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-5">Standard Fields</h4>
                   <div className="grid grid-cols-2 gap-4">
                      {fieldTypes.map((field) => (
                        <div 
                          key={field.id}
                          draggable
                          onDragStart={(e) => {
                            e.dataTransfer.setData('fieldType', field.id);
                            setIsDraggingNew(true);
                          }}
                          onDragEnd={() => setIsDraggingNew(false)}
                          className="bg-white border border-gray-100 p-4 rounded-2xl flex flex-col items-center justify-center gap-3 cursor-grab active:cursor-grabbing hover:border-truemark-blue/30 hover:shadow-xl hover:shadow-truemark-blue/5 transition-all group"
                        >
                           <div className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center text-gray-400 group-hover:bg-truemark-blue group-hover:text-white transition-all duration-300 pointer-events-none">
                              {typeof field.icon === 'string' ? (
                                <span className="font-black text-sm">{field.icon}</span>
                              ) : (
                                <field.icon size={24} />
                              )}
                           </div>
                           <span className="text-[11px] font-black text-truemark-navy group-hover:text-truemark-blue transition-colors pointer-events-none">{field.label}</span>
                        </div>
                      ))}
                   </div>
                </div>

                <div className="pt-4 border-t border-gray-100">
                   <div className="bg-truemark-gold/10 p-4 rounded-2xl border border-truemark-gold/20">
                      <p className="text-[10px] font-black text-truemark-gold uppercase tracking-wider mb-2">Pro Tip</p>
                      <p className="text-[11px] text-truemark-navy leading-relaxed opacity-70">
                        Drag fields onto the document to assign them to the active recipient.
                      </p>
                   </div>
                </div>
             </div>
          </div>
        </aside>

        {/* Main Editor Area */}
        <main 
          className="flex-grow relative bg-[#F1F5F9] overflow-hidden flex flex-col"
          onClick={() => setSelectedFieldId(null)}
        >
          <div className="flex-grow overflow-auto p-16 flex justify-center scrollbar-hide">
            {/* Document Canvas - The Drop Zone */}
            <div 
              className="relative shadow-2xl shadow-truemark-navy/10 transition-transform duration-500 ease-out origin-top" 
              style={{ transform: `scale(${zoom / 100})` }}
            >
               <div 
                 className={cn(
                   "bg-white w-[850px] aspect-[1/1.414] relative rounded-sm overflow-hidden",
                   isDraggingNew && "ring-4 ring-truemark-blue/30"
                 )}
                 onDragOver={(e) => e.preventDefault()}
                 onDrop={(e) => {
                   e.preventDefault();
                   setIsDraggingNew(false);
                   const fieldType = e.dataTransfer.getData('fieldType');
                   if (!fieldType) return;

                   const rect = e.currentTarget.getBoundingClientRect();
                   const x = (e.clientX - rect.left) / (zoom / 100);
                   const y = (e.clientY - rect.top) / (zoom / 100);

                   const fieldConfig = fieldTypes.find(f => f.id === fieldType);

                   const newField: DocumentField = {
                     id: crypto.randomUUID(),
                     fieldType,
                     label: fieldConfig?.label || 'Field',
                     recipientId: activeRecipient,
                     pageNumber: currentPage,
                     x,
                     y,
                     width: 150,
                     height: 40,
                     isRequired: true,
                   };
                   setFields(prev => [...prev, newField]);
                   setSelectedFieldId(newField.id);
                 }}
               >
                  {/* Mock content (unselectable so it doesn't interfere with drag/drop) */}
                  <div className="absolute inset-0 p-20 pointer-events-none select-none">
                     <div className="h-6 w-40 bg-truemark-gold/20 rounded-full mb-10" />
                     <h1 className="text-5xl font-black text-truemark-navy leading-tight mb-6">
                        Electronic signature for<br />
                        <span className="text-truemark-blue">your entire organization</span>
                     </h1>
                     <div className="w-20 h-1.5 bg-truemark-gold mb-10 rounded-full" />
                     <p className="text-lg text-gray-500 leading-relaxed mb-12 max-w-lg">
                        Simplify complex document workflows with elite-level security and high-speed execution. Built for modern enterprises that demand precision.
                     </p>
                     
                     <div className="grid grid-cols-2 gap-12 mt-20 opacity-20">
                        <div className="h-4 bg-gray-200 rounded w-full" />
                        <div className="h-4 bg-gray-200 rounded w-3/4" />
                        <div className="h-4 bg-gray-200 rounded w-1/2" />
                        <div className="h-4 bg-gray-200 rounded w-full" />
                     </div>
                  </div>

                  {/* Render Dropped Fields */}
                  {fields.filter(f => f.pageNumber === currentPage).map(field => {
                    const isSelected = selectedFieldId === field.id;
                    const isMe = field.recipientId === 'me';
                    
                    return (
                      <Rnd
                        key={field.id}
                        bounds="parent"
                        scale={zoom / 100}
                        position={{ x: field.x, y: field.y }}
                        size={{ width: field.width, height: field.height }}
                        onDragStop={(_, d) => updateField(field.id, { x: d.x, y: d.y })}
                        onResizeStop={(_, __, ref, ___, position) => {
                          updateField(field.id, {
                            width: parseInt(ref.style.width),
                            height: parseInt(ref.style.height),
                            x: position.x,
                            y: position.y
                          });
                        }}
                        onClick={(e: any) => { e.stopPropagation(); setSelectedFieldId(field.id); }}
                        className={cn(
                          "absolute flex items-center px-3 group transition-shadow",
                          isMe 
                            ? "bg-truemark-blue/10 border-2 border-truemark-blue/40 text-truemark-blue" 
                            : "bg-truemark-gold/10 border-2 border-truemark-gold/40 text-amber-600",
                          isSelected ? "ring-2 ring-offset-1 ring-truemark-navy shadow-lg z-10 border-solid" : "z-0 hover:border-dashed"
                        )}
                        style={{ position: 'absolute' }}
                      >
                        <div className="flex-1 min-w-0 flex items-center justify-between pointer-events-none">
                          <span className="font-black text-[11px] uppercase tracking-widest truncate">
                            {field.label}
                          </span>
                          {field.isRequired && <span className="text-red-500 font-bold ml-1">*</span>}
                        </div>
                      </Rnd>
                    );
                  })}
               </div>
            </div>
          </div>

          {/* Floating Footer Controls */}
          <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex items-center gap-6 px-8 py-4 bg-truemark-navy/95 backdrop-blur-xl rounded-[2rem] border border-white/10 shadow-2xl text-white z-50">
             <div className="flex items-center gap-6 pr-8 border-r border-white/10">
                <button className="p-2 hover:bg-white/10 rounded-xl transition-all active:scale-90" onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}>
                   <ChevronLeft size={22} />
                </button>
                <div className="flex flex-col items-center min-w-[100px]">
                  <span className="text-[10px] font-black text-truemark-gold uppercase tracking-[0.2em] mb-1">Page</span>
                  <span className="text-sm font-black">{currentPage} <span className="opacity-40 font-medium">/ 03</span></span>
                </div>
                <button className="p-2 hover:bg-white/10 rounded-xl transition-all active:scale-90" onClick={() => setCurrentPage(Math.min(3, currentPage + 1))}>
                   <ChevronRight size={22} />
                </button>
             </div>
             
             <div className="flex items-center gap-6">
                <button className="p-2 hover:bg-white/10 rounded-xl transition-all active:scale-90" onClick={() => setZoom(Math.max(50, zoom - 10))}>
                   <ZoomOut size={20} />
                </button>
                <div className="flex flex-col items-center min-w-[60px] group cursor-pointer">
                   <span className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em] mb-1">Zoom</span>
                   <div className="flex items-center gap-1.5">
                      <span className="text-sm font-black">{zoom}%</span>
                      <ChevronDown size={14} className="text-truemark-gold" />
                   </div>
                </div>
                <button className="p-2 hover:bg-white/10 rounded-xl transition-all active:scale-90" onClick={() => setZoom(Math.min(200, zoom + 10))}>
                   <ZoomIn size={20} />
                </button>
             </div>
          </div>
        </main>

        {/* Right Sidebar - Properties or Thumbnails */}
        <aside className="w-[280px] bg-white border-l border-gray-100 flex flex-col shrink-0 overflow-y-auto shadow-sm z-30">
          {selectedField ? (
            <div className="p-6">
              <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-100">
                <h3 className="text-sm font-black text-truemark-navy">Field Properties</h3>
                <button onClick={() => setSelectedFieldId(null)} className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-400 transition-colors">
                  <X size={16} />
                </button>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 block">Field Type</label>
                  <div className="px-4 py-2.5 bg-gray-50 rounded-xl text-sm font-bold text-truemark-navy border border-gray-100">
                    {selectedField.label}
                  </div>
                </div>

                <div>
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 block">Assigned To</label>
                  <div className="relative">
                    <select 
                      value={selectedField.recipientId}
                      onChange={(e) => updateField(selectedField.id, { recipientId: e.target.value })}
                      className="w-full bg-white border border-gray-200 pl-4 pr-10 py-3 rounded-xl text-sm font-bold text-truemark-navy appearance-none outline-none focus:border-truemark-blue focus:shadow-sm focus:shadow-truemark-blue/10 transition-all"
                    >
                      {recipients.map(r => (
                        <option key={r.id} value={r.id}>{r.name}</option>
                      ))}
                    </select>
                    <ChevronDown size={14} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                  </div>
                </div>

                <div className="pt-2">
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <div className="relative flex items-center justify-center">
                      <input 
                        type="checkbox" 
                        checked={selectedField.isRequired}
                        onChange={(e) => updateField(selectedField.id, { isRequired: e.target.checked })}
                        className="peer appearance-none w-5 h-5 border-2 border-gray-200 rounded text-truemark-blue checked:bg-truemark-blue checked:border-truemark-blue transition-all"
                      />
                      <Check size={14} className="absolute text-white opacity-0 peer-checked:opacity-100 pointer-events-none" />
                    </div>
                    <span className="text-sm font-bold text-truemark-navy group-hover:text-truemark-blue transition-colors">Required Field</span>
                  </label>
                </div>

                <div className="pt-6 border-t border-gray-100 flex gap-3">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="flex-1 flex items-center justify-center gap-2"
                    onClick={() => duplicateField(selectedField.id)}
                  >
                    <Copy size={14} /> Duplicate
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="flex-1 flex items-center justify-center gap-2 text-red-500 hover:bg-red-50 hover:text-red-600 border-gray-200"
                    onClick={() => deleteField(selectedField.id)}
                  >
                    <Trash2 size={14} /> Delete
                  </Button>
                </div>
              </div>
            </div>
          ) : (
            <>
              <div className="p-5 border-b border-gray-50 flex items-center justify-between bg-gray-50/50">
                 <div className="min-w-0">
                    <p className="text-[11px] font-black text-truemark-navy truncate uppercase tracking-tight">Document Pages</p>
                    <p className="text-[10px] font-bold text-gray-400">3 Total Pages</p>
                 </div>
                 <div className="p-1.5 bg-white rounded-lg shadow-sm">
                    <MoreHorizontal size={16} className="text-gray-400" />
                 </div>
              </div>

              <div className="p-6 space-y-8">
                 {[1, 2, 3].map((page) => (
                   <div key={page} className="flex flex-col gap-3 group">
                     <div className={cn(
                       "aspect-[1/1.414] bg-gray-50 rounded-2xl border-[3px] relative overflow-hidden transition-all cursor-pointer",
                       currentPage === page 
                       ? "border-truemark-blue shadow-2xl shadow-truemark-blue/20 scale-105" 
                       : "border-transparent hover:border-gray-200"
                     )} onClick={() => setCurrentPage(page)}>
                        <div className={cn(
                          "absolute top-3 left-3 w-7 h-7 rounded-lg flex items-center justify-center text-xs font-black shadow-lg transition-all z-10",
                          currentPage === page ? "bg-truemark-blue text-white" : "bg-white text-truemark-navy"
                        )}>
                           {page}
                        </div>
                        {/* Thumbnail preview mock */}
                        <div className="p-6 space-y-3 opacity-10 group-hover:opacity-20 transition-opacity">
                           <div className="h-2 bg-truemark-navy rounded-full w-full" />
                           <div className="h-2 bg-truemark-navy rounded-full w-4/5" />
                           <div className="h-2 bg-truemark-navy rounded-full w-full" />
                           <div className="h-2 bg-truemark-navy rounded-full w-3/5" />
                        </div>
                        
                        {/* Mini fields representation in thumbnail */}
                        <div className="absolute inset-0 pointer-events-none">
                          {fields.filter(f => f.pageNumber === page).map(f => (
                            <div 
                              key={f.id} 
                              className={cn(
                                "absolute rounded-[2px]", 
                                f.recipientId === 'me' ? "bg-truemark-blue/40" : "bg-truemark-gold/40"
                              )}
                              style={{
                                left: `${(f.x / 850) * 100}%`,
                                top: `${(f.y / (850 * 1.414)) * 100}%`,
                                width: `${(f.width / 850) * 100}%`,
                                height: `${(f.height / (850 * 1.414)) * 100}%`
                              }}
                            />
                          ))}
                        </div>
                     </div>
                     {page < 3 && (
                       <div className="flex items-center gap-3">
                          <div className="flex-grow h-px bg-gray-100" />
                          <button className="w-8 h-8 rounded-full bg-white border border-gray-100 flex items-center justify-center text-gray-300 hover:text-truemark-blue hover:border-truemark-blue hover:shadow-lg transition-all active:scale-90">
                            <Plus size={16} />
                          </button>
                          <div className="flex-grow h-px bg-gray-100" />
                       </div>
                     )}
                   </div>
                 ))}
              </div>
            </>
          )}
        </aside>
      </div>

      {/* Add Recipients Modal */}
      {showRecipientModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-truemark-navy/40 backdrop-blur-sm animate-in fade-in duration-300"
            onClick={() => setShowRecipientModal(false)}
          />
          <div className="relative bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 slide-in-from-bottom-10 duration-300">
            <div className="p-8">
               <div className="flex justify-between items-start mb-6">
                  <div className="max-w-md">
                     <h2 className="text-xl font-black text-truemark-navy mb-2">
                        Add recipients that need to fill out and sign this document
                     </h2>
                     <p className="text-xs text-gray-500 leading-relaxed">
                        You can edit this list of recipients anytime and set the order in which they complete the document on the <span className="font-bold text-truemark-blue cursor-pointer">Set up and Send</span> page.
                     </p>
                  </div>
                  <button 
                    onClick={() => setShowRecipientModal(false)}
                    className="p-2 hover:bg-gray-100 rounded-xl text-gray-400 transition-colors"
                  >
                     <X size={24} />
                  </button>
               </div>

               <div className="space-y-4 mb-8">
                  {recipients.map((r, i) => (
                    <div key={r.id} className="border border-gray-100 rounded-2xl p-4 bg-gray-50/50">
                       <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-2">
                             <span className="text-[10px] font-black text-truemark-navy uppercase tracking-widest">Recipient {i + 1}</span>
                             <Edit2 size={12} className="text-gray-300" />
                          </div>
                          <button className="text-gray-300 hover:text-red-500 transition-colors">
                             <Trash2 size={16} />
                          </button>
                       </div>
                       <div className="flex items-center gap-4">
                          <div className={cn(
                            "w-10 h-10 rounded-full flex items-center justify-center font-black text-white shadow-lg",
                            i === 0 ? "bg-truemark-blue shadow-truemark-blue/20" : "bg-truemark-gold shadow-truemark-gold/20"
                          )}>
                             {r.id === 'me' ? <PenTool size={18} /> : 'R'}
                          </div>
                          <div className="flex-grow relative group">
                             <input 
                               type="text" 
                               defaultValue={r.email}
                               placeholder="Enter email or add from contacts"
                               className="w-full bg-white border border-gray-100 px-4 py-2.5 rounded-xl text-sm outline-none focus:border-truemark-blue focus:shadow-lg focus:shadow-truemark-blue/5 transition-all"
                             />
                             <Contact size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-truemark-blue transition-colors" />
                          </div>
                          <div className="relative min-w-[120px]">
                             <select className="w-full bg-white border border-gray-100 px-4 py-2.5 rounded-xl text-sm appearance-none outline-none font-bold text-truemark-navy">
                                <option>Signer</option>
                                <option>Viewer</option>
                                <option>Approver</option>
                             </select>
                             <ChevronDown size={14} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                          </div>
                       </div>
                    </div>
                  ))}
               </div>

               <div className="flex items-center gap-6 mb-10">
                  <button className="flex items-center gap-2 text-truemark-blue font-black text-sm hover:text-truemark-navy transition-colors">
                     <Plus size={18} />
                     <span>Add Recipient</span>
                  </button>
                  <button className="flex items-center gap-2 text-truemark-blue font-black text-sm hover:text-truemark-navy transition-colors">
                     <Plus size={18} />
                     <span>Add CC Recipients</span>
                  </button>
               </div>

               <div className="flex justify-end pt-6 border-t border-gray-50">
                  <Button 
                    onClick={() => setShowRecipientModal(false)}
                    variant="primary" 
                    className="px-10 bg-truemark-blue hover:bg-truemark-blue-dark py-3 rounded-2xl"
                  >
                     Save and Continue
                  </Button>
               </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const FileTextIcon = ({ className }: { className?: string }) => (
  <svg 
    width="16" 
    height="20" 
    viewBox="0 0 16 20" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <path d="M10 0H2C0.9 0 0.01 0.9 0.01 2L0 18C0 19.1 0.89 20 1.99 20H14C15.1 20 16 19.1 16 18V6L10 0ZM14 18H2V2H9V7H14V18Z" fill="currentColor"/>
  </svg>
);
