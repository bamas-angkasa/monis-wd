"use client";

import { create } from "zustand";
import type { ConfiguratorState } from "@/lib/types";

const initialState = {
  selectedRoomId: "sunset-studio",
  selectedDeskId: "founder-table",
  selectedChairId: "studio-ergo",
  selectedMonitorId: "dual-flow",
  selectedAccessories: ["lamp", "plant", "keyboard"]
};

export const useConfiguratorStore = create<ConfiguratorState>((set) => ({
  ...initialState,
  selectRoom: (id) => set({ selectedRoomId: id }),
  selectDesk: (id) => set({ selectedDeskId: id }),
  selectChair: (id) => set({ selectedChairId: id }),
  selectMonitor: (id) => set({ selectedMonitorId: id }),
  toggleAccessory: (id) =>
    set((state) => ({
      selectedAccessories: state.selectedAccessories.includes(id)
        ? state.selectedAccessories.filter((accessoryId) => accessoryId !== id)
        : [...state.selectedAccessories, id]
    })),
  resetConfiguration: () => set(initialState)
}));
