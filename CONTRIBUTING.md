# Contributing

This guide outlines how contributions should be made to the codebase.

## Commits

Each commit is one coherent change. There should be a tag with a commit message. Example:

```text
[page] Added support for the page footer.
```

There shouldn't be a description.

### Tags

The tag is based on the code or feature that was changed in the commit.

- `[svelte]`: the project setup, typically anything focused outside the `src` folder.
- `[site]`: the single site-wide pages: the home page, the error pages, etc.
- `[page]`: the page shell shared by every page: the layout, header, footer, etc.
- `[docs]`: the parts shared by the docs pages: the docs layout, the code blocks, etc.
- `[start]`: the Start pages: the Quick Start, Why ProtoPacket, etc.
- `[format]`: the Format pages: the binary format, JSON & YAML, etc.
- `[schema]`: the Schema pages: the schema files, the types, structs, messages, etc.
- `[rust]`: the Rust pages: the code generation, the runtime, etc.
