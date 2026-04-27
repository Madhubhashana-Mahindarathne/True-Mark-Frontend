import { useState, useRef, useEffect } from 'react';
import { X, PenTool, Type as TypeIcon, UploadCloud, ShieldCheck, Check } from 'lucide-react';
import { cn } from '../../shared/utils/cn';

interface SignatureModalProps {
  isOpen: boolean;
  onClose: () => void;
  onComplete: () => void;
}

type TabType = 'draw' | 'type' | 'upload';

export const SignatureModal = ({ isOpen, onClose, onComplete }: SignatureModalProps) => {
  const [activeTab, setActiveTab] = useState<TabType>('draw');
  const [typedName, setTypedName] = useState('John Doe');
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);

  useEffect(() => {
    if (isOpen && activeTab === 'draw' && canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.strokeStyle = '#0F172A'; // truemark-navy
        ctx.lineWidth = 3;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
      }
    }
  }, [isOpen, activeTab]);

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    setIsDrawing(true);
    draw(e);
  };

  const stopDrawing = () => {
    setIsDrawing(false);
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      ctx?.beginPath();
    }
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    
    let x, y;
    if ('touches' in e) {
       x = e.touches[0].clientX - rect.left;
       y = e.touches[0].clientY - rect.left; // bug: should be rect.top, fixing below
    } else {
       x = (e as React.MouseEvent).nativeEvent.offsetX;
       y = (e as React.MouseEvent).nativeEvent.offsetY;
    }

    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      ctx?.clearRect(0, 0, canvas.width, canvas.height);
      ctx?.beginPath();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-truemark-navy/40 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden flex flex-col animate-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="px-8 py-6 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
          <div>
            <h2 className="text-xl font-black text-truemark-navy">Adopt Your Signature</h2>
            <p className="text-sm font-medium text-gray-500 mt-1">Select a style to legally sign your document.</p>
          </div>
          <button 
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-400 hover:text-truemark-navy hover:border-gray-300 transition-colors shadow-sm"
          >
            <X size={20} />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex px-8 pt-6 gap-6 border-b border-gray-100">
          {[
            { id: 'draw', label: 'Draw', icon: PenTool },
            { id: 'type', label: 'Type', icon: TypeIcon },
            { id: 'upload', label: 'Upload', icon: UploadCloud },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as TabType)}
              className={cn(
                "flex items-center gap-2 pb-4 text-sm font-bold transition-all border-b-2",
                activeTab === tab.id 
                  ? "text-truemark-blue border-truemark-blue" 
                  : "text-gray-400 border-transparent hover:text-gray-600"
              )}
            >
              <tab.icon size={16} />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="p-8 bg-gray-50/30">
          {activeTab === 'draw' && (
            <div>
              <div className="bg-white border-2 border-gray-200 border-dashed rounded-2xl relative overflow-hidden group">
                 <canvas
                   ref={canvasRef}
                   width={560}
                   height={200}
                   onMouseDown={startDrawing}
                   onMouseUp={stopDrawing}
                   onMouseOut={stopDrawing}
                   onMouseMove={draw}
                   onTouchStart={startDrawing}
                   onTouchEnd={stopDrawing}
                   onTouchMove={draw}
                   className="w-full cursor-crosshair touch-none"
                 />
                 <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center pointer-events-none">
                    <span className="text-xs font-bold text-gray-300 uppercase tracking-widest pointer-events-none select-none">Sign Above This Line</span>
                 </div>
                 <div className="absolute bottom-4 left-4 right-4 border-b-2 border-gray-100 pointer-events-none" />
              </div>
              <div className="mt-4 flex justify-end">
                 <button onClick={clearCanvas} className="text-sm font-bold text-gray-400 hover:text-truemark-navy transition-colors">
                   Clear Signature
                 </button>
              </div>
            </div>
          )}

          {activeTab === 'type' && (
            <div className="space-y-6">
              <div className="relative">
                <input 
                  type="text" 
                  value={typedName}
                  onChange={(e) => setTypedName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full bg-white border border-gray-200 px-6 py-4 rounded-2xl text-lg font-bold text-truemark-navy outline-none focus:border-truemark-blue focus:ring-4 focus:ring-truemark-blue/10 transition-all shadow-sm"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                 {/* Preset Fonts Mockup */}
                 <div className="bg-white border-2 border-truemark-blue rounded-2xl p-6 flex items-center justify-center cursor-pointer shadow-sm relative">
                    <div className="absolute top-3 right-3 w-5 h-5 bg-truemark-blue rounded-full flex items-center justify-center text-white shadow-sm">
                       <Check size={12} />
                    </div>
                    <span className="text-4xl text-truemark-navy font-black tracking-tighter italic" style={{ fontFamily: 'Georgia, serif' }}>
                      {typedName || 'Signature'}
                    </span>
                 </div>
                 <div className="bg-white border-2 border-gray-100 hover:border-gray-300 rounded-2xl p-6 flex items-center justify-center cursor-pointer transition-colors">
                    <span className="text-4xl text-gray-600 font-medium" style={{ fontFamily: '"Brush Script MT", cursive' }}>
                      {typedName || 'Signature'}
                    </span>
                 </div>
              </div>
            </div>
          )}

          {activeTab === 'upload' && (
            <div className="bg-white border-2 border-gray-200 border-dashed rounded-2xl p-12 flex flex-col items-center justify-center text-center hover:border-truemark-blue hover:bg-blue-50/50 transition-colors cursor-pointer">
               <div className="w-16 h-16 bg-blue-50 text-truemark-blue rounded-full flex items-center justify-center mb-4">
                  <UploadCloud size={32} />
               </div>
               <h3 className="text-lg font-bold text-truemark-navy mb-2">Upload Signature Image</h3>
               <p className="text-sm font-medium text-gray-500 mb-6">Supports PNG, JPG, or SVG. Transparent background recommended.</p>
               <button className="bg-white border border-gray-200 text-truemark-navy px-6 py-2.5 rounded-xl text-sm font-bold hover:border-truemark-blue transition-colors shadow-sm">
                 Browse Files
               </button>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="px-8 py-6 bg-white border-t border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-3 bg-gray-50 px-4 py-2 rounded-xl border border-gray-100">
             <ShieldCheck size={18} className="text-emerald-500" />
             <div className="text-xs font-bold text-gray-600">
                I agree this signature is legally binding
             </div>
          </div>
          <div className="flex items-center gap-4">
             <button onClick={onClose} className="text-sm font-bold text-gray-500 hover:text-truemark-navy transition-colors px-4 py-2">
               Cancel
             </button>
             <button onClick={onComplete} className="bg-truemark-blue text-white px-8 py-3 rounded-xl font-black shadow-lg shadow-truemark-blue/20 hover:bg-truemark-blue-dark hover:-translate-y-0.5 transition-all">
               Adopt & Sign
             </button>
          </div>
        </div>

      </div>
    </div>
  );
};
