import { mainStorage } from './StorageService';

/**
 * Storage keys for watch history
 */
export enum WatchHistoryKeys {
  WATCH_HISTORY = 'watchHistory',
  SERIES_EPISODES = 'seriesEpisodes',
}

/**
 * Interface for watch history item
 */
export interface WatchHistoryItem {
  id: string;
  title: string;
  poster?: string;
  provider?: string;
  link: string;
  timestamp?: number;
  duration?: number;
  progress?: number;
  isSeries?: boolean;
  lastPlayed?: number;
  currentTime?: number;
  playbackRate?: number;
  episodeTitle?: string;
  cachedInfoData?: any;
}

/**
 * Interface for series episode
 */
export interface SeriesEpisode {
  uri: string;
  size: number;
  thumbnail?: string;
}

/**
 * Watch history storage manager
 */
export class WatchHistoryStorage {
  /**
   * Get all watch history items
   */
  async getWatchHistory(): Promise<WatchHistoryItem[]> {
    const history = await mainStorage.getArray<WatchHistoryItem>(WatchHistoryKeys.WATCH_HISTORY);
    return history || [];
  }

  /**
   * Add or update an item in watch history
   */
  async addToWatchHistory(item: WatchHistoryItem): Promise<void> {
    const history = await this.getWatchHistory();

    // Check if the item already exists
    const existingIndex = history.findIndex(i => i.id === item.id);

    if (existingIndex !== -1) {
      // Update existing item
      history[existingIndex] = {
        ...history[existingIndex],
        ...item,
        timestamp: Date.now(),
      };
    } else {
      // Add new item
      history.unshift({
        ...item,
        timestamp: Date.now(),
      });
    }

    // Limit history to 100 items
    const limitedHistory = history.slice(0, 100);

    await mainStorage.setArray(WatchHistoryKeys.WATCH_HISTORY, limitedHistory);
  }

  /**
   * Remove an item from watch history
   */
  async removeFromWatchHistory(id: string): Promise<void> {
    const history = await this.getWatchHistory();
    const filteredHistory = history.filter(item => item.id !== id);
    await mainStorage.setArray(WatchHistoryKeys.WATCH_HISTORY, filteredHistory);
  }

  /**
   * Clear all watch history
   */
  async clearWatchHistory(): Promise<void> {
    await mainStorage.setArray(WatchHistoryKeys.WATCH_HISTORY, []);
  }

  /**
   * Update progress for a specific item
   */
  async updateProgress(id: string, progress: number, duration?: number): Promise<void> {
    const history = await this.getWatchHistory();
    const existingIndex = history.findIndex(i => i.id === id);

    if (existingIndex !== -1) {
      history[existingIndex] = {
        ...history[existingIndex],
        progress,
        duration,
        timestamp: Date.now(),
      };

      await mainStorage.setArray(WatchHistoryKeys.WATCH_HISTORY, history);
    }
  }

  /**
   * Get series episodes
   */
  async getSeriesEpisodes(seriesId: string): Promise<Record<string, SeriesEpisode>> {
    const allSeries = await mainStorage.getObject<Record<string, Record<string, SeriesEpisode>>>(
      WatchHistoryKeys.SERIES_EPISODES
    );

    return (allSeries && allSeries[seriesId]) || {};
  }

  /**
   * Add or update series episodes
   */
  async addSeriesEpisodes(
    seriesId: string,
    episodes: Record<string, SeriesEpisode>
  ): Promise<void> {
    const allSeries = await mainStorage.getObject<Record<string, Record<string, SeriesEpisode>>>(
      WatchHistoryKeys.SERIES_EPISODES
    ) || {};

    allSeries[seriesId] = {
      ...allSeries[seriesId],
      ...episodes,
    };

    await mainStorage.setObject(WatchHistoryKeys.SERIES_EPISODES, allSeries);
  }

  /**
   * Remove series episodes
   */
  async removeSeriesEpisodes(seriesId: string): Promise<void> {
    const allSeries = await mainStorage.getObject<Record<string, Record<string, SeriesEpisode>>>(
      WatchHistoryKeys.SERIES_EPISODES
    ) || {};

    delete allSeries[seriesId];

    await mainStorage.setObject(WatchHistoryKeys.SERIES_EPISODES, allSeries);
  }
}

// Export a singleton instance
export const watchHistoryStorage = new WatchHistoryStorage();
