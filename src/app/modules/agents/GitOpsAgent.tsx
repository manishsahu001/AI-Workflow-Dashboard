import { useState } from "react";
import {
  GitBranch,
  GitPullRequest,
  CheckCircle,
  XCircle,
  Eye,
  ArrowRight,
} from "lucide-react";

const REPOS = [
  {
    name: "frontend-app",
    branch: "main",
    status: "synced",
    lastDeploy: "2 mins ago",
  },
  {
    name: "backend-service",
    branch: "develop",
    status: "out-of-sync",
    lastDeploy: "1 hr ago",
  },
];

const INITIAL_PRS = [
  {
    id: "PR-101",
    title: "feat: add auth middleware",
    branch: "feature/auth-middleware",
    status: "pending_approval",
    author: "AI Agent",
    checks: {
      ci: "passed",
      security: "passed",
      tests: "failed",
    },
  },
  {
    id: "PR-102",
    title: "fix: payment retry logic",
    branch: "fix/payment-retry",
    status: "approved",
    author: "Dev Agent",
    checks: {
      ci: "passed",
      security: "passed",
      tests: "passed",
    },
  },
];

export default function GitOpsDeployPage() {
  const [selectedPR, setSelectedPR] = useState<any>(null);
  const [prs, setPrs] = useState(INITIAL_PRS);

  const updateStatus = (id: string, status: string) => {
    setPrs((prev: any) =>
      prev.map((pr: any) => (pr.id === id ? { ...pr, status } : pr)),
    );

    if (selectedPR?.id === id) {
      setSelectedPR({ ...selectedPR, status });
    }
  };

  return (
    <div className="h-screen w-full bg-[var(--background)] text-[var(--foreground)] flex flex-col">
      {/* HEADER */}
      <div className="border-b border-[var(--border)] p-4 flex justify-between items-center">
        <div>
          <h1 className="text-lg font-semibold flex items-center gap-2">
            <GitBranch className="w-5 h-5" /> GitOps Deploy Control
          </h1>
          <p className="text-xs text-[var(--muted-foreground)]">
            ArgoCD / Flux-style deployment orchestration with AI approvals
          </p>
        </div>

        <button className="px-3 py-2 text-xs bg-[var(--primary)] text-[var(--primary-foreground)] rounded-md flex items-center gap-2">
          <GitPullRequest className="w-4 h-4" /> Create Deployment PR
        </button>
      </div>

      {/* REPOSITORY STATE */}
      <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-3">
        {REPOS.map((repo) => (
          <div
            key={repo.name}
            className="border border-[var(--border)] rounded-lg p-4 bg-[var(--card)]"
          >
            <div className="flex justify-between">
              <div className="text-sm font-semibold">{repo.name}</div>
              <span
                className={
                  repo.status === "synced"
                    ? "text-green-600 text-xs"
                    : "text-yellow-600 text-xs"
                }
              >
                {repo.status}
              </span>
            </div>

            <div className="text-xs text-[var(--muted-foreground)] mt-2">
              Branch: {repo.branch}
            </div>

            <div className="text-xs text-[var(--muted-foreground)]">
              Last deploy: {repo.lastDeploy}
            </div>

            <button className="mt-3 text-xs border px-2 py-1 rounded-md flex items-center gap-1">
              <Eye className="w-3 h-3" /> View Manifest
            </button>
          </div>
        ))}
      </div>

      {/* PR PIPELINE */}
      <div className="p-4">
        <h2 className="text-sm font-semibold mb-2">Deployment Pull Requests</h2>

        <div className="border border-[var(--border)] rounded-lg overflow-hidden">
          {prs.map((pr) => (
            <div
              key={pr.id}
              className="p-3 border-b border-[var(--border)] flex justify-between items-center"
            >
              <div>
                <div className="text-xs font-medium">{pr.title}</div>
                <div className="text-[10px] text-[var(--muted-foreground)]">
                  {pr.branch} • by {pr.author}
                </div>

                <div className="flex gap-2 mt-1">
                  <CheckBadge label="CI" status={pr.checks.ci} />
                  <CheckBadge label="SEC" status={pr.checks.security} />
                  <CheckBadge label="TEST" status={pr.checks.tests} />
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Status pr={pr.status} />

                <button
                  onClick={() => setSelectedPR(pr)}
                  className="text-xs border px-2 py-1 rounded-md flex items-center gap-1"
                >
                  Review <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* PR DETAIL MODAL */}
      {selectedPR && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4">
          <div className="w-full max-w-3xl bg-[var(--card)] border border-[var(--border)] rounded-xl p-5">
            <div className="flex justify-between items-center">
              <h2 className="text-sm font-semibold">
                PR Review: {selectedPR.id}
              </h2>
              <button onClick={() => setSelectedPR(null)}>
                <XCircle className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-3 border rounded-md p-3 text-xs bg-[var(--muted)]">
              <p className="font-semibold">Code Changes</p>
              <pre className="mt-2 text-[10px]">
                {`+ added auth middleware
                    - removed legacy token logic
                    + improved session validation
                    + updated ingress routing (ArgoCD sync)`}
              </pre>
            </div>

            <div className="mt-4">
              <p className="text-xs font-semibold">Deployment Flow</p>
              <div className="flex items-center gap-2 mt-2 text-xs">
                <Step label="Commit" done />
                <ArrowRight className="w-3 h-3" />
                <Step label="PR" done />
                <ArrowRight className="w-3 h-3" />
                <Step label="CI" done />
                <ArrowRight className="w-3 h-3" />
                <Step label="Approval" active />
                <ArrowRight className="w-3 h-3" />
                <Step label="ArgoCD Sync" />
              </div>
            </div>

            <div className="flex justify-end gap-2 mt-5">
              <button
                onClick={() => {
                  updateStatus(selectedPR.id, "rejected");
                  setSelectedPR(null);
                }}
                className="px-3 py-2 text-xs border rounded-md flex items-center gap-1"
              >
                Reject <XCircle className="w-3 h-3" />
              </button>
              <button
                onClick={() => {
                  updateStatus(selectedPR.id, "approved");
                  setSelectedPR(null);
                }}
                className="px-3 py-2 text-xs bg-green-600 text-white rounded-md flex items-center gap-1"
              >
                Approve <CheckCircle className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function CheckBadge({ label, status }: any) {
  const color = status === "passed" ? "text-green-600" : "text-red-600";
  return (
    <span className={`text-[10px] ${color}`}>
      {label}: {status}
    </span>
  );
}

function Status({ pr }: any) {
  if (pr === "approved")
    return <span className="text-green-600 text-xs">Approved</span>;
  if (pr === "rejected")
    return <span className="text-red-600 text-xs">Rejected</span>;
  return <span className="text-yellow-600 text-xs">Pending</span>;
}

function Step({ label, done, active }: any) {
  return (
    <span
      className={`px-2 py-1 rounded-md text-[10px] border ${done ? "bg-green-500/10 text-green-600" : active ? "bg-yellow-500/10 text-yellow-600" : "text-gray-500"}`}
    >
      {label}
    </span>
  );
}
