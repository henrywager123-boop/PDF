import React, { useMemo } from 'react';
import type { TimeSeriesDataPoint } from '../../types/dashboard';

interface TimeSeriesChartProps {
  data: TimeSeriesDataPoint[];
  metric: 'visitors' | 'leads' | 'conversions' | 'revenue';
  title: string;
  color: string;
}

export default function TimeSeriesChart({ data, metric, title, color }: TimeSeriesChartProps) {
  const { points, maxValue, minValue, average } = useMemo(() => {
    const values = data.map((d) => d[metric]);
    const max = Math.max(...values);
    const min = Math.min(...values);
    const avg = values.reduce((a, b) => a + b, 0) / values.length;

    // Create SVG path points
    const chartWidth = 100;
    const chartHeight = 100;
    const padding = 5;

    const pts = data.map((d, i) => {
      const x = padding + (i / (data.length - 1)) * (chartWidth - padding * 2);
      const y = chartHeight - padding - ((d[metric] - min) / (max - min || 1)) * (chartHeight - padding * 2);
      return { x, y, value: d[metric], date: d.date };
    });

    return { points: pts, maxValue: max, minValue: min, average: avg };
  }, [data, metric]);

  const pathD = useMemo(() => {
    if (points.length < 2) return '';
    return points.reduce((path, point, i) => {
      if (i === 0) return `M ${point.x} ${point.y}`;
      // Smooth curve
      const prev = points[i - 1];
      const cp1x = prev.x + (point.x - prev.x) / 3;
      const cp2x = point.x - (point.x - prev.x) / 3;
      return `${path} C ${cp1x} ${prev.y}, ${cp2x} ${point.y}, ${point.x} ${point.y}`;
    }, '');
  }, [points]);

  const areaD = useMemo(() => {
    if (points.length < 2) return '';
    const lastPoint = points[points.length - 1];
    const firstPoint = points[0];
    return `${pathD} L ${lastPoint.x} 100 L ${firstPoint.x} 100 Z`;
  }, [pathD, points]);

  const formatValue = (val: number) => {
    if (metric === 'revenue') {
      return `$${val.toLocaleString()}`;
    }
    return val.toLocaleString();
  };

  const latestValue = data[data.length - 1]?.[metric] || 0;
  const previousValue = data[data.length - 2]?.[metric] || latestValue;
  const change = previousValue > 0 ? ((latestValue - previousValue) / previousValue) * 100 : 0;

  return (
    <div className="bg-gray-900 rounded-xl p-6 border border-gray-800">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-sm font-medium text-gray-400">{title}</h3>
          <p className="text-2xl font-bold text-white mt-1">{formatValue(latestValue)}</p>
          <div className="flex items-center gap-2 mt-1">
            <span className={`text-sm ${change >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
              {change >= 0 ? '+' : ''}{change.toFixed(1)}%
            </span>
            <span className="text-xs text-gray-500">vs previous day</span>
          </div>
        </div>
        <div className="text-right text-xs text-gray-500">
          <p>Avg: {formatValue(Math.round(average))}</p>
          <p>Max: {formatValue(maxValue)}</p>
        </div>
      </div>

      {/* SVG Chart */}
      <div className="relative h-40 mt-4">
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="w-full h-full"
        >
          {/* Grid lines */}
          <defs>
            <linearGradient id={`gradient-${metric}`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={color} stopOpacity="0.3" />
              <stop offset="100%" stopColor={color} stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Horizontal grid lines */}
          {[0, 25, 50, 75, 100].map((y) => (
            <line
              key={y}
              x1="5"
              y1={y}
              x2="95"
              y2={y}
              stroke="#374151"
              strokeWidth="0.3"
              strokeDasharray="2,2"
            />
          ))}

          {/* Area fill */}
          <path d={areaD} fill={`url(#gradient-${metric})`} />

          {/* Line */}
          <path
            d={pathD}
            fill="none"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />

          {/* Data points */}
          {points.map((point, i) => (
            <circle
              key={i}
              cx={point.x}
              cy={point.y}
              r="1.5"
              fill={color}
              className="opacity-0 hover:opacity-100 transition-opacity cursor-pointer"
            />
          ))}
        </svg>

        {/* X-axis labels */}
        <div className="absolute bottom-0 left-0 right-0 flex justify-between text-xs text-gray-500 pt-2">
          <span>{data[0]?.date.slice(5)}</span>
          <span>{data[Math.floor(data.length / 2)]?.date.slice(5)}</span>
          <span>{data[data.length - 1]?.date.slice(5)}</span>
        </div>
      </div>
    </div>
  );
}
