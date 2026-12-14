<script lang="ts">
  import { resolve } from '$app/paths';
  import CodeBlock from '#lib/docs/code/CodeBlock.svelte';
  import Table from '#lib/docs/Table.svelte';
  import PageHeader from '#lib/page/PageHeader.svelte';
  import Prose from '#lib/page/Prose.svelte';
  import Seo from '#lib/page/Seo.svelte';
  import error from './error.txt?highlight';
  import users from './users.pps?highlight';
</script>

<Seo
  title="Compiler"
  description="The ProtoPacket compiler: its commands, & every error, warning & breaking change it reports, by its code."
/>

<PageHeader title="Compiler">
  <p>The <code>packet</code> command, & the errors it reports.</p>
</PageHeader>

<Prose>
  <h2 id="commands">Commands</h2>
  <Table stack>
    <thead>
      <tr><th>Command</th><th>Use</th></tr>
    </thead>
    <tbody>
      <tr>
        <td><code>packet compile &lt;source&gt; &lt;target&gt;</code></td>
        <td>Compiles the project in the source folder to code in the target folder.</td>
      </tr>
      <tr>
        <td><code>packet gen &lt;file&gt;</code></td>
        <td>
          Generates the code of a schema file and prints its files. With <code>--root &lt;folder&gt;</code> the file is in
          the project of the folder, and without it the file is a project of its own.
        </td>
      </tr>
      <tr>
        <td><code>packet check &lt;source&gt;</code></td>
        <td>Checks the project in the source folder & prints its warnings, without generating code.</td>
      </tr>
      <tr>
        <td><code>packet breaking &lt;old&gt; &lt;new&gt;</code></td>
        <td>
          Checks the project in the new folder for changes that break the data of the project in the old folder. With
          <code>--against &lt;ref&gt;</code> the old version is the folder at a git ref, like
          <code>packet breaking --against master schema</code>.
        </td>
      </tr>
      <tr>
        <td><code>packet fmt &lt;paths&gt;</code></td>
        <td>
          Formats the schema files & the schema files of the folders in place. With <code>--check</code> it only checks that
          they are formatted.
        </td>
      </tr>
      <tr>
        <td><code>packet lsp</code></td>
        <td>Runs the language server, which an editor starts to check, format & navigate schema files.</td>
      </tr>
      <tr>
        <td><code>packet validate &lt;file&gt;</code></td>
        <td>Validates a schema file & prints its semantic tree.</td>
      </tr>
      <tr>
        <td><code>packet parse &lt;file&gt;</code></td>
        <td>Parses a schema file & prints its syntax tree.</td>
      </tr>
    </tbody>
  </Table>
  <ul>
    <li>
      With <code>--lang &lt;language&gt;</code>, <code>compile</code>, <code>gen</code> and <code>check</code> target
      <code>c</code>, <code>cpp</code>, <code>csharp</code>, <code>go</code>, <code>java</code>,
      <code>javascript</code>, <code>kotlin</code>, <code>python</code>, <code>rust</code> (default) or
      <code>typescript</code>.
    </li>
    <li>
      With <code>--package &lt;name&gt;</code>, they set the root package in Java and Kotlin, the root namespace in C#
      and C++, the name prefix in C, and the import path of the target folder in Go (which requires it).
    </li>
    <li>
      With <code>--serde</code>, <code>compile</code>, <code>gen</code> and <code>check</code> also implement serde for
      generated Rust types. With <code>--serde-feature &lt;feature&gt;</code>, those impls are gated behind a Cargo
      feature.
    </li>
    <li>
      With <code>--deny-warnings</code>, <code>compile</code>, <code>gen</code> and <code>check</code> fail on a warning.
    </li>
    <li>
      The repository includes VS Code and JetBrains plugins that start <code>packet lsp</code> automatically for
      <code>.pps</code> files.
    </li>
    <li>
      The <a href={resolve('/rust/code-generation')}>Code Generation</a> page has the files <code>compile</code> writes for
      Rust.
    </li>
    <li>Cargo installs the compiler, as in the <a href={resolve('/start/quick-start')}>Quick Start</a>.</li>
  </ul>

  <h2 id="errors">Errors</h2>
  <p>An error is its code, its message & its place in a schema file.</p>
  <CodeBlock code={users} title="schema/users.pps" />
  <CodeBlock code={error} />
  <ul>
    <li>
      The letter of a code is the step that found the error: P parses a file, V validates it, L links the files, G
      generates the code, & C reads & writes the folders.
    </li>
    <li>The compiler stops at the first schema file with an error, & exits with a status of 1.</li>
    <li>It reports every parse error of that file, or every validate error.</li>
  </ul>

  <h2 id="parse-errors">Parse Errors</h2>
  <p>A parse error is a schema file that doesn't follow the grammar.</p>
  <Table stack>
    <thead>
      <tr><th>Code</th><th>Cause</th></tr>
    </thead>
    <tbody>
      <tr>
        <td><code>P_UNRECOGNIZED_CHARACTER</code></td><td>A character isn't part of any token, like <code>$</code>.</td>
      </tr>
      <tr>
        <td><code>P_EXPECTED_TYPE_DECLARATION</code></td>
        <td>
          Expected <code>struct</code>, <code>message</code>, <code>enum</code>, <code>variant</code> or
          <code>service</code>.
        </td>
      </tr>
      <tr><td><code>P_EXPECTED_TYPE_NAME</code></td><td>Expected the type's name.</td></tr>
      <tr><td><code>P_EXPECTED_FIELD_NAME</code></td><td>Expected the field's name.</td></tr>
      <tr><td><code>P_EXPECTED_CASE_NAME</code></td><td>Expected the case's name.</td></tr>
      <tr><td><code>P_EXPECTED_CALL_NAME</code></td><td>Expected the call's name.</td></tr>
      <tr><td><code>P_EXPECTED_TYPE_TAG</code></td><td>Expected a type.</td></tr>
      <tr><td><code>P_EXPECTED_TAG_NUMBER</code></td><td>Expected a tag number.</td></tr>
      <tr><td><code>P_EXPECTED_NAME</code></td><td>Expected a name, like the name of an import.</td></tr>
      <tr>
        <td><code>P_EXPECTED_NUMBER</code></td><td>
          Expected a number, like the scale of a <code>fixed&lt;P, S&gt;</code>.
        </td>
      </tr>
      <tr><td><code>P_EXPECTED_OPEN_BRACE</code></td><td>Expected a <code>&lbrace;</code>.</td></tr>
      <tr><td><code>P_EXPECTED_CLOSE_BRACE</code></td><td>Expected a <code>&rbrace;</code>.</td></tr>
      <tr><td><code>P_EXPECTED_CLOSE_BRACKET</code></td><td>Expected a <code>]</code>.</td></tr>
      <tr><td><code>P_EXPECTED_OPEN_ANGLE</code></td><td>Expected a <code>&lt;</code>.</td></tr>
      <tr><td><code>P_EXPECTED_CLOSE_ANGLE</code></td><td>Expected a <code>&gt;</code>.</td></tr>
      <tr><td><code>P_EXPECTED_COMMA</code></td><td>Expected a <code>,</code>.</td></tr>
      <tr><td><code>P_EXPECTED_COLON</code></td><td>Expected a <code>:</code>.</td></tr>
      <tr><td><code>P_EXPECTED_EQUALS</code></td><td>Expected a <code>=</code>.</td></tr>
      <tr><td><code>P_EXPECTED_SEMICOLON</code></td><td>Expected a <code>;</code>.</td></tr>
      <tr><td><code>P_EXPECTED_RETURNS</code></td><td>Expected the <code>returns</code> of a call.</td></tr>
      <tr><td><code>P_EXPECTED_IMPORT</code></td><td>Expected an import.</td></tr>
      <tr><td><code>P_EXPECTED_CONFIG</code></td><td>Expected a config statement.</td></tr>
      <tr><td><code>P_EXPECTED_CONFIG_NAME</code></td><td>Expected a config name.</td></tr>
      <tr>
        <td><code>P_EXPECTED_CONFIG_VALUE</code></td><td>
          Expected <code>true</code>, <code>false</code> or a string.
        </td>
      </tr>
      <tr><td><code>P_EXPECTED_RESERVED</code></td><td>Expected a reserved statement.</td></tr>
      <tr><td><code>P_EXPECTED_RESERVED_ITEM</code></td><td>Expected a tag number or a name to reserve.</td></tr>
      <tr><td><code>P_UNEXPECTED_TAG_NUMBER</code></td><td>A struct field has a tag number.</td></tr>
      <tr><td><code>P_UNEXPECTED_CASE_TYPE</code></td><td>An enum case has a type.</td></tr>
      <tr><td><code>P_MISSING_FIELD_TAG_NUMBER</code></td><td>A message field has no tag number.</td></tr>
      <tr><td><code>P_MISSING_CASE_TAG_NUMBER</code></td><td>An enum or a variant case has no tag number.</td></tr>
      <tr><td><code>P_DUPLICATE_BOX</code></td><td>A field or a case is a <code>box</code> more than once.</td></tr>
      <tr>
        <td><code>P_DUPLICATE_DEPRECATED</code></td>
        <td>A type, a field, a case or a call is <code>deprecated</code> more than once.</td>
      </tr>
      <tr>
        <td><code>P_MISPLACED_BOX</code></td>
        <td>A <code>box</code> is inside a type, not in front of the type of a field or a case.</td>
      </tr>
      <tr>
        <td><code>P_MISPLACED_CONFIG</code></td><td>A config statement of a type is after one of its members.</td>
      </tr>
      <tr>
        <td><code>P_MISPLACED_RESERVED</code></td><td>A reserved statement of a type is after one of its members.</td>
      </tr>
      <tr><td><code>P_IMPORT_AFTER_TYPE_DECLARATION</code></td><td>An import is after a type declaration.</td></tr>
      <tr><td><code>P_TYPE_TAG_TOO_DEEP</code></td><td>A type is nested deeper than the parser allows.</td></tr>
    </tbody>
  </Table>

  <h2 id="validate-errors">Validate Errors</h2>
  <p>A validate error is a schema file that follows the grammar but breaks a rule of the language.</p>
  <Table stack>
    <thead>
      <tr><th>Code</th><th>Cause</th></tr>
    </thead>
    <tbody>
      <tr>
        <td><code>V_INVALID_NAME</code></td>
        <td>
          A name breaks a <a href={resolve('/schema/files')}>naming rule</a>, like a type name that doesn't start with
          an uppercase letter.
        </td>
      </tr>
      <tr>
        <td><code>V_UNKNOWN_TYPE</code></td>
        <td>A lowercase type name isn't a built-in type, like <code>strng</code>.</td>
      </tr>
      <tr>
        <td><code>V_INVALID_ARRAY_LENGTH</code></td>
        <td>
          An array's length isn't from 1 to 4,294,967,295, or has a sign or a leading zero, like <code>[01]u8</code>.
        </td>
      </tr>
      <tr>
        <td><code>V_INVALID_FIXED</code></td>
        <td>
          A <code>fixed&lt;P, S&gt;</code> has precision outside 1 to 38, scale greater than precision, or a leading zero.
        </td>
      </tr>
      <tr>
        <td><code>V_INVALID_TAG_NUMBER</code></td>
        <td>A tag number isn't from 1 to 65,535, or has a sign or a leading zero, like <code>01</code>.</td>
      </tr>
      <tr>
        <td><code>V_INVALID_BOX</code></td>
        <td>A <code>box</code> is on a type that isn't a named type or an array, like <code>box u8</code>.</td>
      </tr>
      <tr>
        <td><code>V_UNKNOWN_CONFIG</code></td>
        <td>No generator reads the config, like <code>unknown.name</code>.</td>
      </tr>
      <tr>
        <td><code>V_INVALID_CONFIG_VALUE</code></td>
        <td>
          A config value isn't <code>true</code>, <code>false</code> or a string. A string only escapes a <code>"</code>
          or a <code>\</code>.
        </td>
      </tr>
      <tr>
        <td><code>V_INVALID_RESERVED</code></td>
        <td>A struct reserves something, or a service reserves a tag number.</td>
      </tr>
      <tr><td><code>V_DUPLICATE_TYPE_NAME</code></td><td>Two types of a file have the same name.</td></tr>
      <tr><td><code>V_DUPLICATE_FIELD_NAME</code></td><td>Two fields of a type have the same name.</td></tr>
      <tr><td><code>V_DUPLICATE_CASE_NAME</code></td><td>Two cases of a type have the same name.</td></tr>
      <tr><td><code>V_DUPLICATE_CALL_NAME</code></td><td>Two calls of a service have the same name.</td></tr>
      <tr>
        <td><code>V_DUPLICATE_TAG_NUMBER</code></td><td>Two fields or cases of a type have the same tag number.</td>
      </tr>
      <tr><td><code>V_DUPLICATE_IMPORT_NAME</code></td><td>Two imports of a file have the same name.</td></tr>
      <tr><td><code>V_IMPORT_NAME_CONFLICT</code></td><td>A name is both imported & declared in a file.</td></tr>
      <tr><td><code>V_DUPLICATE_CONFIG</code></td><td>A config is set twice.</td></tr>
      <tr><td><code>V_DUPLICATE_RESERVED</code></td><td>A tag number or a name is reserved twice.</td></tr>
      <tr>
        <td><code>V_INVALID_TAG_RANGE</code></td>
        <td>A reserved range ends before it starts, like <code>9 to 4</code>.</td>
      </tr>
      <tr><td><code>V_RESERVED_TAG_NUMBER</code></td><td>A field or a case has a reserved tag number.</td></tr>
      <tr><td><code>V_RESERVED_NAME</code></td><td>A field, a case or a call has a reserved name.</td></tr>
    </tbody>
  </Table>

  <h2 id="link-errors">Link Errors</h2>
  <p>A link error is a name that crosses files, or a type that holds itself.</p>
  <Table stack>
    <thead>
      <tr><th>Code</th><th>Cause</th></tr>
    </thead>
    <tbody>
      <tr>
        <td><code>L_UNRESOLVED_IMPORT</code></td><td>
          An import names a type that doesn't exist, like <code>other.Missing</code>.
        </td>
      </tr>
      <tr><td><code>L_UNRESOLVED_TYPE</code></td><td>A type name is neither declared nor imported.</td></tr>
      <tr><td><code>L_IMPORTED_SERVICE</code></td><td>An import names a service.</td></tr>
      <tr>
        <td><code>L_SERVICE_AS_TYPE</code></td>
        <td>A service is used as a type, like the type of a field or the response of a call.</td>
      </tr>
      <tr><td><code>L_TYPE_LOOP</code></td><td>A type holds itself without a <code>box</code>.</td></tr>
      <tr>
        <td><code>L_REQUIRED_LOOP</code></td>
        <td>A type always holds itself, even with a <code>box</code>, so a value of it never ends.</td>
      </tr>
    </tbody>
  </Table>
  <p>The <a href={resolve('/schema/types')}>Types</a> page has the rules of a <code>box</code>.</p>

  <h2 id="generate-errors">Generate Errors</h2>
  <p>A generate error is a name, import loop or struct layout that doesn't work in the target language.</p>
  <Table stack>
    <thead>
      <tr><th>Code</th><th>Cause</th></tr>
    </thead>
    <tbody>
      <tr>
        <td><code>G_TYPE_NAME_CONFLICT</code></td>
        <td>
          Two types make the same generated name, like <code>FooBar</code> and <code>Foo_Bar</code>, or a type named
          <code>NodeRef</code> and the Ref form of <code>Node</code>.
        </td>
      </tr>
      <tr>
        <td><code>G_FIELD_NAME_CONFLICT</code></td>
        <td>Two fields make the same generated member, like <code>name</code> and <code>set_name</code>.</td>
      </tr>
      <tr>
        <td><code>G_CASE_NAME_CONFLICT</code></td>
        <td>Two cases make the same generated member, like <code>FooBar</code> and <code>Foo_Bar</code>.</td>
      </tr>
      <tr>
        <td><code>G_CALL_NAME_CONFLICT</code></td>
        <td>
          Two calls make the same generated function, like a call renamed to <code>find</code> and a call named
          <code>find</code>.
        </td>
      </tr>
      <tr>
        <td><code>G_MOD_NAME_CONFLICT</code></td>
        <td>
          A type and a schema file make the same generated module, like the type <code>B</code> of <code>a.pps</code>
          and the file <code>a/b.pps</code>.
        </td>
      </tr>
      <tr>
        <td><code>G_MOD_PATH_CONFLICT</code></td>
        <td>Two schema files make module paths that differ only in ASCII case.</td>
      </tr>
      <tr>
        <td><code>G_IMPORT_LOOP</code></td>
        <td>Schema files import each other's types in a loop, which the target language can't import. (ex: Go)</td>
      </tr>
      <tr>
        <td><code>G_RESERVED_TYPE_NAME</code></td>
        <td>
          A type's name is reserved in the target language, like <code>Option</code>, <code>Result</code>,
          <code>Vec</code>, <code>String</code> or <code>Box</code> in Rust.
        </td>
      </tr>
      <tr>
        <td><code>G_RESERVED_CASE_NAME</code></td><td>
          A case's name is reserved in the target language, like <code>Unrecognized</code> in Rust.
        </td>
      </tr>
      <tr>
        <td><code>G_RESERVED_MOD_NAME</code></td>
        <td>
          A schema file's name is reserved in the target language, like <code>lib</code> or <code>bin</code> at the root in
          Rust.
        </td>
      </tr>
      <tr>
        <td><code>G_UNKNOWN_CONFIG</code></td><td>
          The target language's generator doesn't read the config, like <code>rust.unknown</code>.
        </td>
      </tr>
      <tr>
        <td><code>G_INVALID_CONFIG</code></td>
        <td>A config of the generator has a bad value, like a <code>rust.name</code> that isn't a type name.</td>
      </tr>
      <tr><td><code>G_STRUCT_TOO_LARGE</code></td><td>A struct is more than 4,294,967,295 bytes.</td></tr>
      <tr>
        <td><code>G_STRUCT_TOO_DEEP</code></td>
        <td>A field of a struct can be more than 64 levels deep, which is too deep to set in place.</td>
      </tr>
    </tbody>
  </Table>
  <p>The <a href={resolve('/rust/code-generation')}>Code Generation</a> page has the Rust names.</p>

  <h2 id="compile-errors">Compile Errors</h2>
  <p>A compile error is a problem with the project's folders & files, or a struct too large to write.</p>
  <Table stack>
    <thead>
      <tr><th>Code</th><th>Cause</th></tr>
    </thead>
    <tbody>
      <tr>
        <td><code>C_READ_FOLDER</code></td><td>A folder can't be read, like a source folder that doesn't exist.</td>
      </tr>
      <tr><td><code>C_READ_SCHEMA_FILE</code></td><td>A schema file can't be read.</td></tr>
      <tr>
        <td><code>C_LINKED_FOLDER</code></td>
        <td>The source folder has a symbolic link to a folder, which could make a loop.</td>
      </tr>
      <tr><td><code>C_NO_SCHEMA_FILES</code></td><td>The source folder has no schema files.</td></tr>
      <tr>
        <td><code>C_INVALID_MOD_PATH</code></td>
        <td>A schema file's path isn't a mod path, like a folder name with an uppercase letter.</td>
      </tr>
      <tr><td><code>C_INVALID_PROJECT</code></td><td>Two schema files have the same mod path.</td></tr>
      <tr><td><code>C_STRUCT_TOO_LARGE</code></td><td>A struct is more than 4,294,967,295 bytes.</td></tr>
      <tr>
        <td><code>C_STRUCT_TOO_DEEP</code></td>
        <td>A field of a struct can be more than 64 levels deep, which is too deep to set in place.</td>
      </tr>
      <tr><td><code>C_ARRAY_TOO_LARGE</code></td><td>An array's encoded size exceeds 4,294,967,295 bytes.</td></tr>
      <tr><td><code>C_SOURCE_IN_TARGET</code></td><td>The source folder is in the target folder.</td></tr>
      <tr>
        <td><code>C_TARGET_NOT_GENERATED</code></td><td>The target folder has a file the compiler didn't write.</td>
      </tr>
      <tr><td><code>C_READ_FILE</code></td><td>A file of the target folder can't be read.</td></tr>
      <tr><td><code>C_MOVE</code></td><td>A file or a folder can't be moved.</td></tr>
      <tr><td><code>C_REMOVE_FILE</code></td><td>A file of the target folder can't be removed.</td></tr>
      <tr><td><code>C_WRITE_FILE</code></td><td>A generated file can't be written.</td></tr>
    </tbody>
  </Table>

  <h2 id="warnings">Warnings</h2>
  <p>A warning is a problem that doesn't stop the code from being generated.</p>
  <Table stack>
    <thead>
      <tr><th>Code</th><th>Cause</th></tr>
    </thead>
    <tbody>
      <tr><td><code>W_UNUSED_IMPORT</code></td><td>No type of the schema file uses an import.</td></tr>
      <tr>
        <td><code>W_DEPRECATED</code></td>
        <td>
          A field, a case or a call uses a <code>deprecated</code> type, unless it or its type is
          <code>deprecated</code> too.
        </td>
      </tr>
    </tbody>
  </Table>

  <h2 id="breaking-changes">Breaking Changes</h2>
  <p>
    A breaking change is a change that a reader of the old version reads wrong, which <code>packet breaking</code> finds.
  </p>
  <Table stack>
    <thead>
      <tr><th>Code</th><th>Cause</th></tr>
    </thead>
    <tbody>
      <tr><td><code>B_TYPE_REMOVED</code></td><td>A type is removed.</td></tr>
      <tr>
        <td><code>B_TYPE_KIND_CHANGED</code></td><td>
          A type is a different kind of type, like a struct that is now a message.
        </td>
      </tr>
      <tr><td><code>B_STRUCT_CHANGED</code></td><td>A struct has different fields, which changes its layout.</td></tr>
      <tr>
        <td><code>B_TAG_NOT_RESERVED</code></td><td>A message field is removed without reserving its tag number.</td>
      </tr>
      <tr>
        <td><code>B_FIELD_TYPE_CHANGED</code></td><td>A message field has a different type for its tag number.</td>
      </tr>
      <tr>
        <td><code>B_FIELD_TAG_CHANGED</code></td><td>A message field has a different tag number for its name.</td>
      </tr>
      <tr><td><code>B_FIELD_RENAMED</code></td><td>A struct or a message field has a different name.</td></tr>
      <tr><td><code>B_RESERVED_REMOVED</code></td><td>A reserved tag number or name isn't reserved anymore.</td></tr>
      <tr><td><code>B_CASE_REMOVED</code></td><td>An enum or a variant case is removed.</td></tr>
      <tr><td><code>B_CASE_TAG_CHANGED</code></td><td>An enum case has a different tag number.</td></tr>
      <tr><td><code>B_CASE_RENAMED</code></td><td>An enum or a variant case has a different name.</td></tr>
      <tr>
        <td><code>B_CASE_TYPE_CHANGED</code></td>
        <td>A variant case has a different type for its tag number, or gains or loses its value.</td>
      </tr>
      <tr><td><code>B_CALL_REMOVED</code></td><td>A call of a service is removed.</td></tr>
      <tr><td><code>B_CALL_TYPE_CHANGED</code></td><td>A call has a different request or response type.</td></tr>
    </tbody>
  </Table>
  <ul>
    <li>
      A renamed field or case only breaks JSON, YAML & the generated code, so <code>--ignore-renames</code> skips them.
    </li>
    <li>
      The <a href={resolve('/start/changing-a-schema')}>Changing a Schema</a> page has the changes that keep the data.
    </li>
  </ul>
</Prose>
