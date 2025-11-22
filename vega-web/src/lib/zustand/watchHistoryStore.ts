'use client';

import { create } from 'zustand';
import { watchHistoryStorage, WatchHistoryItem } from '../storage';

interface WatchHistoryStore {
  watchHistory: WatchHistoryItem[];
  isLoading: boolean;
  init: () => Promise<void>;
  addToHistory: (item: WatchHistoryItem) => Promise<void>;
  removeFromHistory: (id: string) => Promise<void>;
  clearHistory: () => Promise<void>;
  updateProgress: (id: string, progress: number, duration?: number) => Promise<void>;
}

const useWatchHistoryStore = create<WatchHistoryStore>()((set) => ({
  watchHistory: [],
  isLoading: false,

  // Initialize from storage
  init: async () => {
    set({ isLoading: true });
    try {
      const watchHistory = await watchHistoryStorage.getWatchHistory();
      set({ watchHistory, isLoading: false });
    } catch (error) {
      console.error('Error initializing watch history:', error);
      set({ isLoading: false });
    }
  },

  // Add to history
  addToHistory: async (item: WatchHistoryItem) => {
    try {
      await watchHistoryStorage.addToWatchHistory(item);
      const watchHistory = await watchHistoryStorage.getWatchHistory();
      set({ watchHistory });
    } catch (error) {
      console.error('Error adding to watch history:', error);
    }
  },

  // Remove from history
  removeFromHistory: async (id: string) => {
    try {
      await watchHistoryStorage.removeFromWatchHistory(id);
      const watchHistory = await watchHistoryStorage.getWatchHistory();
      set({ watchHistory });
    } catch (error) {
      console.error('Error removing from watch history:', error);
    }
  },

  // Clear history
  clearHistory: async () => {
    try {
      await watchHistoryStorage.clearWatchHistory();
      set({ watchHistory: [] });
    } catch (error) {
      console.error('Error clearing watch history:', error);
    }
  },

  // Update progress
  updateProgress: async (id: string, progress: number, duration?: number) => {
    try {
      await watchHistoryStorage.updateProgress(id, progress, duration);
      const watchHistory = await watchHistoryStorage.getWatchHistory();
      set({ watchHistory });
    } catch (error) {
      console.error('Error updating progress:', error);
    }
  },
}));

export default useWatchHistoryStore;
