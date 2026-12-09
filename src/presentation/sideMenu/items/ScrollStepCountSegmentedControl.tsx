import type { JSX } from "@solidjs/web/jsx-runtime";
import { setScrollStepCount } from "../../../domain/models/userSettings/userSettings";
import {
  getScrollStepCountValues,
  type ScrollStepCount,
  type ScrollStepCountValue,
} from "../../../domain/models/userSettings/valueObjects/scrollStepCount";
import { LocalStorageRepository } from "../../../infrastructure/userSettings/localStorageRepository";
import { exhaustiveCheck } from "../../../shared/exhaustiveCheck";
import { SegmentedControl, type SegmentedControlItem } from "../../components/SegmentedControl";
import { userSettingsStore } from "../../signals";

export const ScrollStepCountSegmentedControl = (): JSX.Element => {
  return (
    <SegmentedControl
      name="scroll-step-count"
      label="スクロールステップ数"
      items={getItems()}
      value={userSettingsStore.value.scrollStepCount}
      onChange={handleChange}
    />
  );
};

/* -------------------------------------------------------------------------- */

const handleChange = (value: string): void => {
  userSettingsStore.setValue((v) =>
    setScrollStepCount(v, value as ScrollStepCount, new LocalStorageRepository()),
  );
};

const getItems = (): SegmentedControlItem[] => {
  return getScrollStepCountValues().map((v) => ({
    value: v,
    label: getScrollStepCountLabel(v),
  }));
};

const getScrollStepCountLabel = (value: ScrollStepCountValue): string => {
  switch (value) {
    case "four":
      return "4";
    case "six":
      return "6";
    default:
      exhaustiveCheck(value);
      throw new Error();
  }
};
