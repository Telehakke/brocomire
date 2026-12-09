import { isBoolean } from "../../../../shared/isBoolean";

declare const ShouldShowClockBrand: unique symbol;

export type ShouldShowClock = boolean & { [ShouldShowClockBrand]: unknown };

/* -------------------------------------------------------------------------- */

export const SHOULD_SHOW_CLOCK_DEFAULT = false;

export const createShouldShowClock = (value?: unknown): ShouldShowClock => {
  if (!isBoolean(value)) return create(SHOULD_SHOW_CLOCK_DEFAULT);
  return create(value);
};

/* -------------------------------------------------------------------------- */

const create = (value: boolean): ShouldShowClock => {
  return value as ShouldShowClock;
};
