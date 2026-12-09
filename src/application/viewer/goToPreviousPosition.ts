import type { FileNavigator, FileNavigatorSetter } from "../../domain/models/file/fileNavigator";
import type { NotificationSetter } from "../../domain/models/notification/notification";
import { ScrollPercentage2D } from "../../domain/models/scroll/scrollPercentage2D";
import type { UserSettings } from "../../domain/models/userSettings/userSettings";
import type { ViewerManager } from "../../domain/models/viewer/viewerManager";
import { moveToPreviousPage } from "./moveToPreviousPage";
import { updateScrollPercentage2D } from "./updateScrollPercentage2D";

/** 前へ戻る */
export const goToPreviousPosition = (
  fileNavigator: FileNavigator,
  fileNavigatorSetter: FileNavigatorSetter,
  notificationSetter: NotificationSetter,
  scrollPercentage2D: ScrollPercentage2D,
  userSettings: UserSettings,
  viewerManager: ViewerManager,
): void => {
  updateScrollPercentage2D(scrollPercentage2D, viewerManager);

  const { bookFormat, scrollStepCount } = userSettings;
  if (
    scrollPercentage2D.canMoveToPreviousPage(
      bookFormat,
      viewerManager.canScrollX(),
      viewerManager.canScrollY(),
    )
  ) {
    moveToPreviousPage(
      fileNavigator,
      fileNavigatorSetter,
      notificationSetter,
      scrollPercentage2D,
      userSettings,
    );
    return;
  }

  scrollPercentage2D.setPreviousPosition(bookFormat, scrollStepCount, viewerManager.canScrollY());
  viewerManager.scrollToPercentage(scrollPercentage2D.x, scrollPercentage2D.y);
};
