import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

type Commit = { hash: string; subject: string };

const TYPES = ['chore', 'feature', 'hotfix'];
const MAX_LENGTH = 72;
const FORMAT = new RegExp(`^(${TYPES.join('|')})\\([a-z0-9]+(-[a-z0-9]+)*\\): \\S.*$`);

/** The sha git gives for a branch that is being deleted. */
const NO_COMMIT = /^0+$/;

/** Returns what is wrong with the first line of a commit message, or null. */
export const checkCommitName = (subject: string): string | null => {
  if (!FORMAT.test(subject)) return 'does not match "type(scope): short message"';
  if (subject.length > MAX_LENGTH) {
    return `is ${subject.length} characters long, the limit is ${MAX_LENGTH}`;
  }
  return null;
};

const git = (...args: string[]) => execFileSync('git', args, { encoding: 'utf8' }).trim();

/**
 * Commits this push adds to the remote. `refs` is what git gives a pre-push hook, one line per
 * branch: <local ref> <local sha> <remote ref> <remote sha>
 */
export const commitsToPush = (refs: string, run = git): Commit[] => {
  const commits = refs
    .split('\n')
    .map((line) => line.trim().split(/\s+/)[1] ?? '')
    .filter((sha) => sha && !NO_COMMIT.test(sha))
    .flatMap((sha) =>
      run('log', '--no-merges', '--format=%h %s', sha, '--not', '--remotes')
        .split('\n')
        .filter(Boolean),
    );
  return [...new Set(commits)].map((line) => {
    const [hash = '', ...subject] = line.split(' ');
    return { hash, subject: subject.join(' ') };
  });
};

/** Returns the report for the terminal, or null when every name is fine. */
export const report = (commits: Commit[]): string | null => {
  const problems = commits
    .map(({ hash, subject }) => ({ hash, subject, problem: checkCommitName(subject) }))
    .filter(({ problem }) => problem);
  if (!problems.length) return null;
  return [
    'Push stopped: rename these commits first.',
    '',
    ...problems.map(({ hash, subject, problem }) => `  ${hash} "${subject}" ${problem}`),
    '',
    `Format: ${TYPES.join(' | ')}(scope): short message`,
    'Example: feature(hero): add scroll animation',
    'Rename the last commit with: git commit --amend',
    'Rename older ones with: git rebase -i <commit before them>',
  ].join('\n');
};

// Run by .husky/pre-push. Git passes the refs on standard input.
if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const message = report(commitsToPush(readFileSync(0, 'utf8')));
  if (message) {
    console.error(message);
    process.exitCode = 1;
  }
}
