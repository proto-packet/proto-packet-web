import type { LanguageRegistration } from 'shiki';

// The grammar of the format's grammar blocks, for highlighting a `.bnf` file. (ex: `u16 | i16 = 2 * byte ;`)
export const grammar_language: LanguageRegistration = {
  name: 'bnf',
  scopeName: 'source.bnf',
  patterns: [
    { name: 'comment.line.number-sign.bnf', match: '#.*$' },
    {
      // The names a rule defines, up to its `=`. (ex: `u16 | i16 =`)
      begin: '^(?=\\s*[\\w-]+(\\([^)]*\\))?\\s*(\\|\\s*[\\w-]+(\\([^)]*\\))?\\s*)*=)',
      end: '=',
      endCaptures: { 0: { name: 'punctuation.separator.bnf' } },
      patterns: [
        { match: '(\\()([^)]*)(\\))', captures: { 2: { name: 'variable.parameter.function.bnf' } } },
        { name: 'entity.name.function.bnf', match: '[\\w-]+' },
        { name: 'punctuation.separator.bnf', match: '\\|' },
      ],
    },
    { name: 'constant.numeric.bnf', match: '\\b(0x[0-9A-Fa-f]+|[0-9]+)\\b' },
    { name: 'string.quoted.bnf', match: '"[^"]*"' },
    { name: 'constant.language.bnf', match: 'ε' },
    { name: 'punctuation.separator.bnf', match: '[=|;*{}\\[\\](),]' },
  ],
  repository: {},
};
