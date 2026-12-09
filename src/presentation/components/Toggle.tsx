import type { JSX } from "@solidjs/web/jsx-runtime";

export const Toggle = (props: {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}): JSX.Element => {
  return (
    <label class="flex items-center justify-between gap-2 p-2 text-sm">
      {props.label}
      <input
        class="toggle toggle-primary"
        type="checkbox"
        checked={props.checked}
        onChange={(ev) => props.onChange(ev.currentTarget.checked)}
      />
    </label>
  );
};
