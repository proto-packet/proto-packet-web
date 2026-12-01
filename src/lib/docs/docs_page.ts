import type { ResolvedPathname } from '$app/types';

// A docs page, as it's listed in its area.
export type DocsPage = { label: string; href: ResolvedPathname };

// A group of an area's pages, under its label when it has one.
export type DocsSection = { label?: string; pages: DocsPage[] };
