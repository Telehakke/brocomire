import type { JSX } from "@solidjs/web/jsx-runtime";
import { setZoomStep } from "../../../domain/models/userSettings/userSettings";
import {
  ZOOM_STEP_MAX,
  ZOOM_STEP_MIN,
  type ZoomStep,
} from "../../../domain/models/userSettings/valueObjects/zoomStep";
import { LocalStorageRepository } from "../../../infrastructure/userSettings/localStorageRepository";
import { Slider } from "../../components/Slider";
import { userSettingsStore } from "../../signals";

export const ZoomStepSlider = (): JSX.Element => {
  return (
    <Slider
      label={(v) => `ズームの増減率：${v}%`}
      min={ZOOM_STEP_MIN}
      max={ZOOM_STEP_MAX}
      step={5}
      defaultValue={userSettingsStore.value.zoomStep}
      onChange={handleChange}
    />
  );
};

/* -------------------------------------------------------------------------- */

const handleChange = (value: number): void => {
  userSettingsStore.setValue((v) =>
    setZoomStep(v, value as ZoomStep, new LocalStorageRepository()),
  );
};
