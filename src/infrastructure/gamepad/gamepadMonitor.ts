import { goToLeftPosition } from "../../application/viewer/goToLeftPosition";
import { goToRightPosition } from "../../application/viewer/goToRightPosition";
import { scrollByPercentage } from "../../application/viewer/scrollByPercentage";
import { zoomIn } from "../../application/viewer/zoomIn";
import { zoomOut } from "../../application/viewer/zoomOut";
import type { FileNavigator, FileNavigatorSetter } from "../../domain/models/file/fileNavigator";
import type { NotificationSetter } from "../../domain/models/notification/notification";
import type { ScrollPercentage2D } from "../../domain/models/scroll/scrollPercentage2D";
import type { UserSettings } from "../../domain/models/userSettings/userSettings";
import type { ViewerManager } from "../../domain/models/viewer/viewerManager";
import type { ZoomPercentage, ZoomPercentageSetter } from "../../domain/models/zoom/zoomPercentage";

export class GamepadMonitor {
  private readonly fileNavigator: () => FileNavigator;
  private readonly fileNavigatorSetter: FileNavigatorSetter;
  private readonly notificationSetter: NotificationSetter;
  private readonly scrollPercentage2D: () => ScrollPercentage2D;
  private readonly userSettings: () => UserSettings;
  private readonly viewerManager: () => ViewerManager;
  private readonly zoomPercentage: () => ZoomPercentage;
  private readonly zoomPercentageSetter: ZoomPercentageSetter;
  private readonly prevPressed: boolean[];

  constructor(
    fileNavigator: () => FileNavigator,
    fileNavigatorSetter: FileNavigatorSetter,
    notificationSetter: NotificationSetter,
    scrollPercentage2D: () => ScrollPercentage2D,
    userSettings: () => UserSettings,
    viewerManager: () => ViewerManager,
    zoomPercentage: () => ZoomPercentage,
    zoomPercentageSetter: ZoomPercentageSetter,
  ) {
    this.fileNavigator = fileNavigator;
    this.fileNavigatorSetter = fileNavigatorSetter;
    this.notificationSetter = notificationSetter;
    this.scrollPercentage2D = scrollPercentage2D;
    this.userSettings = userSettings;
    this.viewerManager = viewerManager;
    this.zoomPercentage = zoomPercentage;
    this.zoomPercentageSetter = zoomPercentageSetter;
    this.prevPressed = [];
  }

  /** ゲームパッドの監視を開始 */
  start(): void {
    window.addEventListener("gamepadconnected", this.handleGamepadEvent);
  }

  /** ゲームパッドの監視を終了 */
  end(): void {
    window.removeEventListener("gamepadconnected", this.handleGamepadEvent);
  }

  private handleGamepadEvent = (ev: GamepadEvent): void => {
    const gamepad = navigator.getGamepads()[ev.gamepad.index];
    this.handleButtonPress(
      gamepad,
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
    );
    this.handleLeftStickTilt(gamepad, (x, y) =>
      scrollByPercentage(x, y, this.scrollPercentage2D(), this.viewerManager()),
    );
    requestAnimationFrame(() => this.handleGamepadEvent(ev));
  };

  private handleButtonPress = (
    gamepad: Gamepad | null,
    handleUpPress: () => void,
    handleDownPress: () => void,
    handleLeftPress: () => void,
    handleRightPress: () => void,
  ): void => {
    if (gamepad == null) return;

    gamepad.buttons.forEach((b, i) => {
      // ボタンを押したら1度だけ処理を実行する
      if (b.pressed && !this.prevPressed[i]) {
        switch (i) {
          case 12:
            handleUpPress();
            break;
          case 13:
            handleDownPress();
            break;
          case 14:
            handleLeftPress();
            break;
          case 15:
            handleRightPress();
            break;
        }
      }
      this.prevPressed[i] = b.pressed;
    });
  };

  private handleLeftStickTilt = (
    gamepad: Gamepad | null,
    callback: (x: number, y: number) => void,
  ): void => {
    gamepad?.axes.forEach((a, i) => {
      if (!this.isTilt(a)) return;
      switch (i) {
        case 0:
          callback(a * 2, 0);
          break;
        case 1:
          callback(0, a * 2);
          break;
      }
    });
  };

  private isTilt = (value: number): boolean => {
    return value <= -0.1 || 0.1 <= value;
  };
}
