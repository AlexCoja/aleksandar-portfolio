import path from 'node:path';
import type { Rule } from 'eslint';

const LOWERCASE = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const HOOK = /^use[A-Z][A-Za-z0-9]*$/;
const COMPONENT_FILES = ['index', 'styles', 'types', 'constants', 'context'];

const toPascalCase = (name: string) =>
  name
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('');

/** Returns what is wrong with a path relative to `src`, or null. */
export const check = (relativePath: string): string | null => {
  const folders = relativePath.split('/');
  const fullName = folders.pop() ?? '';
  // A test is named after its component: Button.test.tsx.
  const file = fullName.replace('.test.', '.');
  const name = file.replace(/(\.d)?\.tsx?$/, '');
  const isTsx = file.endsWith('.tsx');
  const [area] = folders;
  const parent = folders.at(-1) ?? '';

  const badFolder = folders.find((folder) => !LOWERCASE.test(folder));
  if (badFolder) return `Folder "${badFolder}" must be lowercase (kebab-case).`;

  if (parent === 'hooks') {
    return HOOK.test(name) && !isTsx ? null : `Hook file "${file}" must be named useSomething.ts.`;
  }
  if (HOOK.test(name)) return `Hook "${file}" must live in a hooks folder.`;

  if (area === 'components' || area === 'providers') {
    if (isTsx) {
      const expected = `${toPascalCase(parent)}.tsx`;
      return file === expected ? null : `Component file "${file}" must be named ${expected}.`;
    }
    return COMPONENT_FILES.includes(name)
      ? null
      : `"${file}" is not a component file. Use ${COMPONENT_FILES.map((f) => `${f}.ts`).join(', ')} or hooks/useSomething.ts.`;
  }

  return LOWERCASE.test(name) ? null : `File "${file}" must be lowercase (kebab-case).`;
};

/** Enforces the naming convention described in README.md. */
export const fileNaming: Rule.RuleModule = {
  meta: { type: 'problem', schema: [] },
  create(context) {
    return {
      Program(node) {
        const relativePath = path
          .relative(path.join(context.cwd, 'src'), context.filename)
          .split(path.sep)
          .join('/');
        const message = check(relativePath);
        if (message) context.report({ node, message });
      },
    };
  },
};
