import type { JSX } from "@solidjs/web/jsx-runtime";
import { setShouldAdvance } from "../../../domain/models/userSettings/userSettings";
import type { ShouldAdvance } from "../../../domain/models/userSettings/valueObjects/shouldAdvance";
import { LocalStorageRepository } from "../../../infrastructure/userSettings/localStorageRepository";
import { Toggle } from "../../components/Toggle";
import { userSettingsStore } from "../../signals";

export const ShouldAdvanceToggle = (): JSX.Element => {
  return (
    <Toggle
      label="左右タップで進む"
      checked={userSettingsStore.value.shouldAdvance}
      onChange={handleChange}
    />
  );
};

/* -------------------------------------------------------------------------- */

const handleChange = (checked: boolean): void => {
  userSettingsStore.setValue((v) =>
    setShouldAdvance(v, checked as ShouldAdvance, new LocalStorageRepository()),
  );
};
