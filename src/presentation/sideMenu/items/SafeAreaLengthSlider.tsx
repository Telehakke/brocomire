import type { JSX } from "@solidjs/web/jsx-runtime";
import { setSafeAreaLength } from "../../../domain/models/userSettings/userSettings";
import {
  SAFE_AREA_LENGTH_MAX,
  SAFE_AREA_LENGTH_MIN,
  type SafeAreaLength,
} from "../../../domain/models/userSettings/valueObjects/safeAreaLength";
import { LocalStorageRepository } from "../../../infrastructure/userSettings/localStorageRepository";
import { Slider } from "../../components/Slider";
import { userSettingsStore } from "../../signals";

export const SafeAreaLengthSlider = (): JSX.Element => {
  return (
    <Slider
      label={getLabel}
      min={SAFE_AREA_LENGTH_MIN}
      max={SAFE_AREA_LENGTH_MAX}
      defaultValue={userSettingsStore.value.safeAreaLength}
      onChange={handleChange}
    />
  );
};

/* -------------------------------------------------------------------------- */

const handleChange = (value: number): void => {
  userSettingsStore.setValue((v) =>
    setSafeAreaLength(v, value as SafeAreaLength, new LocalStorageRepository()),
  );
};

const getLabel = (value: number): string => {
  if (value === SAFE_AREA_LENGTH_MIN) return "セーフエリアの長さ：自動";
  return `セーフエリアの長さ：${value}px`;
};
