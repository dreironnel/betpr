import { create } from 'zustand';

interface BetSelection {
  matchId: number;
  homeTeam: string;
  awayTeam: string;
  market: string;
  selection: string;
  odds: number;
}

interface Betslip {
  selections: BetSelection[];
  totalOdds: number;
  totalStake: number;
}

interface Store {
  betslip: Betslip;
  addSelection: (selection: BetSelection) => void;
  removeSelection: (matchId: number, market: string) => void;
  clearBetslip: () => void;
  updateStake: (stake: number) => void;
}

export const useStore = create<Store>((set) => ({
  betslip: {
    selections: [],
    totalOdds: 1,
    totalStake: 0,
  },
  
  addSelection: (selection) =>
    set((state) => {
      const existingIndex = state.betslip.selections.findIndex(
        (s) => s.matchId === selection.matchId && s.market === selection.market
      );
      
      let newSelections;
      if (existingIndex >= 0) {
        // Replace existing selection
        newSelections = [...state.betslip.selections];
        newSelections[existingIndex] = selection;
      } else {
        // Add new selection
        newSelections = [...state.betslip.selections, selection];
      }
      
      const totalOdds = newSelections.reduce((acc, sel) => acc * sel.odds, 1);
      
      return {
        betslip: {
          ...state.betslip,
          selections: newSelections,
          totalOdds,
        },
      };
    }),
    
  removeSelection: (matchId, market) =>
    set((state) => {
      const newSelections = state.betslip.selections.filter(
        (s) => !(s.matchId === matchId && s.market === market)
      );
      
      const totalOdds = newSelections.length > 0 
        ? newSelections.reduce((acc, sel) => acc * sel.odds, 1)
        : 1;
      
      return {
        betslip: {
          ...state.betslip,
          selections: newSelections,
          totalOdds,
        },
      };
    }),
    
  clearBetslip: () =>
    set({
      betslip: {
        selections: [],
        totalOdds: 1,
        totalStake: 0,
      },
    }),
    
  updateStake: (stake) =>
    set((state) => ({
      betslip: {
        ...state.betslip,
        totalStake: stake,
      },
    })),
}));