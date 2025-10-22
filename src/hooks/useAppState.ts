import { useState, useEffect } from 'react';
import { AppState, AppStateStatus } from 'react-native';
import { StorageService } from '../services/StorageService';

/**
 * Custom hook for managing app state and persistence
 * Handles app state changes and data synchronization
 */
export const useAppState = () => {
  const [appState, setAppState] = useState<AppStateStatus>(AppState.currentState);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const handleAppStateChange = (nextAppState: AppStateStatus) => {
      setAppState(nextAppState);
      
      // Handle app state changes
      if (appState.match(/inactive|background/) && nextAppState === 'active') {
        // App has come to the foreground
        console.log('App has come to the foreground');
        // You can add logic here to refresh data, sync, etc.
      } else if (nextAppState.match(/inactive|background/)) {
        // App has gone to the background
        console.log('App has gone to the background');
        // You can add logic here to save data, pause timers, etc.
      }
    };

    const subscription = AppState.addEventListener('change', handleAppStateChange);

    // Initialize app state
    setIsLoading(false);

    return () => {
      subscription?.remove();
    };
  }, [appState]);

  return {
    appState,
    isLoading,
    isActive: appState === 'active',
    isBackground: appState === 'background',
    isInactive: appState === 'inactive',
  };
};

/**
 * Custom hook for managing user preferences
 * Provides a centralized way to handle user settings
 */
export const useUserPreferences = () => {
  const [preferences, setPreferences] = useState({
    notificationsEnabled: true,
    darkModeEnabled: false,
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadPreferences();
  }, []);

  const loadPreferences = async () => {
    try {
      const savedPreferences = await StorageService.getItem('userPreferences');
      if (savedPreferences) {
        setPreferences(savedPreferences);
      }
    } catch (error) {
      console.error('Error loading preferences:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const updatePreferences = async (newPreferences: Partial<typeof preferences>) => {
    try {
      const updatedPreferences = { ...preferences, ...newPreferences };
      await StorageService.setItem('userPreferences', updatedPreferences);
      setPreferences(updatedPreferences);
    } catch (error) {
      console.error('Error updating preferences:', error);
      throw error;
    }
  };

  const resetPreferences = async () => {
    try {
      const defaultPreferences = {
        notificationsEnabled: true,
        darkModeEnabled: false,
      };
      await StorageService.setItem('userPreferences', defaultPreferences);
      setPreferences(defaultPreferences);
    } catch (error) {
      console.error('Error resetting preferences:', error);
      throw error;
    }
  };

  return {
    preferences,
    isLoading,
    updatePreferences,
    resetPreferences,
  };
};
