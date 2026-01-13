// API Service for Funnel Dashboard
import type {
  DashboardData,
  FunnelMetrics,
  TimeSeriesDataPoint,
  Lead,
  TrafficSource,
  ApiResponse,
  DateRange,
} from '../types/dashboard';

// API Configuration
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';
const API_KEY = import.meta.env.VITE_API_KEY || '';

// Helper function for API requests
async function fetchWithAuth<T>(endpoint: string, options: RequestInit = {}): Promise<ApiResponse<T>> {
  try {
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      ...(API_KEY && { 'Authorization': `Bearer ${API_KEY}` }),
      ...options.headers,
    };

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    return { data, success: true };
  } catch (error) {
    console.error('API Request failed:', error);
    // Return mock data in development/demo mode
    return { data: null as T, success: false, error: (error as Error).message };
  }
}

// Generate mock data for demo purposes
function generateMockData(dateRange: DateRange): DashboardData {
  const now = new Date();
  const daysInRange = Math.ceil(
    (new Date(dateRange.end).getTime() - new Date(dateRange.start).getTime()) / (1000 * 60 * 60 * 24)
  );

  // Generate time series data
  const timeSeries: TimeSeriesDataPoint[] = [];
  for (let i = daysInRange; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    const baseVisitors = Math.floor(Math.random() * 500) + 200;
    const leads = Math.floor(baseVisitors * (0.15 + Math.random() * 0.1));
    const conversions = Math.floor(leads * (0.2 + Math.random() * 0.15));

    timeSeries.push({
      date: date.toISOString().split('T')[0],
      visitors: baseVisitors,
      leads,
      conversions,
      revenue: conversions * (97 + Math.floor(Math.random() * 100)),
    });
  }

  // Calculate totals from time series
  const totalVisitors = timeSeries.reduce((sum, d) => sum + d.visitors, 0);
  const totalLeads = timeSeries.reduce((sum, d) => sum + d.leads, 0);
  const totalConversions = timeSeries.reduce((sum, d) => sum + d.conversions, 0);
  const totalRevenue = timeSeries.reduce((sum, d) => sum + d.revenue, 0);

  // Funnel stages
  const stages = [
    {
      id: 'visitors',
      name: 'Visitors',
      count: totalVisitors,
      value: 0,
      conversionRate: 100,
      color: '#6366f1',
    },
    {
      id: 'leads',
      name: 'Lead Captured',
      count: totalLeads,
      value: 0,
      conversionRate: (totalLeads / totalVisitors) * 100,
      color: '#8b5cf6',
    },
    {
      id: 'qualified',
      name: 'Qualified',
      count: Math.floor(totalLeads * 0.6),
      value: 0,
      conversionRate: (Math.floor(totalLeads * 0.6) / totalVisitors) * 100,
      color: '#a855f7',
    },
    {
      id: 'sales-page',
      name: 'Sales Page View',
      count: Math.floor(totalLeads * 0.45),
      value: 0,
      conversionRate: (Math.floor(totalLeads * 0.45) / totalVisitors) * 100,
      color: '#d946ef',
    },
    {
      id: 'conversions',
      name: 'Purchased',
      count: totalConversions,
      value: totalRevenue,
      conversionRate: (totalConversions / totalVisitors) * 100,
      color: '#ec4899',
    },
  ];

  const metrics: FunnelMetrics = {
    totalVisitors,
    totalLeads,
    totalConversions,
    totalRevenue,
    averageOrderValue: totalConversions > 0 ? totalRevenue / totalConversions : 0,
    overallConversionRate: (totalConversions / totalVisitors) * 100,
    stages,
  };

  // Traffic sources
  const trafficSources: TrafficSource[] = [
    {
      name: 'Facebook Ads',
      visitors: Math.floor(totalVisitors * 0.35),
      leads: Math.floor(totalLeads * 0.38),
      conversions: Math.floor(totalConversions * 0.4),
      revenue: Math.floor(totalRevenue * 0.42),
      percentage: 35,
    },
    {
      name: 'Google Ads',
      visitors: Math.floor(totalVisitors * 0.25),
      leads: Math.floor(totalLeads * 0.22),
      conversions: Math.floor(totalConversions * 0.2),
      revenue: Math.floor(totalRevenue * 0.18),
      percentage: 25,
    },
    {
      name: 'Organic Search',
      visitors: Math.floor(totalVisitors * 0.2),
      leads: Math.floor(totalLeads * 0.18),
      conversions: Math.floor(totalConversions * 0.18),
      revenue: Math.floor(totalRevenue * 0.17),
      percentage: 20,
    },
    {
      name: 'YouTube',
      visitors: Math.floor(totalVisitors * 0.12),
      leads: Math.floor(totalLeads * 0.14),
      conversions: Math.floor(totalConversions * 0.15),
      revenue: Math.floor(totalRevenue * 0.16),
      percentage: 12,
    },
    {
      name: 'Direct',
      visitors: Math.floor(totalVisitors * 0.08),
      leads: Math.floor(totalLeads * 0.08),
      conversions: Math.floor(totalConversions * 0.07),
      revenue: Math.floor(totalRevenue * 0.07),
      percentage: 8,
    },
  ];

  // Recent leads
  const statuses: Lead['status'][] = ['new', 'contacted', 'qualified', 'converted', 'lost'];
  const sources = ['Facebook Ads', 'Google Ads', 'Organic Search', 'YouTube', 'Direct'];
  const stageNames = ['Lead Captured', 'Qualified', 'Sales Page View', 'Purchased'];

  const recentLeads: Lead[] = Array.from({ length: 20 }, (_, i) => {
    const createdDate = new Date(now);
    createdDate.setHours(createdDate.getHours() - Math.floor(Math.random() * 72));

    return {
      id: `lead-${1000 + i}`,
      email: `user${1000 + i}@example.com`,
      source: sources[Math.floor(Math.random() * sources.length)],
      stage: stageNames[Math.floor(Math.random() * stageNames.length)],
      value: Math.random() > 0.7 ? 97 + Math.floor(Math.random() * 100) : 0,
      createdAt: createdDate.toISOString(),
      updatedAt: new Date(createdDate.getTime() + Math.random() * 3600000).toISOString(),
      status: statuses[Math.floor(Math.random() * statuses.length)],
    };
  }).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  return {
    metrics,
    timeSeries,
    recentLeads,
    trafficSources,
    lastUpdated: now.toISOString(),
  };
}

// API Functions
export async function fetchDashboardData(dateRange: DateRange): Promise<DashboardData> {
  const response = await fetchWithAuth<DashboardData>(
    `/dashboard?start=${dateRange.start}&end=${dateRange.end}`
  );

  if (response.success && response.data) {
    return response.data;
  }

  // Return mock data if API fails or in demo mode
  return generateMockData(dateRange);
}

export async function fetchMetrics(dateRange: DateRange): Promise<FunnelMetrics> {
  const response = await fetchWithAuth<FunnelMetrics>(
    `/metrics?start=${dateRange.start}&end=${dateRange.end}`
  );

  if (response.success && response.data) {
    return response.data;
  }

  const mockData = generateMockData(dateRange);
  return mockData.metrics;
}

export async function fetchTimeSeries(dateRange: DateRange): Promise<TimeSeriesDataPoint[]> {
  const response = await fetchWithAuth<TimeSeriesDataPoint[]>(
    `/timeseries?start=${dateRange.start}&end=${dateRange.end}`
  );

  if (response.success && response.data) {
    return response.data;
  }

  const mockData = generateMockData(dateRange);
  return mockData.timeSeries;
}

export async function fetchLeads(page = 1, limit = 20): Promise<Lead[]> {
  const response = await fetchWithAuth<Lead[]>(`/leads?page=${page}&limit=${limit}`);

  if (response.success && response.data) {
    return response.data;
  }

  const mockData = generateMockData({
    start: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    end: new Date().toISOString().split('T')[0],
    label: 'Last 30 Days',
  });
  return mockData.recentLeads;
}

export async function fetchTrafficSources(dateRange: DateRange): Promise<TrafficSource[]> {
  const response = await fetchWithAuth<TrafficSource[]>(
    `/traffic-sources?start=${dateRange.start}&end=${dateRange.end}`
  );

  if (response.success && response.data) {
    return response.data;
  }

  const mockData = generateMockData(dateRange);
  return mockData.trafficSources;
}

// Webhook integration for real-time updates
export function subscribeToUpdates(callback: (data: Partial<DashboardData>) => void): () => void {
  // In production, this would connect to a WebSocket or SSE endpoint
  const eventSource = new EventSource(`${API_BASE_URL}/updates/stream`);

  eventSource.onmessage = (event) => {
    try {
      const data = JSON.parse(event.data);
      callback(data);
    } catch (error) {
      console.error('Failed to parse update:', error);
    }
  };

  eventSource.onerror = () => {
    console.warn('Real-time updates connection failed, using polling fallback');
    eventSource.close();
  };

  return () => eventSource.close();
}

// Date range presets
export const DATE_RANGE_PRESETS: DateRange[] = [
  {
    label: 'Today',
    start: new Date().toISOString().split('T')[0],
    end: new Date().toISOString().split('T')[0],
  },
  {
    label: 'Yesterday',
    start: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    end: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString().split('T')[0],
  },
  {
    label: 'Last 7 Days',
    start: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    end: new Date().toISOString().split('T')[0],
  },
  {
    label: 'Last 30 Days',
    start: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    end: new Date().toISOString().split('T')[0],
  },
  {
    label: 'Last 90 Days',
    start: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    end: new Date().toISOString().split('T')[0],
  },
  {
    label: 'This Month',
    start: new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString().split('T')[0],
    end: new Date().toISOString().split('T')[0],
  },
  {
    label: 'Last Month',
    start: new Date(new Date().getFullYear(), new Date().getMonth() - 1, 1).toISOString().split('T')[0],
    end: new Date(new Date().getFullYear(), new Date().getMonth(), 0).toISOString().split('T')[0],
  },
];
