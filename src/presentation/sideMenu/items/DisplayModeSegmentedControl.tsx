import type { JSX } from "@solidjs/web/jsx-runtime";
import { setDisplayMode } from "../../../domain/models/userSettings/userSettings";
import {
  getDisplayModeValues,
  type DisplayMode,
  type DisplayModeValue,
} from "../../../domain/models/userSettings/valueObjects/displayMode";
import { LocalStorageRepository } from "../../../infrastructure/userSettings/localStorageRepository";
import { exhaustiveCheck } from "../../../shared/exhaustiveCheck";
import { SegmentedControl, type SegmentedControlItem } from "../../components/SegmentedControl";
import { userSettingsStore } from "../../signals";

export const DisplayModeSegmentedControl = (): JSX.Element => {
  return (
    <SegmentedControl
      name="display-mode"
      label="画像の表示数"
      items={getItems()}
      value={userSettingsStore.value.displayMode}
      onChange={handleChange}
    />
  );
};

/* -------------------------------------------------------------------------- */

const handleChange = (value: string): void => {
  userSettingsStore.setValue((v) =>
    setDisplayMode(v, value as DisplayMode, new LocalStorageRepository()),
  );
};

const getItems = (): SegmentedControlItem[] => {
  return getDisplayModeValues().map((v) => ({
    value: v,
    label: getDisplayModeLabel(v),
  }));
};

const getDisplayModeLabel = (value: DisplayModeValue): string => {
  switch (value) {
    case "single":
      return "1";
    case "book":
      return "1・2";
    case "double":
      return "2";
    default:
      exhaustiveCheck(value);
      throw new Error();
  }
};
