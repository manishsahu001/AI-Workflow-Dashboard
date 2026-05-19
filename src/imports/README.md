# Meridian SDLC Platform

Governed AI software delivery with cost-optimization flywheel. 13 provider interfaces, enterprise governance (audit trail, compliance gates, cost controls), C4 architecture diagrams (Mermaid), knowledge base integration, pipeline context carry-forward, agent plugin system, webhook notifications, pluggable observability (OTLP, Datadog, Dynatrace, CloudWatch), GitOps deploy with auto-rollback, infrastructure provisioning, Backstage integration, DORA metrics, and organizational standards (BOM, golden paths, tech radar).

## Complete Flow

```
Human
  │
  ▼
① Req & Design Agent ──→ PRDs, stories, ADRs
  │
  ▼
🔒 Design Approval Gate ──→ Slack/Teams/Email notification
  │
  ▼
② Development Agent ──→ backend + frontend + API contracts
  │                      ◄── feedback from testing/security
  ▼
📦 Git Push ──→ create branch, push generated code
  │
  ▼
⚙️  CI/CD Pipeline ──→ SAST, SCA, secrets, IAM validation, container scan
  │
  ▼
🔀 PR Created ──→ wait for CI to pass
  │
  ▼
③ Security Agent ──→ cross-cutting scan, feedback → dev & design
  │
  ▼
④ Testing Agent ──→ unit + integration + E2E, feedback → dev on failure
  │
  ▼
🔒 QA Approval Gate
  │
  ▼
🔒 Merge Approval Gate ──→ human reviews PR, approves → git merge
  │
  ▼
⑤ Infra Provision Agent ──→ generate Terraform/CDK, run plan
  │
  ▼
🔒 Infra Approval Gate ──→ human reviews plan → terraform apply
  │
  ▼
⑥ GitOps Deploy Agent ──→ push k8s manifests → ArgoCD/Flux sync
  │
  ▼
👁️  Observe ──→ health check loop
  │
  ├── healthy ──→ ✅ Completed
  └── degraded ──→ ⏪ Auto-Rollback → notify → feedback to dev
```

## 13 Provider Interfaces

| # | Provider | Protocol | Adapters |
|---|----------|----------|----------|
| 1 | LLM | `LLMProvider` | Bedrock, OpenAI/Azure, Ollama, SageMaker |
| 2 | Artifact Storage | `ArtifactStore` | S3, Local filesystem |
| 3 | State Storage | `StateStore` | DynamoDB, Local JSON |
| 4 | Event Bus | `EventBus` | EventBridge, Local in-memory |
| 5 | RAG | `RAGProvider` | Bedrock KB, Local, NoOp |
| 6 | CI/CD Pipeline | `PipelineProvider` | CodePipeline, GitHub Actions, Local |
| 7 | Notifications | `NotificationProvider` | Slack, Teams, Email (SES/SMTP), Console |
| 8 | Git | `GitProvider` | GitHub, GitLab, Local |
| 9 | GitOps Deploy | `GitOpsProvider` | ArgoCD, Flux CD, Local |
| 10 | Infrastructure | `InfraProvider` | Terraform, CDK, Local |
| 11 | Observability | `ObservabilityProvider` | OpenTelemetry/OTLP, Datadog, Dynatrace, CloudWatch, Console |
| 12 | Workflow | `WorkflowProvider` | Step Functions, LangGraph, Local |
| 13 | Skill Store | `SkillStore` | SQLite, PostgreSQL |

## Agent Plugin System

```python
from agents.base_agent import BaseAgent
from agents.plugin_registry import agent_registry

# Register a custom agent
@agent_registry.register("compliance_check")
class ComplianceAgent(BaseAgent):
    phase = "compliance_check"

    def observe(self, project_id, inputs):
        return {"artifacts": self.get_artifact(project_id, "development", "backend_code.json")}

    def reason(self, context):
        return json.loads(self.invoke_llm("Check SOC2 compliance..."))

    def act(self, project_id, plan):
        self.put_artifact(project_id, self.phase, "report.json", json.dumps(plan))
        return {"report": json.dumps(plan)}
```

Built-in agents: `req_design`, `development`, `security`, `testing`, `infra_provision`, `gitops_deploy`

## Project Structure

```
agentic-sdlc-orchestrator/
├── apps/                                # Product entrypoints: API and CLI
├── ui/                                  # Browser UI assets served by the API
├── scenarios/                           # Demo, mock, and local launch modes + assets
├── orchestrator/                        # State machine, routing, async jobs, budgets
├── agents/                              # Built-in SDLC agents
├── providers/                           # Composable integrations: LLM, storage, queue, workflow, CI, git
├── workers/                             # Remote worker entrypoints such as AWS queue workers
├── harness/                             # Local workspace execution + codebase analysis
├── config/                              # Runtime composition and pipeline catalogs
├── accelerators/                        # Domain overlays like retail commerce
├── governance/                          # Governance engine + policies
├── prompts/                             # Prompt engine + templates
├── policies/                            # Output validation rules
├── security/                            # Auth and secrets handling
├── skills/                              # Distillation, feedback, memory
├── knowledge_base/                      # Seed KB docs + local KB runtime
├── diagrams/                            # Mermaid/C4 generation helpers
├── infra/                               # Terraform + workflow definitions
├── helm/                                # Kubernetes deployment manifests
├── docs/                                # Architecture, demo material, repo guides
├── scripts/                             # Demo automation and maintenance helpers
├── main.py                              # Backward-compatible API shim
├── run_demo.py                          # Backward-compatible demo shim
├── run_mock.py                          # Backward-compatible mock shim
└── run_local.py                         # Backward-compatible local shim
```

For a more readable breakdown of what belongs where, see [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## MCP Server (IDE Integration)

Expose the full orchestrator to any MCP-compatible IDE (Cursor, VS Code + Continue, Windsurf) without a browser UI:

```bash
pip install -e ".[dev,mcp]"

# stdio transport (for IDE integration)
python -m apps.mcp_server

# SSE transport (for remote / multi-client)
python -m apps.mcp_server --transport sse --port 8003
```

IDE config (e.g. `.cursor/mcp.json`):
```json
{
  "mcpServers": {
    "meridian-sdlc": {
      "command": "python",
      "args": ["-m", "apps.mcp_server"],
      "cwd": "/path/to/agentic-sdlc-orchestrator"
    }
  }
}
```

Available tools: `sdlc_start_project`, `sdlc_advance`, `sdlc_approve_gate`, `sdlc_correct`, `sdlc_status`, `sdlc_get_artifact`, `sdlc_list_artifacts`, `sdlc_save_artifact`, `sdlc_chat`, `sdlc_rollback`, `sdlc_list_projects`, `sdlc_gate_summary`, `sdlc_flywheel_status`, `sdlc_diagrams`, `sdlc_audit`.

## Flywheel-as-a-Service

The distillation flywheel extracted as a standalone multi-tenant cost-reduction engine. Accepts external phase outputs, learns from human approvals, and returns tier routing decisions.

```bash
# Standalone service
python -m apps.flywheel_service --port 8004

# Or mounted on the main API at /api/faas/*
python -m apps.api
```

```bash
# Record a human verdict
curl -X POST http://localhost:8002/api/faas/outcomes \
  -H "Content-Type: application/json" \
  -d '{"tenant_id": "acme", "phase": "development", "context_summary": "Java REST API", "output_summary": "{...}", "outcome": "approved", "confidence": 0.85}'

# Get routing recommendation
curl -X POST http://localhost:8002/api/faas/routing \
  -d '{"tenant_id": "acme", "phase": "development", "context_summary": "Java REST API"}'

# Check tenant maturity + cost savings
curl http://localhost:8002/api/faas/tenants/acme/maturity
```

Tier progression: frontier ($$$) → classification ($$) → finetuned ($) → template ($0). Every approval teaches the engine what good output looks like; every rejection teaches what to avoid.

## Quick Start

```bash
cd agentic-sdlc-orchestrator
python3 -m venv venv && source venv/bin/activate
pip install -e ".[dev]"
cp .env.example .env

# Laptop-safe product demo
# 1. Install Ollama: https://ollama.ai && ollama pull llama3.1:8b
# 2. Optionally set OPENAI_API_KEY to use OpenAI instead
python -m scenarios.demo.run

# Dev/test harness with MockLLM
python -m scenarios.mock.run

# Flywheel validation runner
python -m scenarios.flywheel_demo.run --help

# Synthetic flywheel lab
python -m scenarios.flywheel_lab.run --mode mock --projects 20 --pipeline retail

# Hardening suite
python -m scenarios.hardening.run --mode mock --workspace

# Run from a named deployment spec
python -m scenarios.run_from_spec --spec local-demo
```

## Install Profiles

> **MCP integration**: add `mcp` to any profile below (e.g. `pip install -e ".[dev,mcp]"`).


Use the optional dependency groups in `pyproject.toml` instead of guessing which `requirements*.txt` file to install.

```bash
# Core local development + tests
pip install -e ".[dev]"

# OpenAI-backed local runtime
pip install -e ".[dev,openai]"

# AWS-backed runtime
pip install -e ".[dev,aws]"

# Managed Postgres-backed flywheel memory
pip install -e ".[dev,postgres]"

# OpenTelemetry tracing
pip install -e ".[dev,otel]"

# Datadog APM + metrics
pip install -e ".[dev,datadog]"

# LangGraph workflow engine
pip install -e ".[dev,langgraph]"
```

Legacy `requirements*.txt` files remain in the repo for compatibility, but the extras above are now the source of truth for onboarding.

## Deployment Specs

Runtime composition is now driven by YAML specs under `config/deployment_specs/`.

Use them to choose:
- provider profile
- backend composition
- environment defaults
- policy bundles

Inspect them from the CLI:

```bash
python -m apps.cli runtime specs
python -m apps.cli runtime show aws-serverless
python -m apps.cli runtime validate aws-serverless --strict
```

Start the API directly from a spec:

```bash
python -m scenarios.run_from_spec --spec local-demo
python -m scenarios.run_from_spec --spec aws-serverless --strict
```

If you prefer `uvicorn`, set `RUNTIME_SPEC=<name>` or `RUNTIME_SPEC_PATH=<file>` before launch. The API now auto-applies the spec's backend and policy environment so state, artifact, and policy paths line up with the chosen deployment shape.

For managed flywheel memory, set `SKILL_STORE_BACKEND=postgres` and provide `SKILL_STORE_DSN` or `DATABASE_URL`. The built-in `aws-serverless` spec now expects that production shape.

For shared KB storage, set `KB_BACKEND=artifact_store`. The built-in `aws-serverless` spec now stores KB docs in the shared artifact store instead of local disk, while still allowing optional Bedrock KB retrieval when `BEDROCK_KB_ID` is configured.

## API

```bash
# Start a project with full config
curl -X POST http://localhost:8002/api/projects \
  -H "Content-Type: application/json" \
  -d '{
    "description": "Build a customer portal with auth and dashboard",
    "project_type": "web",
    "language": "java",
    "repo": "my-org/customer-portal",
    "app_name": "customer-portal",
    "env": "staging"
  }'

# Advance through phases
curl -X POST http://localhost:8002/api/projects/{id}/advance

# Approve a gate (also triggered via Slack/Teams button)
curl -X POST http://localhost:8002/api/projects/{id}/approve \
  -d '{"phase": "approval_design", "approved": true, "notes": "LGTM"}'

# Check status (includes token budget + registered agents)
curl http://localhost:8002/api/projects/{id}/status

# View traces
curl http://localhost:8002/api/projects/{id}/traces

# View C4 architecture diagrams (Mermaid)
curl http://localhost:8002/api/projects/{id}/diagrams

# Edit a diagram
curl -X PUT http://localhost:8002/api/projects/{id}/diagrams \
  -d '{"name": "c4_context", "mermaid_src": "graph TB\n  User-->System"}'

# Governance audit trail
curl http://localhost:8002/api/projects/{id}/audit

# Pipeline context (decisions, KB refs, summaries)
curl http://localhost:8002/api/projects/{id}/context

# Knowledge base
curl http://localhost:8002/api/kb/docs

# Emergency rollback
curl -X POST http://localhost:8002/api/projects/{id}/rollback

# List registered agents
curl http://localhost:8002/api/agents

# Token budget
curl http://localhost:8002/api/budget
```

## Deployment Profiles

| Profile | Command | What it uses |
|---------|---------|-------------|
| Demo local | `python -m scenarios.demo.run` | Local control plane + real LLM + local-safe providers |
| Local dev | `PROVIDER_PROFILE=local python -m apps.api` | Ollama + filesystem + console |
| Mock harness | `python -m scenarios.mock.run` | Deterministic MockLLM + local-safe providers |
| Synthetic flywheel lab | `python -m scenarios.flywheel_lab.run --mode ollama --projects 20` | Local orchestrator + retail synthetic corpus + maturity/shadow snapshots |
| OpenAI | `PROVIDER_PROFILE=openai python -m apps.api` | GPT-4o + filesystem + console |
| AWS full | `PROVIDER_PROFILE=aws python -m apps.api` | Bedrock + S3 + DynamoDB + EventBridge + SQS + Step Functions |
| Hybrid | `PROVIDER_PROFILE=hybrid python -m apps.api` | OpenAI + S3 + GitHub + ArgoCD |

Add Slack/Teams/Email by setting the webhook URL in `.env` — works with any profile.

The root launcher files still exist as thin compatibility shims, but the module commands above reflect the actual code layout.

## Skill Store Migrations

The SQLite-backed skill store now uses versioned schema migrations instead of implicit `CREATE TABLE` calls. Migrations run automatically when the skill store initializes, and you can also run them explicitly:

```bash
python -m providers.skills.migrations
# or after install
sdlc-skill-store-migrate
```

For a realistic local walkthrough, see [docs/demo-runbook.md](docs/demo-runbook.md).
For the definitive product architecture, see [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).
