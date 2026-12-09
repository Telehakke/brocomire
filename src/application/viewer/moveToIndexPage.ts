import {
  copyFileNavigatorWithCurrentIndex,
  getFileNavigatorProgress,
  type FileNavigator,
  type FileNavigatorSetter,
} from "../../domain/models/file/fileNavigator";
import {
  showNotificationMessage,
  type NotificationSetter,
} from "../../domain/models/notification/notification";
import { ScrollPercentage2D } from "../../domain/models/scroll/scrollPercentage2D";
import type { UserSettings } from "../../domain/models/userSettings/userSettings";

/** 指定したindexのページへ移動 */
export const moveToIndexPage = (
  index: number,
  fileNavigator: FileNavigator,
  fileNavigatorSetter: FileNavigatorSetter,
  notificationSetter: NotificationSetter,
  scrollPercentage2D: ScrollPercentage2D,
  userSettings: UserSettings,
): void => {
  updateFileNavigator(index, fileNavigator, fileNavigatorSetter, notificationSetter);
  scrollPercentage2D.setStartPosition(userSettings.bookFormat);
  // スクロール処理は画像が生成されてから行うため、ここではスクロール位置だけを設定する
};

/* -------------------------------------------------------------------------- */

const updateFileNavigator = (
  index: number,
  fileNavigator: FileNavigator,
  fileNavigatorSetter: FileNavigatorSetter,
  notificationSetter: NotificationSetter,
): void => {
  const newFileNavigator = copyFileNavigatorWithCurrentIndex(fileNavigator, index);
  fileNavigatorSetter(newFileNavigator);
  showMessage(notificationSetter, getFileNavigatorProgress(fileNavigator));
};

const showMessage = (notificationSetter: NotificationSetter, message: string): void => {
  notificationSetter(showNotificationMessage(message));
};
