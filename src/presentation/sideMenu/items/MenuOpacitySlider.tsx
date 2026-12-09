import type { JSX } from "@solidjs/web/jsx-runtime";
import { setMenuOpacity } from "../../../domain/models/userSettings/userSettings";
import {
  MENU_OPACITY_MAX,
  MENU_OPACITY_MIN,
  type MenuOpacity,
} from "../../../domain/models/userSettings/valueObjects/menuOpacity";
import { LocalStorageRepository } from "../../../infrastructure/userSettings/localStorageRepository";
import { Slider } from "../../components/Slider";
import { userSettingsStore } from "../../signals";

export const MenuOpacitySlider = (): JSX.Element => {
  return (
    <Slider
      label={(v) => `表示の不透明度：${v}%`}
      min={MENU_OPACITY_MIN}
      max={MENU_OPACITY_MAX}
      step={5}
      defaultValue={userSettingsStore.value.menuOpacity}
      onChange={handleChange}
    />
  );
};

/* -------------------------------------------------------------------------- */

const handleChange = (value: number): void => {
  userSettingsStore.setValue((v) =>
    setMenuOpacity(v, value as MenuOpacity, new LocalStorageRepository()),
  );
};
