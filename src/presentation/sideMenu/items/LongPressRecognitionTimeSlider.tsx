import type { JSX } from "@solidjs/web/jsx-runtime";
import { setLongPressRecognitionTime } from "../../../domain/models/userSettings/userSettings";
import {
  LONG_PRESS_RECOGNITION_TIME_MAX,
  LONG_PRESS_RECOGNITION_TIME_MIN,
  type LongPressRecognitionTime,
} from "../../../domain/models/userSettings/valueObjects/longPressRecognitionTime";
import { LocalStorageRepository } from "../../../infrastructure/userSettings/localStorageRepository";
import { Slider } from "../../components/Slider";
import { userSettingsStore } from "../../signals";

export const LongPressRecognitionTimeSlider = (): JSX.Element => {
  return (
    <Slider
      label={(v) => `長押しの認識時間：${(v / 1000).toFixed(2)}秒`}
      min={LONG_PRESS_RECOGNITION_TIME_MIN}
      max={LONG_PRESS_RECOGNITION_TIME_MAX}
      step={50}
      defaultValue={userSettingsStore.value.longPressRecognitionTime}
      onChange={handleChange}
    />
  );
};

/* -------------------------------------------------------------------------- */

const handleChange = (value: number): void => {
  userSettingsStore.setValue((v) =>
    setLongPressRecognitionTime(v, value as LongPressRecognitionTime, new LocalStorageRepository()),
  );
};
