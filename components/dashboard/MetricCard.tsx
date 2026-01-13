import React from 'react';

interface MetricCardProps {
  title: string;
  value: string | number;
  change?: number;
  changeLabel?: string;
  icon: React.ReactNode;
  color: 'blue' | 'green' | 'purple' | 'gold' | 'pink';
}

const colorClasses = {
  blue: {
    bg: 'bg-blue-500/10',
    text: 'text-blue-500',
    border: 'border-blue-500/20',
  },
  green: {
    bg: 'bg-emerald-500/10',
    text: 'text-emerald-500',
    border: 'border-emerald-500/20',
  },
  purple: {
    bg: 'bg-purple-500/10',
    text: 'text-purple-500',
    border: 'border-purple-500/20',
  },
  gold: {
    bg: 'bg-amber-500/10',
    text: 'text-amber-500',
    border: 'border-amber-500/20',
  },
  pink: {
    bg: 'bg-pink-500/10',
    text: 'text-pink-500',
    border: 'border-pink-500/20',
  },
};

export default function MetricCard({
  title,
  value,
  change,
  changeLabel,
  icon,
  color,
}: MetricCardProps) {
  const colors = colorClasses[color];
  const isPositive = change !== undefined && change >= 0;

  return (
    <div className={`bg-gray-900 rounded-xl p-6 border ${colors.border} hover:border-opacity-40 transition-all duration-200`}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-gray-400 text-sm font-medium mb-1">{title}</p>
          <p className="text-3xl font-bold text-white tracking-tight">{value}</p>
          {change !== undefined && (
            <div className="flex items-center mt-2 gap-1">
              <span
                className={`text-sm font-medium ${
                  isPositive ? 'text-emerald-400' : 'text-red-400'
                }`}
              >
                {isPositive ? '+' : ''}{change.toFixed(1)}%
              </span>
              {changeLabel && (
                <span className="text-gray-500 text-sm">{changeLabel}</span>
              )}
            </div>
          )}
        </div>
        <div className={`${colors.bg} ${colors.text} p-3 rounded-lg`}>
          {icon}
        </div>
      </div>
    </div>
  );
}
