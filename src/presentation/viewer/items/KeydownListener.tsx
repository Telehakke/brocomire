import { onSettled } from "solid-js";
import { KeydownMonitor } from "../../../infrastructure/keyboard/keydownMonitor";
import {
  componentVisibilityStore,
  fileNavigatorState,
  notificationState,
  scrollPercentage2DState,
  userSettingsStore,
  viewerManagerState,
  zoomPercentageState,
} from "../../signals";

export const KeydownListener = (): null => {
  onSettled(() => {
    const keydownMonitor = new KeydownMonitor(
      () => componentVisibilityStore.value,
      fileNavigatorState.value,
      fileNavigatorState.setValue,
      notificationState.setValue,
      scrollPercentage2DState.value,
      () => userSettingsStore.value,
      viewerManagerState.value,
      zoomPercentageState.value,
      zoomPercentageState.setValue,
    );
    keydownMonitor.start();
    return (): void => keydownMonitor.end();
  });

  return null;
};
