export type VerificationStatus = 'verified' | 'pending' | 'failed';

export interface SenderProfile {
  id: string;
  profileName: string;
  senderName: string;
  senderEmail: string;
  replyToEmail: string;
  organization: string;
  status: 'active' | 'inactive';
  isDefault: boolean;
  lastUpdated: string;
  
  // Settings
  completionNotificationEmail?: string;
  emailSignature?: string;
  
  // Branding
  logoUrl?: string;
  brandColor?: string;
  customFooter?: string;
  
  // Preferences
  enableCompletionNotifications: boolean;
  enableReminderNotifications: boolean;
  allowTeamUsage: boolean;
  
  // Security & Verification
  emailVerified: VerificationStatus;
  domainVerified: VerificationStatus;
  spfConfigured: VerificationStatus;
  dkimConfigured: VerificationStatus;
  
  createdAt: string;
  updatedAt: string;
}

export interface SenderProfileActivity {
  id: string;
  profileId: string;
  action: string;
  timestamp: string;
  user: string;
}
