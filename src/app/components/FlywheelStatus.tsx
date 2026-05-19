import { TrendingDown, Zap, Target, Award, Brain } from 'lucide-react';
import { motion } from 'motion/react';

interface SkillMaturity {
  phase: string;
  level: 'novice' | 'developing' | 'proficient' | 'expert';
  savings: number;
}

const skillMaturityData: SkillMaturity[] = [
  { phase: 'req_design', level: 'proficient', savings: 15.2 },
  { phase: 'development', level: 'expert', savings: 28.5 },
  { phase: 'security', level: 'developing', savings: 8.1 },
  { phase: 'testing', level: 'proficient', savings: 19.3 },
  { phase: 'infra_provision', level: 'novice', savings: 3.2 },
  { phase: 'gitops_deploy', level: 'developing', savings: 11.7 },
];

export function FlywheelStatus() {
  const getMaturityColor = (level: string) => {
    const colors = {
      novice: '#DC2626',
      developing: '#EA580C',
      proficient: '#059669',
      expert: '#4F46E5',
    };
    return colors[level as keyof typeof colors] || '#6B7280';
  };

  const getMaturityProgress = (level: string) => {
    const progress = {
      novice: 25,
      developing: 50,
      proficient: 75,
      expert: 100,
    };
    return progress[level as keyof typeof progress] || 0;
  };

  const totalSavings = skillMaturityData.reduce((sum, item) => sum + item.savings, 0);

  return (
    <div className="absolute bottom-6 left-6 w-96 bg-white rounded-xl shadow-2xl border border-border overflow-hidden">
      {/* Header */}
      <div className="px-4 py-3 border-b border-border bg-gradient-to-r from-indigo-50 to-purple-50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-foreground">Flywheel Optimization</h3>
              <p className="text-xs text-muted-foreground">Cost reduction engine</p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-lg font-bold text-green-600">${totalSavings.toFixed(2)}</div>
            <div className="text-xs text-muted-foreground">Total saved</div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-3 gap-3 p-4 border-b border-border bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="text-center">
          <div className="w-10 h-10 mx-auto mb-1 rounded-full bg-blue-100 flex items-center justify-center">
            <Target className="w-5 h-5 text-blue-600" />
          </div>
          <div className="text-sm font-bold text-foreground">frontier → finetuned</div>
          <div className="text-xs text-muted-foreground">Model tier</div>
        </div>
        <div className="text-center">
          <div className="w-10 h-10 mx-auto mb-1 rounded-full bg-purple-100 flex items-center justify-center">
            <Award className="w-5 h-5 text-purple-600" />
          </div>
          <div className="text-sm font-bold text-foreground">87.5%</div>
          <div className="text-xs text-muted-foreground">Approval rate</div>
        </div>
        <div className="text-center">
          <div className="w-10 h-10 mx-auto mb-1 rounded-full bg-green-100 flex items-center justify-center">
            <TrendingDown className="w-5 h-5 text-green-600" />
          </div>
          <div className="text-sm font-bold text-foreground">42%</div>
          <div className="text-xs text-muted-foreground">Cost reduction</div>
        </div>
      </div>

      {/* Skill Maturity */}
      <div className="p-4 max-h-72 overflow-y-auto">
        <h4 className="text-xs font-semibold text-foreground mb-3 flex items-center gap-2">
          <Brain className="w-3 h-3" />
          Skill Maturity by Phase
        </h4>
        <div className="space-y-3">
          {skillMaturityData.map((skill) => (
            <div key={skill.phase} className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="text-foreground font-medium capitalize">
                  {skill.phase.replace('_', ' ')}
                </span>
                <div className="flex items-center gap-2">
                  <span
                    className="px-2 py-0.5 rounded-md font-medium text-white"
                    style={{ backgroundColor: getMaturityColor(skill.level) }}
                  >
                    {skill.level}
                  </span>
                  <span className="text-green-600 font-medium">${skill.savings.toFixed(1)}</span>
                </div>
              </div>
              <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                <motion.div
                  className="h-full"
                  style={{ backgroundColor: getMaturityColor(skill.level) }}
                  initial={{ width: 0 }}
                  animate={{ width: `${getMaturityProgress(skill.level)}%` }}
                  transition={{ duration: 1, delay: 0.1 }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Model Progression */}
      <div className="p-4 border-t border-border bg-gradient-to-r from-gray-50 to-gray-100">
        <h4 className="text-xs font-semibold text-foreground mb-2">Model Progression Path</h4>
        <div className="flex items-center justify-between">
          {['frontier', 'classification', 'finetuned', 'template'].map((tier, index) => (
            <div key={tier} className="flex items-center">
              <div
                className={`text-xs px-2 py-1 rounded ${
                  index <= 2
                    ? 'bg-green-100 text-green-800 font-medium'
                    : 'bg-gray-200 text-gray-500'
                }`}
              >
                {tier}
              </div>
              {index < 3 && (
                <div className={`w-4 h-0.5 ${index <= 1 ? 'bg-green-500' : 'bg-gray-300'}`} />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
