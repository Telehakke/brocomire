import type { FileNavigator, FileNavigatorSetter } from "../../domain/models/file/fileNavigator";
import type { NotificationSetter } from "../../domain/models/notification/notification";
import type { ScrollPercentage2D } from "../../domain/models/scroll/scrollPercentage2D";
import type { UserSettings } from "../../domain/models/userSettings/userSettings";
import type { ViewerManager } from "../../domain/models/viewer/viewerManager";
import { goToLeftPosition } from "./goToLeftPosition";
import { goToNextPosition } from "./goToNextPosition";

/** ビューアの左端をクリック */
export const handleLeftEdgeClick = (
  fileNavigator: FileNavigator,
  fileNavigatorSetter: FileNavigatorSetter,
  notificationSetter: NotificationSetter,
  scrollPercentage2D: ScrollPercentage2D,
  userSettings: UserSettings,
  viewerManager: ViewerManager,
): void => {
  if (userSettings.shouldAdvance) {
    goToNextPosition(
      fileNavigator,
      fileNavigatorSetter,
      notificationSetter,
      scrollPercentage2D,
      userSettings,
      viewerManager,
    );
    return;
  }
  goToLeftPosition(
    fileNavigator,
    fileNavigatorSetter,
    notificationSetter,
    scrollPercentage2D,
    userSettings,
    viewerManager,
  );
};
