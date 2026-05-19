import { useState, useRef, useEffect } from 'react';
import { X, Settings, Play, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';

export interface NodeData {
  id: string;
  type: string;
  name: string;
  icon: any;
  color: string;
  x: number;
  y: number;
  status?: 'idle' | 'running' | 'success' | 'error';
  progress?: number;
}

interface WorkflowNodeProps {
  node: NodeData;
  onDelete: (id: string) => void;
  onConnect: (nodeId: string, position: { x: number; y: number }) => void;
  onDrag: (id: string, x: number, y: number) => void;
  onRun: (id: string) => void;
  selected?: boolean;
  onClick?: () => void;
}

export function WorkflowNode({ node, onDelete, onConnect, onDrag, onRun, selected, onClick }: WorkflowNodeProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [showConfig, setShowConfig] = useState(false);
  const dragStartPos = useRef({ x: 0, y: 0 });
  const Icon = node.icon;

  const handleMouseDown = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('.node-controls')) return;

    setIsDragging(true);
    dragStartPos.current = { x: e.clientX - node.x, y: e.clientY - node.y };
    onClick?.();
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging) {
        const newX = e.clientX - dragStartPos.current.x;
        const newY = e.clientY - dragStartPos.current.y;
        onDrag(node.id, newX, newY);
      }
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, node.id, onDrag]);

  const getStatusIcon = () => {
    switch (node.status) {
      case 'running':
        return <Loader2 className="w-4 h-4 animate-spin" />;
      case 'success':
        return <CheckCircle2 className="w-4 h-4 text-green-600" />;
      case 'error':
        return <AlertCircle className="w-4 h-4 text-red-600" />;
      default:
        return null;
    }
  };

  return (
    <>
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        style={{
          position: 'absolute',
          left: node.x,
          top: node.y,
          cursor: isDragging ? 'grabbing' : 'grab',
          zIndex: isDragging ? 1000 : selected ? 100 : 1,
        }}
        onMouseDown={handleMouseDown}
        className={`bg-white rounded-xl shadow-lg border-2 transition-all ${
          selected ? 'border-primary ring-4 ring-primary/20' : 'border-border hover:border-primary/50'
        } ${isDragging ? 'scale-105' : ''}`}
      >
        {/* Progress Bar */}
        {node.status === 'running' && node.progress !== undefined && (
          <div className="absolute top-0 left-0 right-0 h-1 bg-muted rounded-t-xl overflow-hidden">
            <motion.div
              className="h-full bg-primary"
              initial={{ width: 0 }}
              animate={{ width: `${node.progress}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        )}

        <div className="p-4 w-64">
          {/* Header */}
          <div className="flex items-start gap-3 mb-3">
            <div
              className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
              style={{ backgroundColor: `${node.color}15` }}
            >
              <Icon className="w-5 h-5" style={{ color: node.color }} />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-medium text-sm text-foreground truncate">{node.name}</h3>
              <p className="text-xs text-muted-foreground">{node.type}</p>
            </div>
            <div className="node-controls flex gap-1">
              {getStatusIcon()}
              <button
                onClick={() => setShowConfig(!showConfig)}
                className="p-1 hover:bg-accent rounded transition-colors"
              >
                <Settings className="w-4 h-4 text-muted-foreground" />
              </button>
              <button
                onClick={() => onDelete(node.id)}
                className="p-1 hover:bg-destructive/10 rounded transition-colors"
              >
                <X className="w-4 h-4 text-muted-foreground hover:text-destructive" />
              </button>
            </div>
          </div>

          {/* Configuration */}
          {showConfig && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              className="border-t border-border pt-3 space-y-2"
            >
              <input
                type="text"
                placeholder="Model name..."
                className="w-full px-2 py-1.5 text-xs rounded bg-input-background border border-border focus:outline-none focus:ring-2 focus:ring-ring"
              />
              <input
                type="text"
                placeholder="Temperature: 0.7"
                className="w-full px-2 py-1.5 text-xs rounded bg-input-background border border-border focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </motion.div>
          )}

          {/* Actions */}
          <div className="flex gap-2 mt-3">
            <button
              onClick={() => onRun(node.id)}
              disabled={node.status === 'running'}
              className="flex-1 px-3 py-1.5 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity text-xs font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              <Play className="w-3 h-3" />
              {node.status === 'running' ? 'Running...' : 'Run'}
            </button>
          </div>
        </div>

        {/* Connection Points */}
        <div
          className="absolute -right-2 top-1/2 -translate-y-1/2 w-4 h-4 bg-white border-2 border-primary rounded-full cursor-crosshair hover:scale-125 transition-transform"
          onClick={(e) => {
            e.stopPropagation();
            const rect = (e.target as HTMLElement).getBoundingClientRect();
            onConnect(node.id, { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });
          }}
        />
        <div
          className="absolute -left-2 top-1/2 -translate-y-1/2 w-4 h-4 bg-white border-2 border-primary rounded-full cursor-crosshair hover:scale-125 transition-transform"
        />
      </motion.div>
    </>
  );
}
