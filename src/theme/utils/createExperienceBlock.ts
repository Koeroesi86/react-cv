import { CVExperience, RevivableComponent } from "@app-types";
import { Colours } from "../types";
import createResponsibilities from "./createResponsibilities";
import createAchievements from "./createAchievements";
import createRailBlock from "../elements/createRailBlock";
import createSpacer from "../elements/createSpacer";
import createEntryHeader from "../elements/createEntryHeader";
import formatPeriod from "./formatPeriod";
import { getLinkHost } from "./getLinkHost";
import { body, small } from "../typography";

const stackPattern = /^stack:\s*/i;

const createCompanyLink = (link: string, { company, description }: CVExperience["details"], colours: Colours): RevivableComponent[] => [
  createSpacer(3),
  {
    type: "block",
    props: { flexDirection: "row", flexWrap: "nowrap" },
    children: [
      {
        type: "text",
        props: { text: "", color: colours.text, ...body, flexShrink: 1 },
        children: [
          {
            type: "link",
            props: { src: link, color: colours.link },
            children: [
              { type: "fragment", props: { node: `${company}` } }
            ]
          },
          { type: "text", props: { text: ` (${getLinkHost(link, true)})`, color: colours.muted, ...small } },
          { type: "text", props: { text: ` ${description}`, color: colours.text, ...body } }
        ]
      }
    ]
  }
];

const createExperienceBlock = (experience: CVExperience, colours: Colours, isLast: boolean = false, isFirst: boolean = false) => {
  const { link, description } = experience.details;
  const responsibilities = experience.responsibilities.filter(({ text }) => !stackPattern.test(text));
  const stack = experience.responsibilities
    .filter(({ text }) => stackPattern.test(text))
    .flatMap(({ text }) => text.replace(stackPattern, "").split(/,\s*/))
    .filter(Boolean);

  return createRailBlock(
    colours.highlight,
    [
      // without a link the description sits next to the role, so readers still learn what the company does
      ...createEntryHeader(experience.title, formatPeriod(experience.from, experience.to), colours, experience.role, link ? undefined : description),
      ...(link ? createCompanyLink(link, experience.details, colours) : []),
      ...(stack.length > 0 ? [
        createSpacer(1),
        { type: "text", props: { text: stack.join(" · "), color: colours.muted, ...small } },
      ] satisfies RevivableComponent[] : []),
      createSpacer(2),
      // results first
      ...createAchievements(experience.achievements, colours),
      ...createResponsibilities(responsibilities, colours),
    ],
    isLast,
    undefined,
    isFirst,
  );
};

export default createExperienceBlock;
