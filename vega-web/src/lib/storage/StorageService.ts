import localforage from 'localforage';

// Configure localforage for better performance
localforage.config({
  driver: [localforage.INDEXEDDB, localforage.LOCALSTORAGE],
  name: 'VegaWeb',
  version: 1.0,
  storeName: 'vega_storage',
  description: 'Vega web app storage',
});

/**
 * Web-compatible storage service using localForage (IndexedDB/localStorage)
 * Replaces React Native's MMKV storage
 */
export class StorageService {
  /**
   * Get a string value
   */
  async getString(key: string): Promise<string | null> {
    try {
      return await localforage.getItem<string>(key);
    } catch (error) {
      console.error(`Error getting string for key ${key}:`, error);
      return null;
    }
  }

  /**
   * Set a string value
   */
  async setString(key: string, value: string): Promise<void> {
    try {
      await localforage.setItem(key, value);
    } catch (error) {
      console.error(`Error setting string for key ${key}:`, error);
    }
  }

  /**
   * Get a boolean value
   */
  async getBool(key: string, defaultValue: boolean = false): Promise<boolean> {
    try {
      const value = await localforage.getItem<boolean>(key);
      return value === null ? defaultValue : value;
    } catch (error) {
      console.error(`Error getting boolean for key ${key}:`, error);
      return defaultValue;
    }
  }

  /**
   * Set a boolean value
   */
  async setBool(key: string, value: boolean): Promise<void> {
    try {
      await localforage.setItem(key, value);
    } catch (error) {
      console.error(`Error setting boolean for key ${key}:`, error);
    }
  }

  /**
   * Get a number value
   */
  async getNumber(key: string, defaultValue: number = 0): Promise<number> {
    try {
      const value = await localforage.getItem<number>(key);
      return value === null ? defaultValue : value;
    } catch (error) {
      console.error(`Error getting number for key ${key}:`, error);
      return defaultValue;
    }
  }

  /**
   * Set a number value
   */
  async setNumber(key: string, value: number): Promise<void> {
    try {
      await localforage.setItem(key, value);
    } catch (error) {
      console.error(`Error setting number for key ${key}:`, error);
    }
  }

  /**
   * Get an array value
   */
  async getArray<T>(key: string): Promise<T[] | null> {
    try {
      return await localforage.getItem<T[]>(key);
    } catch (error) {
      console.error(`Error getting array for key ${key}:`, error);
      return null;
    }
  }

  /**
   * Set an array value
   */
  async setArray<T>(key: string, value: T[]): Promise<void> {
    try {
      await localforage.setItem(key, value);
    } catch (error) {
      console.error(`Error setting array for key ${key}:`, error);
    }
  }

  /**
   * Get an object value
   */
  async getObject<T>(key: string): Promise<T | null> {
    try {
      return await localforage.getItem<T>(key);
    } catch (error) {
      console.error(`Error getting object for key ${key}:`, error);
      return null;
    }
  }

  /**
   * Set an object value
   */
  async setObject<T>(key: string, value: T): Promise<void> {
    try {
      await localforage.setItem(key, value);
    } catch (error) {
      console.error(`Error setting object for key ${key}:`, error);
    }
  }

  /**
   * Remove a key
   */
  async remove(key: string): Promise<void> {
    try {
      await localforage.removeItem(key);
    } catch (error) {
      console.error(`Error removing key ${key}:`, error);
    }
  }

  /**
   * Clear all storage
   */
  async clearAll(): Promise<void> {
    try {
      await localforage.clear();
    } catch (error) {
      console.error('Error clearing storage:', error);
    }
  }

  /**
   * Get all keys
   */
  async getAllKeys(): Promise<string[]> {
    try {
      return await localforage.keys();
    } catch (error) {
      console.error('Error getting all keys:', error);
      return [];
    }
  }
}

// Export a singleton instance
export const mainStorage = new StorageService();
