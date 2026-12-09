import type { JSX } from "@solidjs/web/jsx-runtime";
import { setShouldShowBookmarkButton } from "../../../domain/models/userSettings/userSettings";
import type { ShouldShowBookmarkButton } from "../../../domain/models/userSettings/valueObjects/shouldShowBookmarkButton";
import { LocalStorageRepository } from "../../../infrastructure/userSettings/localStorageRepository";
import { Toggle } from "../../components/Toggle";
import { userSettingsStore } from "../../signals";

export const ShouldShowBookmarkButtonToggle = (): JSX.Element => {
  return (
    <Toggle
      label="しおりボタンを表示"
      checked={userSettingsStore.value.shouldShowBookmarkButton}
      onChange={handleChange}
    />
  );
};

/* -------------------------------------------------------------------------- */

const handleChange = (checked: boolean): void => {
  userSettingsStore.setValue((v) =>
    setShouldShowBookmarkButton(
      v,
      checked as ShouldShowBookmarkButton,
      new LocalStorageRepository(),
    ),
  );
};
