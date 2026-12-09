import type { JSX } from "@solidjs/web/jsx-runtime";
import { setShouldShowFullscreenButton } from "../../../domain/models/userSettings/userSettings";
import type { ShouldShowFullscreenButton } from "../../../domain/models/userSettings/valueObjects/shouldShowFullscreenButton";
import { LocalStorageRepository } from "../../../infrastructure/userSettings/localStorageRepository";
import { Toggle } from "../../components/Toggle";
import { userSettingsStore } from "../../signals";

export const ShouldShowFullscreenButtonToggle = (): JSX.Element => {
  return (
    <Toggle
      label="全画面ボタンを表示"
      checked={userSettingsStore.value.shouldShowFullscreenButton}
      onChange={handleChange}
    />
  );
};

/* -------------------------------------------------------------------------- */

const handleChange = (checked: boolean): void => {
  userSettingsStore.setValue((v) =>
    setShouldShowFullscreenButton(
      v,
      checked as ShouldShowFullscreenButton,
      new LocalStorageRepository(),
    ),
  );
};
