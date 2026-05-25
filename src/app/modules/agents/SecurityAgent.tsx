import { useState } from "react";
import { Shield, Settings, X, Lock } from "lucide-react";

const SECURITY_MODES = ["strict", "balanced", "advisory"];

export default function SecurityAgentPage() {
  const [open, setOpen] = useState(false);

  const [config, setConfig] = useState({
    sast: true,
    sca: true,
    secrets_scan: true,
    iam_validation: true,
    mode: "balanced",
    fail_on_high: true,
    auto_block: false,
    scan_depth: "deep",
    notify_slack: true,
  });

  const saveConfig = () => {
    console.log("SECURITY CONFIG", config);
    alert("Security Agent configuration updated");
    setOpen(false);
  };

  return (
    <div className="h-screen w-full bg-[var(--background)] text-[var(--foreground)] flex flex-col">
      {/* HEADER */}
      <div className="border-b border-[var(--border)] p-4 flex items-center justify-between">
        <div>
          <h1 className="text-lg font-semibold flex items-center gap-2">
            <Shield className="w-5 h-5" /> Security Agent
          </h1>
          <p className="text-xs text-[var(--muted-foreground)]">
            SAST • SCA • Secrets • IAM Validation
          </p>
        </div>

        <button
          onClick={() => setOpen(true)}
          className="px-3 py-2 text-xs bg-[var(--primary)] text-[var(--primary-foreground)] rounded-md flex items-center gap-2"
        >
          <Settings className="w-4 h-4" /> Configure
        </button>
      </div>

      {/* CORE DASHBOARD */}
      <div className="p-4 grid grid-cols-1 md:grid-cols-4 gap-3">
        {/* SAST */}
        <div className="border border-[var(--border)] rounded-lg p-4 bg-[var(--card)]">
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4" />
            <h2 className="text-sm font-semibold">SAST</h2>
          </div>
          <p className="text-xs text-[var(--muted-foreground)] mt-2">
            Static Application Security Testing
          </p>
          <div className="mt-3 text-xs">
            Status: <span className="text-green-600">Active</span>
          </div>
        </div>

        {/* SCA */}
        <div className="border border-[var(--border)] rounded-lg p-4 bg-[var(--card)]">
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4" />
            <h2 className="text-sm font-semibold">SCA</h2>
          </div>
          <p className="text-xs text-[var(--muted-foreground)] mt-2">
            Software Composition Analysis
          </p>
          <div className="mt-3 text-xs">
            Status: <span className="text-green-600">Active</span>
          </div>
        </div>

        {/* Secrets */}
        <div className="border border-[var(--border)] rounded-lg p-4 bg-[var(--card)]">
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4" />
            <h2 className="text-sm font-semibold">Secrets</h2>
          </div>
          <p className="text-xs text-[var(--muted-foreground)] mt-2">
            Detect API keys, tokens, credentials
          </p>
          <div className="mt-3 text-xs">
            Status: <span className="text-green-600">Active</span>
          </div>
        </div>

        {/* IAM */}
        <div className="border border-[var(--border)] rounded-lg p-4 bg-[var(--card)]">
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4" />
            <h2 className="text-sm font-semibold">IAM Validation</h2>
          </div>
          <p className="text-xs text-[var(--muted-foreground)] mt-2">
            Policy, roles, and permission validation
          </p>
          <div className="mt-3 text-xs">
            Status: <span className="text-green-600">Active</span>
          </div>
        </div>
      </div>

      {/* CONFIG MODAL */}
      {open && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-[var(--card)] border border-[var(--border)] rounded-xl p-5 space-y-4">
            {/* HEADER */}
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold">
                Security Agent Configuration
              </h2>
              <button onClick={() => setOpen(false)}>
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-[var(--muted-foreground)]">
              Configure scanning policies and enforcement rules
            </p>

            {/* TOGGLES */}
            <div className="space-y-3">
              <ToggleRow
                label="SAST Scanning"
                value={config.sast}
                onChange={(v:any) => setConfig({ ...config, sast: v })}
              />

              <ToggleRow
                label="SCA Dependency Scan"
                value={config.sca}
                onChange={(v:any) => setConfig({ ...config, sca: v })}
              />

              <ToggleRow
                label="Secrets Detection"
                value={config.secrets_scan}
                onChange={(v:any) => setConfig({ ...config, secrets_scan: v })}
              />

              <ToggleRow
                label="IAM Validation"
                value={config.iam_validation}
                onChange={(v:any) => setConfig({ ...config, iam_validation: v })}
              />

              <ToggleRow
                label="Fail on High Severity"
                value={config.fail_on_high}
                onChange={(v:any) => setConfig({ ...config, fail_on_high: v })}
              />

              <ToggleRow
                label="Auto Block Violations"
                value={config.auto_block}
                onChange={(v:any) => setConfig({ ...config, auto_block: v })}
              />

              <div>
                <label className="text-xs">Security Mode</label>
                <select
                  className="w-full p-2 border rounded-md text-sm"
                  value={config.mode}
                  onChange={(e) =>
                    setConfig({ ...config, mode: e.target.value })
                  }
                >
                  {SECURITY_MODES.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* FOOTER */}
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
                Save Policy
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function ToggleRow({ label, value, onChange }: any) {
  return (
    <div className="flex items-center justify-between text-xs">
      <span>{label}</span>
      <input
        type="checkbox"
        checked={value}
        onChange={(e) => onChange(e.target.checked)}
      />
    </div>
  );
}
