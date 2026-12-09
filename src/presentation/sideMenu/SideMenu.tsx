import type { JSX } from "@solidjs/web/jsx-runtime";
import { Card } from "../components/Card";
import { Sidebar } from "../components/Sidebar";
import { componentVisibilityStore } from "../signals";
import {
  safeAreaPaddingBottom,
  safeAreaPaddingLeft,
  safeAreaPaddingTop,
} from "../utils/safeAreaPadding";
import { ContentFitSegmentedControl } from "./items/ContentFitSegmentedControl";
import { DisplayModeSegmentedControl } from "./items/DisplayModeSegmentedControl";
import { IsSafeAreaEnabledToggle } from "./items/IsSafeAreaEnabledToggle";
import { IsSmoothScrollEnabledToggle } from "./items/IsSmoothScrollEnabledToggle";
import { LongPressRecognitionTimeSlider } from "./items/LongPressRecognitionTimeSlider";
import { MenuOpacitySlider } from "./items/MenuOpacitySlider";
import { SafeAreaLengthSlider } from "./items/SafeAreaLengthSlider";
import { ScrollSpeedSlider } from "./items/ScrollSpeedSlider";
import { ScrollStepCountSegmentedControl } from "./items/ScrollStepCountSegmentedControl";
import { SharpeningFilterStrengthSlider } from "./items/SharpeningFilterStrengthSlider";
import { ShouldAdvanceToggle } from "./items/ShouldAdvanceToggle";
import { ShouldPreloadToggle } from "./items/ShouldPreloadToggle";
import { ShouldShowBookmarkButtonToggle } from "./items/ShouldShowBookmarkButtonToggle";
import { ShouldShowClockToggle } from "./items/ShouldShowClockToggle";
import { ShouldShowFullscreenButtonToggle } from "./items/ShouldShowFullscreenButtonToggle";
import { ShouldShowInvertColorButtonToggle } from "./items/ShouldShowInvertColorButtonToggle";
import { ShouldShowInvertLightnessButtonToggle } from "./items/ShouldShowInvertLightnessButtonToggle";
import { ShouldShowProgressBarToggle } from "./items/ShouldShowProgressBarToggle";
import { ShouldShowSharpeningFilterButtonToggle } from "./items/ShouldShowSharpeningFilterButtonToggle";
import { TapAreaHeightSegmentedControl } from "./items/TapAreaHeightSegmentedControl";
import { TapAreaWidthSegmentedControl } from "./items/TapAreaWidthSegmentedControl";
import { ZoomStepSlider } from "./items/ZoomStepSlider";

export const SideMenu = (): JSX.Element => {
  return (
    <Sidebar
      open={componentVisibilityStore.value.onSideMenu}
      onChange={handleChange}
      style={{
        ...safeAreaPaddingLeft,
        ...safeAreaPaddingTop,
        ...safeAreaPaddingBottom,
      }}
    >
      <div class="mt-4 space-y-4">
        <Card footer={`拡大：ダブルタップ\n縮小：長押し（マウスは右クリック）`}>
          <ZoomStepSlider />
        </Card>
        <Card footer={`全体：画像を全体表示\n満たす：隙間なく画像を表示`}>
          <ContentFitSegmentedControl />
        </Card>
        <Card footer={`1：1枚の画像を表示\n1・2：表紙だけ1枚、以降は2枚\n2：2枚の画像を並べて表示`}>
          <DisplayModeSegmentedControl />
        </Card>
        <Card footer="ディスプレイのノッチやパンチホールなどを避けてコンテンツを表示します">
          <IsSafeAreaEnabledToggle />
          <SafeAreaLengthSlider />
        </Card>
        <Card footer="拡大時に次、または前のページに移動するのに必要な最大タップ数">
          <ScrollStepCountSegmentedControl />
        </Card>
        <Card
          footer={`左右どちらをタップしても次に進みます\n長押し（マウスは右クリック）で前へ戻ります`}
        >
          <TapAreaWidthSegmentedControl />
          <TapAreaHeightSegmentedControl />
          <ShouldAdvanceToggle />
        </Card>
        <Card>
          <LongPressRecognitionTimeSlider />
        </Card>
        <Card footer={`垂直スクロール：左右端をスクロール\n水平スクロール：上下端をスクロール`}>
          <ScrollSpeedSlider />
          <IsSmoothScrollEnabledToggle />
        </Card>
        <Card footer="全画面への切り替えはiPhone以外で使用できます">
          <ShouldShowSharpeningFilterButtonToggle />
          <SharpeningFilterStrengthSlider />
          <ShouldShowInvertColorButtonToggle />
          <ShouldShowInvertLightnessButtonToggle />
          <ShouldShowBookmarkButtonToggle />
          <ShouldShowFullscreenButtonToggle />
        </Card>
        <Card>
          <ShouldShowProgressBarToggle />
          <ShouldShowClockToggle />
          <MenuOpacitySlider />
        </Card>
        <Card footer="読み込みが遅い場合にパフォーマンスが改善します">
          <ShouldPreloadToggle />
        </Card>
      </div>
    </Sidebar>
  );
};

/* -------------------------------------------------------------------------- */

const handleChange = (open: boolean): void => {
  componentVisibilityStore.setValue((v) => ({ ...v, onSideMenu: open }));
};
