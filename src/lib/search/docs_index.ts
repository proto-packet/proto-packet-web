import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { parse, type AST } from 'svelte/compiler';
import type { Plugin } from 'vite';
import type { SearchSection } from './search_section.ts';

// The module that holds the sections of the docs pages.
const module_id: string = 'virtual:docs-index';

// The module's id once resolved. The `\0` keeps other plugins from reading it as a file.
const resolved_id: string = `\0${module_id}`;

// The folders of the docs areas, with their labels.
const areas: Record<string, string> = { start: 'Start', schema: 'Schema', format: 'Format', rust: 'Rust' };

// The elements that end a run of text, so their words don't run into the next ones.
const block_elements: Set<string> = new Set(['p', 'li', 'td', 'th', 'tr', 'ul', 'ol', 'div', 'table', 'figcaption']);

// The end of an import that gets a code file. (ex: `./order.pps?highlight`)
const code_suffix: string = '?highlight';

// Reads the text of the docs pages while the site builds, so search needs no crawl. The pages' headings with an id
// split them into sections.
export function docs_index(): Plugin {
  return {
    name: 'docs-index',
    resolveId(id) {
      return id === module_id ? resolved_id : undefined;
    },
    async load(id) {
      if (id !== resolved_id) return;
      const routes = path.resolve('src/routes');
      const sections: SearchSection[] = [];
      for (const [folder, area] of Object.entries(areas)) {
        for (const file of await page_files(path.join(routes, folder))) {
          this.addWatchFile(file);
          const href = path.dirname(path.relative(routes, file)).split(path.sep).join('/');
          sections.push(...(await page_sections(file, `/${href}`, area)));
        }
      }
      return `export default ${JSON.stringify(sections)};`;
    },
  };
}

// Gets the `+page.svelte` files in a folder & its subfolders, by path.
async function page_files(folder: string): Promise<string[]> {
  const entries = await readdir(folder, { recursive: true });
  return entries
    .filter((entry) => path.basename(entry) === '+page.svelte')
    .sort()
    .map((entry) => path.join(folder, entry));
}

// Splits a page into its intro & a section per heading with an id.
async function page_sections(file: string, href: string, area: string): Promise<SearchSection[]> {
  const ast = parse(await readFile(file, 'utf8'), { modern: true });
  const code = await code_files(ast, path.dirname(file));
  let page = '';
  let section: SearchSection = { area, page, href, text: '', code: '' };
  const sections: SearchSection[] = [section];

  const visit = (nodes: AST.Fragment['nodes']) => {
    for (const node of nodes) {
      if (node.type === 'Text') {
        section.text += node.data;
      } else if (node.type === 'ExpressionTag') {
        const { expression } = node;
        if (expression.type === 'Literal' && typeof expression.value === 'string') section.text += expression.value;
      } else if (node.type === 'RegularElement') {
        const id = attribute_text(node, 'id');
        if (id !== undefined && (node.name === 'h2' || node.name === 'h3')) {
          section = { area, page, href, heading: fragment_text(node.fragment), id, text: '', code: '' };
          sections.push(section);
          continue;
        }
        visit(node.fragment.nodes);
        if (block_elements.has(node.name)) section.text += ' ';
      } else if (node.type === 'Component') {
        if (node.name === 'Seo') {
          page = attribute_text(node, 'title') ?? '';
        } else if (node.name === 'CodeBlock') {
          const name = attribute_name(node, 'code');
          section.code += ` ${attribute_text(node, 'title') ?? ''} ${(name && code.get(name)) ?? ''}`;
        } else {
          visit(node.fragment.nodes);
          section.text += ' ';
        }
      }
    }
  };
  visit(ast.fragment.nodes);

  return sections
    .map((item) => ({ ...item, page, text: squash(item.text), code: squash(item.code) }))
    .filter((item) => item.text || item.code);
}

// Reads the code files a page imports, by the name of each import.
async function code_files(ast: AST.Root, folder: string): Promise<Map<string, string>> {
  const files = new Map<string, string>();
  for (const statement of ast.instance?.content.body ?? []) {
    if (statement.type !== 'ImportDeclaration') continue;
    const source = String(statement.source.value);
    const name = statement.specifiers[0]?.local.name;
    if (!source.endsWith(code_suffix) || !name) continue;
    files.set(name, await readFile(path.join(folder, source.slice(0, -code_suffix.length)), 'utf8'));
  }
  return files;
}

// Gets the text of an attribute that has no expression. (ex: `id="imports"`)
function attribute_text(node: AST.RegularElement | AST.Component, name: string): string | undefined {
  const attribute = node.attributes.find((item) => item.type === 'Attribute' && item.name === name);
  if (attribute?.type !== 'Attribute' || !Array.isArray(attribute.value)) return undefined;
  return attribute.value.map((part) => (part.type === 'Text' ? part.data : '')).join('');
}

// Gets the name in an attribute that holds one. (ex: `code={orders}`)
function attribute_name(node: AST.Component, name: string): string | undefined {
  const attribute = node.attributes.find((item) => item.type === 'Attribute' && item.name === name);
  if (attribute?.type !== 'Attribute' || attribute.value === true || Array.isArray(attribute.value)) return undefined;
  const { expression } = attribute.value;
  return expression.type === 'Identifier' ? expression.name : undefined;
}

// Gets the text of a fragment, like a heading's.
function fragment_text(fragment: AST.Fragment): string {
  return squash(
    fragment.nodes
      .map((node) => {
        if (node.type === 'Text') return node.data;
        if (node.type === 'RegularElement') return fragment_text(node.fragment);
        return '';
      })
      .join(''),
  );
}

// Turns each run of white space into one space.
function squash(text: string): string {
  return text.replace(/\s+/g, ' ').trim();
}
