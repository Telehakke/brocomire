import { isBoolean } from "../../../../shared/isBoolean";

declare const ShouldShowInvertColorButtonBrand: unique symbol;

export type ShouldShowInvertColorButton = boolean & { [ShouldShowInvertColorButtonBrand]: unknown };

/* -------------------------------------------------------------------------- */

export const SHOULD_SHOW_INVERT_COLOR_BUTTON_DEFAULT = false;

export const createShouldShowInvertColorButton = (value?: unknown): ShouldShowInvertColorButton => {
  if (!isBoolean(value)) return create(SHOULD_SHOW_INVERT_COLOR_BUTTON_DEFAULT);
  return create(value);
};

/* -------------------------------------------------------------------------- */

const create = (value: boolean): ShouldShowInvertColorButton => {
  return value as ShouldShowInvertColorButton;
};
