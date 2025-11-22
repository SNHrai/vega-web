'use client';

import { create } from 'zustand';
import { watchListStorage, WatchListItem } from '../storage';

export type WatchList = WatchListItem;

interface WatchListStore {
  watchList: WatchList[];
  isLoading: boolean;
  init: () => Promise<void>;
  removeItem: (link: string) => Promise<void>;
  addItem: (item: WatchList) => Promise<void>;
  clearWatchList: () => Promise<void>;
  isInWatchList: (link: string) => boolean;
}

const useWatchListStore = create<WatchListStore>()((set, get) => ({
  watchList: [],
  isLoading: false,

  // Initialize from storage
  init: async () => {
    set({ isLoading: true });
    try {
      const watchList = await watchListStorage.getWatchList();
      set({ watchList, isLoading: false });
    } catch (error) {
      console.error('Error initializing watchlist:', error);
      set({ isLoading: false });
    }
  },

  // Remove item
  removeItem: async (link: string) => {
    try {
      const newWatchList = await watchListStorage.removeFromWatchList(link);
      set({ watchList: newWatchList });
    } catch (error) {
      console.error('Error removing from watchlist:', error);
    }
  },

  // Add item
  addItem: async (item: WatchList) => {
    try {
      const newWatchList = await watchListStorage.addToWatchList(item);
      set({ watchList: newWatchList });
    } catch (error) {
      console.error('Error adding to watchlist:', error);
    }
  },

  // Clear watchlist
  clearWatchList: async () => {
    try {
      const emptyList = await watchListStorage.clearWatchList();
      set({ watchList: emptyList });
    } catch (error) {
      console.error('Error clearing watchlist:', error);
    }
  },

  // Check if item is in watchlist
  isInWatchList: (link: string) => {
    const { watchList } = get();
    return watchList.some(item => item.link === link);
  },
}));

export default useWatchListStore;
