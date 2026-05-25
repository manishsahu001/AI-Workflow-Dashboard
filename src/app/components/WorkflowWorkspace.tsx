import {
  Activity,
  Brain,
  Clock3,
  FileText,
  Play,
  Shield,
  X,
  CheckCircle2,
  Terminal,
  Server,
  GitBranch,
} from "lucide-react";

export function WorkflowWorkspace({ workflow, onClose }: any) {
  return (
    <div className="flex-1 bg-[#050816] text-white flex flex-col overflow-hidden">
      {/* Header */}
      <div className="h-16 border-b border-white/10 px-6 flex items-center justify-between bg-[#0B1020]">
        <div>
          <h1 className="text-lg font-semibold">{workflow.title}</h1>

          <p className="text-xs text-slate-400 mt-1">
            Governed AI Software Delivery
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-sm flex items-center gap-2">
            <Play className="w-4 h-4" />
            Execute
          </button>

          <button
            onClick={onClose}
            className="w-10 h-10 rounded-lg border border-white/10 flex items-center justify-center hover:bg-white/5"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Panel */}
        <div className="w-80 border-r border-white/10 bg-[#0B1020] overflow-y-auto">
          <div className="p-4 space-y-4">
            <PanelCard title="Workflow Status" icon={Activity}>
              <div className="space-y-3">
                <StatusRow label="Status" value="Running" />
                <StatusRow label="Environment" value="Production" />
                <StatusRow label="Token Usage" value="$12.44" />
                <StatusRow label="Execution Time" value="14m 22s" />
              </div>
            </PanelCard>

            <PanelCard title="Agents" icon={Brain}>
              <div className="space-y-2">
                {workflow.agents.map((agent: any) => (
                  <div
                    key={agent.id}
                    className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between"
                  >
                    <span className="text-sm">{agent.name}</span>

                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  </div>
                ))}
              </div>
            </PanelCard>

            <PanelCard title="Approvals" icon={Shield}>
              <div className="space-y-2">
                {[
                  "Design Approval",
                  "Security Approval",
                  "Deployment Approval",
                ].map((item) => (
                  <div
                    key={item}
                    className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20"
                  >
                    <p className="text-sm text-amber-200">{item}</p>
                  </div>
                ))}
              </div>
            </PanelCard>
          </div>
        </div>

        {/* Center */}
        <div className="flex-1 relative overflow-auto bg-[#070B14]">
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `
                linear-gradient(to right, white 1px, transparent 1px),
                linear-gradient(to bottom, white 1px, transparent 1px)
              `,
              backgroundSize: "40px 40px",
            }}
          />

          <div className="relative z-10 p-10">
            <div className="flex items-center justify-center gap-8">
              <WorkflowNode
                title="Requirements"
                icon={FileText}
                color="indigo"
              />

              <Connector />

              <WorkflowNode title="Development" icon={Brain} color="emerald" />

              <Connector />

              <WorkflowNode
                title="Testing"
                icon={CheckCircle2}
                color="orange"
              />

              <Connector />

              <WorkflowNode
                title="Infrastructure"
                icon={Server}
                color="violet"
              />

              <Connector />

              <WorkflowNode title="Deployment" icon={GitBranch} color="blue" />
            </div>
          </div>
        </div>

        {/* Right */}
        <div className="w-96 border-l border-white/10 bg-[#0B1020] overflow-y-auto">
          <div className="p-4 space-y-4">
            <PanelCard title="Execution Logs" icon={Terminal}>
              <div className="space-y-2 text-xs font-mono">
                <Log text="Requirements generated..." />
                <Log text="Frontend scaffold completed..." />
                <Log text="Security scan passed..." />
                <Log text="Tests executed successfully..." />
                <Log text="Deployment initiated..." />
              </div>
            </PanelCard>

            <PanelCard title="Timeline" icon={Clock3}>
              <div className="space-y-3">
                <TimelineItem
                  title="Requirements completed"
                  time="2 mins ago"
                />

                <TimelineItem
                  title="Code generation completed"
                  time="1 min ago"
                />

                <TimelineItem title="Security scan running" time="Now" />
              </div>
            </PanelCard>
          </div>
        </div>
      </div>
    </div>
  );
}

function PanelCard({ title, icon: Icon, children }: any) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] overflow-hidden">
      <div className="px-4 py-3 border-b border-white/10 flex items-center gap-2">
        <Icon className="w-4 h-4 text-indigo-400" />
        <h3 className="text-sm font-medium">{title}</h3>
      </div>

      <div className="p-4">{children}</div>
    </div>
  );
}

function StatusRow({ label, value }: any) {
  return (
    <div className="flex items-center justify-between text-sm">
      <span className="text-slate-400">{label}</span>
      <span>{value}</span>
    </div>
  );
}

function WorkflowNode({ title, icon: Icon }: any) {
  return (
    <div className="w-52 rounded-2xl border border-white/10 bg-[#0B1020] p-5">
      <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 flex items-center justify-center mb-4">
        <Icon className="w-7 h-7 text-indigo-400" />
      </div>

      <h3 className="font-semibold text-white mb-2">{title}</h3>

      <div className="flex items-center gap-2 text-xs text-emerald-400">
        <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
        Running
      </div>
    </div>
  );
}

function Connector() {
  return (
    <div className="w-20 h-[2px] bg-gradient-to-r from-indigo-500 to-cyan-400 relative">
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-cyan-400 animate-pulse" />
    </div>
  );
}

function Log({ text }: any) {
  return (
    <div className="p-2 rounded bg-black/40 border border-white/5 text-emerald-400">
      {text}
    </div>
  );
}

function TimelineItem({ title, time }: any) {
  return (
    <div className="flex gap-3">
      <div className="w-2 h-2 rounded-full bg-indigo-400 mt-2" />

      <div>
        <p className="text-sm">{title}</p>
        <p className="text-xs text-slate-400">{time}</p>
      </div>
    </div>
  );
}
