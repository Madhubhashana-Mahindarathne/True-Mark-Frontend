import { create } from 'zustand';
import type { SenderProfile } from '../types';

interface SenderProfileState {
  profiles: SenderProfile[];
  isLoading: boolean;
  error: string | null;
  
  // Actions
  setProfiles: (profiles: SenderProfile[]) => void;
  addProfile: (profile: SenderProfile) => void;
  updateProfile: (profile: SenderProfile) => void;
  deleteProfile: (id: string) => void;
  setDefaultProfile: (id: string) => void;
}

export const useSenderProfileStore = create<SenderProfileState>((set) => ({
  profiles: [],
  isLoading: false,
  error: null,
  
  setProfiles: (profiles) => set({ profiles }),
  
  addProfile: (profile) => set((state) => ({ 
    profiles: [profile, ...state.profiles] 
  })),
  
  updateProfile: (updatedProfile) => set((state) => ({
    profiles: state.profiles.map((p) => p.id === updatedProfile.id ? updatedProfile : p)
  })),
  
  deleteProfile: (id) => set((state) => ({
    profiles: state.profiles.filter((p) => p.id !== id)
  })),
  
  setDefaultProfile: (id) => set((state) => ({
    profiles: state.profiles.map((p) => ({
      ...p,
      isDefault: p.id === id
    }))
  })),
}));
