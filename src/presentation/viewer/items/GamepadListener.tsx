import { onSettled } from "solid-js";
import { GamepadMonitor } from "../../../infrastructure/gamepad/gamepadMonitor";
import {
  fileNavigatorState,
  notificationState,
  scrollPercentage2DState,
  userSettingsStore,
  viewerManagerState,
  zoomPercentageState,
} from "../../signals";

export const GamepadListener = (): null => {
  onSettled(() => {
    const gamepadMonitor = new GamepadMonitor(
      fileNavigatorState.value,
      fileNavigatorState.setValue,
      notificationState.setValue,
      scrollPercentage2DState.value,
      () => userSettingsStore.value,
      viewerManagerState.value,
      zoomPercentageState.value,
      zoomPercentageState.setValue,
    );
    gamepadMonitor.start();
    return (): void => gamepadMonitor.end();
  });

  return null;
};
