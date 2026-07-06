import { create } from 'zustand'

interface DashboardState {
  currentTime: Date
  setCurrentTime: (time: Date) => void
}

export const useDashboardStore = create<DashboardState>((set) => ({
  currentTime: new Date(),
  setCurrentTime: (time) => set({ currentTime: time }),
}))
