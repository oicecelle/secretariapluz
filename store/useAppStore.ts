import { create } from "zustand";

export interface Clinic {
  id: string;
  name: string;
  slug: string;
  logo_url?: string | null;
  phone?: string | null;
  email?: string | null;
  timezone: string;
  currency: string;
  plan: string;
  whatsapp_status: string;
}

export interface ClinicUser {
  id: string;
  clinic_id: string;
  user_id: string;
  role: "owner" | "admin" | "staff" | "professional";
  name: string;
  email: string;
  phone?: string | null;
  avatar_color?: string | null;
  specialty?: string | null;
}

interface AppState {
  // Estado de Autenticação e Contexto
  user: any | null;
  activeClinic: Clinic | null;
  clinicUser: ClinicUser | null;
  isLoading: boolean;
  
  // Estado da Interface (UI)
  sidebarOpen: boolean;
  
  // Ações (Setters)
  setUser: (user: any | null) => void;
  setActiveClinic: (clinic: Clinic | null) => void;
  setClinicUser: (clinicUser: ClinicUser | null) => void;
  setIsLoading: (isLoading: boolean) => void;
  toggleSidebar: () => void;
  setSidebarOpen: (isOpen: boolean) => void;
  resetStore: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  user: null,
  activeClinic: null,
  clinicUser: null,
  isLoading: true,
  sidebarOpen: true,

  setUser: (user) => set({ user }),
  setActiveClinic: (activeClinic) => set({ activeClinic }),
  setClinicUser: (clinicUser) => set({ clinicUser }),
  setIsLoading: (isLoading) => set({ isLoading }),
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  setSidebarOpen: (sidebarOpen) => set({ sidebarOpen }),
  resetStore: () => set({
    user: null,
    activeClinic: null,
    clinicUser: null,
    isLoading: false
  }),
}));
