import { CV, RevivableComponent } from "@app-types";
import { Colours } from "../types";
import createSection from "../elements/create-section";
import createBulletpoint from "../elements/createBulletpoint";
import { body } from "../typography";

const createInterests = (cv: CV, colours: Colours): RevivableComponent[] => createSection(
  "Interests",
  colours,
  "icon-flower",
  cv.interests.map((interest) => createBulletpoint(
    { type: "icon-arrow-right", props: { width: 8, height: 8, color: colours.text } },
    [
      { type: "text", props: { text: `${interest}`, color: colours.text, ...body }},
    ],
  )),
);

export default createInterests;
