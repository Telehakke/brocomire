import type { FileManager } from "../../domain/models/file/fileManager";
import {
  createFileNavigator,
  type FileNavigatorSetter,
} from "../../domain/models/file/fileNavigator";
import type { NotificationSetter } from "../../domain/models/notification/notification";
import { ScrollPercentage2D } from "../../domain/models/scroll/scrollPercentage2D";
import { createBookId } from "../../domain/models/userSettings/history/bookId";
import {
  getClosedPageIndex,
  tryPrependHistoryList,
} from "../../domain/models/userSettings/history/historyList";
import {
  setHistoryList,
  type UserSettings,
  type UserSettingsSetter,
} from "../../domain/models/userSettings/userSettings";
import type { UserSettingsRepository } from "../../domain/models/userSettings/userSettingsRepository";
import {
  componentVisibilityDefault,
  type ComponentVisibilitySetter,
} from "../appState/componentVisibility";
import { moveToIndexPage } from "../viewer/moveToIndexPage";

/** ファイルを開く */
export const openFile = (
  componentVisibilitySetter: ComponentVisibilitySetter,
  fileManager: FileManager,
  fileNavigatorSetter: FileNavigatorSetter,
  notificationSetter: NotificationSetter,
  scrollPercentage2D: ScrollPercentage2D,
  userSettings: UserSettings,
  userSettingsSetter: UserSettingsSetter,
  userSettingsRepository: UserSettingsRepository,
): void => {
  if (!fileManager.hasFiles()) return;

  const { historyList } = userSettings;
  const bookId = createBookId(fileManager.getHashedFileName());
  const newHistoryList = tryPrependHistoryList(historyList, bookId);
  const newUserSettings = setHistoryList(userSettings, newHistoryList, userSettingsRepository);
  userSettingsSetter(newUserSettings);
  componentVisibilitySetter({ ...componentVisibilityDefault, onViewer: true });
  moveToIndexPage(
    getClosedPageIndex(historyList, bookId) ?? 0,
    createFileNavigator(0, fileManager.getLength()),
    fileNavigatorSetter,
    notificationSetter,
    scrollPercentage2D,
    newUserSettings,
  );
};
