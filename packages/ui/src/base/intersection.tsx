import type { ComponentProps } from "@solidjs/web";
import { type Component, omit, onSettled } from "solid-js";

export interface IntersectionProps
  extends IntersectionObserverInit, ComponentProps<"div"> {
  onIntersection: (entry: IntersectionObserverEntry) => void;
}

export const Intersection: Component<IntersectionProps> = props => {
  const rest = omit(props, "onIntersection", "root", "rootMargin", "threshold");

  // oxlint-disable-next-line no-unassigned-vars
  let el!: HTMLDivElement;

  onSettled(() => {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        props.onIntersection(entry);
      }
    }, props);

    observer.observe(el);
    return () => {
      observer.disconnect();
    };
  });

  return <div ref={el} {...rest} />;
};
