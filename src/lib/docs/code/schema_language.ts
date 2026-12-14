import type { LanguageRegistration } from 'shiki';

// The grammar of a ProtoPacket schema, for highlighting a `.pps` file.
export const schema_language: LanguageRegistration = {
  name: 'pps',
  scopeName: 'source.pps',
  patterns: [
    { name: 'comment.line.double-slash.pps', match: '//.*$' },
    {
      name: 'string.quoted.double.pps',
      begin: '"',
      end: '"',
      patterns: [{ name: 'constant.character.escape.pps', match: '\\\\.' }],
    },
    // A field or case name, even one spelled like a keyword. (ex: `to: Point = 3;`)
    { name: 'variable.other.property.pps', match: '\\b[A-Za-z_][A-Za-z0-9_]*(?=\\s*:)' },
    {
      name: 'keyword.other.pps',
      match: '\\b(struct|message|enum|variant|service|import|as|returns|reserved|to|config|box|deprecated)\\b',
    },
    {
      name: 'storage.type.primitive.pps',
      match:
        '\\b(option|set|map|fixed|bool|char|string|uuid|bitset|bigint|date|timeofday|millitime|microtime|nanotime|duration|[ui](8|16|32|64|128)|f(16|32|64|128)|p(8|16|32))\\b',
    },
    { name: 'entity.name.type.pps', match: '\\b[A-Z][A-Za-z0-9]*\\b' },
    { name: 'constant.numeric.pps', match: '\\b[0-9][0-9_]*\\b' },
    { name: 'punctuation.separator.pps', match: '[{}\\[\\]<>;:=,.]' },
  ],
  repository: {},
};
