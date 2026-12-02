# CI/CD Architecture Diagram Pack

Start with the **master architecture**. Open a focused diagram only when you need the internal steps of that workflow.

| Diagram | Use it to understand | PNG | Mermaid source |
|---|---|---|---|
| **1. Master architecture** | Complete CI/CD linkage without tool-level complexity | [PNG](01-master-architecture.png) | [Mermaid](01-master-architecture.mmd) |
| **2. CI and SecOps** | Tests, security scans, policy, results, and Terraform PR checks | [PNG](02-ci-and-secops.png) | [Mermaid](02-ci-and-secops.mmd) |
| **3. Build, release, and deploy** | Release tags, image scanning, Docker Hub, GitOps, and ArgoCD | [PNG](03-build-release-deploy.png) | [Mermaid](03-build-release-deploy.mmd) |
| **4. Terraform** | Validation, planning, state, and manually gated infrastructure changes | [PNG](04-terraform.png) | [Mermaid](04-terraform.mmd) |
| **5. AI investigator** | Failed-test investigation, evidence handling, and reporting | [PNG](05-ai-investigator.png) | [Mermaid](05-ai-investigator.mmd) |

## 1. Master architecture

![Master CI/CD architecture](01-master-architecture.png)

**Read this first.** It shows the architectural handoffs:

```text
Pull request → CI → review/required checks → main
Main or release tag → build + image scan → Docker Hub
Docker Hub → GitOps tag update → ArgoCD → AWS EKS
```

Supporting links are limited to one node each:

- **Release Please** creates service releases/tags for production builds.
- **Main-branch CI** reruns tests and SecOps independently of the build.
- **AI investigator** receives failed **Run Tests** events and publishes a deduplicated report.
- **Manual dispatch** can start builds, GitOps updates, Terraform operations, or an investigation.
- **Dependabot** opens update PRs; nightly automation handles stale issues and PRs.

The image build is not directly dependent on another workflow's success. Required PR checks are enforced through GitHub branch protection/rulesets, not cross-workflow `needs:` relationships.

## 2. CI and SecOps

![CI and SecOps workflow](02-ci-and-secops.png)

This expands the master's CI block:

- [`test.yaml`](../.github/workflows/test.yaml) detects changed services and runs their test matrix.
- [`security-baseline.yaml`](../.github/workflows/security-baseline.yaml) validates the central policy.
- [`secret-scan.yaml`](../.github/workflows/secret-scan.yaml), [`sast.yaml`](../.github/workflows/sast.yaml), [`dependency-scan.yaml`](../.github/workflows/dependency-scan.yaml), and [`iac-scan.yaml`](../.github/workflows/iac-scan.yaml) run their respective scanners.
- [`terraform.yaml`](../.github/workflows/terraform.yaml) validates and plans infrastructure changes for matching paths.

Current SecOps posture: implemented scanners are enabled in **warn** mode; Trivy uses **HIGH + CRITICAL**. DAST is disabled and not implemented.

## 3. Build, release, and deploy

![Build, release, and deployment workflow](03-build-release-deploy.png)

This expands the delivery chain across three workflow files:

1. [`release-please.yaml`](../.github/workflows/release-please.yaml) maintains release PRs and service tags.
2. [`build-push.yaml`](../.github/workflows/build-push.yaml) builds locally, scans before publication, pushes to Docker Hub, and dispatches GitOps.
3. [`update-gitops-manifests.yaml`](../.github/workflows/update-gitops-manifests.yaml) updates Helm values and commits the desired state for ArgoCD.

| Entry point | Environment |
|---|---|
| Main-branch service change | Staging |
| Service release tag | Production |
| Manual build | Development |

ArgoCD performs cluster reconciliation; CI does not run `kubectl`.

## 4. Terraform

![Terraform workflow](04-terraform.png)

[`terraform.yaml`](../.github/workflows/terraform.yaml) separates safe validation from privileged changes:

- Validation uses no AWS credentials.
- Plans use encrypted S3 state and DynamoDB locking.
- Apply and destroy require manual dispatch and pass through the `production-infra` environment.
- A merge never automatically applies infrastructure.

## 5. AI failure investigator

![AI failure investigator workflow](05-ai-investigator.png)

[`agent-investigate.yaml`](../.github/workflows/agent-investigate.yaml) runs only for failed/timed-out **Run Tests** completions or an explicit run ID:

1. Run trusted default-branch agent code.
2. Retrieve failed-job logs through the GitHub API.
3. Redact and parse evidence.
4. Use deterministic diagnosis, with bounded DeepSeek analysis for ambiguous failures.
5. Fingerprint/deduplicate the result.
6. Publish one PR comment or issue and retain sanitized artifacts for seven days.

Failed PR code is treated as data and is never executed by the investigator.

## Visual style

All PNGs use a plain white canvas and white section backgrounds. Rounded nodes are color-coded by responsibility, and every diagram has a bold top-left title with a matching accent line.

## Editing and regenerating

Each `.mmd` file is a standalone Mermaid diagram. The shared [`theme.css`](theme.css) controls the white background, rounded nodes, borders, and arrows. After editing, regenerate the complete styled set with:

```bash
python3 cicd-diagrams/render_diagrams.py
```

To regenerate one diagram:

```bash
python3 cicd-diagrams/render_diagrams.py --only 01-master-architecture
```

[`render_diagrams.py`](render_diagrams.py) runs Mermaid CLI, applies the shared theme, and adds the top-left PNG title. It requires `npx` and Pillow.
