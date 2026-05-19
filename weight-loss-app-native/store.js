import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createJSONStorage, persist } from 'zustand/middleware';

const useStore = create(
  persist(
    (set, get) => ({
      // Weight records (existing)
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

      // Diet records
      dietRecords: [],
      addDietRecord: (record) =>
        set((state) => ({
          dietRecords: [...state.dietRecords, { ...record, id: Date.now(), date: new Date().toISOString() }],
        })),
      deleteDietRecord: (id) =>
        set((state) => ({
          dietRecords: state.dietRecords.filter((r) => r.id !== id),
        })),

      // Exercise records
      exerciseRecords: [],
      addExerciseRecord: (record) =>
        set((state) => ({
          exerciseRecords: [...state.exerciseRecords, { ...record, id: Date.now(), date: new Date().toISOString() }],
        })),
      deleteExerciseRecord: (id) =>
        set((state) => ({
          exerciseRecords: state.exerciseRecords.filter((r) => r.id !== id),
        })),

      // User profile
      profile: {
        gender: 'male',
        age: 25,
        height: 170,
        weight: 75,
        activityLevel: 'light',
        calorieBudget: 2000,
      },
      updateProfile: (updates) =>
        set((state) => ({
          profile: { ...state.profile, ...updates },
        })),
    }),
    {
      name: 'weight-loss-storage-v2',
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);

export default useStore;
