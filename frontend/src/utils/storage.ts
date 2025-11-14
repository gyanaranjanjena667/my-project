/**
 * LocalStorage utilities with error handling
 */

const STORAGE_KEY = 'signupFormData';

export const storage = {
  /**
   * Save form data to localStorage
   */
  save: (data: Record<string, any>): boolean => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      return true;
    } catch (error) {
      console.error('Error saving to localStorage:', error);
      return false;
    }
  },

  /**
   * Load form data from localStorage
   */
  load: (): Record<string, any> | null => {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Error loading from localStorage:', error);
      return null;
    }
  },

  /**
   * Clear form data from localStorage
   */
  clear: (): void => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      console.error('Error clearing localStorage:', error);
    }
  },
};

