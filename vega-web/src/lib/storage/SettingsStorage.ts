import { mainStorage } from './StorageService';

/**
 * Storage keys for settings
 */
export enum SettingsKeys {
  // UI preferences
  PRIMARY_COLOR = 'primaryColor',
  IS_CUSTOM_THEME = 'isCustomTheme',
  CUSTOM_COLOR = 'customColor',
  DARK_MODE = 'darkMode',

  // Player settings
  SHOW_MEDIA_CONTROLS = 'showMediaControls',
  AUTO_PLAY_NEXT = 'autoPlayNext',
  DEFAULT_QUALITY = 'defaultQuality',

  // Quality settings
  EXCLUDED_QUALITIES = 'excludedQualities',

  // Subtitle settings
  SUBTITLE_FONT_SIZE = 'subtitleFontSize',
  SUBTITLE_OPACITY = 'subtitleOpacity',
  SUBTITLE_BOTTOM_PADDING = 'subtitleBottomPadding',

  LIST_VIEW_TYPE = 'viewType',
}

/**
 * Settings storage manager for web
 */
export class SettingsStorage {
  // Theme settings
  async getPrimaryColor(): Promise<string> {
    const color = await mainStorage.getString(SettingsKeys.PRIMARY_COLOR);
    return color || '#FF6347';
  }

  async setPrimaryColor(color: string): Promise<void> {
    await mainStorage.setString(SettingsKeys.PRIMARY_COLOR, color);
  }

  async isCustomTheme(): Promise<boolean> {
    return await mainStorage.getBool(SettingsKeys.IS_CUSTOM_THEME);
  }

  async setCustomTheme(isCustom: boolean): Promise<void> {
    await mainStorage.setBool(SettingsKeys.IS_CUSTOM_THEME, isCustom);
  }

  async getCustomColor(): Promise<string> {
    const color = await mainStorage.getString(SettingsKeys.CUSTOM_COLOR);
    return color || '#FF6347';
  }

  async setCustomColor(color: string): Promise<void> {
    await mainStorage.setString(SettingsKeys.CUSTOM_COLOR, color);
  }

  async isDarkMode(): Promise<boolean> {
    return await mainStorage.getBool(SettingsKeys.DARK_MODE, true);
  }

  async setDarkMode(enabled: boolean): Promise<void> {
    await mainStorage.setBool(SettingsKeys.DARK_MODE, enabled);
  }

  // Player settings
  async showMediaControls(): Promise<boolean> {
    return await mainStorage.getBool(SettingsKeys.SHOW_MEDIA_CONTROLS, true);
  }

  async setShowMediaControls(show: boolean): Promise<void> {
    await mainStorage.setBool(SettingsKeys.SHOW_MEDIA_CONTROLS, show);
  }

  async isAutoPlayNextEnabled(): Promise<boolean> {
    return await mainStorage.getBool(SettingsKeys.AUTO_PLAY_NEXT, true);
  }

  async setAutoPlayNext(enabled: boolean): Promise<void> {
    await mainStorage.setBool(SettingsKeys.AUTO_PLAY_NEXT, enabled);
  }

  async getDefaultQuality(): Promise<string> {
    const quality = await mainStorage.getString(SettingsKeys.DEFAULT_QUALITY);
    return quality || 'auto';
  }

  async setDefaultQuality(quality: string): Promise<void> {
    await mainStorage.setString(SettingsKeys.DEFAULT_QUALITY, quality);
  }

  // Quality settings
  async getExcludedQualities(): Promise<string[]> {
    const qualities = await mainStorage.getArray<string>(SettingsKeys.EXCLUDED_QUALITIES);
    return qualities || [];
  }

  async setExcludedQualities(qualities: string[]): Promise<void> {
    await mainStorage.setArray(SettingsKeys.EXCLUDED_QUALITIES, qualities);
  }

  // Subtitle settings
  async getSubtitleFontSize(): Promise<number> {
    return await mainStorage.getNumber(SettingsKeys.SUBTITLE_FONT_SIZE, 16);
  }

  async setSubtitleFontSize(size: number): Promise<void> {
    await mainStorage.setNumber(SettingsKeys.SUBTITLE_FONT_SIZE, size);
  }

  async getSubtitleOpacity(): Promise<number> {
    const opacity = await mainStorage.getNumber(SettingsKeys.SUBTITLE_OPACITY, 1);
    return opacity;
  }

  async setSubtitleOpacity(opacity: number): Promise<void> {
    await mainStorage.setNumber(SettingsKeys.SUBTITLE_OPACITY, opacity);
  }

  async getSubtitleBottomPadding(): Promise<number> {
    return await mainStorage.getNumber(SettingsKeys.SUBTITLE_BOTTOM_PADDING, 10);
  }

  async setSubtitleBottomPadding(padding: number): Promise<void> {
    await mainStorage.setNumber(SettingsKeys.SUBTITLE_BOTTOM_PADDING, padding);
  }

  async getListViewType(): Promise<number> {
    return await mainStorage.getNumber(SettingsKeys.LIST_VIEW_TYPE, 1);
  }

  async setListViewType(type: number): Promise<void> {
    await mainStorage.setNumber(SettingsKeys.LIST_VIEW_TYPE, type);
  }

  // Generic get/set methods
  async getBool(key: string, defaultValue = false): Promise<boolean> {
    return await mainStorage.getBool(key, defaultValue);
  }

  async setBool(key: string, value: boolean): Promise<void> {
    await mainStorage.setBool(key, value);
  }
}

// Export a singleton instance
export const settingsStorage = new SettingsStorage();
