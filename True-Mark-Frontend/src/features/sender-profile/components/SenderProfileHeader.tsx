import React from 'react';
import { Plus } from 'lucide-react';
import { Button } from '../../../shared/components/ui/Button';

interface SenderProfileHeaderProps {
  onCreateClick: () => void;
}

export const SenderProfileHeader: React.FC<SenderProfileHeaderProps> = ({ onCreateClick }) => {
  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
      <div>
        <h1 className="text-2xl font-bold text-truemark-navy">Sender Profile</h1>
        <p className="text-truemark-navy/60">Manage sender identities for document sending and notifications</p>
      </div>
      <Button variant="gold" onClick={onCreateClick} className="gap-2">
        <Plus size={20} />
        Create Sender Profile
      </Button>
    </div>
  );
};
