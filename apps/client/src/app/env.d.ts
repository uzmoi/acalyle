import "vite/client";

module "@solidjs/web" {
  namespace JSX {
    interface IntrinsicElements {
      "hex-alpha-color-picker": {
        color: string;
        "onColor-Changed": (event: CustomEvent<{ value: string }>) => void;
      };
    }
  }
}
