import { CV, RevivableComponent } from "@app-types";
import { PageSizes } from "@pdf-components";
import { Colours } from "../types";
import { small } from "../typography";
import createSection from "../elements/create-section";
import createHeader from "./createHeader";
import createDesires from "./createDesires";
import createSkills from "./createSkills";
import createExperienceBlock from "./createExperienceBlock";
import createEarlierExperience from "./create-earlier-experience";
import createStudies from "./createStudies";
import createFavorites from "./createFavorites";
import createInterests from "./createInterests";
import createPlusInfo from "./createPlusInfo";

const createExperiences = (cv: CV, colours: Colours): RevivableComponent[] => {
  const earlier = createEarlierExperience(cv.earlierExperiences ?? [], colours);

  return createSection("Experience", colours, "icon-bag", [
    ...cv.experiences.map((experience, index, experiences) => createExperienceBlock(
      experience,
      colours,
      earlier.length === 0 && index === experiences.length - 1,
      index === 0,
    )),
    ...earlier,
  ]);
};

/** The content flows over as many pages as it needs. */
const createPages = (cv: CV, colours: Colours, pageSize: PageSizes): RevivableComponent[] => [
  {
    type: "page",
    props: { size: pageSize, justifyContent: "flex-start", fontFamily: "Open-Sans" },
    children: [
      ...createHeader(cv, colours),
      ...createDesires(cv, colours),
      ...createSkills(cv, colours),
      ...createExperiences(cv, colours),
      ...createStudies(cv, colours),
      ...createFavorites(cv, colours),
      ...createInterests(cv, colours),
      ...createPlusInfo(cv, colours),
      { type: "page-number", props: { color: colours.muted, size: small.size } },
    ],
  },
];

export default createPages;
