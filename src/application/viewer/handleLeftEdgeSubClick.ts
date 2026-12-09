import type { FileNavigator, FileNavigatorSetter } from "../../domain/models/file/fileNavigator";
import type { NotificationSetter } from "../../domain/models/notification/notification";
import type { ScrollPercentage2D } from "../../domain/models/scroll/scrollPercentage2D";
import type { UserSettings } from "../../domain/models/userSettings/userSettings";
import type { ViewerManager } from "../../domain/models/viewer/viewerManager";
import { goToPreviousPosition } from "./goToPreviousPosition";
import { goToRightPosition } from "./goToRightPosition";

/** ビューアの左端を右クリック */
export const handleLeftEdgeSubClick = (
  fileNavigator: FileNavigator,
  fileNavigatorSetter: FileNavigatorSetter,
  notificationSetter: NotificationSetter,
  scrollPercentage2D: ScrollPercentage2D,
  userSettings: UserSettings,
  viewerManager: ViewerManager,
): void => {
  if (userSettings.shouldAdvance) {
    goToPreviousPosition(
      fileNavigator,
      fileNavigatorSetter,
      notificationSetter,
      scrollPercentage2D,
      userSettings,
      viewerManager,
    );
    return;
  }
  goToRightPosition(
    fileNavigator,
    fileNavigatorSetter,
    notificationSetter,
    scrollPercentage2D,
    userSettings,
    viewerManager,
  );
};
