import tailwindcss from '@tailwindcss/vite';
import adapter from '@sveltejs/adapter-cloudflare';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
import { highlight } from '#lib/docs/code/highlight.ts';
import { docs_index } from '#lib/search/docs_index.ts';

export default defineConfig({
  plugins: [
    tailwindcss(),
    highlight(),
    docs_index(),
    sveltekit({
      compilerOptions: {
        runes: ({ filename }) => (filename.split(/[/\\]/).includes('node_modules') ? undefined : true),
      },
      adapter: adapter(),
      // The site is served from the domain root, so links and redirects are plain `/` paths.
      paths: { relative: false },
    }),
  ],
});
