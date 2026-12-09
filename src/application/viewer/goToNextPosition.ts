import type { FileNavigator, FileNavigatorSetter } from "../../domain/models/file/fileNavigator";
import type { NotificationSetter } from "../../domain/models/notification/notification";
import { ScrollPercentage2D } from "../../domain/models/scroll/scrollPercentage2D";
import type { UserSettings } from "../../domain/models/userSettings/userSettings";
import type { ViewerManager } from "../../domain/models/viewer/viewerManager";
import { moveToNextPage } from "./moveToNextPage";
import { updateScrollPercentage2D } from "./updateScrollPercentage2D";

/** 次へ進む */
export const goToNextPosition = (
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
    scrollPercentage2D.canMoveToNextPage(
      bookFormat,
      viewerManager.canScrollX(),
      viewerManager.canScrollY(),
    )
  ) {
    moveToNextPage(
      fileNavigator,
      fileNavigatorSetter,
      notificationSetter,
      scrollPercentage2D,
      userSettings,
    );
    return;
  }

  scrollPercentage2D.setNextPosition(bookFormat, scrollStepCount, viewerManager.canScrollY());
  viewerManager.scrollToPercentage(scrollPercentage2D.x, scrollPercentage2D.y);
};
