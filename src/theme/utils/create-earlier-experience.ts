import { CVEarlierExperience, RevivableComponent } from "@app-types";
import { Colours } from "../types";
import createRailBlock from "../elements/createRailBlock";
import createEntryHeader from "../elements/createEntryHeader";
import formatPeriod from "./formatPeriod";

/** One line per older role, grouped under a single dot at the end of the experience rail. */
const createEarlierExperience = (experiences: CVEarlierExperience[], colours: Colours): RevivableComponent[] => (
  experiences.length > 0
    ? [createRailBlock(
      colours.highlight,
      // the entry header prints the part in brackets muted, after the name
      experiences.flatMap(({ title, role, from, to }) => createEntryHeader(`${title} (${role})`, formatPeriod(from, to), colours)),
      true,
    )]
    : []
);

export default createEarlierExperience;
