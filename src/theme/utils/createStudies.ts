import { CV, RevivableComponent } from "@app-types";
import { Colours } from "../types";
import createSection from "../elements/create-section";
import createBulletpoint from "../elements/createBulletpoint";
import createRailBlock from "../elements/createRailBlock";
import createEntryHeader from "../elements/createEntryHeader";
import formatPeriod from "./formatPeriod";
import { body } from "../typography";

const createStudies = (cv: CV, colours: Colours): RevivableComponent[] => createSection(
  "Education",
  colours,
  "icon-graduation",
  cv.studies.map((study, index): RevivableComponent => {
    // the first detail is the degree, shown like a role with its points next to it
    const [degree, ...details] = study.details;

    return createRailBlock(
      colours.highlight,
      [
        ...createEntryHeader(study.title, formatPeriod(study.from, study.to), colours, degree?.title, degree?.points.join(", ")),
        ...details.map((detail): RevivableComponent => ({
          type: "block",
          props: { },
          children: [
            { type: "text", props: { text: detail.title, color: colours.text, weight: 600, ...body }},
            ...detail.points.map((point): RevivableComponent => createBulletpoint(
              { type: "icon-arrow-right", props: { width: 8, height: 8, color: colours.text } },
              [
                { type: "text", props: { text: `${point}`, color: colours.text, ...body }},
              ],
            )),
          ],
        }))
      ],
      index === cv.studies.length - 1,
      undefined,
      index === 0,
    );
  }),
);

export default createStudies;
