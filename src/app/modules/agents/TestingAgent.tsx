import { useState } from "react";
import { Beaker, Settings, Play, X, RefreshCcw } from "lucide-react";

const TEST_RUNS = [
  {
    id: "run-101",
    type: "unit",
    status: "passed",
    coverage: 87,
    duration: "2m 14s",
  },
  {
    id: "run-102",
    type: "integration",
    status: "failed",
    coverage: 72,
    duration: "4m 03s",
  },
  {
    id: "run-103",
    type: "e2e",
    status: "passed",
    coverage: 91,
    duration: "6m 45s",
  },
];

export default function TestingAgentPage() {
  const [open, setOpen] = useState(false);

  const [config, setConfig] = useState({
    unit: true,
    integration: true,
    e2e: true,
    coverage_threshold: 80,
    fail_pipeline: true,
    auto_rerun: true,
    env: "staging",
    parallel_execution: true,
  });

  const save = () => {
    console.log("TEST CONFIG", config);
    alert("Testing Agent updated");
    setOpen(false);
  };

  return (
    <div className="h-screen w-full bg-[var(--background)] text-[var(--foreground)] flex flex-col">
      {/* HEADER */}
      <div className="border-b border-[var(--border)] p-4 flex justify-between items-center">
        <div>
          <h1 className="text-lg font-semibold flex items-center gap-2">
            <Beaker className="w-5 h-5" />
            Testing Agent
          </h1>
          <p className="text-xs text-[var(--muted-foreground)]">
            Unit • Integration • E2E • Coverage Enforcement
          </p>
        </div>

        <div className="flex gap-2">
          <button className="px-3 py-2 text-xs border rounded-md flex items-center gap-2">
            <Play className="w-4 h-4" />
            Run Tests
          </button>

          <button
            onClick={() => setOpen(true)}
            className="px-3 py-2 text-xs bg-[var(--primary)] text-[var(--primary-foreground)] rounded-md flex items-center gap-2"
          >
            <Settings className="w-4 h-4" />
            Configure
          </button>
        </div>
      </div>

      {/* METRICS */}
      <div className="p-4 grid grid-cols-1 md:grid-cols-3 gap-3">
        <Card title="Unit Tests" value="124 / 128 passed" />
        <Card title="Integration" value="56 / 60 passed" />
        <Card title="E2E Coverage" value="91%" />
      </div>

      {/* RUN HISTORY */}
      <div className="p-4">
        <h2 className="text-sm font-semibold mb-2">Recent Test Runs</h2>

        <div className="border border-[var(--border)] rounded-lg overflow-hidden">
          {TEST_RUNS.map((run) => (
            <div
              key={run.id}
              className="flex justify-between items-center p-3 border-b border-[var(--border)]"
            >
              <div className="flex flex-col">
                <span className="text-xs font-medium">
                  {run.type.toUpperCase()} • {run.id}
                </span>
                <span className="text-[10px] text-[var(--muted-foreground)]">
                  Duration: {run.duration}
                </span>
              </div>

              <div className="flex items-center gap-4">
                <span className="text-xs">
                  Coverage: <b>{run.coverage}%</b>
                </span>

                <StatusBadge status={run.status} />

                {run.status === "failed" && (
                  <button className="text-xs flex items-center gap-1 px-2 py-1 border rounded-md">
                    <RefreshCcw className="w-3 h-3" />
                    Retry
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CONFIG MODAL */}
      {open && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-[var(--card)] border border-[var(--border)] rounded-xl p-5 space-y-4">
            {/* HEADER */}
            <div className="flex justify-between items-center">
              <h2 className="text-sm font-semibold">
                Testing Agent Configuration
              </h2>
              <button onClick={() => setOpen(false)}>
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-[var(--muted-foreground)]">
              Configure execution strategy, coverage rules, and CI behavior
            </p>

            {/* TOGGLES */}
            <div className="space-y-3">
              <Toggle
                label="Unit Tests"
                value={config.unit}
                onChange={(v: any) => setConfig({ ...config, unit: v })}
              />

              <Toggle
                label="Integration Tests"
                value={config.integration}
                onChange={(v: any) => setConfig({ ...config, integration: v })}
              />

              <Toggle
                label="E2E Tests"
                value={config.e2e}
                onChange={(v: any) => setConfig({ ...config, e2e: v })}
              />

              <Toggle
                label="Fail Pipeline on Error"
                value={config.fail_pipeline}
                onChange={(v: any) =>
                  setConfig({ ...config, fail_pipeline: v })
                }
              />

              <Toggle
                label="Auto Retry Failed Tests"
                value={config.auto_rerun}
                onChange={(v: any) => setConfig({ ...config, auto_rerun: v })}
              />

              <Toggle
                label="Parallel Execution"
                value={config.parallel_execution}
                onChange={(v: any) =>
                  setConfig({ ...config, parallel_execution: v })
                }
              />

              <div>
                <label className="text-xs">Coverage Threshold (%)</label>
                <input
                  type="number"
                  className="w-full p-2 border rounded-md text-sm"
                  value={config.coverage_threshold}
                  onChange={(e) =>
                    setConfig({
                      ...config,
                      coverage_threshold: Number(e.target.value),
                    })
                  }
                />
              </div>

              <div>
                <label className="text-xs">Environment</label>
                <select
                  className="w-full p-2 border rounded-md text-sm"
                  value={config.env}
                  onChange={(e) =>
                    setConfig({ ...config, env: e.target.value })
                  }
                >
                  <option value="dev">dev</option>
                  <option value="staging">staging</option>
                  <option value="prod">prod</option>
                </select>
              </div>
            </div>

            {/* ACTIONS */}
            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setOpen(false)}
                className="px-3 py-2 text-xs border rounded-md"
              >
                Cancel
              </button>

              <button
                onClick={save}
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

/* ---------------- helpers ---------------- */

function Card({ title, value }: any) {
  return (
    <div className="border border-[var(--border)] rounded-lg p-4 bg-[var(--card)]">
      <div className="text-xs text-[var(--muted-foreground)]">{title}</div>
      <div className="text-sm font-semibold mt-1">{value}</div>
    </div>
  );
}

function Toggle({ label, value, onChange }: any) {
  return (
    <div className="flex justify-between items-center text-xs">
      <span>{label}</span>
      <input
        type="checkbox"
        checked={value}
        onChange={(e) => onChange(e.target.checked)}
      />
    </div>
  );
}

function StatusBadge({ status }: any) {
  const color =
    status === "passed"
      ? "text-green-600 border-green-500/30 bg-green-500/10"
      : "text-red-600 border-red-500/30 bg-red-500/10";

  return (
    <span className={`text-[10px] px-2 py-1 rounded-full border ${color}`}>
      {status}
    </span>
  );
}
