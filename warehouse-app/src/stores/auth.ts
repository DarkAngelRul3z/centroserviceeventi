import { create } from 'zustand';
import { User as FirebaseUser } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { User } from '@/types';

interface AuthState {
  user: FirebaseUser | null;
  userData: User | null;
  isLoading: boolean;
  error: string | null;
  
  setUser: (user: FirebaseUser | null) => void;
  loadUserData: () => Promise<void>;
  logout: () => void;
  clearError: () => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  userData: null,
  isLoading: true,
  error: null,
  
  setUser: (user) => {
    set({ user, isLoading: true });
    if (user) {
      get().loadUserData();
    } else {
      set({ userData: null, isLoading: false });
    }
  },
  
  loadUserData: async () => {
    const { user } = get();
    if (!user) {
      set({ isLoading: false });
      return;
    }
    
    try {
      const userDoc = await getDoc(doc(db, 'users', user.uid));
      
      if (userDoc.exists()) {
        set({ 
          userData: { id: userDoc.id, ...userDoc.data() } as User,
          isLoading: false,
          error: null
        });
      } else {
        set({ 
          error: 'User data not found',
          isLoading: false
        });
      }
    } catch (error: any) {
      set({ 
        error: error.message,
        isLoading: false
      });
    }
  },
  
  logout: () => {
    set({ 
      user: null,
      userData: null,
      error: null
    });
  },
  
  clearError: () => {
    set({ error: null });
  }
}));
