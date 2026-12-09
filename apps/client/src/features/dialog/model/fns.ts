import { openDialog } from "./store";

export const confirm = (message: string): Promise<boolean> =>
  openDialog("confirm", false, message);
