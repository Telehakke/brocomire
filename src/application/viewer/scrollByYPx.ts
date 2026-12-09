import type { UserSettings } from "../../domain/models/userSettings/userSettings";
import type { ViewerManager } from "../../domain/models/viewer/viewerManager";

/** 現在の位置からさらにピクセル値で指定した位置に垂直スクロール */
export const scrollByYPx = (
  amount: number,
  userSettings: UserSettings,
  viewerManager: ViewerManager,
): void => {
  viewerManager.scrollByPx(0, amount * userSettings.scrollSpeed);
  viewerManager.isUserScrolled = true;
};
