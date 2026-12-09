import { describe, expect, it } from "vite-plus/test";
import { createShouldShowClock, SHOULD_SHOW_CLOCK_DEFAULT } from "./shouldShowClock";

describe("createShouldShowClock", () => {
  it("正常値の入力に対し正常値を返す", () => {
    expect(createShouldShowClock(true)).toBeTruthy();
    expect(createShouldShowClock(false)).toBeFalsy();
  });

  it("不正値の入力に対しデフォルト値を返す", () => {
    expect(createShouldShowClock(null)).toBe(SHOULD_SHOW_CLOCK_DEFAULT);
    expect(createShouldShowClock()).toBe(SHOULD_SHOW_CLOCK_DEFAULT);
  });
});
