import { ScrollPercentage2D } from "../../domain/models/scroll/scrollPercentage2D";
import type { ViewerManager } from "../../domain/models/viewer/viewerManager";

/** ユーザーがスクロール操作を行なっていれば、スクロールデータを更新 */
export const updateScrollPercentage2D = (
  scrollPercentage2D: ScrollPercentage2D,
  viewerManager: ViewerManager,
): void => {
  if (!viewerManager.isUserScrolled) return;

  viewerManager.isUserScrolled = false;
  scrollPercentage2D.setFromViewerManager(viewerManager);
};
