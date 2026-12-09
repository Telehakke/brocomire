import type { JSX } from "@solidjs/web/jsx-runtime";
import { setShouldShowInvertColorButton } from "../../../domain/models/userSettings/userSettings";
import type { ShouldShowInvertColorButton } from "../../../domain/models/userSettings/valueObjects/shouldShowInvertColorButton";
import { LocalStorageRepository } from "../../../infrastructure/userSettings/localStorageRepository";
import { Toggle } from "../../components/Toggle";
import { userSettingsStore } from "../../signals";

export const ShouldShowInvertColorButtonToggle = (): JSX.Element => {
  return (
    <Toggle
      label="色の反転ボタンを表示"
      checked={userSettingsStore.value.shouldShowInvertColorButton}
      onChange={handleChange}
    />
  );
};

/* -------------------------------------------------------------------------- */

const handleChange = (checked: boolean): void => {
  userSettingsStore.setValue((v) =>
    setShouldShowInvertColorButton(
      v,
      checked as ShouldShowInvertColorButton,
      new LocalStorageRepository(),
    ),
  );
};
