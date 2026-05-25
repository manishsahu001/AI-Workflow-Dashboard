import {
  FileText,
  Code,
  Shield,
  FlaskConical,
  Server,
  GitBranch,
  Settings,
  Database,
  Cloud,
  Bell,
  Lock,
  Brain,
} from "lucide-react";
import { useState } from "react";
import logo from "../assets/images/logo.png";
interface SDLCAgent {
  id: string;
  name: string;
  icon: any;
  description: string;
  color: string;
  phase: string;
}

const sdlcAgents: SDLCAgent[] = [
  {
    id: "req_design",
    name: "Requirements & Design",
    icon: FileText,
    description: "PRDs, stories, ADRs, C4 diagrams",
    color: "#4F46E5",
    phase: "req_design",
  },
  {
    id: "development",
    name: "Development Agent",
    icon: Code,
    description: "Backend + frontend + API contracts",
    color: "#059669",
    phase: "development",
  },
  {
    id: "security",
    name: "Security Agent",
    icon: Shield,
    description: "SAST, SCA, secrets, IAM validation",
    color: "#DC2626",
    phase: "security",
  },
  {
    id: "testing",
    name: "Testing Agent",
    icon: FlaskConical,
    description: "Unit + integration + E2E tests",
    color: "#EA580C",
    phase: "testing",
  },
  {
    id: "infra_provision",
    name: "Infrastructure Agent",
    icon: Server,
    description: "Terraform/CDK provisioning",
    color: "#7C3AED",
    phase: "infra_provision",
  },
  {
    id: "gitops_deploy",
    name: "GitOps Deploy",
    icon: GitBranch,
    description: "ArgoCD/Flux deployment",
    color: "#2563EB",
    phase: "gitops_deploy",
  },
];

export function Sidebar({
  // onDragStart,
}: {
  // onDragStart: (agent: SDLCAgent) => void;
}) {
  const [activeTab, setActiveTab] = useState<"agents" | "providers" | "config">(
    "agents",
  );

  return (
    <div className="w-72 bg-sidebar border-r border-sidebar-border flex flex-col h-full">
      {/* Header */}
      <div className="p-6 border-b border-sidebar-border">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-indigo-600 flex items-center justify-center">
            <img src={logo} className="w-10 h-10 rounded-2xl" />
          </div>
          <div>
            <h1 className="text-lg font-semibold text-sidebar-foreground">
              Agentic SDLC
            </h1>
            <p className="text-xs text-muted-foreground">
              Governed AI software delivery
            </p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-sidebar-border">
        <button
          onClick={() => setActiveTab("agents")}
          className={`flex-1 px-3 py-3 text-xs font-medium transition-colors ${
            activeTab === "agents"
              ? "text-sidebar-primary border-b-2 border-sidebar-primary"
              : "text-muted-foreground hover:text-sidebar-foreground"
          }`}
        >
          Agents
        </button>
        <button
          onClick={() => setActiveTab("providers")}
          className={`flex-1 px-3 py-3 text-xs font-medium transition-colors ${
            activeTab === "providers"
              ? "text-sidebar-primary border-b-2 border-sidebar-primary"
              : "text-muted-foreground hover:text-sidebar-foreground"
          }`}
        >
          Providers
        </button>
        <button
          onClick={() => setActiveTab("config")}
          className={`flex-1 px-3 py-3 text-xs font-medium transition-colors ${
            activeTab === "config"
              ? "text-sidebar-primary border-b-2 border-sidebar-primary"
              : "text-muted-foreground hover:text-sidebar-foreground"
          }`}
        >
          Config
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4">
        {activeTab === "agents" ? (
          <div className="space-y-3">
            <p className="text-xs text-muted-foreground mb-4">
              Drag SDLC agents to build your pipeline
            </p>
            {sdlcAgents.map((agent) => {
              console.log(agent);
              const Icon = agent.icon;
              return (
                <div
                  key={agent.id}
                  draggable
                  // onDragStart={() => {}}
                  className="group bg-white border border-border rounded-lg p-3 cursor-move hover:shadow-lg hover:border-primary/50 transition-all active:scale-95"
                >
                  <div className="flex items-start gap-3">
                    <div
                      className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: `${agent.color}15` }}
                    >
                      <Icon
                        className="w-5 h-5"
                        style={{ color: agent.color }}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium text-xs text-foreground mb-1">
                        {agent.name}
                      </h3>
                      <p className="text-xs text-muted-foreground leading-tight">
                        {agent.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}

            <div className="mt-6 pt-4 border-t border-border">
              <h3 className="text-xs font-semibold text-foreground mb-3 flex items-center gap-2">
                <Lock className="w-3 h-3" />
                Governance Gates
              </h3>
              <div className="space-y-2">
                {[
                  "Design Approval",
                  "QA Approval",
                  "Merge Approval",
                  "Infra Approval",
                ].map((gate) => (
                  <div
                    key={gate}
                    className="bg-amber-50 border border-amber-200 rounded-lg p-2 text-xs"
                  >
                    <div className="flex items-center gap-2">
                      <Lock className="w-3 h-3 text-amber-600" />
                      <span className="text-amber-900 font-medium">{gate}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : activeTab === "providers" ? (
          <div className="space-y-3">
            <p className="text-xs text-muted-foreground mb-3">
              Configure 13 provider interfaces
            </p>

            {[
              {
                name: "LLM Provider",
                icon: Brain,
                adapters: "Bedrock, OpenAI, Ollama",
              },
              {
                name: "Artifact Storage",
                icon: Database,
                adapters: "S3, Local filesystem",
              },
              {
                name: "State Storage",
                icon: Database,
                adapters: "DynamoDB, Local JSON",
              },
              { name: "Event Bus", icon: Bell, adapters: "EventBridge, Local" },
              {
                name: "Git Provider",
                icon: GitBranch,
                adapters: "GitHub, GitLab",
              },
              {
                name: "CI/CD Pipeline",
                icon: GitBranch,
                adapters: "CodePipeline, GitHub Actions",
              },
              {
                name: "GitOps Deploy",
                icon: Cloud,
                adapters: "ArgoCD, Flux CD",
              },
              {
                name: "Infrastructure",
                icon: Server,
                adapters: "Terraform, CDK",
              },
            ].map((provider) => {
              const Icon = provider.icon;
              return (
                <div
                  key={provider.name}
                  className="bg-white border border-border rounded-lg p-3"
                >
                  <div className="flex items-start gap-2 mb-2">
                    <Icon className="w-4 h-4 text-primary mt-0.5" />
                    <h4 className="text-xs font-medium text-foreground">
                      {provider.name}
                    </h4>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {provider.adapters}
                  </p>
                  <select className="w-full mt-2 px-2 py-1 text-xs rounded bg-input-background border border-border">
                    <option>{provider.adapters.split(",")[0]}</option>
                    {provider.adapters
                      .split(",")
                      .slice(1)
                      .map((adapter) => (
                        <option key={adapter}>{adapter.trim()}</option>
                      ))}
                  </select>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="space-y-4">
            <div>
              <label className="text-xs font-medium text-foreground mb-2 block">
                Project Type
              </label>
              <select className="w-full px-3 py-2 rounded-lg bg-input-background border border-border text-sm">
                <option>web</option>
                <option>mobile</option>
                <option>api</option>
                <option>data</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-medium text-foreground mb-2 block">
                Language
              </label>
              <select className="w-full px-3 py-2 rounded-lg bg-input-background border border-border text-sm">
                <option>typescript</option>
                <option>python</option>
                <option>java</option>
                <option>go</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-medium text-foreground mb-2 block">
                Environment
              </label>
              <select className="w-full px-3 py-2 rounded-lg bg-input-background border border-border text-sm">
                <option>staging</option>
                <option>production</option>
                <option>development</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-medium text-foreground mb-2 block">
                Token Budget (USD)
              </label>
              <input
                type="number"
                placeholder="100.00"
                className="w-full px-3 py-2 rounded-lg bg-input-background border border-border text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-foreground mb-2 flex items-center gap-2">
                <input type="checkbox" className="rounded" defaultChecked />
                <span className="text-sm">Enable flywheel optimization</span>
              </label>
            </div>
            <div>
              <label className="text-xs font-medium text-foreground mb-2 flex items-center gap-2">
                <input type="checkbox" className="rounded" defaultChecked />
                <span className="text-sm">Governance audit trail</span>
              </label>
            </div>
            <button className="w-full mt-4 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity text-sm">
              Apply Configuration
            </button>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-sidebar-border">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>v1.0.0</span>
          <button className="hover:text-sidebar-foreground transition-colors">
            <Settings className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
