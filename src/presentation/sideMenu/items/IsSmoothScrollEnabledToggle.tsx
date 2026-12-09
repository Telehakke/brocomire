import type { JSX } from "@solidjs/web/jsx-runtime";
import { setIsSmoothScrollEnabled } from "../../../domain/models/userSettings/userSettings";
import type { IsSmoothScrollEnabled } from "../../../domain/models/userSettings/valueObjects/isSmoothScrollEnabled";
import { LocalStorageRepository } from "../../../infrastructure/userSettings/localStorageRepository";
import { Toggle } from "../../components/Toggle";
import { userSettingsStore } from "../../signals";

export const IsSmoothScrollEnabledToggle = (): JSX.Element => {
  return (
    <Toggle
      label="滑らかスクロールの有効化"
      checked={userSettingsStore.value.isSmoothScrollEnabled}
      onChange={handleChange}
    />
  );
};

/* -------------------------------------------------------------------------- */

const handleChange = (checked: boolean): void => {
  userSettingsStore.setValue((v) =>
    setIsSmoothScrollEnabled(v, checked as IsSmoothScrollEnabled, new LocalStorageRepository()),
  );
};
