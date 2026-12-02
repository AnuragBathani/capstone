# Repository Guidelines

## Project Structure

- `services/` contains the Go and Node.js APIs, the React client, the Python load generator, and the PostgreSQL migrator. Find Node.js and React source files in each service's `src/`. React static assets live in `services/react/client-react/public/`. SQL migrations live in `services/other/api-golang-migrator/migrations/`.
- `agents/devops-ci/` contains the CI Failure Investigator. Its package lives in `src/devops_ci/`, with tests and log fixtures in `tests/`.
- `.github/workflows/` defines CI and releases. `infra/terraform/` provisions AWS infrastructure, while `deploy/charts/` and `deploy/argocd/` define Kubernetes deployments. Find pipeline diagrams in `cicd-diagrams/` and README assets in `readme-assets/`.

## Build and Run Locally

- Follow the root README to start PostgreSQL with the migration. Run `task api-golang:run`, `task api-node:run`, and `task client-react:run` from the root in separate terminals. Use Node.js 24 and npm 11 for the JavaScript services.
- Run `task install-ci` inside each service you plan to run or test to install its dependencies. Run `npm run build` inside `services/react/client-react/` to build the frontend. Use `task load-generator-python:run` from the root to send sample traffic to the local Go API.

## Coding Style

Use two spaces in JavaScript and JSX, PascalCase for React components, and four spaces and snake_case in Python. Format Go with `gofmt` and Terraform with `terraform fmt -recursive`. For investigator changes, run `ruff check` and `ruff format --check` on `src` and `tests` from `agents/devops-ci/`.

## Testing

Run `task test` inside each changed service to match CI. Go uses `test/*_test.go`, Node.js and React use Jest with `test/*.test.js`, and the Python load generator uses pytest with `tests/test_*.py`. For the investigator, run `python -m pip install -e './agents/devops-ci[dev]'` in a virtual environment, then `python -m pytest agents/devops-ci/tests` from the root. The test configuration sets no repository-wide coverage threshold.

## Commits and Pull Requests

Follow the release history's Conventional Commit style, such as `feat: add agentic CI failure investigator` or `fix(api-node): refresh service metadata`. In the PR, name the affected services or workflows, explain the change, and list the checks you ran. Link related issues and include screenshots for visible UI changes. Review the affected-service checks and security scans before merging.
