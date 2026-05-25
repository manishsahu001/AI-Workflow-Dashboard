import { useState } from "react";
import {
  FolderOpen,
  Plus,
  Search,
  Filter,
  Clock,
  CheckCircle2,
  AlertCircle,
  Loader2,
  TrendingDown,
} from "lucide-react";
import { motion } from "motion/react";

interface Project {
  id: string;
  name: string;
  description: string;
  phase: string;
  status: "running" | "completed" | "failed" | "waiting_approval";
  progress: number;
  costSaved: number;
  createdAt: string;
}

const mockProjects: Project[] = [
  {
    id: "ecommerce-redesign",
    name: "E-commerce Redesign",
    description: "Customer portal with auth and dashboard",
    phase: "development",
    status: "running",
    progress: 65,
    costSaved: 12.45,
    createdAt: "2h ago",
  },
  {
    id: "mobile-api",
    name: "Mobile API Gateway",
    description: "REST API for mobile apps",
    phase: "testing",
    status: "running",
    progress: 82,
    costSaved: 8.2,
    createdAt: "5h ago",
  },
  {
    id: "analytics-dashboard",
    name: "Analytics Dashboard",
    description: "Real-time metrics and reporting",
    phase: "approval_qa",
    status: "waiting_approval",
    progress: 100,
    costSaved: 15.8,
    createdAt: "1d ago",
  },
];

export function ProjectPanel({
  onProjectSelect,
}: {
  onProjectSelect: (project: Project) => void;
}) {
  const [projects] = useState<Project[]>(mockProjects);
  const [searchQuery, setSearchQuery] = useState("");

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "running":
        return <Loader2 className="w-4 h-4 animate-spin text-blue-600" />;
      case "completed":
        return <CheckCircle2 className="w-4 h-4 text-green-600" />;
      case "failed":
        return <AlertCircle className="w-4 h-4 text-red-600" />;
      case "waiting_approval":
        return <Clock className="w-4 h-4 text-amber-600" />;
      default:
        return null;
    }
  };

  const getPhaseLabel = (phase: string) => {
    const phases: Record<string, string> = {
      req_design: "Requirements & Design",
      development: "Development",
      security: "Security Scan",
      testing: "Testing",
      approval_qa: "QA Approval",
      infra_provision: "Infrastructure",
      gitops_deploy: "Deployment",
    };
    return phases[phase] || phase;
  };

  return (
    <div className="w-72 bg-white border-l border-border flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <FolderOpen className="w-5 h-5 text-primary" />
            <h2 className="font-semibold text-foreground">Active Projects</h2>
          </div>
          <button className="p-2 hover:bg-accent rounded-lg transition-colors">
            <Plus className="w-4 h-4" />
          </button>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search projects..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 rounded-lg bg-input-background border border-border text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>

        {/* Filter */}
        <div className="flex gap-2 mt-3">
          <button className="px-3 py-1 text-xs bg-primary text-primary-foreground rounded-md">
            All
          </button>
          <button className="px-3 py-1 text-xs bg-accent text-accent-foreground rounded-md">
            Running
          </button>
          <button className="px-3 py-1 text-xs bg-accent text-accent-foreground rounded-md">
            Waiting
          </button>
          <button className="px-3 py-1 text-xs bg-accent text-accent-foreground rounded-md flex items-center gap-1">
            <Filter className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Projects List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {projects
          .filter((p) =>
            p.name.toLowerCase().includes(searchQuery.toLowerCase()),
          )
          .map((project) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              onClick={() => onProjectSelect(project)}
              className="bg-white border border-border rounded-lg p-3 hover:shadow-lg hover:border-primary/50 transition-all cursor-pointer"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <h3 className="text-sm font-semibold text-foreground mb-1">
                    {project.name}
                  </h3>
                  <p className="text-xs text-muted-foreground line-clamp-1">
                    {project.description}
                  </p>
                </div>
                {getStatusIcon(project.status)}
              </div>

              {/* Phase */}
              <div className="flex items-center gap-2 mb-2">
                <div className="flex-1 bg-muted rounded-full h-1.5 overflow-hidden">
                  <motion.div
                    className="h-full bg-primary"
                    initial={{ width: 0 }}
                    animate={{ width: `${project.progress}%` }}
                  />
                </div>
                <span className="text-xs text-muted-foreground">
                  {project.progress}%
                </span>
              </div>

              {/* Metadata */}
              <div className="flex items-center justify-between text-xs">
                <span className="px-2 py-0.5 bg-blue-50 text-blue-700 rounded-md font-medium">
                  {getPhaseLabel(project.phase)}
                </span>
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1 text-green-600">
                    <TrendingDown className="w-3 h-3" />
                    <span className="font-medium">${project.costSaved}</span>
                  </div>
                  <span className="text-muted-foreground">
                    {project.createdAt}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
      </div>

      {/* Footer Stats */}
      <div className="p-4 border-t border-border bg-gradient-to-r from-primary/5 to-indigo-600/5">
        <div className="grid grid-cols-3 gap-3 text-center">
          <div>
            <div className="text-lg font-bold text-foreground">3</div>
            <div className="text-xs text-muted-foreground">Active</div>
          </div>
          <div>
            <div className="text-lg font-bold text-green-600">$36.45</div>
            <div className="text-xs text-muted-foreground">Saved</div>
          </div>
          <div>
            <div className="text-lg font-bold text-foreground">87%</div>
            <div className="text-xs text-muted-foreground">Efficiency</div>
          </div>
        </div>
      </div>
    </div>
  );
}
