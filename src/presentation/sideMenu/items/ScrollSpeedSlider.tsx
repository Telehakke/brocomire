import type { JSX } from "@solidjs/web/jsx-runtime";
import { setScrollSpeed } from "../../../domain/models/userSettings/userSettings";
import {
  SCROLL_SPEED_MAX,
  SCROLL_SPEED_MIN,
  type ScrollSpeed,
} from "../../../domain/models/userSettings/valueObjects/scrollSpeed";
import { LocalStorageRepository } from "../../../infrastructure/userSettings/localStorageRepository";
import { Slider } from "../../components/Slider";
import { userSettingsStore } from "../../signals";

export const ScrollSpeedSlider = (): JSX.Element => {
  return (
    <Slider
      label={(v) => `垂直・水平スクロール速度：${v}倍`}
      min={SCROLL_SPEED_MIN}
      max={SCROLL_SPEED_MAX}
      defaultValue={userSettingsStore.value.scrollSpeed}
      onChange={handleChange}
    />
  );
};

/* -------------------------------------------------------------------------- */

const handleChange = (value: number): void => {
  userSettingsStore.setValue((v) =>
    setScrollSpeed(v, value as ScrollSpeed, new LocalStorageRepository()),
  );
};
