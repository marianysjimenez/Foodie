import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Storage Service - Handles all AsyncStorage operations
 * Provides a centralized way to manage app data persistence
 */
export class StorageService {
  // Keys for different data types
  static readonly KEYS = {
    USER_PROFILE: 'userProfile',
    USER_FAVORITES: 'userFavorites',
    SETTINGS: 'appSettings',
    NOTIFICATIONS_ENABLED: 'notificationsEnabled',
    DARK_MODE_ENABLED: 'darkModeEnabled',
  };

  /**
   * Store data in AsyncStorage
   * @param key - Storage key
   * @param value - Value to store (will be JSON stringified)
   */
  static async setItem(key: string, value: any): Promise<void> {
    try {
      const jsonValue = JSON.stringify(value);
      await AsyncStorage.setItem(key, jsonValue);
    } catch (error) {
      console.error(`Error storing data for key ${key}:`, error);
      throw error;
    }
  }

  /**
   * Retrieve data from AsyncStorage
   * @param key - Storage key
   * @returns Parsed data or null if not found
   */
  static async getItem<T>(key: string): Promise<T | null> {
    try {
      const jsonValue = await AsyncStorage.getItem(key);
      return jsonValue != null ? JSON.parse(jsonValue) : null;
    } catch (error) {
      console.error(`Error retrieving data for key ${key}:`, error);
      return null;
    }
  }

  /**
   * Remove data from AsyncStorage
   * @param key - Storage key
   */
  static async removeItem(key: string): Promise<void> {
    try {
      await AsyncStorage.removeItem(key);
    } catch (error) {
      console.error(`Error removing data for key ${key}:`, error);
      throw error;
    }
  }

  /**
   * Clear all data from AsyncStorage
   */
  static async clear(): Promise<void> {
    try {
      await AsyncStorage.clear();
    } catch (error) {
      console.error('Error clearing AsyncStorage:', error);
      throw error;
    }
  }

  /**
   * Get all keys from AsyncStorage
   * @returns Array of all keys
   */
  static async getAllKeys(): Promise<string[]> {
    try {
      return await AsyncStorage.getAllKeys();
    } catch (error) {
      console.error('Error getting all keys:', error);
      return [];
    }
  }

  /**
   * Check if a key exists in AsyncStorage
   * @param key - Storage key
   * @returns True if key exists, false otherwise
   */
  static async hasKey(key: string): Promise<boolean> {
    try {
      const value = await AsyncStorage.getItem(key);
      return value !== null;
    } catch (error) {
      console.error(`Error checking key ${key}:`, error);
      return false;
    }
  }
}
