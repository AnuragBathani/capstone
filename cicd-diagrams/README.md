# Capstone pipeline flowcharts

[![Capstone Pipeline Overview](01-master-architecture.png)](01-master-architecture.svg)

[Master SVG](01-master-architecture.svg) · [PNG](01-master-architecture.png) · [Mermaid](01-master-architecture.mmd)

## Detailed flowcharts

| Flowchart | Follow the workflow | Files |
|---|---|---|
| **Tests and security checks** | From PR, push, or dispatch through service filtering and parallel scans to findings and test results | [SVG](02-ci-and-secops.svg) · [PNG](02-ci-and-secops.png) · [Mermaid](02-ci-and-secops.mmd) |
| **Release and image publishing** | From versioning and build events through Trivy to Docker Hub and the GitOps dispatch | [SVG](03-build-release-deploy.svg) · [PNG](03-build-release-deploy.png) · [Mermaid](03-build-release-deploy.mmd) |
| **GitOps deployment on EKS** | From image version to Helm commit, Argo CD reconciliation, and the Go migration hook | [SVG](06-argocd-and-runtime.svg) · [PNG](06-argocd-and-runtime.png) · [Mermaid](06-argocd-and-runtime.mmd) |
| **Terraform infrastructure** | From validation through AWS-backed planning or manual apply and destroy | [SVG](04-terraform.svg) · [PNG](04-terraform.png) · [Mermaid](04-terraform.mmd) |
| **CI failure investigation** | From failed-job logs through deterministic or DeepSeek analysis to GitHub reporting | [SVG](05-ai-investigator.svg) · [PNG](05-ai-investigator.png) · [Mermaid](05-ai-investigator.mmd) |

The [extended pipeline guide](../EXTENDED-CICD-PIPELINE.md) links each workflow and explains its configuration.

## Regenerate

Edit [diagram_specs.py](diagram_specs.py) and run the command below with CairoSVG installed. Use `--only` followed by a diagram’s file stem to regenerate one flowchart.

```bash
python3 cicd-diagrams/render_diagrams.py
```
