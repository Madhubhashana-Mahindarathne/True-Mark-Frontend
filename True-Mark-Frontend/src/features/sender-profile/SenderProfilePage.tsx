import { useState, useEffect } from 'react';
import { SenderProfileHeader } from './components/SenderProfileHeader';
import { SenderProfileStats } from './components/SenderProfileStats';
import { SenderProfileTable } from './components/SenderProfileTable';
import { SenderProfileModal } from './components/SenderProfileModal';
import { useSenderProfileStore } from './store/useSenderProfileStore';
import type { SenderProfile } from './types';

export const SenderProfilePage = () => {
  const { profiles, setProfiles, addProfile, updateProfile, deleteProfile, setDefaultProfile } = useSenderProfileStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProfile, setEditingProfile] = useState<SenderProfile | null>(null);

  // Initialize with mock data
  useEffect(() => {
    if (profiles.length === 0) {
      const mockProfiles: SenderProfile[] = [
        {
          id: '1',
          profileName: 'General Corporate',
          senderName: 'TrueMark Admin',
          senderEmail: 'admin@truemark.com',
          replyToEmail: 'support@truemark.com',
          organization: 'TrueMark Global',
          status: 'active',
          isDefault: true,
          lastUpdated: new Date().toISOString(),
          enableCompletionNotifications: true,
          enableReminderNotifications: true,
          allowTeamUsage: true,
          emailVerified: 'verified',
          domainVerified: 'verified',
          spfConfigured: 'verified',
          dkimConfigured: 'verified',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: '2',
          profileName: 'Legal Department',
          senderName: 'Legal Team',
          senderEmail: 'legal@truemark.com',
          replyToEmail: 'legal@truemark.com',
          organization: 'TrueMark Global',
          status: 'active',
          isDefault: false,
          lastUpdated: new Date().toISOString(),
          enableCompletionNotifications: true,
          enableReminderNotifications: false,
          allowTeamUsage: true,
          emailVerified: 'verified',
          domainVerified: 'pending',
          spfConfigured: 'failed',
          dkimConfigured: 'pending',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        }
      ];
      setProfiles(mockProfiles);
    }
  }, []);

  const handleCreate = () => {
    setEditingProfile(null);
    setIsModalOpen(true);
  };

  const handleEdit = (profile: SenderProfile) => {
    setEditingProfile(profile);
    setIsModalOpen(true);
  };

  const handleSave = (data: Partial<SenderProfile>) => {
    if (editingProfile) {
      updateProfile({ ...editingProfile, ...data, updatedAt: new Date().toISOString() } as SenderProfile);
    } else {
      const newProfile: SenderProfile = {
        ...data,
        id: Math.random().toString(36).substr(2, 9),
        lastUpdated: new Date().toISOString(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      } as SenderProfile;
      addProfile(newProfile);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-truemark-bg-light p-8">
      <div className="max-w-7xl mx-auto">
        <SenderProfileHeader onCreateClick={handleCreate} />
        
        <SenderProfileStats 
          total={profiles.length} 
          active={profiles.filter(p => p.status === 'active').length}
          defaultProfileName={profiles.find(p => p.isDefault)?.profileName || 'None'}
        />

        <SenderProfileTable 
          profiles={profiles}
          onEdit={handleEdit}
          onDelete={deleteProfile}
          onSetDefault={setDefaultProfile}
        />
      </div>

      <SenderProfileModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
        profile={editingProfile}
      />
    </div>
  );
};
