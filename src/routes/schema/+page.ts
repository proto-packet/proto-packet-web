import { redirect } from '@sveltejs/kit';
import { resolve } from '$app/paths';
import type { PageLoad } from './$types';

// The Schema area has no page of its own, so its path goes to its first page.
export const load: PageLoad = () => {
  redirect(307, resolve('/schema/files'));
};
