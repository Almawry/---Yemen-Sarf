import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useMarketStore = create(
  persist(
    (set) => ({
      selectedMarket: 'sanaa',
      setSelectedMarket: (market) => set({ selectedMarket: market }),
      
      sidebarOpen: true,
      setSidebarOpen: (open) => set({ sidebarOpen: open }),
    }),
    {
      name: 'yemen-exchange-storage',
    }
  )
)
