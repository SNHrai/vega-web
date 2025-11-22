import { mainStorage } from './StorageService';

/**
 * Storage key for watchlist
 */
export enum WatchListKeys {
  WATCH_LIST = 'watchlist',
}

/**
 * Interface for watchlist item
 */
export interface WatchListItem {
  title: string;
  poster: string;
  link: string;
  provider: string;
}

/**
 * Watchlist storage manager
 */
export class WatchListStorage {
  /**
   * Get all watchlist items
   */
  async getWatchList(): Promise<WatchListItem[]> {
    const list = await mainStorage.getArray<WatchListItem>(WatchListKeys.WATCH_LIST);
    return list || [];
  }

  /**
   * Add an item to the watchlist
   */
  async addToWatchList(item: WatchListItem): Promise<WatchListItem[]> {
    const watchList = await this.getWatchList();

    // Filter out any existing item with the same link
    const newWatchList = watchList.filter(i => i.link !== item.link);

    // Add the new item to the end
    newWatchList.push(item);

    // Save the updated watchlist
    await mainStorage.setArray(WatchListKeys.WATCH_LIST, newWatchList);

    return newWatchList;
  }

  /**
   * Remove an item from the watchlist
   */
  async removeFromWatchList(link: string): Promise<WatchListItem[]> {
    const watchList = await this.getWatchList();
    const newWatchList = watchList.filter(item => item.link !== link);

    await mainStorage.setArray(WatchListKeys.WATCH_LIST, newWatchList);

    return newWatchList;
  }

  /**
   * Clear all items from the watchlist
   */
  async clearWatchList(): Promise<WatchListItem[]> {
    const emptyList: WatchListItem[] = [];
    await mainStorage.setArray(WatchListKeys.WATCH_LIST, emptyList);
    return emptyList;
  }

  /**
   * Check if an item exists in the watchlist
   */
  async isInWatchList(link: string): Promise<boolean> {
    const watchList = await this.getWatchList();
    return watchList.some(item => item.link === link);
  }
}

// Export a singleton instance
export const watchListStorage = new WatchListStorage();
