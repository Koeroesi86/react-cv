import { CV, RevivableComponent } from "@app-types";
import createSection from "../elements/create-section";
import createBulletpoint from "../elements/createBulletpoint";
import createSpacer from "../elements/createSpacer";
import { Colours } from "../types";
import { body } from "../typography";

const createSkills = (cv: CV, colours: Colours): RevivableComponent[] => createSection(
  "Skills",
  colours,
  "icon-check",
  cv.skills.map((skill) => createBulletpoint(
    { type: "icon-arrow-right", props: { width: 8, height: 8, color: colours.text } },
    [
      {
        type: "text",
        props: { text: "", color: colours.text, ...body },
        children: [
          { type: "text", props: { text: `${skill.title}: `, color: colours.text, weight: 600, ...body } },
          { type: "fragment", props: { node: skill.list.join("\u00a0· ") } },
        ],
      },
      createSpacer(2),
    ],
  )),
);

export default createSkills;
