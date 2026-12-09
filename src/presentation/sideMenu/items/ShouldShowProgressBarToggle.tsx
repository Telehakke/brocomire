import type { JSX } from "@solidjs/web/jsx-runtime";
import { setShouldShowProgressBar } from "../../../domain/models/userSettings/userSettings";
import type { ShouldShowProgressBar } from "../../../domain/models/userSettings/valueObjects/shouldShowProgressBar";
import { LocalStorageRepository } from "../../../infrastructure/userSettings/localStorageRepository";
import { Toggle } from "../../components/Toggle";
import { userSettingsStore } from "../../signals";

export const ShouldShowProgressBarToggle = (): JSX.Element => {
  return (
    <Toggle
      label="プログレスバーを常に表示"
      checked={userSettingsStore.value.shouldShowProgressBar}
      onChange={handleChange}
    />
  );
};

/* -------------------------------------------------------------------------- */

const handleChange = (checked: boolean): void => {
  userSettingsStore.setValue((v) =>
    setShouldShowProgressBar(v, checked as ShouldShowProgressBar, new LocalStorageRepository()),
  );
};
