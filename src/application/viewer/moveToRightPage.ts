import type { FileNavigator, FileNavigatorSetter } from "../../domain/models/file/fileNavigator";
import type { NotificationSetter } from "../../domain/models/notification/notification";
import type { ScrollPercentage2D } from "../../domain/models/scroll/scrollPercentage2D";
import type { UserSettings } from "../../domain/models/userSettings/userSettings";
import { BookFormatEnum } from "../../domain/models/userSettings/valueObjects/bookFormat";
import { exhaustiveCheck } from "../../shared/exhaustiveCheck";
import { moveToNextPage } from "./moveToNextPage";
import { moveToPreviousPage } from "./moveToPreviousPage";

/** 右側のページへ移動 */
export const moveToRightPage = (
  fileNavigator: FileNavigator,
  fileNavigatorSetter: FileNavigatorSetter,
  notificationSetter: NotificationSetter,
  scrollPercentage2D: ScrollPercentage2D,
  userSettings: UserSettings,
): void => {
  const { bookFormat } = userSettings;
  switch (bookFormat) {
    case BookFormatEnum.vertical:
      moveToPreviousPage(
        fileNavigator,
        fileNavigatorSetter,
        notificationSetter,
        scrollPercentage2D,
        userSettings,
      );
      break;
    case BookFormatEnum.horizontal:
      moveToNextPage(
        fileNavigator,
        fileNavigatorSetter,
        notificationSetter,
        scrollPercentage2D,
        userSettings,
      );
      break;
    default:
      exhaustiveCheck(bookFormat);
  }
};
