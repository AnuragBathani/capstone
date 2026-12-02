# Capstone

**A full-stack demo with an end-to-end delivery pipeline.** A React dashboard shows the database time and request counts from Go and Node.js APIs backed by PostgreSQL. The same repository tests and scans changes in GitHub Actions, publishes container images, deploys them to Amazon EKS with Argo CD, and investigates failed test runs.

[Quickstart](#quickstart) · [Architecture](#architecture) · [Project structure](#project-structure) · [Testing](#testing) · [CI/CD and security](#cicd-and-security) · [Deploy to AWS](#deploy-to-aws) · [Contributing](#contributing)

![Capstone dashboard showing database time and request counts for the Go and Node.js APIs](readme-assets/screenshot.png)

## Quickstart

You’ll need **Docker**, **Go 1.19+**, **Node.js 24**, and **npm 11**. Start each long-running process in its own terminal. Run the commands from the repository root unless the block changes directories.

### 1. Clone the repository and start PostgreSQL

```bash
git clone https://github.com/AnuragBathani/capstone.git
cd capstone

docker run --rm -d --name capstone-postgres \
  -e POSTGRES_PASSWORD=foobarbaz \
  -p 127.0.0.1:5432:5432 \
  --mount "type=bind,source=$PWD/services/other/api-golang-migrator/migrations/000001_create_users_table.up.sql,target=/docker-entrypoint-initdb.d/01-create-request.sql,readonly" \
  postgres:16.3-alpine

docker exec capstone-postgres pg_isready -h 127.0.0.1 -U postgres
```

Repeat the last command until PostgreSQL accepts connections. The container runs the mounted SQL migration during database initialization.

### 2. Start the APIs

**Go API** on port 8000

```bash
cd services/go/api-golang
DATABASE_URL=postgres://postgres:foobarbaz@localhost:5432/postgres go run .
```

**Node.js API** on port 3000

```bash
cd services/node/api-node
npm ci
DATABASE_URL=postgres://postgres:foobarbaz@localhost:5432/postgres npm run dev
```

### 3. Start the dashboard and verify the stack

```bash
cd services/react/client-react
npm ci
npm run dev
```

Open the URL Vite prints, usually `http://localhost:5173`. The dashboard should show a timestamp and request count for each API. Refresh it to see both counts increase, or call the APIs through Vite’s proxy from another terminal. If Vite selects a different port, use it in the commands below.

```bash
curl -fsS http://localhost:5173/api/golang/
curl -fsS http://localhost:5173/api/node/
```

### 4. Generate traffic (optional)

With Python and Poetry installed, send one request per second to the local Go API and refresh the dashboard to see its count rise.

```bash
cd services/python/load-generator-python
poetry install --no-root
API_URL=http://localhost:8000/ DELAY_MS=1000 poetry run python main.py
```

Stop each process with Ctrl+C and run `docker stop capstone-postgres` to remove the temporary database container.

## Architecture

The React client requests both APIs through same-origin routes. Vite proxies them locally, and HAProxy routes them on EKS. Each API records its requests in the shared PostgreSQL `request` table and returns the database time and its own count. The Python load generator calls an API directly.

| Default local route                    | Behavior                                                                  |
| -------------------------------------- | ------------------------------------------------------------------------- |
| `GET :5173/`                           | Serves the React dashboard                                                |
| `GET :5173/api/golang/` → `GET :8000/` | Records a Go request and returns `api`, `currentTime`, and `requestCount` |
| `GET :5173/api/node/` → `GET :3000/`   | Records a Node.js request and returns the same fields                     |
| `GET :8000/ping`, `GET :3000/ping`     | Checks the Go and Node.js APIs                                            |

### Runtime configuration

| Variable | Used by | Purpose |
| --- | --- | --- |
| `DATABASE_URL` or `DATABASE_URL_FILE` | Go and Node.js APIs | PostgreSQL connection string or a file containing it |
| `PORT` | Go and Node.js APIs | Listen port. Defaults to `8000` for Go and `3000` for Node.js |
| `API_URL` | Python load generator | Required target URL |
| `DELAY_MS` | Python load generator | Delay between requests in milliseconds. Defaults to `1000` |

## Project structure

```text
.
├── services/
│   ├── go/api-golang/                     # Go API and Go tests
│   ├── node/api-node/                     # Node.js API and Jest tests
│   ├── react/client-react/                # React source, static assets, and Jest tests
│   ├── python/load-generator-python/      # Traffic generator and pytest tests
│   └── other/api-golang-migrator/
│       └── migrations/                   # PostgreSQL schema migrations
├── agents/devops-ci/
│   ├── src/devops_ci/                     # CI Failure Investigator package
│   └── tests/                             # Investigator tests and log fixtures
├── .github/
│   ├── workflows/                         # Tests, security scans, builds, and releases
│   ├── actions/                           # Shared GitHub Actions
│   └── security/                          # Scanner policies and documentation
├── deploy/
│   ├── charts/                            # Helm charts and environment values
│   └── argocd/                            # Argo CD applications and bootstrap manifest
├── infra/terraform/                       # AWS VPC, EKS, and Terraform state bootstrap
├── cicd-diagrams/                          # Pipeline diagrams and diagram sources
├── readme-assets/                          # Dashboard screenshot and other README images
└── Taskfile.yaml                           # Root entry point for shared development tasks
```

## Testing

With Task installed, run these commands from the repository root to install dependencies and test the Go API using the same tasks as CI. Use the corresponding prefix from the table for the service you changed.

```bash
task api-golang:install-ci
task api-golang:test
```

| Component | Task prefix | Test command from its own directory |
| --- | --- | --- |
| Go API | `api-golang` | `go test ./test -v` |
| Node.js API | `api-node` | `npm test` (Jest) |
| React client | `client-react` | `npm test` (Jest) |
| Python load generator | `load-generator-python` | `poetry run pytest` |

Run `npm run build` in `services/react/client-react/` to produce the Vite build in `dist/`. For the investigator’s offline tests, use Python 3.11+ and run the following from the repository root.

```bash
python3 -m venv .venv
.venv/bin/python -m pip install -e './agents/devops-ci[dev]'
.venv/bin/python -m pytest agents/devops-ci/tests
.venv/bin/devops-ci evaluate-parsers
```

## CI/CD and security

[![Capstone pipeline from pull request checks through staging, production, and failure investigation](cicd-diagrams/01-master-architecture.png)](cicd-diagrams/01-master-architecture.svg)

| Event | What happens |
| --- | --- |
| Open or update a pull request | GitHub Actions detects changed service paths, tests the affected services, and runs security checks. Infrastructure changes also trigger Terraform validation and planning when credentials are available. |
| Push service changes to `main` | GitHub Actions builds and scans images for the affected services, publishes them to Docker Hub, and commits the new staging tags to Helm values. |
| Merge a Release Please PR | Release Please updates versions and changelogs and creates service tags. Those tags trigger image publication and GitOps updates for production. |
| The **Run Tests** workflow fails or times out | The CI Failure Investigator gathers failed-job evidence and publishes a diagnosis. |

Argo CD watches `main` and reconciles the Helm values on EKS. The Go API chart runs the SQL migrator as an Argo CD PreSync Job before its rollout. [Deployment flowchart](cicd-diagrams/06-argocd-and-runtime.svg) · [Workflow reference](EXTENDED-CICD-PIPELINE.md) · [All diagrams](cicd-diagrams/README.md)

### Security checks

CodeQL analyzes source, Gitleaks checks for secrets, and Trivy and `govulncheck` check dependencies. Trivy also scans rendered Helm manifests, Dockerfiles, Terraform, and built images before publication. The checked-in policy runs scanners in **warn mode**, so findings are reported while the pipeline can continue. Set required merge checks separately in GitHub branch protection or rulesets. [Security policy](.github/security/security-gates.yaml) · [Security workflow guide](.github/security/README.md)

### CI failure investigation

The investigator downloads failed-job logs, redacts sensitive values, and extracts errors with deterministic parsers. For ambiguous failures it can use bounded DeepSeek analysis when configured. It updates a PR comment or, for a run without a PR, a GitHub issue. Check the investigation run for its job summary and sanitized artifact. [Setup and verification](agents/devops-ci/README.md)

## Deploy to AWS

The deployment assumes an AWS account, Terraform, the AWS CLI, and `kubectl`. Terraform provisions the VPC and EKS cluster and installs Argo CD and the AWS Load Balancer Controller. The Terraform workflow validates and plans infrastructure changes. Apply and destroy are available through manual dispatch using the `production-infra` GitHub environment. [Terraform setup and state bootstrap](infra/terraform/README.md)

1. **Configure the GitHub workflows.** Use `DOCKERHUB_USERNAME` and `DOCKERHUB_TOKEN` for image publishing, `GHA_CAPSTONE_PERSONAL_ACCESS_TOKEN` for release and GitOps operations, and `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, and `TF_STATE_BUCKET` for Terraform. The investigator uses the GitHub token and optionally `DEEPSEEK_API_KEY`. For a fork, update the Argo CD repository URLs and the image repositories in the service Taskfiles and Helm values.
2. **Prepare the environments.** On a shared cluster, set `ingress.host` in the React, Go API, and Node.js API values to a distinct hostname for each environment. The checked-in staging values inherit the production database and load-generator targets. Set each staging API’s `database.host` to the PostgreSQL service in `postgres-staging` and the staging load generator’s `target.apiUrl` to the API service in `demo-app-staging`. The charts include demo database credentials. Supply managed credentials for a shared deployment. [Helm and Argo CD configuration](deploy/README.md)
3. **Bootstrap Argo CD.** Once Terraform is applied and your kubeconfig points to the EKS cluster, apply the root Application. Argo CD installs HAProxy and CloudNativePG and reconciles the application workloads.

   ```bash
   kubectl apply -f deploy/argocd/root.yaml
   kubectl get applications -n argocd
   kubectl get svc -n haproxy-ingress
   ```

4. **Verify the rollout.** Check the applications’ sync and health status in Argo CD. Open the configured ingress hostname and confirm the dashboard shows both API responses. The HAProxy service’s external address is the load balancer address.

## Troubleshooting

| Symptom | What to check |
| --- | --- |
| The dashboard loads but an API result fails | Confirm both APIs are running on ports `8000` and `3000`. Call the API’s `/` directly with `curl` to distinguish an API or database error from a proxy error. |
| An API reports a missing `request` table | Check `docker logs capstone-postgres` for migration output and confirm the SQL bind mount points to the file in this checkout. |
| An Argo CD sync stalls at the migration | Inspect the Go API’s PreSync Job logs and check that the CloudNativePG cluster is ready and reachable from the application namespace. |
| An image is published without a rollout | Check the target environment’s tag in Helm values and the Argo CD sync status. Manual image builds target `development`, while the checked-in ApplicationSets cover staging and production. |

## Contributing

Run the tests for the services you changed, use Conventional Commit subjects such as `fix(api-node): handle database errors`, and open a pull request describing the change and how you verified it. Include screenshots for visible UI changes. [Contributor guide](AGENTS.md)

## License and credits

Capstone builds on the DevOps Directive GitHub Actions course. The repository license permits personal, educational, and other non-commercial use of the code. See the license for the full terms. [Course repository](https://github.com/sidpalas/devops-directive-github-actions-course) · [License](LICENSE)
