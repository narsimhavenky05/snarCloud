# Pre-release checklist for the Node prototype

This checklist validates a candidate snapshot without creating a tag, publishing a package, or
changing branch settings.

## Clean checkout

- [ ] Start from a clean checkout and record the commit SHA.
- [ ] Use Node.js 22 and Node.js 24 where both runtimes are available.
- [ ] Run `npm test` on each runtime and record the complete result.
- [ ] Review the diff for generated files, credentials, and unrelated changes.

## Version and licence review

- [ ] Confirm the version in `package.json` matches the proposed release notes.
- [ ] Check that `LICENSE` and any third-party notices remain present.
- [ ] Record compatibility changes, supported Node versions, and known limitations.

## Release notes template

```markdown
## v0.x.y — YYYY-MM-DD

### Summary
Describe the tested prototype snapshot.

### Added
- ...

### Changed
- ...

### Fixed
- ...

### Compatibility
- Node.js: 22 and 24
- Breaking changes: none, or describe them here

### Verification
- Commit: `<sha>`
- `npm test` on Node 22: `<result>`
- `npm test` on Node 24: `<result>`

### Known limitations
- ...
```

## Final review

- [ ] A maintainer reviewed the release notes and known limitations.
- [ ] The candidate remains local until the project explicitly approves a release.
