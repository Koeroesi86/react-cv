import { CV, RevivableComponent } from "@app-types";
import { Colours } from "../types";
import createSection from "../elements/create-section";
import createBulletpoint from "../elements/createBulletpoint";
import { body } from "../typography";

const createPlusInfo = (cv: CV, colours: Colours): RevivableComponent[] => createSection(
  "Additional information",
  colours,
  "icon-info",
  cv.information.map((information) => createBulletpoint(
    { type: "icon-arrow-right", props: { width: 8, height: 8, color: colours.text } },
    [
      { type: "text", props: { text: `${information}`, color: colours.text, ...body } },
      { type: "block", props: { height: 3 } },
    ],
  )),
);

export default createPlusInfo;
