// Dashboard Types for Funnel Tracking

export interface FunnelStage {
  id: string;
  name: string;
  count: number;
  value: number;
  conversionRate: number;
  color: string;
}

export interface FunnelMetrics {
  totalVisitors: number;
  totalLeads: number;
  totalConversions: number;
  totalRevenue: number;
  averageOrderValue: number;
  overallConversionRate: number;
  stages: FunnelStage[];
}

export interface TimeSeriesDataPoint {
  date: string;
  visitors: number;
  leads: number;
  conversions: number;
  revenue: number;
}

export interface Lead {
  id: string;
  email: string;
  source: string;
  stage: string;
  value: number;
  createdAt: string;
  updatedAt: string;
  status: 'new' | 'contacted' | 'qualified' | 'converted' | 'lost';
}

export interface TrafficSource {
  name: string;
  visitors: number;
  leads: number;
  conversions: number;
  revenue: number;
  percentage: number;
}

export interface DashboardData {
  metrics: FunnelMetrics;
  timeSeries: TimeSeriesDataPoint[];
  recentLeads: Lead[];
  trafficSources: TrafficSource[];
  lastUpdated: string;
}

export interface DateRange {
  start: string;
  end: string;
  label: string;
}

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  error?: string;
}
