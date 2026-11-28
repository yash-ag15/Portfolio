/** Where the portfolio itself lives. "/" is the black landing page. */
export const HOME = "/portfolio";

/** Link to a section of the portfolio, e.g. section("projects") → "/portfolio#projects". */
export const section = (id: string) => `${HOME}#${id}`;
