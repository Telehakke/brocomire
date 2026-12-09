import {
  getFileNavigatorProgress,
  hasNextFile,
  incrementCurrentIndex,
  type FileNavigator,
  type FileNavigatorSetter,
} from "../../domain/models/file/fileNavigator";
import {
  showNotificationMessage,
  type NotificationSetter,
} from "../../domain/models/notification/notification";
import type { ScrollPercentage2D } from "../../domain/models/scroll/scrollPercentage2D";
import type { UserSettings } from "../../domain/models/userSettings/userSettings";

/** 次のページへ移動 */
export const moveToNextPage = (
  fileNavigator: FileNavigator,
  fileNavigatorSetter: FileNavigatorSetter,
  notificationSetter: NotificationSetter,
  scrollPercentage2D: ScrollPercentage2D,
  userSettings: UserSettings,
): void => {
  if (!hasNextFile(fileNavigator)) return;

  const { bookFormat, displayMode } = userSettings;
  const newFileNavigator = incrementCurrentIndex(fileNavigator, displayMode);
  fileNavigatorSetter(newFileNavigator);
  notificationSetter(showNotificationMessage(getFileNavigatorProgress(newFileNavigator)));
  scrollPercentage2D.setStartPosition(bookFormat);
  // スクロール処理は画像が生成されてから行うため、ここではスクロール位置だけを設定する
};
