import { create } from "zustand";

const useDashboardStore = create((set) => ({
  selectedPeriod: "7days",
  setSelectedPeriod: (period) =>
    set({ selectedPeriod: period }),
}));

export default useDashboardStore;