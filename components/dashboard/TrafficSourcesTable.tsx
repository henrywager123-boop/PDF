import React from 'react';
import type { TrafficSource } from '../../types/dashboard';

interface TrafficSourcesTableProps {
  sources: TrafficSource[];
}

export default function TrafficSourcesTable({ sources }: TrafficSourcesTableProps) {
  const totalRevenue = sources.reduce((sum, s) => sum + s.revenue, 0);

  return (
    <div className="bg-gray-900 rounded-xl p-6 border border-gray-800">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-white">Traffic Sources</h3>
        <span className="text-sm text-gray-500">
          Total: ${totalRevenue.toLocaleString()}
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="text-left text-xs text-gray-500 uppercase tracking-wider">
              <th className="pb-3 font-medium">Source</th>
              <th className="pb-3 font-medium text-right">Visitors</th>
              <th className="pb-3 font-medium text-right">Leads</th>
              <th className="pb-3 font-medium text-right">Conv.</th>
              <th className="pb-3 font-medium text-right">Revenue</th>
              <th className="pb-3 font-medium text-right">Conv. Rate</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-800">
            {sources.map((source) => {
              const convRate = source.visitors > 0
                ? (source.conversions / source.visitors * 100).toFixed(2)
                : '0.00';

              return (
                <tr key={source.name} className="hover:bg-gray-800/50 transition-colors">
                  <td className="py-4">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-2 h-2 rounded-full"
                        style={{
                          backgroundColor: getSourceColor(source.name)
                        }}
                      />
                      <span className="font-medium text-gray-200">{source.name}</span>
                    </div>
                  </td>
                  <td className="py-4 text-right text-gray-300">
                    {source.visitors.toLocaleString()}
                  </td>
                  <td className="py-4 text-right text-gray-300">
                    {source.leads.toLocaleString()}
                  </td>
                  <td className="py-4 text-right text-gray-300">
                    {source.conversions.toLocaleString()}
                  </td>
                  <td className="py-4 text-right text-emerald-400 font-medium">
                    ${source.revenue.toLocaleString()}
                  </td>
                  <td className="py-4 text-right">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      parseFloat(convRate) > 5
                        ? 'bg-emerald-500/20 text-emerald-400'
                        : parseFloat(convRate) > 2
                          ? 'bg-amber-500/20 text-amber-400'
                          : 'bg-gray-700 text-gray-400'
                    }`}>
                      {convRate}%
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Source Distribution Bar */}
      <div className="mt-6 pt-4 border-t border-gray-800">
        <p className="text-xs text-gray-500 mb-2">Revenue Distribution</p>
        <div className="flex h-3 rounded-full overflow-hidden">
          {sources.map((source) => (
            <div
              key={source.name}
              className="h-full transition-all duration-300"
              style={{
                width: `${(source.revenue / totalRevenue) * 100}%`,
                backgroundColor: getSourceColor(source.name),
              }}
              title={`${source.name}: $${source.revenue.toLocaleString()}`}
            />
          ))}
        </div>
        <div className="flex flex-wrap gap-4 mt-3">
          {sources.map((source) => (
            <div key={source.name} className="flex items-center gap-2 text-xs text-gray-400">
              <div
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: getSourceColor(source.name) }}
              />
              {source.name}: {((source.revenue / totalRevenue) * 100).toFixed(1)}%
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function getSourceColor(sourceName: string): string {
  const colors: Record<string, string> = {
    'Facebook Ads': '#1877F2',
    'Google Ads': '#EA4335',
    'Organic Search': '#34A853',
    'YouTube': '#FF0000',
    'Direct': '#6366F1',
    'Email': '#F59E0B',
    'Twitter': '#1DA1F2',
    'LinkedIn': '#0A66C2',
  };
  return colors[sourceName] || '#6B7280';
}
