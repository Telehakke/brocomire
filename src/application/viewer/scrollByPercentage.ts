import { ScrollPercentage2D } from "../../domain/models/scroll/scrollPercentage2D";
import type { ViewerManager } from "../../domain/models/viewer/viewerManager";

/** 現在の位置からさらにパーセント単位で指定した位置にスクロール */
export const scrollByPercentage = (
  x: number,
  y: number,
  scrollPercentage2D: ScrollPercentage2D,
  viewerManager: ViewerManager,
): void => {
  scrollPercentage2D.add(x, y);
  viewerManager.scrollToPercentage(scrollPercentage2D.x, scrollPercentage2D.y);
  viewerManager.isUserScrolled = true;
};
