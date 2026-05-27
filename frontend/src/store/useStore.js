import create from "zustand";

const useStore = create((set) => ({
  token: localStorage.getItem("gamer_token") || "",
  opportunities: [],
  stats: {},
  setToken: (token) => {
    localStorage.setItem("gamer_token", token);
    set({ token });
  },
  clearToken: () => {
    localStorage.removeItem("gamer_token");
    set({ token: "" });
  },
  setOpportunities: (opportunities) => set({ opportunities }),
  addOpportunity: (opportunity) =>
    set((state) => ({ opportunities: [opportunity, ...state.opportunities] })),
  setStats: (stats) => set({ stats }),
}));

export default useStore;
