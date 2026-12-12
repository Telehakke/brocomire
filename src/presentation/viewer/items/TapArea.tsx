import type { JSX } from "@solidjs/web/jsx-runtime";
import { createEffect, createSignal } from "solid-js";
import { BasicClickGestureManager } from "../../../infrastructure/viewer/basicClickGestureManager";
import { SmoothScroll } from "../../../infrastructure/viewer/smoothScroll";
import { TouchMoveManager } from "../../../infrastructure/viewer/touchMoveManager";
import { userSettingsStore } from "../../signals";

export const TapArea = (props: {
  class: string;
  style: JSX.CSSProperties;
  onClick: () => void;
  onSubClick: () => void;
  onScroll: (deltaX: number, deltaY: number) => void;
}): JSX.Element => {
  let divRef: HTMLDivElement | undefined;
  let canTouch = false;
  let timerId: number | undefined;
  const clickGestureManager = new BasicClickGestureManager();
  const smoothScroll = new SmoothScroll();
  const touchMoveManager = new TouchMoveManager();
  const [isActive, setIsActive] = createSignal(false);

  createEffect(
    () => [userSettingsStore.value.isSmoothScrollEnabled],
    ([isSmoothScrollEnabled]) => {
      if (divRef == null) return;

      const handleTouchMove = (ev: TouchEvent): void => {
        ev.preventDefault(); // 背景要素にスクロールイベントを伝播させない

        const { clientX, clientY } = ev.targetTouches[0];
        if (!touchMoveManager.isScrolled(clientX, clientY)) return;

        clickGestureManager.cancelClick();
        clickGestureManager.cancelLongPress();
        let delta = touchMoveManager.getDelta(clientX, clientY);
        if (isSmoothScrollEnabled) {
          smoothScroll.push(delta.x, delta.y);
          delta = smoothScroll.getAverageDelta();
        }
        props.onScroll(delta.x, delta.y);
      };

      const handleWheel = (ev: WheelEvent): void => {
        ev.preventDefault(); // 背景要素にホイールイベントを伝播させない

        let delta = { x: ev.deltaX, y: ev.deltaY };
        if (isSmoothScrollEnabled) {
          smoothScroll.push(delta.x, delta.y);
          delta = smoothScroll.getAverageDelta();
        }
        props.onScroll(delta.x, delta.y);
        setIsActive(true);
        window.clearTimeout(timerId);
        timerId = window.setTimeout(() => {
          smoothScroll.init();
          setIsActive(false);
        }, 100);
      };

      const option: AddEventListenerOptions = { passive: false };
      divRef.addEventListener("touchmove", handleTouchMove, option);
      divRef.addEventListener("wheel", handleWheel, option);

      return (): void => {
        divRef.removeEventListener("touchmove", handleTouchMove, option);
        divRef.removeEventListener("wheel", handleWheel, option);
      };
    },
  );

  const handleTouchStart = (ev: TouchEvent): void => {
    canTouch = true;
    const { clientX, clientY } = ev.targetTouches[0];
    touchMoveManager.init(clientX, clientY);
    clickGestureManager.reset();
    clickGestureManager.onLongPress(
      props.onSubClick,
      userSettingsStore.value.longPressRecognitionTime,
    );
    smoothScroll.init();
  };

  const handleTouchEnd = (ev: TouchEvent): void => {
    ev.preventDefault(); // Apple Pencilでダブルタップしたときの反応を良くする
    clickGestureManager.onClick(props.onClick);
    clickGestureManager.cancelLongPress();
  };

  const handleClick = (): void => {
    if (canTouch) {
      canTouch = false;
      return;
    }
    clickGestureManager.onClick(props.onClick);
  };

  const handleContextMenu = (ev: PointerEvent): void => {
    ev.preventDefault(); // ブラウザデフォルトのメニューを開かない
    clickGestureManager.onSubClick(props.onSubClick);
  };

  return (
    <div
      class={[
        "active:bg-primary/15 fixed transition select-none",
        { "bg-primary/15": isActive() },
        props.class,
      ]}
      style={props.style}
      ref={divRef}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onClick={handleClick}
      onContextMenu={handleContextMenu}
    />
  );
};
