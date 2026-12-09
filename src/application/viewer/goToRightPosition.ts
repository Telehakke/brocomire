import type { FileNavigator, FileNavigatorSetter } from "../../domain/models/file/fileNavigator";
import type { NotificationSetter } from "../../domain/models/notification/notification";
import type { ScrollPercentage2D } from "../../domain/models/scroll/scrollPercentage2D";
import type { UserSettings } from "../../domain/models/userSettings/userSettings";
import { BookFormatEnum } from "../../domain/models/userSettings/valueObjects/bookFormat";
import type { ViewerManager } from "../../domain/models/viewer/viewerManager";
import { exhaustiveCheck } from "../../shared/exhaustiveCheck";
import { goToNextPosition } from "./goToNextPosition";
import { goToPreviousPosition } from "./goToPreviousPosition";

/** 右側へ進む */
export const goToRightPosition = (
  fileNavigator: FileNavigator,
  fileNavigatorSetter: FileNavigatorSetter,
  notificationSetter: NotificationSetter,
  scrollPercentage2D: ScrollPercentage2D,
  userSettings: UserSettings,
  viewerManager: ViewerManager,
): void => {
  const { bookFormat } = userSettings;
  switch (bookFormat) {
    case BookFormatEnum.vertical:
      goToPreviousPosition(
        fileNavigator,
        fileNavigatorSetter,
        notificationSetter,
        scrollPercentage2D,
        userSettings,
        viewerManager,
      );
      break;
    case BookFormatEnum.horizontal:
      goToNextPosition(
        fileNavigator,
        fileNavigatorSetter,
        notificationSetter,
        scrollPercentage2D,
        userSettings,
        viewerManager,
      );
      break;
    default:
      exhaustiveCheck(bookFormat);
  }
};
