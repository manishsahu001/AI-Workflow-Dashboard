import { useState, useRef } from "react";
import { NodeData } from "./WorkflowNode";
import { FlywheelStatus } from "./FlywheelStatus";
import { GovernancePanel } from "./GovernancePanel";
import { Loader2, CheckCircle2, AlertCircle, X, Settings } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import ProjectsTable from "../modules/projects/Project";
import DevelopmentAgentsPage from "../modules/agents/DevelopmentAgents";
import SecurityAgentPage from "../modules/agents/SecurityAgent";
import TestingAgentPage from "../modules/agents/TestingAgent";
import InfrastructureAgentPage from "../modules/agents/InfraAgent";
import GitOpsDeployPage from "../modules/agents/GitOpsAgent";

interface Connection {
  id: string;
  from: string;
  to: string;
  fromPos: { x: number; y: number };
  toPos: { x: number; y: number };
}

interface BackgroundTask {
  id: string;
  name: string;
  status: "running" | "completed" | "error";
  progress: number;
  timestamp: string;
}

export function WorkflowCanvas({
  onNodeAdd,
  draggedFeature,
}: {
  onNodeAdd: any;
  draggedFeature: any;
}) {
  const [nodes, setNodes] = useState<NodeData[]>([]);
  console.log("Nodes ", nodes);
  const [connections, setConnections] = useState<Connection[]>([]);
  const [zoom, setZoom] = useState(1);
  const [backgroundTasks, setBackgroundTasks] = useState<BackgroundTask[]>([]);
  const [showTasks, setShowTasks] = useState(true);
  const [showFlywheel, setShowFlywheel] = useState(false);
  const [showGovernance, setShowGovernance] = useState(false);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(
    null,
  );
  const canvasRef = useRef<HTMLDivElement>(null);
  const [showHelloWorld, setShowHelloWorld] = useState(false);
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setShowHelloWorld(true);

    if (!draggedFeature) return;

    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;

    const newNode: NodeData = {
      id: draggedFeature.id,
      type: draggedFeature.id,
      name: draggedFeature.name,
      icon: draggedFeature.icon,
      color: draggedFeature.color,
      x: (e.clientX - rect.left) / zoom - 128,
      y: (e.clientY - rect.top) / zoom - 60,
      status: "idle",
      progress: 0,
    };
    console.log(newNode);
    setNodes([newNode]);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const pages = [
    {
      id: "req_design",
      component: <ProjectsTable />,
    },
    {
      id: "development",
      component: <DevelopmentAgentsPage />,
    },
    {
      id: "security",
      component: <SecurityAgentPage />,
    },
    {
      id: "testing",
      component: <TestingAgentPage />,
    },
    {
      id: "infra_provision",
      component: <InfrastructureAgentPage />,
    },
    {
      id: "gitops_deploy",
      component: <GitOpsDeployPage />,
    },
  ];

  const handleRunNode = (id: string) => {
    const node = nodes.find((n) => n.id === id);
    if (!node) return;

    // Update node status
    setNodes(
      nodes.map((n) =>
        n.id === id ? { ...n, status: "running", progress: 0 } : n,
      ),
    );

    // Add to background tasks
    const task: BackgroundTask = {
      id: `task-${Date.now()}`,
      name: node.name,
      status: "running",
      progress: 0,
      timestamp: new Date().toLocaleTimeString(),
    };
    setBackgroundTasks([task, ...backgroundTasks]);

    // Simulate progress
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 20;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);

        // Complete task
        setNodes(
          nodes.map((n) =>
            n.id === id ? { ...n, status: "success", progress: 100 } : n,
          ),
        );
        setBackgroundTasks((tasks) =>
          tasks.map((t) =>
            t.id === task.id ? { ...t, status: "completed", progress: 100 } : t,
          ),
        );

        // Reset after delay
        setTimeout(() => {
          setNodes(
            nodes.map((n) =>
              n.id === id ? { ...n, status: "idle", progress: 0 } : n,
            ),
          );
        }, 2000);
      } else {
        setNodes((nodes) =>
          nodes.map((n) => (n.id === id ? { ...n, progress } : n)),
        );
        setBackgroundTasks((tasks) =>
          tasks.map((t) => (t.id === task.id ? { ...t, progress } : t)),
        );
      }
    }, 200);
  };

  const handleRunAll = () => {
    nodes.forEach((node) => {
      setTimeout(() => handleRunNode(node.id), Math.random() * 1000);
    });
  };
  const matchedPage = pages.find((page) => page.id === nodes[0]?.type);
  return (
    <div className="flex-1 w-1/5 flex flex-col bg-background relative">
      {/* Toolbar */}
      {/* <div className="border-b border-border bg-white px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button
            onClick={handleRunAll}
            disabled={nodes.length === 0}
            className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            <Play className="w-4 h-4" />
            Execute Pipeline
          </button>
          <button
            onClick={() => {
              setShowGovernance(!showGovernance);
              setSelectedProjectId("ecommerce-redesign");
            }}
            className="px-4 py-2 bg-white border border-border rounded-lg hover:bg-accent transition-colors text-sm font-medium flex items-center gap-2"
          >
            <Shield className="w-4 h-4" />
            Governance & Audit
          </button>
          <button className="px-4 py-2 bg-white border border-border rounded-lg hover:bg-accent transition-colors text-sm font-medium flex items-center gap-2">
            <Save className="w-4 h-4" />
            Save Pipeline
          </button>
          <button className="px-4 py-2 bg-white border border-border rounded-lg hover:bg-accent transition-colors text-sm font-medium flex items-center gap-2">
            <FileDown className="w-4 h-4" />
            Export C4 Diagrams
          </button>
          <button className="px-4 py-2 bg-white border border-border rounded-lg hover:bg-accent transition-colors text-sm font-medium flex items-center gap-2">
            <Upload className="w-4 h-4" />
            Import Template
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setZoom(Math.max(0.5, zoom - 0.1))}
            className="p-2 hover:bg-accent rounded-lg transition-colors"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <span className="text-sm font-medium min-w-[60px] text-center">
            {Math.round(zoom * 100)}%
          </span>
          <button
            onClick={() => setZoom(Math.min(2, zoom + 0.1))}
            className="p-2 hover:bg-accent rounded-lg transition-colors"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            onClick={() => setZoom(1)}
            className="p-2 hover:bg-accent rounded-lg transition-colors"
          >
            <Maximize className="w-4 h-4" />
          </button>
        </div>
      </div> */}

      {/* Canvas */}
      <div
        ref={canvasRef}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        className="flex-1 relative overflow-auto bg-gradient-to-br from-gray-50 to-gray-100"
        style={{
          backgroundImage: `radial-gradient(circle, #e5e7eb 1px, transparent 1px)`,
          backgroundSize: `${20 * zoom}px ${20 * zoom}px`,
        }}
      >
        {nodes.length > 0
          ? matchedPage
            ? matchedPage.component
            : "Normal page"
          : "Normal page"}

        {/* <div
          style={{
            transform: `scale(${zoom})`,
            transformOrigin: "top left",
            minHeight: "100%",
            minWidth: "100%",
          }}
        >

          <svg
            className="absolute inset-0 w-full h-full pointer-events-none"
            style={{ zIndex: 0 }}
          >
            {connections.map((conn) => {
              const midX = (conn.fromPos.x + conn.toPos.x) / 2;
              return (
                <g key={conn.id}>
                  <motion.path
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.5 }}
                    d={`M ${conn.fromPos.x} ${conn.fromPos.y} C ${midX} ${conn.fromPos.y}, ${midX} ${conn.toPos.y}, ${conn.toPos.x} ${conn.toPos.y}`}
                    stroke="#4F46E5"
                    strokeWidth="2"
                    fill="none"
                    strokeLinecap="round"
                  />
                  <circle
                    cx={conn.toPos.x}
                    cy={conn.toPos.y}
                    r="4"
                    fill="#4F46E5"
                  />
                </g>
              );
            })}
          </svg>

          {nodes.map((node) => (
            <WorkflowNode
              key={node.id}
              node={node}
              onDelete={handleDeleteNode}
              onConnect={handleConnect}
              onDrag={handleDragNode}
              onRun={handleRunNode}
              selected={selectedNode === node.id}
              onClick={() => setSelectedNode(node.id)}
            />
          ))}

          {nodes.length === 0 && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="text-center">
                <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary/10 to-indigo-600/10 flex items-center justify-center">
                  <Upload className="w-12 h-12 text-primary/40" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  Build Your SDLC Pipeline
                </h3>
                <p className="text-muted-foreground max-w-md">
                  Drag SDLC agents from the sidebar to create your governed AI
                  software delivery pipeline
                </p>
              </div>
            </div>
          )}
        </div> */}
      </div>

      {/* Background Tasks Panel */}
      <AnimatePresence>
        {showTasks && backgroundTasks.length > 0 && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="absolute bottom-6 right-6 w-96 bg-white rounded-xl shadow-2xl border border-border overflow-hidden"
          >
            <div className="px-4 py-3 border-b border-border flex items-center justify-between bg-gradient-to-r from-primary/5 to-indigo-600/5">
              <h3 className="font-semibold text-sm">Background Processes</h3>
              <button
                onClick={() => setShowTasks(false)}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="max-h-80 overflow-y-auto">
              {backgroundTasks.slice(0, 5).map((task) => (
                <div
                  key={task.id}
                  className="px-4 py-3 border-b border-border last:border-b-0"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h4 className="text-sm font-medium text-foreground">
                        {task.name}
                      </h4>
                      <p className="text-xs text-muted-foreground">
                        {task.timestamp}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      {task.status === "running" && (
                        <Loader2 className="w-4 h-4 animate-spin text-primary" />
                      )}
                      {task.status === "completed" && (
                        <CheckCircle2 className="w-4 h-4 text-green-600" />
                      )}
                      {task.status === "error" && (
                        <AlertCircle className="w-4 h-4 text-red-600" />
                      )}
                    </div>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <motion.div
                      className={`h-full ${
                        task.status === "completed"
                          ? "bg-green-600"
                          : task.status === "error"
                            ? "bg-red-600"
                            : "bg-primary"
                      }`}
                      initial={{ width: 0 }}
                      animate={{ width: `${task.progress}%` }}
                      transition={{ duration: 0.3 }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Flywheel Status */}
      {showFlywheel && <FlywheelStatus />}

      {/* Governance Panel */}
      {showGovernance && (
        <GovernancePanel
          projectId={selectedProjectId}
          onClose={() => setShowGovernance(false)}
        />
      )}

      {/* Floating action to show tasks */}
      {!showTasks && backgroundTasks.length > 0 && (
        <motion.button
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          onClick={() => setShowTasks(true)}
          className="absolute bottom-6 right-6 w-14 h-14 bg-primary text-primary-foreground rounded-full shadow-lg hover:shadow-xl transition-shadow flex items-center justify-center"
        >
          <div className="relative">
            <Settings
              className="w-6 h-6 animate-spin"
              style={{ animationDuration: "3s" }}
            />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
              {backgroundTasks.filter((t) => t.status === "running").length}
            </span>
          </div>
        </motion.button>
      )}
    </div>
  );
}
