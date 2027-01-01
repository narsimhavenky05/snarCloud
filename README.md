# snarCloud

A self-hostable cloud resource orchestration platform with declarative desired state.

**Status: experimental foundation (pre-alpha).** The current code is a small, dependency-free prototype: Resource reconciliation planner. The modules below are a roadmap, not implemented production services.

## Quick start

Requires Node.js 22+ and Git.

```sh
git clone https://github.com/narsimhavenky05/snarCloud.git
cd snarCloud
npm test
```

The planner convergence example demonstrates a second pass after a provider reports a created
resource:

```sh
node examples/convergence.mjs
```

## Roadmap

- [ ] Resource manifests
- [ ] Desired-state reconciliation
- [ ] Compute provider adapters
- [ ] Storage and network abstractions
- [ ] Quota and policy
- [ ] Identity and tenancy
- [ ] Metrics and audit
- [ ] Local development simulator

See [ROADMAP.md](ROADMAP.md) for milestones, [CONTRIBUTING.md](CONTRIBUTING.md) for contribution steps and [SECURITY.md](SECURITY.md) for reporting vulnerabilities.

## Join development

Browse [good first issues](https://github.com/narsimhavenky05/snarCloud/labels/good%20first%20issue) or [help wanted](https://github.com/narsimhavenky05/snarCloud/labels/help%20wanted). Documentation, tests, accessibility, design proposals and bounded implementations are welcome. Please discuss major architectural changes before coding.

## License

MIT. See [LICENSE](LICENSE).
