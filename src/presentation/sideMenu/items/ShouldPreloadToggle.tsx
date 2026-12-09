import type { JSX } from "@solidjs/web/jsx-runtime";
import { setShouldPreload } from "../../../domain/models/userSettings/userSettings";
import type { ShouldPreload } from "../../../domain/models/userSettings/valueObjects/shouldPreload";
import { LocalStorageRepository } from "../../../infrastructure/userSettings/localStorageRepository";
import { Toggle } from "../../components/Toggle";
import { userSettingsStore } from "../../signals";

export const ShouldPreloadToggle = (): JSX.Element => {
  return (
    <Toggle
      label="先読みの有効化"
      checked={userSettingsStore.value.shouldPreload}
      onChange={handleChange}
    />
  );
};

/* -------------------------------------------------------------------------- */

const handleChange = (checked: boolean): void => {
  userSettingsStore.setValue((v) =>
    setShouldPreload(v, checked as ShouldPreload, new LocalStorageRepository()),
  );
};
