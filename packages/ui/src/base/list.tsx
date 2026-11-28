import { type ComponentProps, dynamic } from "@solidjs/web";
import { style } from "asarina";
import { type Component, omit } from "solid-js";

export type ListVariant = "default" | "unstyled";

interface UnorderedListProps extends ComponentProps<"ul"> {
  ordered?: false;
}

interface OrderedListProps extends ComponentProps<"ol"> {
  ordered: true;
}

export type ListProps = (UnorderedListProps | OrderedListProps) & {
  variant?: ListVariant;
};

export const List: Component<ListProps> & {
  Item: ListItemComponent;
} = props => {
  const rest = omit(props, "ordered", "variant", "class");
  const Component = dynamic(() => (props.ordered ? "ol" : "ul"));

  return (
    <Component
      {...rest}
      class={[
        props.variant !== "default" &&
          style({ paddingLeft: 0, listStyle: "none" }),
        props.class,
      ]}
    />
  );
};

type ListItemComponent = Component<ComponentProps<"li">>;
List.Item = props => {
  return <li {...props} />;
};
