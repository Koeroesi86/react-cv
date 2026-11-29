import { IconAlias, RevivableComponent } from "@app-types";
import { Colours } from "../types";
import createBlockTitle from "./createBlockTitle";
import createSpacer from "./createSpacer";

/** A titled section that is left out when empty and never leaves its title alone at the bottom of a page. */
const createSection = (
  title: string,
  colours: Colours,
  icon: IconAlias,
  [first, ...rest]: RevivableComponent[],
): RevivableComponent[] => (
  first
    ? [
      {
        type: "block",
        props: { wrap: false, flexWrap: "nowrap" },
        children: [createSpacer(12), ...createBlockTitle(title, colours, icon), createSpacer(3), first],
      },
      ...rest,
    ]
    : []
);

export default createSection;
