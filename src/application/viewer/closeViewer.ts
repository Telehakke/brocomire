import type { Cache } from "../../domain/models/file/cache";
import type { FileManager } from "../../domain/models/file/fileManager";
import type { FileNavigator } from "../../domain/models/file/fileNavigator";
import type {
  UserSettings,
  UserSettingsSetter,
} from "../../domain/models/userSettings/userSettings";
import type { UserSettingsRepository } from "../../domain/models/userSettings/userSettingsRepository";
import {
  createZoomPercentage,
  ZOOM_PERCENTAGE_MIN,
  type ZoomPercentageSetter,
} from "../../domain/models/zoom/zoomPercentage";
import type { BookmarkIndexSetter } from "../appState/bookmarkIndex";
import {
  componentVisibilityDefault,
  type ComponentVisibilitySetter,
} from "../appState/componentVisibility";
import { updateHistory } from "./updateHistory";

/** ビューアを閉じる */
export const closeViewer = (
  bookmarkIndexSetter: BookmarkIndexSetter,
  cache: Cache,
  componentVisibilitySetter: ComponentVisibilitySetter,
  fileManager: FileManager,
  fileNavigator: FileNavigator,
  userSettings: UserSettings,
  userSettingsSetter: UserSettingsSetter,
  userSettingsRepository: UserSettingsRepository,
  zoomPercentageSetter: ZoomPercentageSetter,
): void => {
  updateHistory(
    fileManager,
    fileNavigator,
    userSettings,
    userSettingsSetter,
    userSettingsRepository,
  );
  cache.clear();
  fileManager.clear();
  bookmarkIndexSetter(undefined);
  componentVisibilitySetter(componentVisibilityDefault);
  zoomPercentageSetter(createZoomPercentage(ZOOM_PERCENTAGE_MIN));
};
