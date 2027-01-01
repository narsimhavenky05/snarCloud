# Contributing to snarCloud

1. Pick an unassigned issue or propose a focused task. Comment with your approach before substantial work.
2. Fork and clone the repository. Use Node.js 22+ and run `npm test` before making changes.
3. Create a scoped branch, implement one change, add tests or reproducible verification, and update affected documentation.
4. Run `npm test` again. Open a PR referencing the issue and describe changes, trade-offs, and test results.
5. Respond to review feedback respectfully. Passing tests alone do not guarantee merging; maintainers review correctness, scope, safety and compatibility.

## Reproduce the CI test matrix locally

The CI workflow tests the project with Node.js 22 and Node.js 24. Check the active runtime before
running a test:

```sh
node --version
git --version
```

Run commands from the repository root, where `package.json` is present:

```sh
npm test
node --test test/core.test.mjs
```

The first command runs the same dependency-free suite used by CI. The second runs one existing
test file directly. If the shell reports that the package file or test file is missing, check
`pwd` (or `Get-Location` in PowerShell) and change into the cloned `snarCloud` directory. A test
assertion failure means the test ran and found a behavior difference. Keep that output when
reporting the failure instead of treating it as a working-directory problem.

Use Node.js 22 or 24 for a local comparison with CI. Record the exact `node --version` output and
the `npm test` result in a pull request.

## Contributor tracks
- Beginner: documentation, examples and focused tests.
- Intermediate: prototype modules, interface validation and developer tooling.
- Advanced: architecture proposals, scalability, security and integration design.

No credentials, copied proprietary code, spam PRs, or changes solely to inflate activity. You must understand and be able to explain contributed code, including AI-assisted code. Keep discussions professional and inclusive. Report vulnerabilities privately as described in SECURITY.md.
