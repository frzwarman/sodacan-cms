import { useMediaQuery } from "./useMediaQuery";

/** Room for a can beside the words. A tablet held upright has none: it gets the phone's scenes. In classes: md:landscape */
export const useWide = () =>
  useMediaQuery("(min-width: 768px) and (orientation: landscape)", true);
