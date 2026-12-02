# Extended CI/CD and SecOps Pipeline

> **Looking for the clean, simplified version?** Use the [CI/CD diagram pack](cicd-diagrams/README.md). It provides a high-level master and separate focused PNG/Mermaid diagrams. This document retains the full technical detail.

This document replaces the high-level `readme-assets/workflow-diagram.jpg` view with a diagram generated from the repository's **current 12 GitHub Actions workflows**. Solid arrows show execution or data flow; dotted arrows show configuration, platform integration, or runtime consumption.

> **Important:** the CI workflows are independent GitHub Actions workflows. A green test or security run is not a hard-coded `needs:` dependency of the image-build workflow. PR merge enforcement comes from GitHub branch protection/rulesets, which must be configured separately.

## End-to-end Mermaid diagram

```mermaid
flowchart TB
    subgraph EVENTS["1 · Pipeline triggers"]
        direction LR
        PR(["Pull request"])
        MAIN(["Push to main"])
        TAG(["Release tag<br/>service@X.Y.Z"])
        MANUAL(["Manual<br/>workflow_dispatch"])
        WEEKLY(["Weekly Dependabot"])
        NIGHTLY(["Nightly schedule<br/>00:00 UTC"])
    end

    subgraph CI["2 · Application CI — test.yaml"]
        direction LR
        TFILTER["filter job<br/>dorny/paths-filter"]
        TMATRIX["test matrix<br/>changed services only<br/>fail-fast: false"]
        TRUN["Set up Go / Node / Python + Poetry<br/>Install Task<br/>task install-ci → task test"]
        TRESULT{{"Run Tests<br/>workflow conclusion"}}
        SYNTH["Optional agent-validation-failure job<br/>safe synthetic failure<br/>manual validation only"]

        TFILTER --> TMATRIX --> TRUN --> TRESULT
        SYNTH --> TRESULT
    end

    subgraph SECOPS["3 · SecOps CI — policy-driven and parallel"]
        direction TB
        POLICY["security-gates.yaml<br/>+ security-policy composite action<br/>enabled · warn/block · severity · exit code"]
        BASE["security-baseline.yaml<br/>Validate policy schema<br/>Publish enable/enforce dashboard"]
        SECRET["secret-scan.yaml<br/>Resolve secret_scan policy"]
        SAST["sast.yaml<br/>Resolve sast policy"]
        DEPS["dependency-scan.yaml<br/>Resolve dependency_scan policy"]
        IAC["iac-scan.yaml<br/>Resolve iac_scan + terraform_scan policy"]

        GL["Gitleaks · full git history<br/>Summary + artifact"]
        CODEQL["CodeQL security-extended matrix<br/>Go autobuild · JS/TS · Python"]
        TRIVYFS["Trivy filesystem<br/>Go/npm/Python lockfiles<br/>vulnerability + license report; vulnerability gate"]
        GOVULN["govulncheck<br/>Reachable Go + stdlib vulnerabilities"]
        RENDER["Render every Helm chart with production values<br/>Copy ArgoCD manifests · validate YAML"]
        K8SSCAN["Trivy config<br/>Rendered Kubernetes + ArgoCD"]
        DFSCAN["Trivy config<br/>All service Dockerfiles"]
        TFSCAN["Trivy config<br/>infra/terraform"]
        SUMMARY[("GitHub job summaries<br/>and scan artifacts")]
        SCANLOGS[("Workflow logs<br/>human-readable Trivy gate tables")]
        CODESCAN[("GitHub Security<br/>Code scanning / SARIF")]
        DAST["DAST<br/>disabled / not implemented"]

        SECRET --> GL --> SUMMARY
        SAST --> CODEQL --> CODESCAN
        DEPS --> TRIVYFS --> CODESCAN
        DEPS --> GOVULN --> SUMMARY
        IAC --> RENDER --> K8SSCAN --> CODESCAN
        IAC --> DFSCAN --> CODESCAN
        IAC --> TFSCAN --> CODESCAN
        BASE --> SUMMARY
        TRIVYFS --> SCANLOGS
        K8SSCAN --> SCANLOGS
        DFSCAN --> SCANLOGS
        TFSCAN --> SCANLOGS
        CODEQL --> SUMMARY

        POLICY -. "validates" .-> BASE
        POLICY -.-> SECRET
        POLICY -.-> SAST
        POLICY -.-> DEPS
        POLICY -.-> IAC
        POLICY -. "off" .-> DAST
    end

    STATUS["PR status checks<br/>Run Tests · Security Baseline · SAST<br/>Dependency Scan · IaC Scan · Secret Scan<br/>Branch protection/ruleset is external to these workflows"]

    subgraph RELEASE["4 · Versioning and release automation"]
        direction LR
        RP["release-please.yaml<br/>Release Please on main"]
        RPR["Release PR<br/>version bumps + changelogs<br/>five packages; Go API + migrator linked"]
        RP --> RPR
        RPR -. "merge release PR;<br/>next main run creates release/tag" .-> TAG
    end

    subgraph BUILD["5 · Build, image SecOps, and publish — build-push.yaml"]
        direction TB
        BFILTER["filter job<br/>Select service matrix + environment"]
        BMATRIX["build-and-push matrix<br/>fail-fast: false"]
        BSETUP["setup-dependencies + compute version/image tag<br/>Docker Hub login · QEMU · Buildx"]
        BBUILD["Build linux/amd64 image locally<br/>load: true · push: false<br/>GitHub Actions cache"]
        BSCAN["Trivy image scan BEFORE publish<br/>SARIF report + policy-driven gate<br/>ignore unfixed · .trivyignore"]
        BGATE{"Container gate result"}
        BSTOP["Blocking HIGH/CRITICAL finding<br/>Stop before push and GitOps dispatch"]
        BPUSH["docker push<br/>then gh workflow run via PAT"]
        DHUB[("Docker Hub<br/>versioned image")]

        BFILTER --> BMATRIX --> BSETUP --> BBUILD --> BSCAN --> BGATE
        BGATE -->|"warn, or block + pass"| BPUSH --> DHUB
        BGATE -->|"block + qualifying finding"| BSTOP
        BSCAN --> CODESCAN
        BSCAN --> SUMMARY
        POLICY -. "container_scan" .-> BSCAN
    end

    subgraph GITOPS["6 · GitOps delivery — update-gitops-manifests.yaml"]
        direction TB
        GUPDATE["update-manifests job<br/>Concurrency per service + environment<br/>no cancel-in-progress"]
        GTAG["task utils:update-image-tags-service<br/>Rewrite environment_service marker<br/>in Helm values files"]
        GCOMMIT["Diff → commit → rebase → push main<br/>[skip ci] · retry with backoff"]
        GITMAIN[("main branch<br/>desired state in deploy/charts")]
        ARGO["ArgoCD root app-of-apps<br/>Watches deploy/argocd/applications<br/>automated · prune · selfHeal"]
        PLATFORM["Platform Applications<br/>CloudNativePG · HAProxy · cluster config"]
        APPSETS["Staging + production ApplicationSets<br/>Render five charts with values.yaml<br/>+ environment-specific values"]
        EKS[("AWS EKS workloads<br/>Wave 0: PostgreSQL<br/>Wave 1: Go API + migrator PreSync, Node API, React<br/>Wave 2: load generator")]

        GUPDATE --> GTAG --> GCOMMIT --> GITMAIN --> ARGO
        ARGO --> PLATFORM
        ARGO --> APPSETS --> EKS
        DHUB -. "image pull during rollout" .-> EKS
    end

    subgraph INFRA["7 · Infrastructure CI/CD — terraform.yaml"]
        direction TB
        TFVALIDATE["validate job · no AWS credentials<br/>terraform fmt -check<br/>init -backend=false → validate"]
        TFPLAN["plan job · PR/push/manual plan<br/>AWS credentials + remote state<br/>terraform plan → job summary"]
        TFSTATE[("S3 encrypted state<br/>DynamoDB locking")]
        TFENV["production-infra environment<br/>manual apply/destroy only<br/>approval gate can be configured"]
        TFACTION["terraform apply or destroy<br/>-auto-approve after dispatch/environment gate"]
        AWS[("AWS VPC + EKS<br/>infrastructure")]

        TFVALIDATE --> TFPLAN --> TFSTATE
        TFVALIDATE -->|"manual apply/destroy"| TFENV --> TFACTION --> AWS
        AWS -. "provides cluster" .-> EKS
    end

    subgraph AGENTOPS["8 · Failure intelligence and repository operations"]
        direction TB
        AGENT["agent-investigate.yaml<br/>Trusted default-branch agent<br/>never executes failed PR code"]
        LOGS["Read failed-job logs through GitHub API<br/>Redact + parse evidence<br/>Bounded DeepSeek calls when ambiguous"]
        REPORT["Fingerprint-deduplicated<br/>PR comment or issue"]
        ARTIFACT[("Sanitized investigation artifact<br/>7-day retention")]
        STALE["close-stale-issues-and-prs.yaml<br/>actions/stale · 30 days"]
        STALEOUT["Label/close inactive<br/>issues and pull requests"]
        DEPPR["Dependabot update PRs<br/>Go · npm · pip · Docker · GitHub Actions"]

        AGENT --> LOGS --> REPORT
        LOGS --> ARTIFACT
        STALE --> STALEOUT
    end

    %% Application CI triggers.
    PR --> TFILTER
    MAIN -->|"services/** or test.yaml"| TFILTER
    MANUAL -->|"normal run"| TFILTER
    MANUAL -->|"simulate_agent_failure: true"| SYNTH

    %% SecOps triggers: all PRs and pushes to main; baseline has narrower main paths.
    PR --> BASE
    PR --> SECRET
    PR --> SAST
    PR --> DEPS
    PR --> IAC
    MAIN -->|"services, security, policy action,<br/>or baseline workflow paths"| BASE
    MAIN --> SECRET
    MAIN --> SAST
    MAIN --> DEPS
    MAIN --> IAC
    MANUAL --> BASE
    MANUAL --> SECRET
    MANUAL --> SAST
    MANUAL --> DEPS
    MANUAL --> IAC

    %% Required-check publication, not cross-workflow job dependencies.
    TRESULT --> STATUS
    BASE --> STATUS
    SECRET --> STATUS
    SAST --> STATUS
    DEPS --> STATUS
    IAC --> STATUS

    %% Release and build routes.
    MAIN --> RP
    MANUAL --> RP
    MAIN -->|"services/** → staging"| BFILTER
    TAG -->|"tagged service → production"| BFILTER
    MANUAL -->|"selected service/version<br/>→ development"| BFILTER

    %% Explicit CD handoff; no kubectl from CI.
    BPUSH -->|"dispatch service + version<br/>+ selected environment"| GUPDATE
    MANUAL -->|"service + version + environment"| GUPDATE

    %% Terraform triggers and paths.
    PR -->|"infra/terraform/**<br/>or terraform.yaml"| TFVALIDATE
    MAIN -->|"infra/terraform/**"| TFVALIDATE
    MANUAL -->|"plan / apply / destroy"| TFVALIDATE

    %% Failure investigator and maintenance triggers.
    TRESULT -->|"workflow_run completed:<br/>failure or timed_out"| AGENT
    MANUAL -->|"run_id + run_attempt"| AGENT
    NIGHTLY --> STALE
    MANUAL --> STALE
    WEEKLY --> DEPPR
    DEPPR -. "update PR enters normal<br/>PR CI + SecOps" .-> STATUS

    classDef event fill:#e0f2fe,stroke:#0369a1,color:#0c4a6e,stroke-width:1.5px;
    classDef ci fill:#ecfdf5,stroke:#047857,color:#064e3b;
    classDef security fill:#fff7ed,stroke:#c2410c,color:#7c2d12;
    classDef cd fill:#eff6ff,stroke:#1d4ed8,color:#172554;
    classDef infra fill:#f5f3ff,stroke:#7e22ce,color:#3b0764;
    classDef output fill:#f8fafc,stroke:#475569,color:#0f172a;
    classDef control fill:#fefce8,stroke:#a16207,color:#422006;
    classDef stop fill:#fef2f2,stroke:#b91c1c,color:#7f1d1d;
    classDef disabled fill:#f1f5f9,stroke:#94a3b8,color:#64748b,stroke-dasharray:5 5;

    class PR,MAIN,TAG,MANUAL,WEEKLY,NIGHTLY event;
    class TFILTER,TMATRIX,TRUN,TRESULT,SYNTH ci;
    class POLICY,BASE,SECRET,SAST,DEPS,IAC,GL,CODEQL,TRIVYFS,GOVULN,RENDER,K8SSCAN,DFSCAN,TFSCAN,BSCAN security;
    class RP,RPR,BFILTER,BMATRIX,BSETUP,BBUILD,BPUSH,GUPDATE,GTAG,GCOMMIT,ARGO,PLATFORM,APPSETS cd;
    class TFVALIDATE,TFPLAN,TFENV,TFACTION infra;
    class SUMMARY,CODESCAN,DHUB,GITMAIN,TFSTATE,ARTIFACT,STALE,STALEOUT,DEPPR,AGENT,REPORT output;
    class SCANLOGS output;
    class STATUS,BGATE control;
    class BSTOP stop;
    class DAST disabled;
```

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

The implemented checks are currently `enabled: true` and `enforcement: "warn"`; the Trivy severity floor is **HIGH and CRITICAL**. Findings are visible but do not intentionally fail delivery. Changing a check to `"block"` makes its scanner exit non-zero on qualifying findings. Invalid policy, unknown check names requested from the policy action, or unparseable rendered manifests still fail because those are scanner malfunctions rather than vulnerability findings. Accepted Trivy exceptions live in [`.trivyignore`](.trivyignore).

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
3. ArgoCD—not the CI runner—talks to Kubernetes. The [root app-of-apps](deploy/argocd/root.yaml) watches `deploy/argocd/applications` on `main`.
4. The [staging](deploy/argocd/applications/services-staging.yaml) and [production](deploy/argocd/applications/services-production.yaml) ApplicationSets render PostgreSQL and the application charts with common plus environment-specific values.
5. Automated sync, prune, and self-heal reconcile EKS. Sync waves start PostgreSQL first, then APIs/React (including the Go migrator PreSync hook), then the load generator. Pods pull the published images from Docker Hub.

The workflow accepts `development` for manual builds, but this repository currently defines ArgoCD service ApplicationSets only for **staging** and **production**. The migrator has no standalone ApplicationSet entry; it runs as part of the Go API chart's PreSync migration path.

### 5. Infrastructure pipeline

[`terraform.yaml`](.github/workflows/terraform.yaml) is a separate infrastructure path:

- **Every matching PR/push and every dispatch:** `fmt`, backend-free `init`, and `validate` run without AWS credentials.
- **PR, main push, or manual `plan`:** configure AWS, initialize encrypted S3 state with DynamoDB locking, run `plan`, and publish the plan summary.
- **Manual `apply` or `destroy` only:** pass through the `production-infra` environment, then run the selected action. No push or merge automatically applies infrastructure.

### 6. Failure investigation and maintenance

- [`agent-investigate.yaml`](.github/workflows/agent-investigate.yaml) starts after **Run Tests** completes with `failure` or `timed_out`, or manually with a run ID/attempt. It runs trusted default-branch code, retrieves failed-job logs as data, redacts/parses them, optionally uses bounded DeepSeek analysis, and publishes a fingerprint-deduplicated PR comment or issue plus a sanitized seven-day artifact.
- [`.github/dependabot.yml`](.github/dependabot.yml) opens weekly Go, npm, Python, Docker, and GitHub Actions update PRs; those PRs enter the normal CI/SecOps path.
- [`close-stale-issues-and-prs.yaml`](.github/workflows/close-stale-issues-and-prs.yaml) runs nightly or manually and marks/closes inactive issues and PRs after 30 days.
- Every one of the 12 workflows also supports `workflow_dispatch`; manual-only inputs and conditions are shown explicitly in the diagram.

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

## Changes from the original image

- Added all current SecOps workflows, policy resolution, SARIF/summary outputs, and the pre-publish container gate.
- Added Terraform validation/plan/apply/destroy and its separate environment gate.
- Added the real Release Please → tag → production-build relationship and all three build environment routes.
- Added Docker Hub, the explicit `gh workflow run` handoff, GitOps commits, ArgoCD ApplicationSets, sync order, and EKS.
- Added the failed-test investigator, Dependabot remediation loop, manual dispatches, and stale-item automation.
- Removed `export-timing-data.yaml` / OpenTelemetry export from the current-state diagram because that workflow is not present in this repository revision.

## Local `act` behavior

The workflows contain `env.ACT` guards for local execution. Docker Hub login/push, GitOps dispatch/push, SARIF upload, CodeQL analysis, and credentialed Terraform operations are skipped or adjusted locally. The diagram above describes the real GitHub-hosted pipeline rather than those local simulation shortcuts.
