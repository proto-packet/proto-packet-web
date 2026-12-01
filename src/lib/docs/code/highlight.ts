import { readFile } from 'node:fs/promises';
import { createCssVariablesTheme, createHighlighter, type Highlighter, type ThemeRegistration } from 'shiki';
import type { Plugin } from 'vite';
import { grammar_language } from './grammar_language.ts';
import { schema_language } from './schema_language.ts';

// The end of an import that gets a code file as highlighted html. (ex: `./order.pps?highlight`)
const suffix: string = '?highlight';

// The language of each file extension.
const languages: Record<string, string> = {
  pps: 'pps',
  bnf: 'bnf',
  proto: 'proto',
  rs: 'rust',
  toml: 'toml',
  sh: 'shellscript',
  json: 'json',
  yaml: 'yaml',
  txt: 'text',
};

// The colors are the `--code-*` variables of `layout.css`.
const base: ThemeRegistration = createCssVariablesTheme({
  name: 'site',
  variablePrefix: '--code-',
  variableDefaults: {},
});

// The arguments of a shell command stay plain, so a command doesn't read as a string.
const theme: ThemeRegistration = {
  ...base,
  tokenColors: [
    ...(base.tokenColors ?? []),
    { scope: 'string.unquoted.argument', settings: { foreground: 'var(--code-foreground)' } },
  ],
};

// Highlights the code files imported with `?highlight` while the site builds, so the browser never loads a highlighter.
export function highlight(): Plugin {
  let highlighter: Promise<Highlighter> | undefined;
  return {
    name: 'highlight',
    enforce: 'pre',
    async load(id) {
      if (!id.endsWith(suffix)) return;
      const file = id.slice(0, -suffix.length);
      const lang = languages[file.slice(file.lastIndexOf('.') + 1)];
      if (!lang) throw new Error(`There is no language for the code file: ${file}`);
      this.addWatchFile(file);
      highlighter ??= createHighlighter({
        themes: [theme],
        langs: [schema_language, grammar_language, 'proto', 'rust', 'toml', 'shellscript', 'json', 'yaml'],
      });
      const code = (await readFile(file, 'utf8')).trimEnd();
      const html = (await highlighter).codeToHtml(code, { lang, theme: 'site' });
      return `export default ${JSON.stringify(html)};`;
    },
  };
}
