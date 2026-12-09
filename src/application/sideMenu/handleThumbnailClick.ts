import type { FileNavigator, FileNavigatorSetter } from "../../domain/models/file/fileNavigator";
import type { NotificationSetter } from "../../domain/models/notification/notification";
import type { ScrollPercentage2D } from "../../domain/models/scroll/scrollPercentage2D";
import type { UserSettings } from "../../domain/models/userSettings/userSettings";
import {
  createZoomPercentage,
  ZOOM_PERCENTAGE_MIN,
  type ZoomPercentageSetter,
} from "../../domain/models/zoom/zoomPercentage";
import {
  componentVisibilityDefault,
  type ComponentVisibilitySetter,
} from "../appState/componentVisibility";
import { moveToIndexPage } from "../viewer/moveToIndexPage";

/** サムネイルをクリックすると実行される処理 */
export const handleThumbnailClick = (
  componentVisibilitySetter: ComponentVisibilitySetter,
  fileNavigator: FileNavigator,
  fileNavigatorSetter: FileNavigatorSetter,
  index: number,
  notificationSetter: NotificationSetter,
  scrollPercentage2D: ScrollPercentage2D,
  userSettings: UserSettings,
  zoomPercentageSetter: ZoomPercentageSetter,
): void => {
  moveToIndexPage(
    index,
    fileNavigator,
    fileNavigatorSetter,
    notificationSetter,
    scrollPercentage2D,
    userSettings,
  );
  componentVisibilitySetter({
    ...componentVisibilityDefault,
    menu: "fade-out",
    onPageNavigation: true,
    onViewer: true,
  });
  zoomPercentageSetter(createZoomPercentage(ZOOM_PERCENTAGE_MIN));
};
