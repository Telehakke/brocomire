import type { JSX } from "@solidjs/web/jsx-runtime";
import { createSignal, onSettled } from "solid-js";
import { getMsecToNextClockUpdate, getTimeNow } from "../../infrastructure/clock/clock";
import { Badge } from "../components/Badge";

export const ClockView = (): JSX.Element => {
  let isMounted = true;
  const [value, setValue] = createSignal("");

  onSettled(() => {
    const routine = (): void => {
      if (!isMounted) return;
      setValue(getTimeNow());
      window.setTimeout(routine, getMsecToNextClockUpdate());
    };
    routine();
    return (): void => {
      isMounted = false;
    };
  });

  return <Badge class="tabular-nums">{value()}</Badge>;
};
