# Reviewing a community pull request

Use this guide to make review evidence consistent when automated checks disagree.

## Read the scope first

Confirm that the PR links an issue and that the changed files match the issue acceptance criteria.
Check tests, documentation, compatibility, security, and whether unrelated generated files or
credentials were included.

## Inspect CI checks

The current workflow runs the same `npm test` command on Node.js 22 and Node.js 24. A check can be
`successful`, `failed`, or `pending`.

- **Successful** means that job completed with exit code zero for its Node version.
- **Failed** means the job produced a failure. Open the job log and identify the first actionable
  error rather than relying on the final summary line.
- **Pending** means evidence is incomplete. Wait for the job or ask the author to rerun it before
  treating the PR as verified.

### Worked example

Suppose the Node.js 22 job passes but the Node.js 24 job fails in `npm test` with a runtime
compatibility error. The PR is not fully verified. Ask the author for the failing test name, the
Node.js 24 version, the local reproduction command, and the smallest fix or compatibility note.
Do not merge based on the passing Node.js 22 job alone. If the failure is an infrastructure issue,
record the job URL and request a rerun or maintainer confirmation.

## Review evidence

Ask for:

1. The exact test command and runtime versions.
2. A focused test or reproduction for the changed behaviour.
3. Documentation updates for user-visible or contributor-facing changes.
4. Known limitations, compatibility risks, and security considerations.

Keep feedback specific and constructive. Explain the risk, point to the relevant file or test, and
suggest a bounded next step. A passing check does not replace review of scope and correctness.

## Final decision

Before merging, confirm the issue is addressed, both Node jobs are successful, requested changes
are resolved, and the PR description records verification and limitations.
