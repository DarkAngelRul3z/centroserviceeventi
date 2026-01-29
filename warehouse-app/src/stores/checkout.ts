import { create } from 'zustand';
import { Event, ScannedItem } from '@/types';

interface CheckoutState {
  currentEvent: Event | null;
  scannedItems: ScannedItem[];
  isLoading: boolean;
  error: string | null;
  
  setEvent: (event: Event | null) => void;
  addItem: (item: ScannedItem) => void;
  removeItem: (itemId: string) => void;
  clearItems: () => void;
  reset: () => void;
  setError: (error: string | null) => void;
  setLoading: (loading: boolean) => void;
}

export const useCheckoutStore = create<CheckoutState>((set) => ({
  currentEvent: null,
  scannedItems: [],
  isLoading: false,
  error: null,
  
  setEvent: (event) => set({ currentEvent: event, scannedItems: [] }),
  
  addItem: (item) => set((state) => {
    // Check for duplicates
    if (state.scannedItems.some(i => i.id === item.id)) {
      return { error: 'Item già scansionato' };
    }
    return { 
      scannedItems: [...state.scannedItems, item],
      error: null
    };
  }),
  
  removeItem: (itemId) => set((state) => ({
    scannedItems: state.scannedItems.filter(item => item.id !== itemId)
  })),
  
  clearItems: () => set({ scannedItems: [] }),
  
  reset: () => set({
    currentEvent: null,
    scannedItems: [],
    isLoading: false,
    error: null
  }),
  
  setError: (error) => set({ error }),
  setLoading: (loading) => set({ isLoading: loading }),
}));
