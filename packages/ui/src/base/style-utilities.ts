// oxlint-disable no-magic-numbers
import { style } from "asarina";

export const visuallyHidden = style({
  position: "fixed",
  padding: 0,
  margin: "-1px",
  width: "1px",
  height: "1px",
  opacity: 0,
  overflow: "hidden",
  border: "none",
  // oxlint-disable-next-line typescript/no-deprecated
  clip: "rect(0 0 0 0)",
});

export const corner = (
  y: "upper" | "lower",
  x: "left" | "right",
): {
  position: "absolute";
  left?: number;
  right?: number;
  top?: number;
  bottom?: number;
  translate: string;
} => {
  const translateX = x === "left" ? -50 : 50;
  const translateY = y === "upper" ? -50 : 50;
  return {
    position: "absolute",
    [x]: 0,
    [{ upper: "top", lower: "bottom" }[y]]: 0,
    translate: `${translateX}% ${translateY}%`,
  };
};

export const center = () =>
  ({
    position: "absolute",
    top: "50%",
    left: "50%",
    translate: "-50% -50%",
  }) as const;
