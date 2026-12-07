import type { ComponentProps, JSX } from "@solidjs/web";
import { type Component, omit } from "solid-js";
import type { Omit } from "../types";
import { reset } from "./base";

// prettier-ignore
type OmitPropNames = (
  // uncontrolled
  | "value"
  | "defaultValue"
  // overridden
  | "type"
  // type="text"
  | "autocomplete"
  | "autocapitalize"
  | "autocorrect"
  | "spellcheck"
  // string
  | "minlength"
  | "maxlength"
  | "pattern"
  | "placeholder"
  | "size"
  // numeric
  | "min"
  | "max"
  | "step"
  // type="checkbox", type="radio"
  | "checked"
  | "defaultChecked"
  // type="image"
  | "src"
  | "alt"
  | "width"
  | "height"
  // type="image", type="submit"
  | "formaction"
  | "formenctype"
  | "formmethod"
  | "formnovalidate"
  | "formtarget"
);

export type FileInputProps = (
  | {
      multiple?: false;
      onFileChange?: (file: File) => void;
    }
  | {
      multiple: true;
      onFileChange?: (fileList: FileList) => void;
    }
) &
  Omit<ComponentProps<"input">, OmitPropNames> & {
    onChange?: JSX.ChangeEventHandler<HTMLInputElement, Event>;
  };

export const FileInput: Component<FileInputProps> = props => {
  const rest = omit(props, "onFileChange", "multiple", "class");

  const onChange: JSX.ChangeEventHandler<HTMLInputElement, Event> = event => {
    props.onChange?.(event);
    const { files } = event.target;
    if (files != null) {
      if (props.multiple) {
        props.onFileChange?.(files);
      } else if (files[0] != null) {
        props.onFileChange?.(files[0]);
      }
    }
  };

  return (
    <input
      {...rest}
      onChange={onChange}
      type="file"
      multiple={props.multiple}
      class={[reset, props.class]}
    />
  );
};
