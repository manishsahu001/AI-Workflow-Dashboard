import { useMemo, useState } from "react";
import { Search, ArrowLeft, CheckCircle2, Clock, Plus } from "lucide-react";

export default function ProjectsTable() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [phaseFilter, setPhaseFilter] = useState("all");

  const [view, setView] = useState<"table" | "detail">("table");
  const [selected, setSelected] = useState<any>(null);
  const [tab, setTab] = useState("artifacts");

  const projects = [
    {
      id: "PRJ-001",
      name: "Ecommerce Platform",
      phase: "Design",
      status: "In Progress",
      confidence: "87%",
      updated: "2 min ago",
    },
    {
      id: "PRJ-002",
      name: "AI Analytics Engine",
      phase: "Development",
      status: "Running",
      confidence: "92%",
      updated: "10 min ago",
    },
    {
      id: "PRJ-003",
      name: "DevOps Automation",
      phase: "Requirements",
      status: "Queued",
      confidence: "78%",
      updated: "1 hr ago",
    },
  ];

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const matchesSearch = Object.values(p)
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesStatus = statusFilter === "all" || p.status === statusFilter;

      const matchesPhase = phaseFilter === "all" || p.phase === phaseFilter;

      return matchesSearch && matchesStatus && matchesPhase;
    });
  }, [search, statusFilter, phaseFilter]);

  if (view === "detail" && selected) {
    return (
      <div className="h-screen w-full bg-background text-foreground flex flex-col">
        {/* HEADER */}
        <div className="border-b border-border p-3 flex items-center justify-between">
          <button
            onClick={() => setView("table")}
            className="flex items-center gap-2 text-sm"
          >
            <ArrowLeft className="w-4 h-4" /> Back
          </button>

          <div className="text-sm font-medium">
            {selected.name} ({selected.id})
          </div>

          <div className="text-xs text-muted-foreground">
            Phase: {selected.phase}
          </div>
        </div>

        <div className="flex flex-1 overflow-hidden">
          {/* TIMELINE */}
          <div className="w-1/3 border-r border-border p-4 space-y-3 overflow-auto">
            <h3 className="font-semibold">SDLC Timeline</h3>

            {[
              "Requirements",
              "Design",
              "Development",
              "Testing",
              "Approval",
              "Deployment",
            ].map((step, i) => (
              <div key={step} className="flex items-center gap-2 text-sm">
                {i <= 1 ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                ) : (
                  <Clock className="w-4 h-4 text-muted-foreground" />
                )}
                <span>{step}</span>
              </div>
            ))}
          </div>

          {/* WORKSPACE */}
          <div className="flex-1 flex flex-col">
            {/* TABS */}
            <div className="border-b border-border flex gap-2 p-2">
              {["artifacts", "logs", "approvals"].map((t) => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  className={`text-xs px-3 py-1 rounded-md ${
                    tab === t ? "bg-accent" : "hover:bg-muted"
                  }`}
                >
                  {t.toUpperCase()}
                </button>
              ))}
            </div>

            <div className="flex-1 overflow-auto p-4">
              {tab === "artifacts" && <Artifacts />}
              {tab === "logs" && <Logs />}
              {tab === "approvals" && <Approvals />}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen w-full bg-background text-foreground flex flex-col">
      {/* HEADER */}
      <div className="border-b border-border p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-lg font-semibold">Projects</h1>
            <p className="text-xs text-muted-foreground">
              Manage all your SDLC projects
            </p>
          </div>

          <button className="flex items-center gap-2 px-3 py-2 text-xs bg-primary text-primary-foreground rounded-md">
            <Plus className="w-4 h-4" /> Add Project
          </button>
        </div>

        {/* SEARCH + FILTERS */}
        <div className="flex flex-col md:flex-row gap-2 md:items-center">
          <div className="flex items-center gap-2 border border-border rounded-md px-3 py-2 bg-card flex-1">
            <Search className="w-4 h-4 text-muted-foreground" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search project, phase, status, confidence..."
              className="w-full bg-transparent outline-none text-sm"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="border border-border rounded-md px-3 py-2 text-xs bg-card"
          >
            <option value="all">All Status</option>
            <option value="In Progress">In Progress</option>
            <option value="Running">Running</option>
            <option value="Queued">Queued</option>
          </select>

          <select
            value={phaseFilter}
            onChange={(e) => setPhaseFilter(e.target.value)}
            className="border border-border rounded-md px-3 py-2 text-xs bg-card"
          >
            <option value="all">All Phases</option>
            <option value="Requirements">Requirements</option>
            <option value="Design">Design</option>
            <option value="Development">Development</option>
          </select>
        </div>
      </div>

      {/* TABLE */}
      <div className="flex-1 overflow-auto p-4">
        <table className="w-full text-sm border border-border rounded-md overflow-hidden">
          <thead className="bg-muted/30 text-left">
            <tr>
              <th className="p-3">Project</th>
              <th>Phase</th>
              <th>Status</th>
              <th>Confidence</th>
              <th>Updated</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => (
              <tr key={p.id} className="border-t border-border">
                <td className="p-3 font-medium">
                  {p.name}
                  <div className="text-xs text-muted-foreground">{p.id}</div>
                </td>
                <td>{p.phase}</td>
                <td>{p.status}</td>
                <td>{p.confidence}</td>
                <td>{p.updated}</td>
                <td>
                  <button
                    onClick={() => {
                      setSelected(p);
                      setView("detail");
                    }}
                    className="text-xs px-3 py-1 border border-border rounded-md hover:bg-muted"
                  >
                    View Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Artifacts() {
  return (
    <div className="space-y-2">
      <h3 className="font-semibold">Artifact Tree</h3>
      <div className="font-mono text-xs border border-border p-3 rounded-md bg-card">
        /root
        <br />
        ├── src
        <br />
        │ ├── api
        <br />
        │ ├── services
        <br />
        │ └── ui
        <br />
        ├── tests
        <br />
        └── docs
      </div>
    </div>
  );
}

function Logs() {
  return (
    <div className="space-y-2 text-xs font-mono">
      <div>[AI] Generated PRD structure</div>
      <div>[Agent] Created architecture draft</div>
      <div>[System] Running governance checks</div>
      <div>[AI] Optimized story decomposition</div>
    </div>
  );
}

function Approvals() {
  return (
    <div className="space-y-3">
      <div className="border border-border p-3 rounded-md text-sm">
        Architecture Approval Required
        <div className="flex gap-2 mt-2">
          <button className="px-3 py-1 text-xs bg-emerald-500 text-white rounded-md">
            Approve
          </button>
          <button className="px-3 py-1 text-xs bg-red-500 text-white rounded-md">
            Reject
          </button>
          <button className="px-3 py-1 text-xs border border-border rounded-md">
            Request Change
          </button>
        </div>
      </div>
    </div>
  );
}
