import type { JSX } from "@solidjs/web/jsx-runtime";
import { LargeOutlineButton } from "../components/Button";

export const FileOpenButton = (props: {
  label: string;
  accept: string;
  multiple?: boolean;
  onChange: (files: FileList | null) => void;
  children: JSX.Element;
}): JSX.Element => {
  return (
    <LargeOutlineButton
      label={props.label}
      onClick={() => handleClick(props.accept, props.multiple, props.onChange)}
    >
      {props.children}
    </LargeOutlineButton>
  );
};

/* -------------------------------------------------------------------------- */

const handleClick = (
  accept: string,
  multiple: boolean | undefined,
  onChange: (files: FileList | null) => void,
): void => {
  const input = document.createElement("input");
  input.type = "file";
  input.accept = accept;
  input.multiple = multiple ?? false;
  input.onchange = (): void => {
    onChange(input.files);
  };
  input.click();
};
