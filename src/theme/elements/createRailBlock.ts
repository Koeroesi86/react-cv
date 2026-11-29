import { RevivableComponent } from "@app-types";
import createSpacer from "./createSpacer";

const createRailBlock = (railColor: string, children?: RevivableComponent[], isEnd?: boolean, height?: number, isStart?: boolean): RevivableComponent => ({
  type: "block",
  props: {
    wrap: false,
    flexDirection: "row",
    flexWrap: "nowrap",
    paddingLeft: 10,
    paddingRight: 10,
    height,
  },
  children: [
    {
      type: "rail",
      props: {
        size: 20,
        color: railColor,
        // the first block of a section has no line above its dot, keep the height so the dot stays level with the title
        startColor: isStart ? "transparent" : railColor,
        orientation: "column",
        startSize: 4,
        iconSize: 10,
        endSize: isEnd ? 0 : "grow"
      },
    },
    { type: "block", props: { flexGrow: 0, width: 10 } },
    {
      type: "block",
      props: { flexGrow: 1, flexBasis: 0, flexWrap: "nowrap" },
      children: [
        createSpacer(4),
        ...(children || []),
        createSpacer(4),
      ]
    },
  ],
});

export default createRailBlock;
