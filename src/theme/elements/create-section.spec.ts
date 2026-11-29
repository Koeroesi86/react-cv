import createSection from "./create-section";
import getColourScheme from "../utils/getColourScheme";
import { SchemeNames } from "../types";
import { RevivableComponent } from "@app-types";

const colours = getColourScheme(SchemeNames.lightblue);
const item: RevivableComponent = { type: "block", props: { height: 1 } };

describe("createSection", () => {
  it("leaves out a section without items", () => {
    expect(createSection("Interests", colours, "icon-flower", [])).toEqual([]);
  });

  it("keeps the title together with the first item only", () => {
    const [heading, ...rest] = createSection("Interests", colours, "icon-flower", [item, item]);

    expect(heading).toMatchObject({ type: "block", props: { wrap: false } });
    expect(rest).toEqual([item]);
  });
});
