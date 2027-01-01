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

## Try the planner

After `npm test`, run this from the repository root. It needs no dependencies, credentials or network access.

```sh
node --input-type=module -e "
import { planResources } from './src/core.mjs';
const desired = [{ id: 'web', size: 'small' }, { id: 'db' }];
const actual = [{ id: 'web', size: 'large' }];
console.log(planResources(desired, actual));
"
```

Output:

```text
[ { action: 'create', id: 'db' } ]
```

`db` is only in the desired list, so the planner proposes `create`. `web` is in both lists, so it produces no action. The planner compares IDs only, so the different `size` is ignored.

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
