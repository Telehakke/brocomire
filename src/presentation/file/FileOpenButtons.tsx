import type { JSX } from "@solidjs/web/jsx-runtime";
import { LargeOutlineButton } from "../components/Button";

export const FileOpenButton = (props: {
  label: string;
  accept: string;
  multiple?: boolean;
  onChange: (files: FileList | null) => void;
  children: JSX.Element;
}): JSX.Element => {
  let inputRef: HTMLInputElement | undefined;

  return (
    <>
      <input
        class="hidden"
        type="file"
        accept={props.accept}
        multiple={props.multiple}
        onChange={(ev) => props.onChange(ev.currentTarget.files)}
        ref={inputRef}
      />
      <LargeOutlineButton label={props.label} onClick={() => inputRef?.click()}>
        {props.children}
      </LargeOutlineButton>
    </>
  );
};
