# Extended CI/CD and SecOps Pipeline

[![Capstone pipeline flowchart by GitHub event](cicd-diagrams/01-master-architecture.png)](cicd-diagrams/01-master-architecture.svg)

[Detailed workflow flowcharts](cicd-diagrams/README.md#detailed-flowcharts)

## How the entire CI pipeline works

### 1. Pull-request validation

A pull request starts the application tests and all five SecOps workflows independently:

1. **Change detection:** [`test.yaml`](.github/workflows/test.yaml) uses [`file-filters.yaml`](.github/utils/file-filters.yaml) to identify affected service paths. The Go API and Go migrator are linked filters, so either can select both.
2. **Matrix tests:** each selected service receives its own job. The workflow installs the matching toolchain, installs Task, runs `task install-ci`, and then `task test`. `fail-fast: false` lets other service jobs finish after one fails.
3. **Security policy:** [`security-baseline.yaml`](.github/workflows/security-baseline.yaml) validates [`security-gates.yaml`](.github/security/security-gates.yaml). The other scanners resolve their own settings through [`security-policy/action.yaml`](.github/actions/security-policy/action.yaml).
4. **Security results:** CodeQL and Trivy publish SARIF to **Security → Code scanning**. Baseline, Gitleaks, CodeQL, `govulncheck`, and container-scan steps write explicit summaries; Trivy gate scans also emit human-readable tables in workflow logs.
5. **Merge control:** the policy lists six required check names, but the workflow does not create or enforce a GitHub ruleset. Configure those names in branch protection/rulesets separately. Terraform validation is additional path-scoped CI for infrastructure changes.

### 2. SecOps coverage and current enforcement

| Control | Workflow and implementation | Result destination |
|---|---|---|
| Policy baseline | [`security-baseline.yaml`](.github/workflows/security-baseline.yaml): schema, severity floor, required-check list, contradictory settings | Job summary dashboard; invalid policy fails |
| SAST | [`sast.yaml`](.github/workflows/sast.yaml): CodeQL `security-extended` for Go, JavaScript/TypeScript, and Python | Code scanning + summary |
| Secrets | [`secret-scan.yaml`](.github/workflows/secret-scan.yaml): Gitleaks with full history | Summary + artifact |
| Dependencies / SCA | [`dependency-scan.yaml`](.github/workflows/dependency-scan.yaml): Trivy filesystem scans and reachability-aware `govulncheck` | Trivy SARIF + console gate output + `govulncheck` summary |
| Kubernetes / Docker / Terraform | [`iac-scan.yaml`](.github/workflows/iac-scan.yaml): renders and parses Helm before Trivy; scans Dockerfiles and Terraform | Code scanning + console gate output |
| Container images | [`build-push.yaml`](.github/workflows/build-push.yaml): Trivy scans the loaded local image before `docker push` | Code scanning + summary + publish gate |
| DAST | Defined in policy but **disabled and not implemented** | None |

The implemented checks currently use `enabled: true` and `enforcement: "warn"`. Trivy uses the configured exit code for qualifying findings at **HIGH and CRITICAL**. Gitleaks, `govulncheck`, and CodeQL use the policy to control whether action errors fail the job. CodeQL publishes alerts without a separate severity gate. Policy validation and malformed rendered manifests can fail a job independently of findings. [Trivy exceptions](.trivyignore)

### 3. Push, release, and environment routing

A push to `main` can independently start tests, SecOps, Release Please, image builds, and Terraform according to each workflow's event/path filters. There is no implicit “all checks passed” edge between those workflows.

[`release-please.yaml`](.github/workflows/release-please.yaml) maintains release PRs, changelogs, versions, and tags for five packages. The Go API and migrator versions are linked. After a release PR is merged, the next main-branch Release Please run creates the service release/tag.

[`build-push.yaml`](.github/workflows/build-push.yaml) routes its three entry modes as follows:

| Entry | Services selected | Version/image tag | GitOps environment |
|---|---|---|---|
| Push to `main` with `services/**` changes | Changed-service matrix | Extended `X.Y.Z-000N-g<SHA>` form | `staging` |
| Tag matching `**@[0-9]*.[0-9]*.[0-9]*` | Service named by the tag | Release `X.Y.Z` | `production` |
| Manual dispatch | Selected service | Optional input version, otherwise extended version | `development` |

Each build sets up Task, QEMU, and Buildx; computes the tag; builds a single `linux/amd64` image with `load: true, push: false`; scans it; and only then executes the push step. In `block` mode a qualifying container finding stops both publication and the GitOps dispatch. In current `warn` mode it reports and continues.

### 4. Continuous delivery through GitOps

1. A successful image push invokes [`update-gitops-manifests.yaml`](.github/workflows/update-gitops-manifests.yaml) with `service`, `version`, and `environment` using `gh workflow run`.
2. The GitOps workflow serializes updates per service/environment, rewrites the matching marker in Helm values, displays the diff, and commits/rebases/pushes to `main` with `[skip ci]` and retry/backoff.
3. An operator applies the root Application after Terraform installs Argo CD. It watches `deploy/argocd/applications` on `main`. [Root Application](deploy/argocd/root.yaml)
4. The [staging](deploy/argocd/applications/services-staging.yaml) and [production](deploy/argocd/applications/services-production.yaml) ApplicationSets render PostgreSQL and the application charts with common plus environment-specific values.
5. Automated sync, prune, and self-heal reconcile the workloads. Child Application wave annotations express intended order. The generated Applications sync independently, and the Go API Application waits for its own PreSync migration Job. Pods pull the published images from Docker Hub. [Argo CD Application health](https://argo-cd.readthedocs.io/en/stable/operator-manual/health/#argocd-app)

Manual image builds target `development`. The repository has tag markers and Argo CD ApplicationSets for **staging** and **production**, so the development route can publish an image without updating Git or deploying. The Go API chart contains the migrator’s image tag and runs it as a PreSync Job.

### 5. Infrastructure pipeline

[`terraform.yaml`](.github/workflows/terraform.yaml) is a separate infrastructure path:

- **Every matching PR/push and every dispatch:** `fmt`, backend-free `init`, and `validate` run without AWS credentials.
- **PR, main push, or manual `plan`:** configure AWS, initialize encrypted S3 state with DynamoDB locking, run `plan`, and publish the plan summary.
- **Manual `apply` or `destroy` only:** pass through the `production-infra` environment, then run the selected action. No push or merge automatically applies infrastructure.

### 6. Failure investigation and maintenance

- Automatic investigations start after **Run Tests** fails or times out and use trusted default-branch code. Manual dispatch accepts a run ID and attempt. The investigator fetches failed jobs from the latest attempt and records the requested attempt separately. It redacts and parses logs, optionally uses bounded DeepSeek analysis, and creates or updates a PR comment or issue by fingerprint. [Investigator workflow](.github/workflows/agent-investigate.yaml)
- [`.github/dependabot.yml`](.github/dependabot.yml) opens weekly Go, npm, Python, Docker, and GitHub Actions update PRs; those PRs enter the normal CI/SecOps path.
- [`close-stale-issues-and-prs.yaml`](.github/workflows/close-stale-issues-and-prs.yaml) runs nightly or manually and marks/closes inactive issues and PRs after 30 days.
- All 12 workflows support `workflow_dispatch`.

## Workflow source index

| Workflow | Purpose |
|---|---|
| [`test.yaml`](.github/workflows/test.yaml) | Changed-service test matrix and optional synthetic agent-validation failure |
| [`security-baseline.yaml`](.github/workflows/security-baseline.yaml) | Security policy contract validation and dashboard |
| [`secret-scan.yaml`](.github/workflows/secret-scan.yaml) | Gitleaks secret scanning |
| [`sast.yaml`](.github/workflows/sast.yaml) | Multi-language CodeQL SAST |
| [`dependency-scan.yaml`](.github/workflows/dependency-scan.yaml) | Trivy lockfile/license scanning and `govulncheck` |
| [`iac-scan.yaml`](.github/workflows/iac-scan.yaml) | Rendered Kubernetes, Dockerfile, and Terraform scanning |
| [`build-push.yaml`](.github/workflows/build-push.yaml) | Build, pre-publish image scanning, Docker Hub push, GitOps handoff |
| [`update-gitops-manifests.yaml`](.github/workflows/update-gitops-manifests.yaml) | Version-tag update and desired-state commit |
| [`release-please.yaml`](.github/workflows/release-please.yaml) | Release PRs, changelogs, versions, and tags |
| [`terraform.yaml`](.github/workflows/terraform.yaml) | Terraform validation, plan, and manually gated apply/destroy |
| [`agent-investigate.yaml`](.github/workflows/agent-investigate.yaml) | Failed-test investigation and sanitized reporting |
| [`close-stale-issues-and-prs.yaml`](.github/workflows/close-stale-issues-and-prs.yaml) | Scheduled issue/PR maintenance |

## Local `act` behavior

The flowchart describes GitHub-hosted runs. Under `act`, guards skip or adjust Docker Hub login and push, GitOps dispatch and push, SARIF upload, CodeQL analysis, and credentialed Terraform operations.
