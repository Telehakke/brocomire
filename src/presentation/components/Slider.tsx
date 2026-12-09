import type { JSX } from "@solidjs/web/jsx-runtime";
import { createMemo, createSignal, untrack, type Accessor, type Setter } from "solid-js";

export const Slider = (props: {
  label: (value: number) => string;
  min: number;
  max: number;
  step?: number;
  isOriginEnd?: boolean;
  defaultValue: number;
  onChange: (value: number) => void;
}): JSX.Element => {
  const [value, setValue] = createSignal(untrack(() => props.defaultValue));

  return (
    <label class="flex flex-col gap-2 p-2 text-sm tabular-nums">
      {props.label(value())}
      <div class="relative">
        <Bar {...props} value={value()} />
        <Range {...props} setValue={setValue} />
      </div>
    </label>
  );
};

/* -------------------------------------------------------------------------- */

const Bar = (props: {
  min: number;
  max: number;
  isOriginEnd?: boolean;
  value: number;
}): JSX.Element => {
  const style: Accessor<JSX.CSSProperties> = createMemo(() =>
    props.isOriginEnd === true
      ? { right: "0", width: `${((props.max - props.value) / (props.max - props.min)) * 100}%` }
      : { left: "0", width: `${((props.value - props.min) / (props.max - props.min)) * 100}%` },
  );

  return (
    <div class="bg-base-300 absolute inset-0 my-auto h-2 overflow-hidden rounded-full">
      <div class="bg-primary absolute h-2 rounded-full" style={style()} />
    </div>
  );
};

const Range = (props: {
  label: (value: number) => string;
  min: number;
  max: number;
  step?: number;
  defaultValue: number;
  onChange: (value: number) => void;
  setValue: Setter<number>;
}): JSX.Element => {
  return (
    <input
      class="range range-primary w-full [--range-bg:transparent] [--range-fill:0]"
      type="range"
      min={props.min}
      max={props.max}
      step={props.step}
      defaultValue={props.defaultValue}
      onInput={(ev) => {
        props.label(ev.currentTarget.valueAsNumber);
        props.setValue(ev.currentTarget.valueAsNumber);
      }}
      onChange={(ev) => props.onChange(ev.currentTarget.valueAsNumber)}
    />
  );
};
