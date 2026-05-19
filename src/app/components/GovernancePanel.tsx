import { Shield, FileText, Lock, CheckCircle2, AlertCircle, Clock, Eye } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface AuditEntry {
  timestamp: string;
  event_type: string;
  actor: string;
  phase: string;
  status: 'success' | 'warning' | 'error';
  details: string;
}

const mockAuditTrail: AuditEntry[] = [
  {
    timestamp: '2026-05-19 14:22:15',
    event_type: 'phase_advancement',
    actor: 'development_agent',
    phase: 'development',
    status: 'success',
    details: 'Generated 2,450 lines of code with 87.5% test coverage',
  },
  {
    timestamp: '2026-05-19 14:18:42',
    event_type: 'security_scan',
    actor: 'security_agent',
    phase: 'security',
    status: 'success',
    details: 'SAST scan completed: 0 critical, 2 medium vulnerabilities',
  },
  {
    timestamp: '2026-05-19 14:15:30',
    event_type: 'gate_approval',
    actor: 'user:tech-lead-001',
    phase: 'approval_design',
    status: 'success',
    details: 'Design approved with signed token',
  },
  {
    timestamp: '2026-05-19 14:12:18',
    event_type: 'compliance_check',
    actor: 'governance_engine',
    phase: 'req_design',
    status: 'warning',
    details: 'Data classification: internal - requires approval',
  },
];

interface GovernancePanelProps {
  projectId: string | null;
  onClose: () => void;
}

export function GovernancePanel({ projectId, onClose }: GovernancePanelProps) {
  if (!projectId) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="absolute right-0 top-0 bottom-0 w-96 bg-white border-l border-border shadow-2xl flex flex-col z-50"
      >
        {/* Header */}
        <div className="p-4 border-b border-border bg-gradient-to-r from-indigo-50 to-purple-50">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                <Shield className="w-4 h-4 text-white" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-foreground">Governance & Audit</h3>
                <p className="text-xs text-muted-foreground">Project: {projectId}</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-1 hover:bg-white/50 rounded transition-colors"
            >
              <Eye className="w-4 h-4 text-muted-foreground" />
            </button>
          </div>

          {/* Compliance Status */}
          <div className="grid grid-cols-2 gap-2">
            <div className="bg-white rounded-lg p-2 border border-green-200">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-600" />
                <div>
                  <div className="text-xs font-semibold text-foreground">SOC2</div>
                  <div className="text-xs text-green-600">Compliant</div>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg p-2 border border-green-200">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-600" />
                <div>
                  <div className="text-xs font-semibold text-foreground">HIPAA</div>
                  <div className="text-xs text-green-600">Compliant</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Budget & Cost */}
        <div className="p-4 border-b border-border bg-gradient-to-r from-gray-50 to-gray-100">
          <h4 className="text-xs font-semibold text-foreground mb-2 flex items-center gap-2">
            <FileText className="w-3 h-3" />
            Token Budget & Usage
          </h4>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground">Budget Allocated</span>
              <span className="font-semibold text-foreground">$100.00</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground">Current Usage</span>
              <span className="font-semibold text-blue-600">$42.15</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground">Flywheel Savings</span>
              <span className="font-semibold text-green-600">-$18.30</span>
            </div>
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-blue-600"
                initial={{ width: 0 }}
                animate={{ width: '42.15%' }}
              />
            </div>
          </div>
        </div>

        {/* Audit Trail */}
        <div className="flex-1 overflow-y-auto p-4">
          <h4 className="text-xs font-semibold text-foreground mb-3 flex items-center gap-2">
            <Lock className="w-3 h-3" />
            Immutable Audit Trail
          </h4>
          <div className="space-y-3">
            {mockAuditTrail.map((entry, index) => {
              const getStatusColor = () => {
                switch (entry.status) {
                  case 'success':
                    return 'border-green-200 bg-green-50';
                  case 'warning':
                    return 'border-amber-200 bg-amber-50';
                  case 'error':
                    return 'border-red-200 bg-red-50';
                  default:
                    return 'border-border bg-white';
                }
              };

              const getStatusIcon = () => {
                switch (entry.status) {
                  case 'success':
                    return <CheckCircle2 className="w-3 h-3 text-green-600" />;
                  case 'warning':
                    return <AlertCircle className="w-3 h-3 text-amber-600" />;
                  case 'error':
                    return <AlertCircle className="w-3 h-3 text-red-600" />;
                  default:
                    return <Clock className="w-3 h-3 text-gray-600" />;
                }
              };

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className={`border rounded-lg p-3 ${getStatusColor()}`}
                >
                  <div className="flex items-start gap-2 mb-2">
                    {getStatusIcon()}
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-semibold text-foreground mb-1">
                        {entry.event_type.replace('_', ' ').toUpperCase()}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {entry.timestamp}
                      </div>
                    </div>
                  </div>
                  <div className="text-xs text-foreground mb-2">
                    {entry.details}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 bg-white rounded text-xs font-medium text-foreground border border-border">
                      {entry.actor}
                    </span>
                    <span className="px-2 py-0.5 bg-blue-100 text-blue-700 rounded text-xs font-medium">
                      {entry.phase}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Actions */}
        <div className="p-4 border-t border-border bg-white">
          <button className="w-full px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity text-sm font-medium">
            Export Audit Log
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
