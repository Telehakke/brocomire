import type { FileManager } from "../../domain/models/file/fileManager";
import type { FileNavigator } from "../../domain/models/file/fileNavigator";
import { createHistory } from "../../domain/models/userSettings/history/history";
import { updateHistoryList } from "../../domain/models/userSettings/history/historyList";
import {
  setHistoryList,
  type UserSettings,
  type UserSettingsSetter,
} from "../../domain/models/userSettings/userSettings";
import type { UserSettingsRepository } from "../../domain/models/userSettings/userSettingsRepository";

/** 履歴の更新 */
export const updateHistory = (
  fileManager: FileManager,
  fileNavigator: FileNavigator,
  userSettings: UserSettings,
  userSettingsSetter: UserSettingsSetter,
  userSettingsRepository: UserSettingsRepository,
): void => {
  userSettingsSetter(
    setHistoryList(
      userSettings,
      updateHistoryList(
        userSettings.historyList,
        createHistory(fileManager.getHashedFileName(), fileNavigator.currentIndex),
      ),
      userSettingsRepository,
    ),
  );
};
