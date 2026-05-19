import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const useStore = create(
  persist(
    (set, get) => ({
      records: [],
      addRecord: (record) =>
        set((state) => ({
          records: [...state.records, { ...record, id: Date.now(), date: new Date().toISOString() }],
        })),
      deleteRecord: (id) =>
        set((state) => ({
          records: state.records.filter((r) => r.id !== id),
        })),
      clearRecords: () => set({ records: [] }),
    }),
    {
      name: 'weight-loss-storage',
    },
  ),
)

export default useStore
