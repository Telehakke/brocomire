import type { ComponentVisibility } from "../../application/appState/componentVisibility";
import { goToLeftPosition } from "../../application/viewer/goToLeftPosition";
import { goToRightPosition } from "../../application/viewer/goToRightPosition";
import { zoomIn } from "../../application/viewer/zoomIn";
import { zoomOut } from "../../application/viewer/zoomOut";
import type { FileNavigator, FileNavigatorSetter } from "../../domain/models/file/fileNavigator";
import type { NotificationSetter } from "../../domain/models/notification/notification";
import type { ScrollPercentage2D } from "../../domain/models/scroll/scrollPercentage2D";
import type { UserSettings } from "../../domain/models/userSettings/userSettings";
import type { ViewerManager } from "../../domain/models/viewer/viewerManager";
import type { ZoomPercentage, ZoomPercentageSetter } from "../../domain/models/zoom/zoomPercentage";

export class KeydownMonitor {
  private readonly componentVisibility: () => ComponentVisibility;
  private readonly fileNavigator: () => FileNavigator;
  private readonly fileNavigatorSetter: FileNavigatorSetter;
  private readonly notificationSetter: NotificationSetter;
  private readonly scrollPercentage2D: () => ScrollPercentage2D;
  private readonly userSettings: () => UserSettings;
  private readonly viewerManager: () => ViewerManager;
  private readonly zoomPercentage: () => ZoomPercentage;
  private readonly zoomPercentageSetter: ZoomPercentageSetter;

  constructor(
    componentVisibility: () => ComponentVisibility,
    fileNavigator: () => FileNavigator,
    fileNavigatorSetter: FileNavigatorSetter,
    notificationSetter: NotificationSetter,
    scrollPercentage2D: () => ScrollPercentage2D,
    userSettings: () => UserSettings,
    viewerManager: () => ViewerManager,
    zoomPercentage: () => ZoomPercentage,
    zoomPercentageSetter: ZoomPercentageSetter,
  ) {
    this.componentVisibility = componentVisibility;
    this.fileNavigator = fileNavigator;
    this.fileNavigatorSetter = fileNavigatorSetter;
    this.notificationSetter = notificationSetter;
    this.scrollPercentage2D = scrollPercentage2D;
    this.userSettings = userSettings;
    this.viewerManager = viewerManager;
    this.zoomPercentage = zoomPercentage;
    this.zoomPercentageSetter = zoomPercentageSetter;
  }

  /** キーダウンの監視を開始 */
  start(): void {
    document.body.addEventListener("keydown", this.handleKeyDown);
  }

  /** キーダウンの監視を終了 */
  end(): void {
    document.body.removeEventListener("keydown", this.handleKeyDown);
  }

  private handleKeyDown = (ev: KeyboardEvent): void => {
    const { onSideMenu, onPageNavigation } = this.componentVisibility();
    if (onSideMenu || onPageNavigation) return;

    this._handleKeyDown(
      ev,
      () =>
        goToLeftPosition(
          this.fileNavigator(),
          this.fileNavigatorSetter,
          this.notificationSetter,
          this.scrollPercentage2D(),
          this.userSettings(),
          this.viewerManager(),
        ),
      () =>
        goToRightPosition(
          this.fileNavigator(),
          this.fileNavigatorSetter,
          this.notificationSetter,
          this.scrollPercentage2D(),
          this.userSettings(),
          this.viewerManager(),
        ),
      () =>
        zoomIn(
          this.notificationSetter,
          this.scrollPercentage2D(),
          this.userSettings(),
          this.viewerManager(),
          this.zoomPercentage(),
          this.zoomPercentageSetter,
        ),
      () =>
        zoomOut(
          this.notificationSetter,
          this.scrollPercentage2D(),
          this.userSettings(),
          this.viewerManager(),
          this.zoomPercentage(),
          this.zoomPercentageSetter,
        ),
    );
  };

  private _handleKeyDown(
    ev: KeyboardEvent,
    arrowLeft: () => void,
    arrowRight: () => void,
    arrowUp: () => void,
    arrowDown: () => void,
  ): void {
    switch (ev.code) {
      case "ArrowLeft":
        ev.preventDefault(); // ブラウザのデフォルトの振る舞いを無効化
        arrowLeft();
        break;
      case "ArrowRight":
        ev.preventDefault();
        arrowRight();
        break;
      case "ArrowUp":
        ev.preventDefault();
        arrowUp();
        break;
      case "ArrowDown":
        ev.preventDefault();
        arrowDown();
        break;
    }
  }
}
