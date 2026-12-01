// The sections of the docs pages, which the `docs_index` plugin reads while the site builds.
declare module 'virtual:docs-index' {
  import type { SearchSection } from '#lib/search/search_section.ts';
  const sections: SearchSection[];
  export default sections;
}
