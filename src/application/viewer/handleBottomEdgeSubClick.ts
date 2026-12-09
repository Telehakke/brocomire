import type { FileNavigator, FileNavigatorSetter } from "../../domain/models/file/fileNavigator";
import type { NotificationSetter } from "../../domain/models/notification/notification";
import type { ScrollPercentage2D } from "../../domain/models/scroll/scrollPercentage2D";
import type { UserSettings } from "../../domain/models/userSettings/userSettings";
import type { ViewerManager } from "../../domain/models/viewer/viewerManager";
import { goToPreviousPosition } from "./goToPreviousPosition";

/** ビューアの下端を右クリック */
export const handleBottomEdgeSubClick = (
  fileNavigator: FileNavigator,
  fileNavigatorSetter: FileNavigatorSetter,
  notificationSetter: NotificationSetter,
  scrollPercentage2D: ScrollPercentage2D,
  userSettings: UserSettings,
  viewerManager: ViewerManager,
): void => {
  goToPreviousPosition(
    fileNavigator,
    fileNavigatorSetter,
    notificationSetter,
    scrollPercentage2D,
    userSettings,
    viewerManager,
  );
};
