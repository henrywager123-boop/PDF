import React, { useState, useEffect, useCallback } from 'react';
import type { DashboardData, DateRange } from '../../types/dashboard';
import { fetchDashboardData, DATE_RANGE_PRESETS } from '../../services/api';
import MetricCard from './MetricCard';
import FunnelChart from './FunnelChart';
import TimeSeriesChart from './TimeSeriesChart';
import TrafficSourcesTable from './TrafficSourcesTable';
import LeadsTable from './LeadsTable';
import DateRangePicker from './DateRangePicker';

interface DashboardProps {
  onNavigateToPDF?: () => void;
}

export default function Dashboard({ onNavigateToPDF }: DashboardProps) {
  const [dateRange, setDateRange] = useState<DateRange>(DATE_RANGE_PRESETS[3]); // Last 30 Days
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const loadData = useCallback(async (showRefresh = false) => {
    try {
      if (showRefresh) {
        setIsRefreshing(true);
      } else {
        setLoading(true);
      }
      setError(null);

      const dashboardData = await fetchDashboardData(dateRange);
      setData(dashboardData);
    } catch (err) {
      setError('Failed to load dashboard data. Please try again.');
      console.error('Dashboard data load error:', err);
    } finally {
      setLoading(false);
      setIsRefreshing(false);
    }
  }, [dateRange]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // Auto-refresh every 5 minutes
  useEffect(() => {
    const interval = setInterval(() => {
      loadData(true);
    }, 5 * 60 * 1000);

    return () => clearInterval(interval);
  }, [loadData]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-400">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (error && !data) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-400 text-6xl mb-4">!</div>
          <p className="text-gray-200 mb-4">{error}</p>
          <button
            onClick={() => loadData()}
            className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Header */}
      <header className="bg-gray-900 border-b border-gray-800 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo & Title */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <div>
                  <h1 className="text-xl font-bold text-white">Funnel Dashboard</h1>
                  <p className="text-xs text-gray-500">Real-time analytics</p>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3">
              <DateRangePicker value={dateRange} onChange={setDateRange} />

              <button
                onClick={() => loadData(true)}
                disabled={isRefreshing}
                className="p-2 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors disabled:opacity-50"
                title="Refresh data"
              >
                <svg
                  className={`w-5 h-5 text-gray-400 ${isRefreshing ? 'animate-spin' : ''}`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              </button>

              {onNavigateToPDF && (
                <button
                  onClick={onNavigateToPDF}
                  className="flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded-lg transition-colors text-sm font-medium"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  View PDF
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Last Updated */}
        {data?.lastUpdated && (
          <p className="text-xs text-gray-500 mb-6">
            Last updated: {new Date(data.lastUpdated).toLocaleString()}
            {isRefreshing && <span className="ml-2 text-purple-400">Refreshing...</span>}
          </p>
        )}

        {/* Metric Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <MetricCard
            title="Total Visitors"
            value={data?.metrics.totalVisitors.toLocaleString() || '0'}
            change={12.5}
            changeLabel="vs last period"
            color="blue"
            icon={
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            }
          />
          <MetricCard
            title="Leads Captured"
            value={data?.metrics.totalLeads.toLocaleString() || '0'}
            change={8.3}
            changeLabel="vs last period"
            color="purple"
            icon={
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            }
          />
          <MetricCard
            title="Conversions"
            value={data?.metrics.totalConversions.toLocaleString() || '0'}
            change={-2.1}
            changeLabel="vs last period"
            color="pink"
            icon={
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            }
          />
          <MetricCard
            title="Total Revenue"
            value={`$${data?.metrics.totalRevenue.toLocaleString() || '0'}`}
            change={15.7}
            changeLabel="vs last period"
            color="green"
            icon={
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            }
          />
        </div>

        {/* Secondary Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-gray-900 rounded-xl p-6 border border-gray-800">
            <p className="text-gray-400 text-sm mb-1">Conversion Rate</p>
            <p className="text-3xl font-bold text-purple-400">
              {data?.metrics.overallConversionRate.toFixed(2) || '0'}%
            </p>
          </div>
          <div className="bg-gray-900 rounded-xl p-6 border border-gray-800">
            <p className="text-gray-400 text-sm mb-1">Average Order Value</p>
            <p className="text-3xl font-bold text-emerald-400">
              ${data?.metrics.averageOrderValue.toFixed(2) || '0'}
            </p>
          </div>
          <div className="bg-gray-900 rounded-xl p-6 border border-gray-800">
            <p className="text-gray-400 text-sm mb-1">Lead to Customer</p>
            <p className="text-3xl font-bold text-amber-400">
              {data?.metrics.totalLeads
                ? ((data.metrics.totalConversions / data.metrics.totalLeads) * 100).toFixed(1)
                : '0'}%
            </p>
          </div>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {data?.timeSeries && (
            <>
              <TimeSeriesChart
                data={data.timeSeries}
                metric="visitors"
                title="Daily Visitors"
                color="#6366f1"
              />
              <TimeSeriesChart
                data={data.timeSeries}
                metric="revenue"
                title="Daily Revenue"
                color="#10b981"
              />
            </>
          )}
        </div>

        {/* Funnel Chart */}
        <div className="mb-8">
          {data?.metrics.stages && <FunnelChart stages={data.metrics.stages} />}
        </div>

        {/* Traffic Sources & Leads */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {data?.trafficSources && <TrafficSourcesTable sources={data.trafficSources} />}
          {data?.recentLeads && <LeadsTable leads={data.recentLeads} />}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 border-t border-gray-800 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-500">
              Funnel Tracking Dashboard - Real-time Analytics
            </p>
            <div className="flex items-center gap-4">
              <button className="text-sm text-gray-400 hover:text-white transition-colors">
                Export Data
              </button>
              <button className="text-sm text-gray-400 hover:text-white transition-colors">
                Settings
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
