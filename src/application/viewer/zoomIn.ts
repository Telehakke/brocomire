import {
  showNotificationMessage,
  type NotificationSetter,
} from "../../domain/models/notification/notification";
import type { ScrollPercentage2D } from "../../domain/models/scroll/scrollPercentage2D";
import type { UserSettings } from "../../domain/models/userSettings/userSettings";
import type { ViewerManager } from "../../domain/models/viewer/viewerManager";
import {
  addZoomPercentage,
  ZOOM_PERCENTAGE_MAX,
  type ZoomPercentage,
  type ZoomPercentageSetter,
} from "../../domain/models/zoom/zoomPercentage";
import { updateScrollPercentage2D } from "./updateScrollPercentage2D";

/** 拡大 */
export const zoomIn = (
  notificationSetter: NotificationSetter,
  scrollPercentage2D: ScrollPercentage2D,
  userSettings: UserSettings,
  viewerManager: ViewerManager,
  zoomPercentage: ZoomPercentage,
  zoomPercentageSetter: ZoomPercentageSetter,
): void => {
  if (zoomPercentage === ZOOM_PERCENTAGE_MAX) return;

  updateScrollPercentage2D(scrollPercentage2D, viewerManager);
  const newZoomPercentage = addZoomPercentage(zoomPercentage, userSettings.zoomStep);
  zoomPercentageSetter(newZoomPercentage);
  notificationSetter(showNotificationMessage(`${newZoomPercentage}%`));
};
