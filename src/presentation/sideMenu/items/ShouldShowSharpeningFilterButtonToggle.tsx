import type { JSX } from "@solidjs/web/jsx-runtime";
import { setShouldShowSharpeningFilterButton } from "../../../domain/models/userSettings/userSettings";
import type { ShouldShowSharpeningFilterButton } from "../../../domain/models/userSettings/valueObjects/shouldShowSharpeningFilterButton";
import { LocalStorageRepository } from "../../../infrastructure/userSettings/localStorageRepository";
import { Toggle } from "../../components/Toggle";
import { userSettingsStore } from "../../signals";

export const ShouldShowSharpeningFilterButtonToggle = (): JSX.Element => {
  return (
    <Toggle
      label="先鋭化フィルターボタンを表示"
      checked={userSettingsStore.value.shouldShowSharpeningFilterButton}
      onChange={handleChange}
    />
  );
};

/* -------------------------------------------------------------------------- */

const handleChange = (checked: boolean): void => {
  userSettingsStore.setValue((v) =>
    setShouldShowSharpeningFilterButton(
      v,
      checked as ShouldShowSharpeningFilterButton,
      new LocalStorageRepository(),
    ),
  );
};
