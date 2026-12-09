import type { JSX } from "@solidjs/web/jsx-runtime";
import { setContentFit } from "../../../domain/models/userSettings/userSettings";
import {
  getContentFitValues,
  type ContentFit,
  type ContentFitValue,
} from "../../../domain/models/userSettings/valueObjects/contentFit";
import { LocalStorageRepository } from "../../../infrastructure/userSettings/localStorageRepository";
import { exhaustiveCheck } from "../../../shared/exhaustiveCheck";
import { SegmentedControl, type SegmentedControlItem } from "../../components/SegmentedControl";
import { userSettingsStore } from "../../signals";

export const ContentFitSegmentedControl = (): JSX.Element => {
  return (
    <SegmentedControl
      name="content-fit"
      label="コンテンツフィット"
      items={getItems()}
      value={userSettingsStore.value.contentFit}
      onChange={handleChange}
    />
  );
};

/* -------------------------------------------------------------------------- */

const handleChange = (value: string): void => {
  userSettingsStore.setValue((v) =>
    setContentFit(v, value as ContentFit, new LocalStorageRepository()),
  );
};

const getItems = (): SegmentedControlItem[] => {
  return getContentFitValues().map((v) => ({
    value: v,
    label: getContentFitLabel(v),
  }));
};

const getContentFitLabel = (value: ContentFitValue): string => {
  switch (value) {
    case "all":
      return "全体";
    case "fill":
      return "満たす";
    default:
      exhaustiveCheck(value);
      throw new Error();
  }
};
