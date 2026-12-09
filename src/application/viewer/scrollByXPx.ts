import type { UserSettings } from "../../domain/models/userSettings/userSettings";
import type { ViewerManager } from "../../domain/models/viewer/viewerManager";

/** 現在の位置からさらにピクセル値で指定した位置に水平スクロール */
export const scrollByXPx = (
  amount: number,
  userSettings: UserSettings,
  viewerManager: ViewerManager,
): void => {
  viewerManager.scrollByPx(amount * userSettings.scrollSpeed, 0);
  viewerManager.isUserScrolled = true;
};
