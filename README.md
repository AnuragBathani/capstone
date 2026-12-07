# Capstone – GitHub Actions Course Project

This repository contains the capstone project for the [DevOps Directive GitHub Actions course](https://github.com/sidpalas/devops-directive-github-actions-course). Top-level directories include .github/ (workflows, composite actions, and config), services/ (the microservices), deploy/kubernetes/, utils/, plus a root Taskfile.yaml used by many workflows.  ￼

---

## Repo structure

```bash
.
├── .github/
│   ├── actions/                # Composite actions (e.g., setup-dependencies)
│   ├── utils/                  # release-please config, file-filters, etc.
│   └── workflows/              # All workflow YAML files listed above
├── deploy/
│   ├── argocd/                 # ArgoCD Applications (app-of-apps)
│   ├── charts/                 # Helm chart per service
│   └── kubernetes/             # legacy Civo provisioning Taskfile
├── infra/
│   └── terraform/              # AWS VPC + EKS (see infra/terraform/README.md)
├── services/
│   ├── go/api-golang
│   ├── node/api-node
│   ├── python/load-generator-python
│   ├── react/client-react
│   └── other/api-golang-migrator
├── utils/                      # Helper scripts/tasks
├── Taskfile.yaml               # Shared task definitions used inside workflows
└── readme-assets/
```

---

## Workflows Overview

[![Capstone pipeline flowchart by GitHub event](./cicd-diagrams/01-master-architecture.png)](./cicd-diagrams/01-master-architecture.svg)

Open the [five detailed pipeline flowcharts](./cicd-diagrams/README.md#detailed-flowcharts) for triggers, decision points, and handoffs.

1. **Run Tests** – .github/workflows/test.yaml

    Triggers on push to main when `services/**` or the test workflow changes, on pull requests, and via manual dispatch. It uses dorny/paths-filter to detect changed services, then installs dependencies and runs tests for each selected service.

2. **Build and Push Container Images** – .github/workflows/build-push.yaml

    Runs on:
      •	push to main (builds changed services),
      •	tagged releases matching **@[0-9]*.[0-9]*.[0-9]*, and
      •	manual workflow_dispatch (with service and optional version inputs).

    It logs into Docker Hub, sets up QEMU/Buildx, computes version & image tags via task commands, and pushes images. It then triggers the deploy workflow (update-gitops-manifests.yaml) with gh workflow run, but skips that step when running locally by checking env.ACT.  ￼

3. **Update GitOps Manifests** – .github/workflows/update-gitops-manifests.yaml

    Dispatched by the image build or manually with service, version, and environment. It serializes runs per service/environment, updates matching Helm tags, and pushes changed values to main. Argo CD tracks staging and production. The development route currently has no matching Helm tag markers.

4. **Release Please** – .github/workflows/release-please.yaml

    Runs on push to main and manually. Uses googleapis/release-please-action with a PAT to open PRs and tag releases across multiple packages defined in .github/utils/release-please-config.json and .github/utils/.release-please-manifest.json.  ￼

5. **Close Stale Issues and PRs** – .github/workflows/close-stale-issues-and-prs.yaml

    Nightly cron (0 0 * * *) + manual trigger, using actions/stale to label/close inactive issues and PRs.  ￼

6. **Security Baseline** – .github/workflows/security-baseline.yaml

    Runs on pull requests, matching main-branch pushes, and manual dispatch. It validates the security policy and publishes the configured scan modes to the job summary.

7. **Secret Scan** – .github/workflows/secret-scan.yaml

    Runs on pull_request, push to main, and manual trigger. Scans the repository with Gitleaks, gated by policy.

8. **SAST** – .github/workflows/sast.yaml

    CodeQL across Go, JavaScript/TypeScript, and Python with the `security-extended` query suite. Results publish to **Security → Code scanning**.

9. **Dependency Scan** – .github/workflows/dependency-scan.yaml

    Trivy filesystem scan across `go.sum`, both `package-lock.json` files, and `poetry.lock`, plus `govulncheck` for the Go service (reachability-aware, and catches stdlib vulnerabilities a lockfile scan cannot see). Paired with `.github/dependabot.yml` for automated remediation PRs.

10. **IaC Scan** – .github/workflows/iac-scan.yaml

    Trivy misconfiguration scanning over the Kubernetes manifests, all five Dockerfiles, and the Terraform under `infra/terraform/`.

11. **Terraform** – .github/workflows/terraform.yaml

    Credential-free validation runs for matching infrastructure changes and manual dispatches. Matching PRs, main pushes, and manual plans can run against real state. Apply and destroy require manual dispatch through the `production-infra` environment.

12. **Agent Failure Investigator** – .github/workflows/agent-investigate.yaml

    Starts after `Run Tests` fails or times out, or via manual dispatch. The job lookup uses the latest run attempt. The investigator redacts and parses failed-job logs, uses bounded DeepSeek analysis for ambiguous failures, and creates or updates a PR comment or issue by fingerprint. See the [investigator guide](agents/devops-ci/README.md).

### How the Pieces Fit Together
1. Pull requests and matching pushes to main start Run Tests and SecOps workflows according to their filters.
2. Main service changes and release tags independently start image builds for staging and production, respectively.
3. A successful image push dispatches the GitOps tag update. Argo CD reconciles the resulting Helm values on EKS.
4. Release Please manages versions and changelogs. The investigator handles failed test runs, and separate scheduled jobs handle stale items and dependency updates.

---

## Security

Repository scanners run on pull requests, and container scanning runs during image builds. The enabled checks use **warn mode**. Trivy reports HIGH and CRITICAL findings with available fixes.

| Category | Tool | Gate |
|---|---|---|
| SAST | CodeQL (Go, JS/TS, Python) | `sast.yaml` |
| Secret | Gitleaks | `secret-scan.yaml` |
| Dependency / SCA | Trivy `fs` + govulncheck | `dependency-scan.yaml` |
| IaC / misconfiguration | Trivy `config` | `iac-scan.yaml` |
| Terraform | Trivy `config` | `iac-scan.yaml` |
| Container image | Trivy `image` | inside `build-push.yaml`, **before** the push |

### Policy as code

Scan workflows resolve their settings from `.github/security/security-gates.yaml`
through the `.github/actions/security-policy` composite action. Trivy uses
`block_on_severity` as its reporting floor.

`Security Baseline` validates the policy's schema on every PR and renders the current
enable/enforce matrix into the job summary.

Enabled checks currently use `enforcement: "warn"`. Results appear in job summaries
or **Security → Code scanning**. Trivy uses the policy exit code for findings.
Gitleaks, `govulncheck`, and CodeQL use the policy to control whether action errors
fail the job. See the [extended pipeline guide](EXTENDED-CICD-PIPELINE.md) for details.

### Two things worth knowing

- **The container scan runs before the push.** `build-push.yaml` builds with
  `load: true, push: false` and scans the local image first, so findings are known before
  anything is published. In warn mode the push still proceeds; set `container_scan` to
  `enforcement: "block"` and the scan becomes a true gate that stops the push.

- **Templated manifests break naive IaC scanning.** A chart template
  (`replicas: {{ .Values.replicaCount }}`) is not valid YAML, so a scanner pointed at
  `deploy/` can skip it. `iac-scan.yaml` renders charts with production values, validates
  the output, and includes the Argo CD manifests.

Accepted findings live in `.trivyignore` and require a justification and an expiry date.
Full details, and the deferred hardening backlog, are in
[`.github/security/README.md`](.github/security/README.md).

---

## Iterating Locally with act

To run workflows locally with act (https://github.com/nektos/act), there are Taskfiles and event configurations located in `.github/workflows/<NAME_OF_WORKFLOW>`

For example to run the `test` workflow:

```bash
➜  capstone git:(main) ✗ cd .github/workflows/test
➜  test git:(main) ✗ task trigger-workflow 
task: [trigger-workflow] act pull_request \
  --container-architecture linux/amd64 \
  -s GITHUB_TOKEN="<GITHUB_TOKEN>" \
  -e <PATH_TO_EVENT_JSON> \
  -P ubuntu-24.04=catthehacker/ubuntu:act-22.04 \
  --directory ../../.. \
  -W .github/workflows/test.yaml
```

The security workflows have harnesses too: `.github/workflows/{sast,dependency-scan,iac-scan,secret-scan}`.

### Docker 28+ workaround

act copies its runner payload into `/var/run/act`, but `/var/run` is a symlink to `/run`
in the `catthehacker` images, and Docker 28 refuses tar extraction through a symlink:

```
failed to copy content to container: Error response from daemon: mkdirat var/run: file exists
```

This is an act/Docker incompatibility, not a problem with the workflows. Build a runner
image with a real `/var/run` and point act at it:

```bash
printf 'FROM catthehacker/ubuntu:act-22.04\nRUN rm -f /var/run && mkdir -p /var/run\n' > /tmp/Dockerfile
DOCKER_BUILDKIT=0 docker build -t act-runner-patched:22.04 /tmp
act workflow_dispatch -P ubuntu-24.04=act-runner-patched:22.04 --pull=false -W .github/workflows/iac-scan.yaml
```

### What does not run under act

`CodeQL` analysis and every `upload-sarif` step are guarded by `if: ${{ !env.ACT }}` —
they need GitHub-hosted infrastructure. Locally you get the policy resolution and the
scanners; SARIF ingest only exercises on a real runner.

