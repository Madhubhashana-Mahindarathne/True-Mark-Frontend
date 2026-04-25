import React, { useState, useEffect } from 'react';
import { X, Info, CheckCircle2, AlertCircle, Clock, Save } from 'lucide-react';
import { Button } from '../../../shared/components/ui/Button';
import type { SenderProfile } from '../types';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (profile: Partial<SenderProfile>) => void;
  profile?: SenderProfile | null;
}

export const SenderProfileModal: React.FC<ModalProps> = ({ isOpen, onClose, onSave, profile }) => {
  const [formData, setFormData] = useState<Partial<SenderProfile>>({});
  const [activeTab, setActiveTab] = useState<'basic' | 'settings' | 'branding' | 'security'>('basic');

  useEffect(() => {
    if (profile) {
      setFormData(profile);
    } else {
      setFormData({
        status: 'active',
        isDefault: false,
        enableCompletionNotifications: true,
        enableReminderNotifications: true,
        allowTeamUsage: true,
        emailVerified: 'pending',
        domainVerified: 'pending',
        spfConfigured: 'pending',
        dkimConfigured: 'pending',
      });
    }
  }, [profile, isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] overflow-hidden">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity" onClick={onClose} />
      
      <div className="absolute inset-y-0 right-0 max-w-2xl w-full bg-white shadow-2xl flex flex-col animate-in slide-in-from-right duration-500">
        {/* Header */}
        <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-truemark-navy text-white">
          <div>
            <h2 className="text-xl font-bold">{profile ? 'Edit Sender Profile' : 'Create Sender Profile'}</h2>
            <p className="text-white/60 text-sm">Configure your identity for branded communications</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-lg transition-colors">
            <X size={24} />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-100 px-6">
          {[
            { id: 'basic', label: 'Basic Info' },
            { id: 'settings', label: 'Settings' },
            { id: 'branding', label: 'Branding' },
            { id: 'security', label: 'Security' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`py-4 px-4 text-sm font-bold transition-all relative ${
                activeTab === tab.id ? 'text-truemark-blue' : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              {tab.label}
              {activeTab === tab.id && (
                <div className="absolute bottom-0 left-0 w-full h-0.5 bg-truemark-blue" />
              )}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-grow overflow-y-auto p-8">
          {activeTab === 'basic' && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <div className="grid gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-truemark-navy">Profile Name</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Legal Dept Sender"
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-truemark-blue outline-none transition-all"
                    value={formData.profileName || ''}
                    onChange={(e) => setFormData({ ...formData, profileName: e.target.value })}
                  />
                  <p className="text-xs text-gray-400 italic">Internal reference name for this profile</p>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-truemark-navy">Sender Display Name</label>
                  <input 
                    type="text" 
                    placeholder="e.g. John Doe from TrueMark"
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-truemark-blue outline-none transition-all"
                    value={formData.senderName || ''}
                    onChange={(e) => setFormData({ ...formData, senderName: e.target.value })}
                  />
                  <p className="text-xs text-gray-400 italic">Name recipients see in their inbox</p>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-truemark-navy">Sender Email Address</label>
                  <div className="flex gap-2">
                    <input 
                      type="email" 
                      placeholder="sender@company.com"
                      className="flex-grow px-4 py-2.5 rounded-xl border border-gray-200 focus:border-truemark-blue outline-none transition-all"
                      value={formData.senderEmail || ''}
                      onChange={(e) => setFormData({ ...formData, senderEmail: e.target.value })}
                    />
                    <Button variant="outline" size="sm">Verify</Button>
                  </div>
                </div>

                <div className="space-y-2 pt-4">
                  <label className="flex items-center gap-2 cursor-pointer group">
                    <input 
                      type="checkbox" 
                      className="w-5 h-5 rounded border-gray-300 text-truemark-blue focus:ring-truemark-blue"
                      checked={formData.isDefault}
                      onChange={(e) => setFormData({ ...formData, isDefault: e.target.checked })}
                    />
                    <span className="text-sm font-bold text-truemark-navy">Set as default sender profile</span>
                  </label>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
               <div className="space-y-2">
                  <label className="text-sm font-bold text-truemark-navy">Reply-To Email</label>
                  <input 
                    type="email" 
                    placeholder="replies@company.com"
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-truemark-blue outline-none transition-all"
                    value={formData.replyToEmail || ''}
                    onChange={(e) => setFormData({ ...formData, replyToEmail: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-truemark-navy">Email Signature</label>
                  <textarea 
                    rows={6}
                    placeholder="Enter HTML or plain text signature..."
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-truemark-blue outline-none transition-all resize-none"
                    value={formData.emailSignature || ''}
                    onChange={(e) => setFormData({ ...formData, emailSignature: e.target.value })}
                  />
                </div>

                <div className="space-y-4 pt-4">
                   <h4 className="text-sm font-bold text-truemark-navy uppercase tracking-widest text-xs opacity-50">Notifications</h4>
                   <div className="space-y-3">
                     {[
                       { key: 'enableCompletionNotifications', label: 'Enable Completion Notifications' },
                       { key: 'enableReminderNotifications', label: 'Enable Reminder Notifications' },
                       { key: 'allowTeamUsage', label: 'Allow Team Usage' },
                     ].map((pref) => (
                       <label key={pref.key} className="flex items-center justify-between p-4 rounded-xl border border-gray-100 hover:border-truemark-blue/20 transition-all cursor-pointer">
                         <span className="text-sm font-medium text-truemark-navy">{pref.label}</span>
                         <div className={`w-12 h-6 rounded-full p-1 transition-colors ${formData[pref.key as keyof SenderProfile] ? 'bg-truemark-blue' : 'bg-gray-200'}`}>
                           <div className={`w-4 h-4 bg-white rounded-full transition-transform ${formData[pref.key as keyof SenderProfile] ? 'translate-x-6' : 'translate-x-0'}`} />
                         </div>
                         <input 
                           type="checkbox" 
                           className="hidden" 
                           checked={!!formData[pref.key as keyof SenderProfile]}
                           onChange={(e) => setFormData({ ...formData, [pref.key]: e.target.checked })}
                         />
                       </label>
                     ))}
                   </div>
                </div>
            </div>
          )}

          {activeTab === 'branding' && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
               <div className="space-y-2">
                  <label className="text-sm font-bold text-truemark-navy">Company Logo</label>
                  <div className="border-2 border-dashed border-gray-200 rounded-2xl p-8 text-center hover:border-truemark-blue transition-all cursor-pointer bg-gray-50/50">
                    <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center mx-auto mb-4 text-gray-400">
                      <Save size={24} />
                    </div>
                    <p className="text-sm font-bold text-truemark-navy">Drop your logo here</p>
                    <p className="text-xs text-gray-400 mt-1">PNG, JPG up to 2MB. Recommended 200x60px.</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-truemark-navy">Brand Color</label>
                  <div className="flex gap-4">
                    <input 
                      type="color" 
                      className="w-12 h-12 rounded-lg border-0 p-0 cursor-pointer overflow-hidden"
                      value={formData.brandColor || '#0056b3'}
                      onChange={(e) => setFormData({ ...formData, brandColor: e.target.value })}
                    />
                    <input 
                      type="text" 
                      className="flex-grow px-4 py-2.5 rounded-xl border border-gray-200 uppercase"
                      value={formData.brandColor || '#0056B3'}
                      onChange={(e) => setFormData({ ...formData, brandColor: e.target.value })}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-truemark-navy">Custom Footer Text</label>
                  <textarea 
                    rows={3}
                    placeholder="Terms, legal disclaimers, or branding text..."
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-truemark-blue outline-none transition-all resize-none"
                    value={formData.customFooter || ''}
                    onChange={(e) => setFormData({ ...formData, customFooter: e.target.value })}
                  />
                </div>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
               <div className="p-4 rounded-xl bg-amber-50 border border-amber-100 flex gap-4 text-amber-800">
                 <Info className="shrink-0" size={20} />
                 <p className="text-sm leading-relaxed">
                   To ensure high deliverability and professional branding, we recommend verifying your domain and configuring SPF/DKIM records.
                 </p>
               </div>

               <div className="space-y-4">
                 {[
                   { label: 'Email Verification', status: formData.emailVerified, desc: 'Verification link sent to sender email' },
                   { label: 'Domain Ownership', status: formData.domainVerified, desc: 'Verification of sender domain ownership' },
                   { label: 'SPF Configured', status: formData.spfConfigured, desc: 'Sender Policy Framework record' },
                   { label: 'DKIM Configured', status: formData.dkimConfigured, desc: 'DomainKeys Identified Mail record' },
                 ].map((check) => (
                   <div key={check.label} className="p-4 rounded-xl border border-gray-100 flex items-center justify-between">
                     <div>
                       <h5 className="text-sm font-bold text-truemark-navy">{check.label}</h5>
                       <p className="text-xs text-gray-400">{check.desc}</p>
                     </div>
                     <div className="flex items-center gap-2">
                       {check.status === 'verified' && <span className="flex items-center gap-1 text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded-lg"><CheckCircle2 size={14} /> Verified</span>}
                       {check.status === 'pending' && <span className="flex items-center gap-1 text-xs font-bold text-amber-600 bg-amber-50 px-2 py-1 rounded-lg"><Clock size={14} /> Pending</span>}
                       {check.status === 'failed' && <span className="flex items-center gap-1 text-xs font-bold text-red-600 bg-red-50 px-2 py-1 rounded-lg"><AlertCircle size={14} /> Failed</span>}
                     </div>
                   </div>
                 ))}
               </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-100 flex justify-end gap-4 bg-gray-50/50">
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button variant="primary" onClick={() => onSave(formData)} className="gap-2">
            <Save size={20} />
            Save Profile
          </Button>
        </div>
      </div>
    </div>
  );
};
