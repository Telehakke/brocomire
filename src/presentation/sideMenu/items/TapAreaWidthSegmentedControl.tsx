import type { JSX } from "@solidjs/web/jsx-runtime";
import { setTapAreaSize } from "../../../domain/models/userSettings/userSettings";
import {
  copyTapAreaSizeWith,
  getSizeValues,
  type SizeValue,
} from "../../../domain/models/userSettings/valueObjects/tapAreaSize";
import { LocalStorageRepository } from "../../../infrastructure/userSettings/localStorageRepository";
import { exhaustiveCheck } from "../../../shared/exhaustiveCheck";
import { SegmentedControl, type SegmentedControlItem } from "../../components/SegmentedControl";
import { userSettingsStore } from "../../signals";

export const TapAreaWidthSegmentedControl = (): JSX.Element => {
  return (
    <SegmentedControl
      name="tap-area-width"
      label="左右タップエリアの幅"
      items={getItems()}
      value={userSettingsStore.value.tapAreaSize.width}
      onChange={handleChange}
    />
  );
};

/* -------------------------------------------------------------------------- */

const handleChange = (value: string): void => {
  userSettingsStore.setValue((v) =>
    setTapAreaSize(
      v,
      copyTapAreaSizeWith(v.tapAreaSize, { width: value as SizeValue }),
      new LocalStorageRepository(),
    ),
  );
};

const getItems = (): SegmentedControlItem[] => {
  return getSizeValues().map((v) => ({
    value: v,
    label: getSizeLabel(v),
  }));
};

const getSizeLabel = (value: SizeValue): string => {
  switch (value) {
    case "none":
      return "-";
    case "s":
      return "S";
    case "m":
      return "M";
    case "l":
      return "L";
    default:
      exhaustiveCheck(value);
      throw new Error();
  }
};
