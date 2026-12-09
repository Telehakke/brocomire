import type { JSX } from "@solidjs/web/jsx-runtime";
import { setShouldShowClock } from "../../../domain/models/userSettings/userSettings";
import type { ShouldShowClock } from "../../../domain/models/userSettings/valueObjects/shouldShowClock";
import { LocalStorageRepository } from "../../../infrastructure/userSettings/localStorageRepository";
import { Toggle } from "../../components/Toggle";
import { userSettingsStore } from "../../signals";

export const ShouldShowClockToggle = (): JSX.Element => {
  return (
    <Toggle
      label="時計を常に表示"
      checked={userSettingsStore.value.shouldShowClock}
      onChange={handleChange}
    />
  );
};

/* -------------------------------------------------------------------------- */

const handleChange = (checked: boolean): void => {
  userSettingsStore.setValue((v) =>
    setShouldShowClock(v, checked as ShouldShowClock, new LocalStorageRepository()),
  );
};
