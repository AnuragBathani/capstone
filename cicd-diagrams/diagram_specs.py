"""Content and coordinates for the Capstone diagram pack."""

from dataclasses import dataclass


@dataclass(frozen=True)
class Card:
    key: str
    bounds: tuple[int, int, int, int]
    tone: str
    title: str
    lines: tuple[str, ...] = ()


@dataclass(frozen=True)
class Link:
    source: str
    target: str
    start: str = "right"
    end: str = "left"
    bends: tuple[tuple[int, int], ...] = ()
    start_offset: int = 0
    end_offset: int = 0
    dashed: bool = False
    caption: str = ""
    caption_at: tuple[int, int] = (0, 0)


@dataclass(frozen=True)
class Diagram:
    stem: str
    title: str
    subtitle: str
    height: int
    cards: tuple[Card, ...]
    links: tuple[Link, ...]
    notes: tuple[tuple[int, int, str], ...] = ()
    direction: str = "TB"


MASTER = Diagram(
    "01-master-architecture",
    "Capstone Pipeline Overview",
    "GitHub events, workflows, and deployment handoffs",
    800,
    cards=(
        Card(
            "dependabot",
            (36, 96, 200, 60),
            "event",
            "Weekly Dependabot",
            ("Opens update PRs",),
        ),
        Card("pr", (286, 96, 210, 60), "event", "Pull request"),
        Card("main", (36, 224, 200, 64), "event", "Push to main"),
        Card(
            "checks",
            (612, 126, 222, 80),
            "ci",
            "Run Tests + SecOps",
            ("Path filters where configured",),
        ),
        Card(
            "agent",
            (1008, 126, 236, 80),
            "agent",
            "Failure investigator",
            ("DeepSeek when needed", "PR comment or issue"),
        ),
        Card(
            "terraform",
            (612, 234, 270, 80),
            "infra",
            "Terraform validate + plan",
            ("Matching infrastructure changes",),
        ),
        Card(
            "release",
            (36, 352, 200, 64),
            "delivery",
            "Release Please",
            ("Tags merged release PRs",),
        ),
        Card(
            "tag",
            (286, 352, 210, 64),
            "event",
            "Release tag pushed",
            ("Production build",),
        ),
        Card(
            "build",
            (552, 422, 240, 76),
            "delivery",
            "Build and publish",
            ("Trivy scan → Docker Hub",),
        ),
        Card(
            "gitops",
            (836, 422, 184, 76),
            "delivery",
            "GitOps update",
            ("Set Helm tag on main",),
        ),
        Card(
            "deploy",
            (1064, 422, 180, 76),
            "delivery",
            "Argo CD → EKS",
            ("Staging or production",),
        ),
        Card("manual", (36, 588, 200, 60), "event", "Manual dispatch"),
        Card(
            "choice",
            (286, 565, 720, 106),
            "ci",
            "Run selected workflow",
            (
                "Tests / SecOps, Release Please, GitOps update, investigator, or stale cleanup",
                "Image build → development image in Docker Hub",
                "Terraform → plan, or apply / destroy through production-infra",
            ),
        ),
        Card("nightly", (36, 708, 200, 60), "event", "Nightly schedule"),
        Card("stale", (286, 708, 350, 60), "ci", "Label or close stale issues and PRs"),
    ),
    links=(
        Link("dependabot", "pr"),
        Link(
            "pr",
            "main",
            "bottom",
            "top",
            ((391, 200), (136, 200)),
            dashed=True,
            caption="Merge to main",
            caption_at=(265, 191),
        ),
        Link("pr", "checks", bends=((532, 126), (532, 166))),
        Link("main", "checks", bends=((532, 256), (532, 166))),
        Link("pr", "terraform", bends=((532, 126), (532, 274))),
        Link("main", "terraform", bends=((532, 256), (532, 274))),
        Link(
            "checks",
            "agent",
            caption="Run Tests fails / times out",
            caption_at=(921, 156),
        ),
        Link("main", "release", "bottom", "top"),
        Link("release", "tag"),
        Link("tag", "build", bends=((520, 384), (520, 460))),
        Link(
            "main",
            "build",
            "left",
            "bottom",
            ((16, 273), (16, 530), (672, 530)),
            start_offset=17,
            caption="Service changes → staging",
            caption_at=(364, 519),
        ),
        Link("build", "gitops"),
        Link("gitops", "deploy"),
        Link("manual", "choice"),
        Link("nightly", "stale"),
    ),
)

CI = Diagram(
    "02-ci-and-secops",
    "Tests and security checks",
    "Service selection, parallel security checks, and GitHub reporting",
    885,
    cards=(
        Card(
            "test_event",
            (36, 96, 298, 84),
            "event",
            "Run Tests triggers",
            (
                "Pull request or manual dispatch",
                "Main push with service or test changes",
            ),
        ),
        Card(
            "filter",
            (36, 222, 298, 70),
            "ci",
            "Filter changed service paths",
            ("Go API and migrator paths are linked",),
        ),
        Card("matches", (36, 330, 298, 86), "decision", "Any matches?"),
        Card("skip_matrix", (370, 341, 168, 64), "output", "Skip matrix"),
        Card(
            "matrix",
            (36, 458, 298, 94),
            "ci",
            "Run the selected services",
            (
                "Set up the toolchain and Task",
                "task install-ci → task test",
            ),
        ),
        Card(
            "result",
            (36, 610, 298, 84),
            "output",
            "Run Tests conclusion",
            ("Failure or timeout → investigator",),
        ),
        Card(
            "synthetic",
            (36, 752, 298, 70),
            "event",
            "Manual test simulation",
            ("Optional synthetic Go failure",),
        ),
        Card(
            "security_event",
            (552, 96, 692, 84),
            "event",
            "SecOps triggers",
            (
                "Pull request, push to main, or a manual dispatch",
                "Security Baseline filters pushes to main.",
            ),
        ),
        Card(
            "baseline",
            (584, 222, 264, 74),
            "security",
            "Security Baseline",
            ("Validate the central YAML policy",),
        ),
        Card("dashboard", (584, 342, 264, 62), "output", "Show policy dashboard"),
        Card(
            "policy",
            (928, 222, 300, 74),
            "security",
            "Resolve each scan policy",
            ("Enabled · enforcement · severity",),
        ),
        Card("enabled", (938, 326, 280, 94), "decision", "Scanner enabled?"),
        Card("skip_scan", (1040, 512, 204, 62), "output", "Skip scanner"),
        Card(
            "scans",
            (530, 480, 490, 142),
            "security",
            "Run independent security scans",
            (
                "Gitleaks for secrets · CodeQL for Go, JS/TS, and Python",
                "Trivy lockfiles and Go govulncheck for dependencies",
                "Trivy config for Dockerfiles, Terraform, and Argo CD",
                "Kubernetes charts use rendered production values.",
            ),
        ),
        Card(
            "code",
            (530, 686, 328, 76),
            "output",
            "GitHub Code scanning",
            ("CodeQL and Trivy SARIF",),
        ),
        Card(
            "logs",
            (898, 686, 346, 76),
            "output",
            "Workflow reports",
            ("Logs, summaries, and the Gitleaks artifact",),
        ),
    ),
    links=(
        Link("test_event", "filter", "bottom", "top"),
        Link("filter", "matches", "bottom", "top"),
        Link("matches", "skip_matrix", caption="No", caption_at=(352, 364)),
        Link(
            "matches", "matrix", "bottom", "top", caption="Yes", caption_at=(210, 441)
        ),
        Link("matrix", "result", "bottom", "top"),
        Link("skip_matrix", "result", "bottom", "right", ((454, 652),)),
        Link("synthetic", "result", "top", "bottom"),
        Link("security_event", "baseline", "bottom", "top", ((898, 201), (716, 201))),
        Link("security_event", "policy", "bottom", "top", ((898, 201), (1078, 201))),
        Link("baseline", "dashboard", "bottom", "top"),
        Link("policy", "enabled", "bottom", "top"),
        Link(
            "enabled",
            "scans",
            "bottom",
            "top",
            ((1078, 452), (775, 452)),
            caption="Yes",
            caption_at=(919, 442),
        ),
        Link(
            "enabled",
            "skip_scan",
            "right",
            "top",
            ((1244, 373), (1244, 465), (1142, 465)),
            caption="No",
            caption_at=(1192, 455),
        ),
        Link("scans", "code", "bottom", "top", ((775, 652), (694, 652))),
        Link("scans", "logs", "bottom", "top", ((775, 652), (1071, 652))),
    ),
    notes=(
        (
            530,
            797,
            "Enabled scans use warn mode. Trivy reports HIGH and CRITICAL at the current severity floor.",
        ),
        (
            530,
            821,
            "Trivy can gate on findings. CodeQL publishes alerts and can fail on action errors in block mode.",
        ),
        (
            36,
            861,
            "GitHub repository rulesets determine which status checks are required for a merge.",
        ),
    ),
)

DELIVERY = Diagram(
    "03-build-release-deploy",
    "Release and image publishing",
    "Versioning, build triggers, the image security gate, and the GitOps handoff",
    985,
    cards=(
        Card(
            "release_event",
            (36, 96, 260, 76),
            "event",
            "Main push or dispatch",
            ("Release Please entry",),
        ),
        Card(
            "release",
            (350, 96, 285, 76),
            "delivery",
            "Release Please",
            ("Opens version and changelog PRs",),
        ),
        Card("merge", (688, 96, 180, 76), "event", "Merge release PR"),
        Card(
            "tag",
            (922, 96, 302, 76),
            "delivery",
            "Publish service release tag",
            ("Release Please runs again on main", "service@X.Y.Z"),
        ),
        Card(
            "main_build",
            (36, 242, 342, 76),
            "event",
            "Main push with service changes",
            ("Changed services → staging",),
        ),
        Card(
            "manual_build",
            (469, 242, 342, 76),
            "event",
            "Manual image build",
            ("Selected service → development",),
        ),
        Card(
            "tag_build",
            (902, 242, 342, 76),
            "event",
            "Matching service tag pushed",
            ("Tagged service → production",),
        ),
        Card(
            "version",
            (450, 375, 380, 84),
            "delivery",
            "Select service matrix and image tags",
            (
                "Release version or extended version with SHA",
                "Manual version override is optional",
            ),
        ),
        Card(
            "local",
            (450, 501, 380, 76),
            "delivery",
            "Build and load the local image",
            ("Buildx · linux/amd64",),
        ),
        Card("enabled", (465, 612, 350, 94), "decision", "Image scan enabled?"),
        Card(
            "scan",
            (36, 752, 370, 86),
            "security",
            "Scan the loaded image with Trivy",
            (
                "Upload SARIF to Code scanning",
                "Run the severity and policy gate",
            ),
        ),
        Card(
            "gate",
            (436, 745, 336, 100),
            "decision",
            "Gate passed?",
            ("Warn findings pass",),
        ),
        Card("halt", (36, 885, 370, 64), "stop", "Halt before push"),
        Card(
            "push",
            (436, 885, 336, 64),
            "delivery",
            "Push image to Docker Hub",
        ),
        Card(
            "handoff",
            (916, 885, 328, 64),
            "output",
            "Dispatch GitOps",
            ("Service · version · environment",),
        ),
    ),
    links=(
        Link("release_event", "release"),
        Link("release", "merge"),
        Link("merge", "tag"),
        Link("tag", "tag_build", "bottom", "top"),
        Link(
            "main_build",
            "version",
            "bottom",
            "top",
            ((207, 342), (560, 342)),
            end_offset=-80,
        ),
        Link("manual_build", "version", "bottom", "top"),
        Link(
            "tag_build",
            "version",
            "bottom",
            "top",
            ((1073, 342), (720, 342)),
            end_offset=80,
        ),
        Link("version", "local", "bottom", "top"),
        Link("local", "enabled", "bottom", "top"),
        Link(
            "enabled",
            "scan",
            "left",
            "top",
            ((221, 659),),
            caption="Yes",
            caption_at=(344, 650),
        ),
        Link("scan", "gate"),
        Link(
            "gate",
            "halt",
            "bottom",
            "top",
            ((604, 863), (221, 863)),
            caption="Blocked or scan error",
            caption_at=(364, 855),
        ),
        Link("gate", "push", "bottom", "top", caption="Yes", caption_at=(630, 873)),
        Link(
            "enabled",
            "push",
            "right",
            "top",
            ((883, 659), (883, 863), (690, 863)),
            end_offset=86,
            caption="No · skip scan",
            caption_at=(802, 852),
        ),
        Link("push", "handoff"),
    ),
)

GITOPS = Diagram(
    "06-argocd-and-runtime",
    "GitOps deployment on EKS",
    "From an image version to a committed Helm update and Argo CD reconciliation",
    1042,
    cards=(
        Card(
            "image",
            (36, 96, 350, 74),
            "event",
            "Build job dispatch",
            ("After the Docker Hub push",),
        ),
        Card(
            "manual",
            (894, 96, 350, 74),
            "event",
            "Direct manual dispatch",
            ("Select the GitOps workflow",),
        ),
        Card(
            "inputs",
            (455, 213, 370, 76),
            "delivery",
            "Receive deployment inputs",
            ("Service · image version · environment",),
        ),
        Card(
            "update",
            (455, 328, 370, 88),
            "delivery",
            "Update the matching Helm tag",
            (
                "Serialize runs per service and environment",
                "Migrator tag lives in the Go API chart",
            ),
        ),
        Card("changes", (485, 451, 310, 88), "decision", "Git diff?"),
        Card(
            "unchanged",
            (928, 452, 316, 86),
            "output",
            "No GitOps commit",
            (
                "Same tag or missing marker",
                "Development has no tag marker",
            ),
        ),
        Card(
            "commit",
            (455, 581, 370, 76),
            "delivery",
            "Commit and push to main",
            ("Rebase and retry · [skip ci]",),
        ),
        Card(
            "argo",
            (455, 700, 370, 94),
            "delivery",
            "Argo CD reconciles main",
            (
                "Staging and production ApplicationSets",
                "Base Helm values + environment overlay",
                "Auto-sync · prune · self-heal",
            ),
        ),
        Card(
            "pre_sync",
            (36, 853, 330, 90),
            "delivery",
            "Go API PreSync",
            (
                "Migration Secret → migration Job",
                "Go API sync waits for Job success",
            ),
        ),
        Card(
            "other_apps",
            (455, 853, 370, 90),
            "delivery",
            "Other Applications sync",
            (
                "PostgreSQL, Node, React, load generator",
                "Independent automated reconciliation",
            ),
        ),
        Card(
            "rollout",
            (918, 853, 326, 90),
            "output",
            "Workloads roll out on EKS",
            ("Pods pull images from Docker Hub",),
        ),
    ),
    links=(
        Link(
            "image", "inputs", "bottom", "top", ((211, 193), (565, 193)), end_offset=-75
        ),
        Link(
            "manual",
            "inputs",
            "bottom",
            "top",
            ((1069, 193), (715, 193)),
            end_offset=75,
        ),
        Link("inputs", "update", "bottom", "top"),
        Link("update", "changes", "bottom", "top"),
        Link("changes", "unchanged", caption="No", caption_at=(861, 484)),
        Link(
            "changes", "commit", "bottom", "top", caption="Yes", caption_at=(665, 564)
        ),
        Link("commit", "argo", "bottom", "top"),
        Link(
            "argo",
            "pre_sync",
            "bottom",
            "top",
            ((640, 824), (201, 824)),
            caption="If Go API needs sync",
            caption_at=(422, 814),
        ),
        Link("argo", "other_apps", "bottom", "top"),
        Link("pre_sync", "rollout", "bottom", "bottom", ((201, 975), (1081, 975))),
        Link("other_apps", "rollout"),
    ),
    notes=(
        (
            36,
            1011,
            "Root Application bootstrap is a separate cluster setup step. Application wave annotations express intended order.",
        ),
    ),
)

TERRAFORM = Diagram(
    "04-terraform",
    "Terraform infrastructure",
    "Validation, remote-state planning, and manually dispatched infrastructure changes",
    998,
    cards=(
        Card(
            "pr",
            (36, 96, 350, 78),
            "event",
            "Pull request",
            ("Terraform files or its workflow change",),
        ),
        Card(
            "main",
            (465, 96, 350, 78),
            "event",
            "Push to main",
            ("Changes under infra/terraform",),
        ),
        Card(
            "manual",
            (894, 96, 350, 78),
            "event",
            "Manual dispatch",
            ("Choose plan, apply, or destroy",),
        ),
        Card(
            "validate",
            (445, 224, 390, 88),
            "infra",
            "Validate without AWS credentials",
            ("fmt -check → init -backend=false → validate",),
        ),
        Card("valid", (470, 367, 340, 98), "decision", "Validation passed?"),
        Card("halt", (940, 382, 304, 68), "stop", "Stop after validation failure"),
        Card("route", (467, 524, 346, 100), "decision", "Manual apply or destroy?"),
        Card(
            "plan",
            (36, 690, 390, 88),
            "infra",
            "Terraform plan",
            (
                "Configure AWS credentials and init backend",
                "Use production.tfvars",
            ),
        ),
        Card(
            "state",
            (472, 696, 338, 76),
            "output",
            "Shared Terraform backend",
            ("Encrypted S3 state · DynamoDB lock",),
        ),
        Card(
            "gate",
            (854, 690, 390, 88),
            "infra",
            "production-infra environment",
            (
                "Apply or destroy proceeds after configured",
                "GitHub protection rules are satisfied.",
            ),
        ),
        Card(
            "summary",
            (36, 829, 390, 80),
            "output",
            "Publish plan excerpt",
            ("GitHub Actions job summary",),
        ),
        Card(
            "apply",
            (854, 826, 390, 86),
            "infra",
            "Apply or destroy",
            (
                "Configure AWS and init the same backend",
                "VPC, EKS, Argo CD, and the AWS LB controller",
            ),
        ),
    ),
    links=(
        Link(
            "pr", "validate", "bottom", "top", ((211, 199), (536, 199)), end_offset=-104
        ),
        Link("main", "validate", "bottom", "top"),
        Link(
            "manual",
            "validate",
            "bottom",
            "top",
            ((1069, 199), (744, 199)),
            end_offset=104,
        ),
        Link("validate", "valid", "bottom", "top"),
        Link("valid", "halt", caption="No", caption_at=(873, 407)),
        Link("valid", "route", "bottom", "top", caption="Yes", caption_at=(664, 499)),
        Link(
            "route",
            "plan",
            "left",
            "top",
            ((231, 574),),
            caption="PR, main push, or manual plan",
            caption_at=(343, 564),
        ),
        Link(
            "route",
            "gate",
            "right",
            "top",
            ((1049, 574),),
            caption="Manual apply or destroy",
            caption_at=(935, 564),
        ),
        Link("plan", "summary", "bottom", "top"),
        Link("plan", "state", dashed=True),
        Link("gate", "apply", "bottom", "top"),
        Link("apply", "state", "left", "bottom", ((641, 869),), dashed=True),
    ),
    notes=(
        (
            36,
            953,
            "The plan job publishes an excerpt. Apply creates its own plan when it runs.",
        ),
        (
            36,
            976,
            "A separate bootstrap module creates the remote state bucket and lock table.",
        ),
    ),
)

AGENT = Diagram(
    "05-ai-investigator",
    "CI failure investigation",
    "From GitHub job logs to a deterministic or model-assisted report",
    1248,
    cards=(
        Card(
            "failure_event",
            (36, 96, 360, 78),
            "event",
            "Run Tests completion",
            ("Failure or timeout", "Uses the default-branch investigator"),
        ),
        Card(
            "manual",
            (884, 96, 360, 78),
            "event",
            "Manual investigation",
            ("Run ID + attempt input",),
        ),
        Card(
            "collect",
            (455, 207, 370, 86),
            "agent",
            "Read GitHub run and latest jobs",
            (
                "Check allowed workflow and find the PR",
                "Select up to five failed or timed-out jobs",
            ),
        ),
        Card(
            "halt",
            (918, 215, 326, 70),
            "stop",
            "Stop without a report",
            ("Disallowed workflow or zero failed jobs",),
        ),
        Card(
            "evidence",
            (455, 336, 370, 88),
            "agent",
            "Prepare failure evidence",
            (
                "Fetch, bound, redact, and parse job logs",
                "Fingerprint the parsed failure",
            ),
        ),
        Card(
            "network_only",
            (458, 470, 364, 108),
            "decision",
            "Network errors only?",
            ("Ignore exit-code footer",),
        ),
        Card(
            "network",
            (36, 630, 370, 98),
            "agent",
            "Deterministic network report",
            ("Use parsed network and timeout evidence",),
        ),
        Card(
            "fallback",
            (446, 630, 388, 98),
            "agent",
            "Deterministic fallback",
            ("Use parsed evidence for an inconclusive report",),
        ),
        Card(
            "model",
            (880, 630, 364, 98),
            "agent",
            "DeepSeek analysis",
            (
                "Up to 6 model calls and 4 read-only tool calls",
                "PR diff, failed logs, or exact-commit source",
            ),
        ),
        Card("valid", (890, 765, 344, 94), "decision", "Valid, evidenced report?"),
        Card(
            "write",
            (455, 931, 370, 84),
            "agent",
            "Write the report and clean raw logs",
            ("JSON · Markdown · metadata · tool trace",),
        ),
        Card(
            "publish",
            (36, 1095, 520, 92),
            "output",
            "Publish to GitHub",
            (
                "Write a job summary and a PR comment or issue",
                "Use the fingerprint to create or update the report",
            ),
        ),
        Card(
            "artifact",
            (724, 1095, 520, 92),
            "output",
            "Upload the report artifact",
            (
                "Seven-day retention",
                "The upload step runs even if publishing fails.",
            ),
        ),
    ),
    links=(
        Link(
            "failure_event",
            "collect",
            "bottom",
            "top",
            ((216, 190), (564, 190)),
            end_offset=-76,
        ),
        Link(
            "manual",
            "collect",
            "bottom",
            "top",
            ((1064, 190), (716, 190)),
            end_offset=76,
        ),
        Link("collect", "halt", caption="Ineligible", caption_at=(872, 241)),
        Link("collect", "evidence", "bottom", "top"),
        Link("evidence", "network_only", "bottom", "top"),
        Link(
            "network_only",
            "network",
            "left",
            "top",
            ((221, 524),),
            caption="Yes",
            caption_at=(323, 514),
        ),
        Link(
            "network_only",
            "fallback",
            "bottom",
            "top",
            caption="Other failure · no key",
            caption_at=(730, 610),
        ),
        Link(
            "network_only",
            "model",
            "right",
            "top",
            ((1062, 524),),
            caption="Other failure · key available",
            caption_at=(942, 514),
        ),
        Link("model", "valid", "bottom", "top"),
        Link(
            "valid",
            "fallback",
            "left",
            "right",
            ((856, 812), (856, 679)),
            caption="No or model error",
            caption_at=(780, 778),
        ),
        Link(
            "network",
            "write",
            "bottom",
            "top",
            ((221, 900), (514, 900)),
            end_offset=-126,
        ),
        Link("fallback", "write", "bottom", "top"),
        Link(
            "valid",
            "write",
            "bottom",
            "top",
            ((1062, 908), (766, 908)),
            end_offset=126,
            caption="Yes",
            caption_at=(910, 897),
        ),
        Link("write", "publish", "bottom", "top", ((640, 1056), (296, 1056))),
        Link("write", "artifact", "bottom", "top", ((640, 1056), (984, 1056))),
    ),
    notes=(
        (
            36,
            1226,
            "The report records the requested attempt. GitHub job retrieval uses the latest attempt for that run.",
        ),
    ),
)

DIAGRAMS = (MASTER, CI, DELIVERY, GITOPS, TERRAFORM, AGENT)
