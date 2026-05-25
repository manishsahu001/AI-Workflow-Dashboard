import { useState } from "react";
import { Settings, Plus, Bot, X } from "lucide-react";

const AGENTS = [
  {
    id: "dev-agent",
    name: "Development Agent",
    description: "Generates production-ready code from PRDs and designs",
    model: "llama3.1:70b",
    status: "active",
  },
  {
    id: "test-agent",
    name: "Testing Agent",
    description: "Generates unit, integration, and E2E test suites",
    model: "llama3.1:8b",
    status: "active",
  },
  {
    id: "security-agent",
    name: "Security Agent",
    description: "Performs vulnerability scanning and policy validation",
    model: "llama3.1:70b",
    status: "paused",
  },
  {
    id: "deployment-agent",
    name: "Deployment Agent",
    description: "Deploy code in configured env",
    model: "llama3.1:70b",
    status: "paused",
  },
  {
    id: "performance-test-agent",
    name: "Performance Agent",
    description: "Test performance of the entire application",
    model: "llama3.1:70b",
    status: "active",
  },
];

export default function DevelopmentAgentsPage() {
  const [selected, setSelected] = useState<any>(null);
  const [openConfig, setOpenConfig] = useState(false);

  const [config, setConfig] = useState({
    model: "llama3.1:8b",
    temperature: 0.2,
    max_tokens: 2048,
    auto_scale: true,
    enable_flywheel: true,
    enable_governance: true,
  });

  const openModal = (agent: any) => {
    setSelected(agent);
    setOpenConfig(true);
  };

  const saveConfig = () => {
    console.log("CONFIG SAVED", { agent: selected, config });
    alert("Agent configuration updated successfully");
    setOpenConfig(false);
  };

  return (
    <div className="h-screen w-full bg-[var(--background)] text-[var(--foreground)] flex flex-col">
      {/* HEADER */}
      <div className="border-b border-[var(--border)] p-4 flex items-center justify-between">
        <div>
          <h1 className="text-lg font-semibold">Development Agents</h1>
          <p className="text-xs text-[var(--muted-foreground)]">
            Configure AI agents powering SDLC execution
          </p>
        </div>

        <button className="flex items-center gap-2 px-3 py-2 text-xs bg-[var(--primary)] text-[var(--primary-foreground)] rounded-md">
          <Plus className="w-4 h-4" /> Add Agent
        </button>
      </div>

      {/* GRID */}
      <div className="p-4 grid grid-cols-1 md:grid-cols-3 gap-3">
        {AGENTS.map((agent) => (
          <div
            key={agent.id}
            className="border border-[var(--border)] rounded-lg p-4 bg-[var(--card)]"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Bot className="w-4 h-4" />
                <div className="text-sm font-semibold">{agent.name}</div>
              </div>

              <span
                className={`text-[10px] px-2 py-1 rounded-full border ${
                  agent.status === "active"
                    ? "bg-green-500/10 text-green-600 border-green-500/30"
                    : "bg-gray-500/10 text-gray-500 border-gray-400/30"
                }`}
              >
                {agent.status}
              </span>
            </div>

            <p className="text-xs text-[var(--muted-foreground)] mt-2">
              {agent.description}
            </p>

            <div className="mt-3 text-xs">
              <span className="text-[var(--muted-foreground)]">Model:</span>{" "}
              <span className="font-medium">{agent.model}</span>
            </div>

            <button
              onClick={() => openModal(agent)}
              className="mt-3 w-full flex items-center justify-center gap-2 px-3 py-2 text-xs border border-[var(--border)] rounded-md hover:bg-[var(--accent)]"
            >
              <Settings className="w-4 h-4" /> Configure
            </button>
          </div>
        ))}
      </div>

      {/* CONFIG MODAL */}
      {openConfig && selected && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-[var(--card)] border border-[var(--border)] rounded-xl p-5 space-y-4">
            {/* HEADER */}
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold">
                Configure {selected.name}
              </h2>
              <button onClick={() => setOpenConfig(false)}>
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-[var(--muted-foreground)]">
              Tune agent behavior and SDLC execution parameters
            </p>

            {/* CONFIG */}
            <div className="space-y-3">
              <div>
                <label className="text-xs">Model</label>
                <select
                  className="w-full p-2 border rounded-md text-sm"
                  value={config.model}
                  onChange={(e) =>
                    setConfig({ ...config, model: e.target.value })
                  }
                >
                  <option value="llama3.1:8b">llama3.1:8b</option>
                  <option value="llama3.1:70b">llama3.1:70b</option>
                  <option value="gpt-4o">gpt-4o</option>
                </select>
              </div>

              <div>
                <label className="text-xs">Temperature</label>
                <input
                  type="number"
                  step="0.1"
                  className="w-full p-2 border rounded-md text-sm"
                  value={config.temperature}
                  onChange={(e) =>
                    setConfig({
                      ...config,
                      temperature: Number(e.target.value),
                    })
                  }
                />
              </div>

              <div>
                <label className="text-xs">Max Tokens</label>
                <input
                  type="number"
                  className="w-full p-2 border rounded-md text-sm"
                  value={config.max_tokens}
                  onChange={(e) =>
                    setConfig({ ...config, max_tokens: Number(e.target.value) })
                  }
                />
              </div>

              <div className="flex items-center justify-between text-xs">
                <span>Enable Flywheel Optimization</span>
                <input
                  type="checkbox"
                  checked={config.enable_flywheel}
                  onChange={(e) =>
                    setConfig({
                      ...config,
                      enable_flywheel: e.target.checked,
                    })
                  }
                />
              </div>

              <div className="flex items-center justify-between text-xs">
                <span>Enable Governance Checks</span>
                <input
                  type="checkbox"
                  checked={config.enable_governance}
                  onChange={(e) =>
                    setConfig({
                      ...config,
                      enable_governance: e.target.checked,
                    })
                  }
                />
              </div>
            </div>

            {/* FOOTER */}
            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setOpenConfig(false)}
                className="px-3 py-2 text-xs border rounded-md"
              >
                Cancel
              </button>

              <button
                onClick={saveConfig}
                className="px-3 py-2 text-xs bg-[var(--primary)] text-[var(--primary-foreground)] rounded-md"
              >
                Save Configuration
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
