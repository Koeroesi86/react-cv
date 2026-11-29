import { CV, RevivableComponent } from "@app-types";
import { Colours } from "../types";
import createSection from "../elements/create-section";
import { body } from "../typography";

const createDesires = (cv: CV, colours: Colours): RevivableComponent[] => createSection(
  "Summary",
  colours,
  "icon-flame",
  [{ type: "text", props: { text: cv.desire, color: colours.text, ...body } }],
);

export default createDesires;
