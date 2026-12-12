import type { JSX } from "@solidjs/web/jsx-runtime";
import { createEffect, onSettled } from "solid-js";
import { ClickGestureManager } from "../../../infrastructure/viewer/clickGestureManager";
import { PullManager } from "../../../infrastructure/viewer/pullManager";
import { TouchMoveManager } from "../../../infrastructure/viewer/touchMoveManager";
import { componentVisibilityStore, userSettingsStore, viewerManagerState } from "../../signals";

export const ViewerBody = (props: {
  onResize: () => void;
  onClick: () => void;
  onDoubleClick: () => void;
  onSubClick: () => void;
  onLeftSidePull: () => void;
  onRightSidePull: () => void;
  children: JSX.Element;
}): JSX.Element => {
  let bodyRef: HTMLDivElement | undefined;
  let canTouch = false;
  const clickGestureManager = new ClickGestureManager();
  const pullManager = new PullManager();
  const touchMoveManager = new TouchMoveManager();

  onSettled(() => {
    if (bodyRef == null) return;

    viewerManagerState.value().setBody(() => bodyRef);
  });

  createEffect(
    () => {},
    () => {
      if (bodyRef == null) return;

      // リサイズされるとonResize()を呼び出す
      const observer = new ResizeObserver(props.onResize);
      observer.observe(bodyRef);
      return (): void => observer.disconnect();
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
    pullManager.reset();
  };

  const handleTouchMove = (ev: TouchEvent): void => {
    const { clientX, clientY } = ev.targetTouches[0];
    if (!touchMoveManager.isScrolled(clientX, clientY)) return;

    clickGestureManager.cancelClick();
    clickGestureManager.cancelLongPress();
    if (viewerManagerState.value().isReachedLimitX()) {
      pullManager.add(touchMoveManager.getDeltaX(clientX));
    } else {
      pullManager.reset();
    }
    componentVisibilityStore.setValue((v) => ({ ...v, chevronMark: pullManager.getChevronMark() }));
    viewerManagerState.value().isUserScrolled = true;
  };

  const handleTouchEnd = (ev: TouchEvent): void => {
    ev.preventDefault(); // Apple Pencilでダブルタップしたときの反応を良くする
    clickGestureManager.onClick(props.onClick, props.onDoubleClick);
    clickGestureManager.cancelLongPress();
    pullManager.onLeftSidePull(props.onLeftSidePull);
    pullManager.onRightSidePull(props.onRightSidePull);
    componentVisibilityStore.setValue((v) => ({ ...v, chevronMark: "none" }));
  };

  const handleClick = (): void => {
    if (canTouch) {
      canTouch = false;
      return;
    }
    clickGestureManager.onClick(props.onClick, props.onDoubleClick);
  };

  const handleContextMenu = (ev: PointerEvent): void => {
    ev.preventDefault(); // ブラウザデフォルトのメニューを開かない
    clickGestureManager.onSubClick(props.onSubClick);
  };

  const handleWheel = (): void => {
    viewerManagerState.value().isUserScrolled = true;
  };

  return (
    <div
      class="fixed inset-0 h-dvh w-dvw scrollbar-none overflow-scroll overscroll-none bg-black select-none"
      ref={bodyRef}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onClick={handleClick}
      onContextMenu={handleContextMenu}
      onWheel={handleWheel}
    >
      {props.children}
    </div>
  );
};
