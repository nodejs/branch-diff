import { test, before, after } from 'node:test'
import assert from 'node:assert/strict'
import { execFile } from 'node:child_process'
import { access, mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir, devNull } from 'node:os'
import { dirname, join } from 'node:path'
import { promisify, stripVTControlCharacters } from 'node:util'
import { fileURLToPath } from 'node:url'

const execFileP = promisify(execFile)
const bin = fileURLToPath(new URL('./branch-diff.js', import.meta.url))

// Isolate git from the user's config (signing, hooks, default branch) so
// fixtures are identical everywhere.
const env = {
  ...process.env,
  GIT_CONFIG_GLOBAL: devNull,
  GIT_CONFIG_NOSYSTEM: '1',
  NO_COLOR: '1'
}

let repo
let tick = 0

async function git (...args) {
  const { stdout } = await execFileP('git', args, { cwd: repo, env })
  return stdout.trim()
}

// Each commit gets a later date than the last so `--until` (used by
// `--end-ref`) is deterministic.
async function commit (summary, { body = [], author = 'Alice <alice@example.com>', files = [] } = {}) {
  for (const file of files) {
    await mkdir(join(repo, dirname(file)), { recursive: true })
    await writeFile(join(repo, file), `${summary}\n`, { flag: 'a' })
    await git('add', file)
  }
  const date = new Date(Date.UTC(2026, 0, 1) + (++tick) * 60_000).toISOString()
  const [, name, email] = author.match(/^(.+) <(.+)>$/)
  await execFileP('git', ['commit', '--allow-empty', '-q', '-m', summary, ...body.flatMap((b) => ['-m', b])], {
    cwd: repo,
    env: {
      ...env,
      GIT_AUTHOR_NAME: name,
      GIT_AUTHOR_EMAIL: email,
      GIT_COMMITTER_NAME: name,
      GIT_COMMITTER_EMAIL: email,
      GIT_AUTHOR_DATE: date,
      GIT_COMMITTER_DATE: date
    }
  })
}

async function branchDiff (...args) {
  const { stdout } = await execFileP(process.execPath, [bin, ...args], { cwd: repo, env })
  return stripVTControlCharacters(stdout).split('\n').filter(Boolean)
}

// Summaries from `simple` format lines: `* [sha] - summary (author) [url]`.
async function summaries (...args) {
  return (await branchDiff(...args)).map((line) => line.match(/^\* \[\w+\] - (.+) \(.+?\)(?: \S+)?$/)[1])
}

// PR-URLs avoid the `/<user>/<project>/<type>/<n>` shape so commit-stream
// assigns no `ghIssue` and label collection makes no GitHub API calls.
before(async () => {
  repo = await mkdtemp(join(tmpdir(), 'branch-diff-test-'))
  await git('init', '-q', '-b', 'main')
  await commit('build: shared base')

  await git('checkout', '-q', '-b', 'release')
  await commit('fs: backport with matching PR-URL', { body: ['PR-URL: https://example.com/pr/1'], files: ['lib/fs.js'] })
  await commit('net: backport matched by author')
  await commit('doc: same summary, different PR-URL', { body: ['PR-URL: https://example.com/pr/3'], files: ['doc/a.md'] })
  await commit('test: only on release', { files: ['test/only-release.js'] })

  await git('checkout', '-q', 'main')
  // The release backport above dropped the test change.
  await commit('fs: backport with matching PR-URL', { body: ['PR-URL: https://example.com/pr/1/'], files: ['lib/fs.js', 'test/fs.js'] })
  await commit('net: backport matched by author')
  await commit('doc: same summary, different PR-URL', { body: ['PR-URL: https://example.com/pr/4'], files: ['doc/a.md'] })
  await commit('net: backport matched by author', { author: 'Bob <alice@example.com>', files: ['lib/net.js'] })
  await commit('net: backport matched by author', { author: 'Alice <alice@elsewhere.example>' })
  await commit('crypto: only on main', { files: ['lib/crypto.js'] })
  await commit('2026-01-02, Version 1.0.0 (Current)')
  await commit('Working on v1.0.1')
  await commit('lib: after end ref', { files: ['lib/after.js'] })
})

after(() => rm(repo, { recursive: true, force: true }))

test('lists commits on the comparison branch missing from the base branch', async () => {
  assert.deepEqual(await summaries('release', 'main'), [
    'lib: after end ref',
    'Working on v1.0.1',
    '2026-01-02, Version 1.0.0 (Current)',
    'crypto: only on main',
    'net: backport matched by author', // different email
    'net: backport matched by author', // different name
    'doc: same summary, different PR-URL'
  ])
})

test('compares in the reverse direction', async () => {
  assert.deepEqual(await summaries('main', 'release'), [
    'test: only on release',
    'doc: same summary, different PR-URL'
  ])
})

test('--end-ref stops at the given ref', async () => {
  const list = await summaries('release', 'main', '--end-ref=main~1')
  assert.equal(list[0], 'Working on v1.0.1')
  assert.ok(!list.includes('lib: after end ref'))
})

test('--filter-release drops release commits', async () => {
  const list = await summaries('release', 'main', '--filter-release')
  assert.ok(!list.includes('Working on v1.0.1'))
  assert.ok(!list.includes('2026-01-02, Version 1.0.0 (Current)'))
  assert.equal(list.length, 5)
})

test('--format=sha and --reverse', async () => {
  const shas = await branchDiff('release', 'main', '--format=sha')
  assert.equal(shas.length, 7)
  assert.ok(shas.every((s) => /^[0-9a-f]{10}$/.test(s)))
  assert.equal(shas[0], (await git('rev-parse', 'main')).slice(0, 10))
  assert.deepEqual(await branchDiff('release', 'main', '--format=sha', '--reverse'), shas.toReversed())
})

test('--group orders commits by subsystem', async () => {
  const list = await summaries('release', 'main', '--group', '--filter-release')
  assert.deepEqual(list, [
    'crypto: only on main',
    'doc: same summary, different PR-URL',
    'lib: after end ref',
    'net: backport matched by author',
    'net: backport matched by author'
  ])
})

test('--path limits the output to commits touching the given path', async () => {
  assert.deepEqual(await summaries('release', 'main', '--path=lib'), [
    'lib: after end ref',
    'crypto: only on main',
    'net: backport matched by author'
  ])
})

test('--path accepts paths containing a space', async () => {
  assert.deepEqual(await summaries('release', 'main', '--path=doc lib/crypto.js'), [])
})

test('--path can be passed multiple times', async () => {
  assert.deepEqual(await summaries('release', 'main', '--path=doc', '--path=lib/crypto.js'), [
    'crypto: only on main',
    'doc: same summary, different PR-URL'
  ])
})

test('--path combines with --end-ref', async () => {
  assert.deepEqual(await summaries('release', 'main', '--path=lib', '--end-ref=main~1'), [
    'crypto: only on main',
    'net: backport matched by author'
  ])
})

test('--path matching nothing prints nothing', async () => {
  assert.deepEqual(await branchDiff('release', 'main', '--path=nope'), [])
})

test('--path does not hide backports that touched fewer files', async () => {
  // main's fs commit touches test/fs.js, its backport on release does not.
  assert.deepEqual(await summaries('release', 'main', '--path=test'), [])
})

test('--path globs are git pathspecs, not shell globs', async () => {
  // The working tree is main, which has test/fs.js but not test/only-release.js.
  assert.deepEqual(await summaries('main', 'release', '--path=test/*.js'), ['test: only on release'])
})

test('--path supports pathspec magic', async () => {
  assert.deepEqual(await summaries('release', 'main', '--path=:(exclude)lib'), [
    'doc: same summary, different PR-URL'
  ])
})

test('--path is not evaluated by the shell', async () => {
  await summaries('release', 'main', '--path=lib $(touch pwned) `touch pwned`; touch pwned')
  await assert.rejects(access(join(repo, 'pwned')))
})

test('--version prints the package version', async () => {
  const { version } = JSON.parse(await readFile(new URL('./package.json', import.meta.url)))
  assert.deepEqual(await branchDiff('--version'), [`v ${version}`])
})

test('--help prints usage', async () => {
  const help = await branchDiff('-h')
  assert.equal(help[0], 'Usage: branch-diff [options] <base-branch> <comparison-branch>')
  assert.ok(help.includes('  -g, --group            group commits by subsystem prefix'))
  assert.ok(help.every((line) => line.length <= 80))
})

test('--help and README list the same options, sorted', async () => {
  const help = (await branchDiff('--help')).join('\n')
  const readme = (await readFile(new URL('./README.md', import.meta.url), 'utf8')).split('### Options')[1]
  const helpOptions = [...help.matchAll(/^ {2}(?:-\w, )?--([\w-]+)/gm)].map((m) => m[1])
  const readmeOptions = [...readme.matchAll(/^\* `--([\w-]+)/gm)].map((m) => m[1])
  assert.deepEqual(helpOptions, helpOptions.toSorted())
  assert.deepEqual(readmeOptions, helpOptions)
})

test('missing branch names is an error', async () => {
  await assert.rejects(branchDiff('main'), (err) => {
    assert.equal(err.code, 1)
    assert.match(err.stderr, /Must supply two branch names to compare/)
    return true
  })
})

test('unknown ref is an error', async () => {
  await assert.rejects(branchDiff('nope', 'main'), (err) => {
    assert.equal(err.code, 1)
    assert.match(err.stderr, /git merge-base nope main" exited with 128/)
    return true
  })
})
