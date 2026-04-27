import { create } from 'zustand';

export interface DocumentField {
  id: string;
  fieldType: string;
  label: string;
  recipientId: string;
  pageNumber: number;
  x: number;
  y: number;
  width: number;
  height: number;
  isRequired: boolean;
}

interface DocumentStore {
  fields: DocumentField[];
  setFields: (updater: DocumentField[] | ((prev: DocumentField[]) => DocumentField[])) => void;
}

export const useDocumentStore = create<DocumentStore>((set) => ({
  fields: [
    // Pre-populate with some demo fields so the signer page isn't empty on direct load
    { id: 'f1', fieldType: 'text', label: 'Full Name', recipientId: 'recipient-1', pageNumber: 1, x: 160, y: 170, width: 160, height: 40, isRequired: true },
    { id: 'f2', fieldType: 'date', label: 'Date', recipientId: 'recipient-1', pageNumber: 1, x: 480, y: 170, width: 160, height: 40, isRequired: true },
    { id: 'f3', fieldType: 'signature', label: 'Signature', recipientId: 'recipient-1', pageNumber: 1, x: 240, y: 850, width: 192, height: 64, isRequired: true },
  ],
  setFields: (updater) => set((state) => ({
    fields: typeof updater === 'function' ? updater(state.fields) : updater
  })),
}));
