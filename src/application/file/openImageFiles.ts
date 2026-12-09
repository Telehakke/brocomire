import type { FileManager } from "../../domain/models/file/fileManager";
import {
  createFileNavigator,
  type FileNavigatorSetter,
} from "../../domain/models/file/fileNavigator";
import type { NotificationSetter } from "../../domain/models/notification/notification";
import { ScrollPercentage2D } from "../../domain/models/scroll/scrollPercentage2D";
import type { UserSettings } from "../../domain/models/userSettings/userSettings";
import {
  componentVisibilityDefault,
  type ComponentVisibilitySetter,
} from "../appState/componentVisibility";
import { moveToIndexPage } from "../viewer/moveToIndexPage";

/** 画像ファイルを開く */
export const openImageFiles = (
  componentVisibilitySetter: ComponentVisibilitySetter,
  fileManager: FileManager,
  fileNavigatorSetter: FileNavigatorSetter,
  notificationSetter: NotificationSetter,
  scrollPercentage2D: ScrollPercentage2D,
  userSettings: UserSettings,
): void => {
  if (!fileManager.hasFiles()) return;

  componentVisibilitySetter({ ...componentVisibilityDefault, onViewer: true });
  moveToIndexPage(
    0,
    createFileNavigator(0, fileManager.getLength()),
    fileNavigatorSetter,
    notificationSetter,
    scrollPercentage2D,
    userSettings,
  );
};
