import { StateCreator } from 'zustand'
import { AllSlice, ForestTimeSlice, ForestTimeState, donkResetFns } from './common'

export const initialForestTime: ForestTimeState = {
  forestTime: {
    day: false,
    night: false
  }
}

const forestTimeSlice: StateCreator<AllSlice, [], [], ForestTimeSlice> = (set) => {
  donkResetFns.add(() => set(initialForestTime))
  return {
    ...initialForestTime,
    setForestTime: (item, val) =>
      set((state) => {
        const newKey: Record<string, boolean> = {}
        newKey[item] = val
        state = {
          ...state,
          forestTime: {
            ...state.forestTime,
            ...newKey
          }
        }
        return state
      })
  }
}

export default forestTimeSlice
