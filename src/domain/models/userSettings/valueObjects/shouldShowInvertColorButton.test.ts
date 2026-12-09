import { describe, expect, it } from "vite-plus/test";
import {
  createShouldShowInvertColorButton,
  SHOULD_SHOW_INVERT_COLOR_BUTTON_DEFAULT,
} from "./shouldShowInvertColorButton";

describe("createShouldShowInvertColorButton", () => {
  it("正常値の入力に対し正常値を返す", () => {
    expect(createShouldShowInvertColorButton(true)).toBeTruthy();
    expect(createShouldShowInvertColorButton(false)).toBeFalsy();
  });

  it("不正値の入力に対しデフォルト値を返す", () => {
    expect(createShouldShowInvertColorButton(null)).toBe(SHOULD_SHOW_INVERT_COLOR_BUTTON_DEFAULT);
    expect(createShouldShowInvertColorButton()).toBe(SHOULD_SHOW_INVERT_COLOR_BUTTON_DEFAULT);
  });
});
