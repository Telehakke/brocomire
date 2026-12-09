import { onSettled } from "solid-js";
import { LandscapeMonitor } from "../../../infrastructure/device/landscapeMonitor";
import { isLandscapeState } from "../../signals";

export const LandscapeListener = (): null => {
  onSettled(() => {
    const landscapeMonitor = new LandscapeMonitor((v) => isLandscapeState.setValue(v));
    landscapeMonitor.start();
    landscapeMonitor.update();
    return (): void => landscapeMonitor.end();
  });

  return null;
};
