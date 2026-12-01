// A part of a docs page that search finds: its intro, or a heading with the text under it.
export type SearchSection = {
  area: string;
  page: string;
  href: string;
  heading?: string;
  id?: string;
  text: string;
  // The code blocks of the section, with their titles.
  code: string;
};
