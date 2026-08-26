# CheckVibe Sample App — "Northwind Storefront"

An **intentionally vulnerable** demo application. It exists for one job: to give a
brand-new CheckVibe account something real to scan on the very first screen, so
the first report is populated instead of empty.

Every finding in here is planted on purpose. The credentials are fabricated and
inert, the dependency versions are pinned to known-vulnerable releases, and the
infrastructure files are misconfigured deliberately.

**Do not deploy this. Do not copy code out of it.**

## What CheckVibe finds in here

Verified against the pinned engines CheckVibe runs on a repository — not
estimated. The counts are the raw findings each engine reports; the report
groups them into ~23 issues.

| Engine | Planted issues |
| --- | --- |
| Secrets (gitleaks, 5) | Fabricated AWS key pair, Stripe-shaped live key, hard-coded JWT signing secret, Slack webhook |
| SAST (opengrep, 13) | SQL injection ×2, command injection, `eval` on a request parameter, path traversal, reflected XSS, stored XSS via `dangerouslySetInnerHTML`, hard-coded signing key, no CSRF middleware |
| Dependencies (osv, 5) | Pinned vulnerable `lodash`, `minimist`, `axios`, `jsonwebtoken`, `tar` |
| IaC (checkov, 6) | World-readable S3 invoice bucket, privileged Kubernetes container, root container on a floating base tag |

Everything else in the repository is deliberately *clean* — express is pinned to
a current release, the Kubernetes manifest sets probes, limits, seccomp and a
network policy, and the bucket has encryption, versioning and logging. That is
not laziness about realism; it is what keeps the demo readable. A sample repo
that also reports forty best-practice nits teaches nothing about the product.

## Keeping the fixture honest

The onboarding demo seeds these findings from a recording rather than waiting on
a live scan (see `dashboard/src/lib/demo/sample-repo.ts` in the CheckVibe
monorepo). That recording is the verbatim output of the same four engines
against a specific commit of this repository, so **"Rescan" on the demo project
should barely move the numbers**.

Change anything in here and the recording has to be refreshed, or the demo starts
describing code that no longer exists. `sample-repo.test.ts` fails if a recorded
finding points at a file this repository no longer contains.
