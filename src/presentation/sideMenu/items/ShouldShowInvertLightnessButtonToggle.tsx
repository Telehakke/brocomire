import type { JSX } from "@solidjs/web/jsx-runtime";
import { setShouldShowInvertLightnessButton } from "../../../domain/models/userSettings/userSettings";
import type { ShouldShowInvertLightnessButton } from "../../../domain/models/userSettings/valueObjects/shouldShowInvertLightnessButton";
import { LocalStorageRepository } from "../../../infrastructure/userSettings/localStorageRepository";
import { Toggle } from "../../components/Toggle";
import { userSettingsStore } from "../../signals";

export const ShouldShowInvertLightnessButtonToggle = (): JSX.Element => {
  return (
    <Toggle
      label="明度の反転ボタンを表示"
      checked={userSettingsStore.value.shouldShowInvertLightnessButton}
      onChange={handleChange}
    />
  );
};

/* -------------------------------------------------------------------------- */

const handleChange = (checked: boolean): void => {
  userSettingsStore.setValue((v) =>
    setShouldShowInvertLightnessButton(
      v,
      checked as ShouldShowInvertLightnessButton,
      new LocalStorageRepository(),
    ),
  );
};
