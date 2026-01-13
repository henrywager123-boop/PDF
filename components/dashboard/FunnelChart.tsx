import React from 'react';
import type { FunnelStage } from '../../types/dashboard';

interface FunnelChartProps {
  stages: FunnelStage[];
}

export default function FunnelChart({ stages }: FunnelChartProps) {
  const maxCount = stages[0]?.count || 1;

  return (
    <div className="bg-gray-900 rounded-xl p-6 border border-gray-800">
      <h3 className="text-lg font-semibold text-white mb-6">Funnel Overview</h3>

      <div className="space-y-4">
        {stages.map((stage, index) => {
          const widthPercentage = (stage.count / maxCount) * 100;
          const dropOff = index > 0
            ? ((stages[index - 1].count - stage.count) / stages[index - 1].count * 100).toFixed(1)
            : null;

          return (
            <div key={stage.id} className="relative">
              {/* Drop-off indicator */}
              {dropOff && (
                <div className="absolute -top-3 right-0 text-xs text-red-400 flex items-center gap-1">
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                  </svg>
                  {dropOff}% drop
                </div>
              )}

              <div className="flex items-center gap-4">
                {/* Stage label */}
                <div className="w-32 flex-shrink-0">
                  <p className="text-sm font-medium text-gray-300">{stage.name}</p>
                  <p className="text-xs text-gray-500">{stage.conversionRate.toFixed(1)}%</p>
                </div>

                {/* Progress bar */}
                <div className="flex-1 h-10 bg-gray-800 rounded-lg overflow-hidden relative">
                  <div
                    className="h-full rounded-lg transition-all duration-500 ease-out flex items-center justify-end pr-3"
                    style={{
                      width: `${widthPercentage}%`,
                      backgroundColor: stage.color,
                      minWidth: '60px',
                    }}
                  >
                    <span className="text-sm font-bold text-white drop-shadow-md">
                      {stage.count.toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* Value if applicable */}
                <div className="w-24 text-right flex-shrink-0">
                  {stage.value > 0 ? (
                    <span className="text-emerald-400 font-semibold">
                      ${stage.value.toLocaleString()}
                    </span>
                  ) : (
                    <span className="text-gray-600">-</span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Funnel summary */}
      <div className="mt-6 pt-6 border-t border-gray-800 grid grid-cols-3 gap-4">
        <div className="text-center">
          <p className="text-2xl font-bold text-white">
            {stages[0]?.count.toLocaleString() || 0}
          </p>
          <p className="text-xs text-gray-500 mt-1">Total Visitors</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-purple-400">
            {stages[stages.length - 1]?.conversionRate.toFixed(2) || 0}%
          </p>
          <p className="text-xs text-gray-500 mt-1">Conversion Rate</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-emerald-400">
            ${stages[stages.length - 1]?.value.toLocaleString() || 0}
          </p>
          <p className="text-xs text-gray-500 mt-1">Total Revenue</p>
        </div>
      </div>
    </div>
  );
}
