import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export interface ThemeState {
  primary: string;
  isCustom: boolean;
  isDarkMode: boolean;
  setPrimary: (color: string) => void;
  setCustom: (isCustom: boolean) => void;
  setDarkMode: (isDarkMode: boolean) => void;
}

const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      primary: '#FF6347',
      isCustom: false,
      isDarkMode: true,

      setPrimary: (primary: string) => {
        set({ primary });
      },

      setCustom: (isCustom: boolean) => {
        set({ isCustom });
      },

      setDarkMode: (isDarkMode: boolean) => {
        set({ isDarkMode });
        if (typeof document !== 'undefined') {
          if (isDarkMode) {
            document.documentElement.classList.add('dark');
          } else {
            document.documentElement.classList.remove('dark');
          }
        }
      },
    }),
    {
      name: 'vega-theme-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);

export default useThemeStore;
