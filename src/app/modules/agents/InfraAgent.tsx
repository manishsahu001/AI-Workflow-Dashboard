import { useState } from "react";
import {
  Server,
  Settings,
  Cloud,
  Database,
  Layers,
  X,
  Zap,
} from "lucide-react";

const ENVIRONMENTS = ["dev", "staging", "prod"];

export default function InfrastructureAgentPage() {
  const [open, setOpen] = useState(false);

  const [config, setConfig] = useState({
    auto_provision: true,
    terraform_enabled: true,
    kubernetes_enabled: true,
    scaling_mode: "auto",
    cost_optimization: true,
    drift_detection: true,
    backup_enabled: true,
    environment: "staging",
    region: "ap-south-1",
  });

  const saveConfig = () => {
    console.log("INFRA CONFIG", config);
    alert("Infrastructure Agent updated");
    setOpen(false);
  };

  return (
    <div className="h-screen w-full bg-[var(--background)] text-[var(--foreground)] flex flex-col">
      {/* HEADER */}
      <div className="border-b border-[var(--border)] p-4 flex justify-between items-center">
        <div>
          <h1 className="text-lg font-semibold flex items-center gap-2">
            <Server className="w-5 h-5" /> Infrastructure Agent
          </h1>
          <p className="text-xs text-[var(--muted-foreground)]">
            Terraform • Kubernetes • Scaling • Cost Optimization
          </p>
        </div>

        <button
          onClick={() => setOpen(true)}
          className="px-3 py-2 text-xs bg-[var(--primary)] text-[var(--primary-foreground)] rounded-md flex items-center gap-2"
        >
          <Settings className="w-4 h-4" /> Configure
        </button>
      </div>

      {/* DASHBOARD */}
      <div className="p-4 grid grid-cols-1 md:grid-cols-4 gap-3">
        <Card
          icon={<Cloud className="w-4 h-4" />}
          title="Provisioning"
          value="Active"
        />
        <Card
          icon={<Layers className="w-4 h-4" />}
          title="Kubernetes"
          value="Managed"
        />
        <Card
          icon={<Database className="w-4 h-4" />}
          title="State"
          value="Synced"
        />
        <Card icon={<Zap className="w-4 h-4" />} title="Scaling" value="Auto" />
      </div>

      {/* INFRA STATE */}
      <div className="p-4">
        <h2 className="text-sm font-semibold mb-2">Infrastructure State</h2>

        <div className="border border-[var(--border)] rounded-lg overflow-hidden">
          <Row
            service="API Gateway"
            status="healthy"
            region="ap-south-1"
            cost="$12.4/mo"
          />
          <Row
            service="User Service"
            status="healthy"
            region="ap-south-1"
            cost="$34.1/mo"
          />
          <Row
            service="Billing Service"
            status="degraded"
            region="ap-south-1"
            cost="$48.7/mo"
          />
          <Row
            service="Notification Service"
            status="healthy"
            region="ap-south-1"
            cost="$9.2/mo"
          />
        </div>
      </div>

      {/* CONFIG MODAL */}
      {open && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-[var(--card)] border border-[var(--border)] rounded-xl p-5 space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-sm font-semibold">
                Infrastructure Configuration
              </h2>
              <button onClick={() => setOpen(false)}>
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-[var(--muted-foreground)]">
              Control provisioning, scaling, and cloud operations
            </p>

            <div className="space-y-3">
              <Toggle
                label="Auto Provisioning"
                value={config.auto_provision}
                onChange={(v: any) =>
                  setConfig({ ...config, auto_provision: v })
                }
              />

              <Toggle
                label="Terraform Enabled"
                value={config.terraform_enabled}
                onChange={(v: any) =>
                  setConfig({ ...config, terraform_enabled: v })
                }
              />

              <Toggle
                label="Kubernetes Enabled"
                value={config.kubernetes_enabled}
                onChange={(v: any) =>
                  setConfig({ ...config, kubernetes_enabled: v })
                }
              />

              <Toggle
                label="Cost Optimization"
                value={config.cost_optimization}
                onChange={(v: any) =>
                  setConfig({ ...config, cost_optimization: v })
                }
              />

              <Toggle
                label="Drift Detection"
                value={config.drift_detection}
                onChange={(v: any) =>
                  setConfig({ ...config, drift_detection: v })
                }
              />

              <Toggle
                label="Backup Enabled"
                value={config.backup_enabled}
                onChange={(v: any) =>
                  setConfig({ ...config, backup_enabled: v })
                }
              />

              <div>
                <label className="text-xs">Scaling Mode</label>
                <select
                  className="w-full p-2 border rounded-md text-sm"
                  value={config.scaling_mode}
                  onChange={(e) =>
                    setConfig({ ...config, scaling_mode: e.target.value })
                  }
                >
                  <option value="auto">auto</option>
                  <option value="manual">manual</option>
                  <option value="predictive">predictive</option>
                </select>
              </div>

              <div>
                <label className="text-xs">Environment</label>
                <select
                  className="w-full p-2 border rounded-md text-sm"
                  value={config.environment}
                  onChange={(e) =>
                    setConfig({ ...config, environment: e.target.value })
                  }
                >
                  {ENVIRONMENTS.map((e) => (
                    <option key={e} value={e}>
                      {e}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs">Region</label>
                <input
                  className="w-full p-2 border rounded-md text-sm"
                  value={config.region}
                  onChange={(e) =>
                    setConfig({ ...config, region: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setOpen(false)}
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

function Card({ icon, title, value }: any) {
  return (
    <div className="border border-[var(--border)] rounded-lg p-4 bg-[var(--card)]">
      <div className="flex items-center gap-2 text-xs text-[var(--muted-foreground)]">
        {icon}
        {title}
      </div>
      <div className="text-sm font-semibold mt-1">{value}</div>
    </div>
  );
}

function Row({ service, status, region, cost }: any) {
  return (
    <div className="flex justify-between items-center p-3 border-b border-[var(--border)]">
      <div>
        <div className="text-xs font-medium">{service}</div>
        <div className="text-[10px] text-[var(--muted-foreground)]">
          {region}
        </div>
      </div>

      <div className="flex items-center gap-4">
        <span
          className={
            status === "healthy"
              ? "text-green-600 text-xs"
              : "text-yellow-600 text-xs"
          }
        >
          {status}
        </span>

        <span className="text-xs">{cost}</span>
      </div>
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
