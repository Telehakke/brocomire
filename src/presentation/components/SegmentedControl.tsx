import type { JSX } from "@solidjs/web/jsx-runtime";
import { For } from "solid-js";

export type SegmentedControlItem = Readonly<{
  value: string;
  label: JSX.Element;
}>;

export const SegmentedControl = (props: {
  name: string;
  label: string;
  items: SegmentedControlItem[];
  value: string;
  onChange: (value: string) => void;
}): JSX.Element => {
  return (
    <label class="flex items-center justify-between gap-2 p-2 text-sm">
      {props.label}
      <div class="btn btn-primary btn-outline grid w-max auto-cols-fr grid-flow-col gap-0 p-1 font-normal">
        <For each={props.items}>{(item) => <Item {...props} item={item} />}</For>
      </div>
    </label>
  );
};

/* -------------------------------------------------------------------------- */

const Item = (props: {
  name: string;
  item: SegmentedControlItem;
  value: string;
  onChange: (value: string) => void;
}): JSX.Element => {
  return (
    <label
      class={[
        "grid h-full min-w-7.5 cursor-pointer place-items-center rounded-full px-2",
        { "bg-primary text-primary-content": props.value === props.item.value },
      ]}
    >
      <input
        class="absolute opacity-0"
        type="radio"
        name={props.name}
        value={props.item.value}
        checked={props.value === props.item.value}
        onChange={(ev) => props.onChange(ev.currentTarget.value)}
      />
      {props.item.label}
    </label>
  );
};
