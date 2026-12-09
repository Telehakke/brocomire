import type { JSX } from "@solidjs/web/jsx-runtime";
import { setSharpeningFilterStrength } from "../../../domain/models/userSettings/userSettings";
import {
  SHARPENING_FILTER_STRENGTH_MAX,
  SHARPENING_FILTER_STRENGTH_MIN,
  type SharpeningFilterStrength,
} from "../../../domain/models/userSettings/valueObjects/sharpeningFilterStrength";
import { LocalStorageRepository } from "../../../infrastructure/userSettings/localStorageRepository";
import { Slider } from "../../components/Slider";
import { userSettingsStore } from "../../signals";

export const SharpeningFilterStrengthSlider = (): JSX.Element => {
  return (
    <Slider
      label={(v) => `フィルター強度：${v}`}
      min={SHARPENING_FILTER_STRENGTH_MIN}
      max={SHARPENING_FILTER_STRENGTH_MAX}
      defaultValue={userSettingsStore.value.sharpeningFilterStrength}
      onChange={handleChange}
    />
  );
};

/* -------------------------------------------------------------------------- */

const handleChange = (value: number): void => {
  userSettingsStore.setValue((v) =>
    setSharpeningFilterStrength(v, value as SharpeningFilterStrength, new LocalStorageRepository()),
  );
};
