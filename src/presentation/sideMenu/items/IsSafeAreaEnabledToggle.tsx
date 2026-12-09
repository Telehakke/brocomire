import type { JSX } from "@solidjs/web/jsx-runtime";
import { setIsSafeAreaEnabled } from "../../../domain/models/userSettings/userSettings";
import type { IsSafeAreaEnabled } from "../../../domain/models/userSettings/valueObjects/isSafeAreaEnabled";
import { LocalStorageRepository } from "../../../infrastructure/userSettings/localStorageRepository";
import { Toggle } from "../../components/Toggle";
import { userSettingsStore } from "../../signals";

export const IsSafeAreaEnabledToggle = (): JSX.Element => {
  return (
    <Toggle
      label="セーフエリアの有効化"
      checked={userSettingsStore.value.isSafeAreaEnabled}
      onChange={handleChange}
    />
  );
};

/* -------------------------------------------------------------------------- */

const handleChange = (checked: boolean): void => {
  userSettingsStore.setValue((v) =>
    setIsSafeAreaEnabled(v, checked as IsSafeAreaEnabled, new LocalStorageRepository()),
  );
};
