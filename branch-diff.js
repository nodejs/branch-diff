#!/usr/bin/env node

import fs from 'fs'
import { createRequire } from 'module'
import path from 'path'
import process from 'process'
import { pipeline } from 'stream/promises'
import { spawn } from 'child_process'
import { once } from 'events'
import { parseArgs } from 'util'
import commitStream from 'commit-stream'
import split2 from 'split2'
import pkgtoId from 'pkg-to-id'
import { isReleaseCommit } from 'changelog-maker/groups'
import { processCommits } from 'changelog-maker/process-commits'
import { collectCommitLabels } from 'changelog-maker/collect-commit-labels'

const pkgFile = path.join(process.cwd(), 'package.json')
const require = createRequire(import.meta.url)
const pkgData = fs.existsSync(pkgFile) ? require(pkgFile) : {}
const pkgId = pkgtoId(pkgData)
const refcmd = 'git rev-list --max-count=1 {{ref}}'
const commitdatecmd = '$(git show -s --format=%cd `{{refcmd}}`)'
const gitcmd = 'git log {{startCommit}}..{{branch}} --until="{{untilcmd}}"'
// Unquoted so the shell splits it on whitespace; `set -f` disables shell globbing (git will still interpret e.g. * as meaning any file).
const pathscmd = 'set -f; {{gitcmd}} -- $BRANCH_DIFF_PATHS'
const ghId = {
  user: pkgId.user || 'nodejs',
  repo: pkgId.name || 'node'
}

function replace (s, m) {
  Object.keys(m).forEach(function (k) {
    s = s.replace(new RegExp('\\{\\{' + k + '\\}\\}', 'g'), () => m[k])
  })
  return s
}

async function spawnCollect (cmd, args, opts, consume) {
  const cp = spawn(cmd, args, opts)
  const [result, [code, signal]] = await Promise.all([consume(cp.stdout), once(cp, 'close')])
  if (code !== 0) {
    throw new Error(`Command "${[cmd, ...args].join(' ')}" exited with ${signal || code}`)
  }
  return result
}

export async function branchDiff (branch1, branch2, options) {
  if (!branch1 || !branch2) {
    throw new Error('Must supply two branch names to compare')
  }

  const repoPath = options.repoPath || process.cwd()
  const commit = await findMergeBase(repoPath, branch1, branch2)
  const branchCommits = await Promise.all([branch1, branch2].map(async (branch) => {
    return branch === branch2
      ? collect(repoPath, branch, commit, options.endRef, options.paths)
      : collect(repoPath, branch, commit)
  }))
  return await diffCollected(options, branchCommits)
}

async function findMergeBase (repoPath, branch1, branch2) {
  const chunks = await spawnCollect('git', ['merge-base', branch1, branch2], {
    cwd: repoPath,
    stdio: ['ignore', 'pipe', 'inherit']
  }, stdout => stdout.toArray())
  return Buffer.concat(chunks).toString('utf-8', 0, 10)
}

function normalizeIfTrailingSlash (commit) {
  if (commit.prUrl && commit.prUrl.at(-1) === '/') {
    commit.prUrl = commit.prUrl.slice(0, -1)
  }
}

async function diffCollected (options, branchCommits) {
  function isInList (commit) {
    normalizeIfTrailingSlash(commit)
    return branchCommits[0].some((c) => {
      if (commit.sha === c.sha) { return true }
      if (commit.summary === c.summary) {
        normalizeIfTrailingSlash(c)
        if (commit.prUrl && c.prUrl) {
          return commit.prUrl === c.prUrl
        } else if (commit.author.name === c.author.name &&
                commit.author.email === c.author.email) {
          if (process.stderr.isTTY) {
            console.error(`Note: Commit fell back to author checking: "${commit.summary}" -`, commit.author)
          }
          return true
        }
      }
      return false
    })
  }

  let list = branchCommits[1].filter((commit) => !isInList(commit))

  await collectCommitLabels(list)

  if (options.excludeLabels.length > 0) {
    list = list.filter((commit) => {
      return !commit.labels || !commit.labels.some((label) => {
        return options.excludeLabels.indexOf(label) >= 0
      })
    })
  }

  if (options.requireLabels.length > 0) {
    list = list.filter((commit) => {
      return commit.labels && commit.labels.some((label) => {
        return options.requireLabels.indexOf(label) >= 0
      })
    })
  }

  return list
}

async function collect (repoPath, branch, startCommit, endRef, paths = '') {
  const endrefcmd = endRef && replace(refcmd, { ref: endRef })
  const untilcmd = endRef ? replace(commitdatecmd, { refcmd: endrefcmd }) : ''
  const logcmd = replace(gitcmd, { branch, startCommit, untilcmd })
  const _gitcmd = paths.trim() ? replace(pathscmd, { gitcmd: logcmd }) : logcmd

  const commitList = []
  await spawnCollect(_gitcmd, [], {
    shell: true,
    cwd: repoPath,
    // Passing it through the env to short-circuit the shell, in case it contains e.g. `$`
    env: { ...process.env, BRANCH_DIFF_PATHS: paths },
    stdio: ['ignore', 'pipe', 'inherit']
  }, (stdout) => pipeline(
    stdout,
    split2(),
    commitStream(ghId.user, ghId.repo),
    async function * (source) {
      for await (const commit of source) {
        commitList.push(commit)
      }
    }
  ))
  return commitList
}

// parseArgs ignores `arg` and `help`; they exist only to build the usage text.
const cliOptions = {
  'commit-url': { type: 'string', arg: '<url>', help: 'commit URL template, with {ref}, {ghUser}, {ghRepo}' },
  'end-ref': { type: 'string', arg: '<ref>', help: 'only list <comparison-branch> commits up to the\ncommit date of <ref>' },
  'exclude-label': { type: 'string', multiple: true, arg: '<l,..>', help: 'drop commits from PRs with any of these labels' },
  'filter-release': { type: 'boolean', help: 'drop Node-style release commits' },
  'find-matching-prs': { type: 'boolean', help: 'look up PRs for commits without PR-URL metadata' },
  format: { type: 'string', arg: '<format>', help: 'simple (default), sequence, sha, plaintext, markdown\nor messageonly' },
  group: { type: 'boolean', short: 'g', help: 'group commits by subsystem prefix' },
  help: { type: 'boolean', short: 'h', help: 'print this help' },
  'patch-only': { type: 'boolean', help: 'alias for --exclude-label=semver-major,semver-minor' },
  paths: { type: 'string', arg: '<p ..>', help: 'only list <comparison-branch> commits touching\nthese space-separated git pathspecs' },
  quiet: { type: 'boolean', short: 'q', help: 'do not print to stdout' },
  repo: { type: 'string', arg: '<repo>', help: 'GitHub repository, default derived from package.json' },
  'require-label': { type: 'string', multiple: true, arg: '<l,..>', help: 'keep only commits from PRs with one of these labels' },
  reverse: { type: 'boolean', help: 'reverse the output order' },
  'sequence-drop': { type: 'string', arg: '<l,..>', help: 'with --format=sequence, mark commits from PRs with\nthese labels as drop instead of pick' },
  user: { type: 'string', arg: '<user>', help: 'GitHub user/org, default derived from package.json' },
  version: { type: 'boolean', short: 'v', help: 'print the version' }
}

function usage () {
  const flags = Object.entries(cliOptions).map(([name, { short, arg }]) =>
    `${short ? `-${short}, ` : ''}--${name}${arg ? `=${arg}` : ''}`)
  const width = Math.max(...flags.map((f) => f.length)) + 1
  const lines = Object.values(cliOptions).map(({ help }, i) =>
    `  ${flags[i].padEnd(width)}${help.replaceAll('\n', `\n  ${' '.repeat(width)}`)}`)
  return `Usage: branch-diff [options] <base-branch> <comparison-branch>

List commits on <comparison-branch> that are not on <base-branch>, matching
loosely by summary and PR-URL (or author) so backported commits are excluded.

Options:
${lines.join('\n')}
`
}

async function main () {
  const { values: argv, positionals } = parseArgs({ allowPositionals: true, options: cliOptions })
  const [branch1, branch2] = positionals
  const splitLabels = (labels = []) => labels.flatMap((l) => l.split(','))

  if (argv.help) {
    return process.stdout.write(usage())
  }

  if (argv.version) {
    return console.log(`v ${require('./package.json').version}`)
  }

  const excludeLabels = splitLabels(argv['exclude-label'])
  if (argv['patch-only']) {
    excludeLabels.unshift('semver-minor', 'semver-major')
  }
  const requireLabels = splitLabels(argv['require-label'])

  if (argv.user) {
    ghId.user = argv.user
  }

  if (argv.repo) {
    ghId.repo = argv.repo
  }

  const options = {
    group: argv.group,
    excludeLabels,
    paths: argv.paths,
    requireLabels,
    endRef: argv['end-ref']
  }

  let list = await branchDiff(branch1, branch2, options)
  if (argv['filter-release']) {
    list = list.filter((commit) => !isReleaseCommit(commit.summary))
  }

  await processCommits(argv, ghId, list)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
