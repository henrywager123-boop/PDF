import React, { useState } from 'react';
import type { Lead } from '../../types/dashboard';

interface LeadsTableProps {
  leads: Lead[];
}

const statusColors: Record<Lead['status'], { bg: string; text: string }> = {
  new: { bg: 'bg-blue-500/20', text: 'text-blue-400' },
  contacted: { bg: 'bg-amber-500/20', text: 'text-amber-400' },
  qualified: { bg: 'bg-purple-500/20', text: 'text-purple-400' },
  converted: { bg: 'bg-emerald-500/20', text: 'text-emerald-400' },
  lost: { bg: 'bg-gray-500/20', text: 'text-gray-400' },
};

export default function LeadsTable({ leads }: LeadsTableProps) {
  const [filter, setFilter] = useState<Lead['status'] | 'all'>('all');
  const [sortBy, setSortBy] = useState<'createdAt' | 'value'>('createdAt');

  const filteredLeads = leads
    .filter((lead) => filter === 'all' || lead.status === filter)
    .sort((a, b) => {
      if (sortBy === 'value') {
        return b.value - a.value;
      }
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffHours / 24);

    if (diffHours < 1) return 'Just now';
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className="bg-gray-900 rounded-xl p-6 border border-gray-800">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <h3 className="text-lg font-semibold text-white">Recent Leads</h3>

        <div className="flex items-center gap-3">
          {/* Status Filter */}
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value as Lead['status'] | 'all')}
            className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            <option value="all">All Status</option>
            <option value="new">New</option>
            <option value="contacted">Contacted</option>
            <option value="qualified">Qualified</option>
            <option value="converted">Converted</option>
            <option value="lost">Lost</option>
          </select>

          {/* Sort */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'createdAt' | 'value')}
            className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            <option value="createdAt">Most Recent</option>
            <option value="value">Highest Value</option>
          </select>
        </div>
      </div>

      {/* Lead count summary */}
      <div className="flex flex-wrap gap-2 mb-4">
        {(['new', 'contacted', 'qualified', 'converted', 'lost'] as const).map((status) => {
          const count = leads.filter((l) => l.status === status).length;
          const colors = statusColors[status];
          return (
            <button
              key={status}
              onClick={() => setFilter(filter === status ? 'all' : status)}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                filter === status
                  ? `${colors.bg} ${colors.text} ring-2 ring-offset-1 ring-offset-gray-900 ring-current`
                  : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
              }`}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}: {count}
            </button>
          );
        })}
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="text-left text-xs text-gray-500 uppercase tracking-wider">
              <th className="pb-3 font-medium">Lead</th>
              <th className="pb-3 font-medium">Source</th>
              <th className="pb-3 font-medium">Stage</th>
              <th className="pb-3 font-medium">Status</th>
              <th className="pb-3 font-medium text-right">Value</th>
              <th className="pb-3 font-medium text-right">Created</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-800">
            {filteredLeads.slice(0, 10).map((lead) => {
              const colors = statusColors[lead.status];
              return (
                <tr key={lead.id} className="hover:bg-gray-800/50 transition-colors">
                  <td className="py-4">
                    <div>
                      <p className="font-medium text-gray-200">{lead.email}</p>
                      <p className="text-xs text-gray-500">{lead.id}</p>
                    </div>
                  </td>
                  <td className="py-4">
                    <span className="text-sm text-gray-300">{lead.source}</span>
                  </td>
                  <td className="py-4">
                    <span className="text-sm text-gray-300">{lead.stage}</span>
                  </td>
                  <td className="py-4">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${colors.bg} ${colors.text}`}>
                      {lead.status}
                    </span>
                  </td>
                  <td className="py-4 text-right">
                    {lead.value > 0 ? (
                      <span className="text-emerald-400 font-medium">
                        ${lead.value.toLocaleString()}
                      </span>
                    ) : (
                      <span className="text-gray-600">-</span>
                    )}
                  </td>
                  <td className="py-4 text-right text-sm text-gray-400">
                    {formatDate(lead.createdAt)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {filteredLeads.length > 10 && (
        <div className="mt-4 text-center">
          <button className="text-purple-400 hover:text-purple-300 text-sm font-medium transition-colors">
            View all {filteredLeads.length} leads
          </button>
        </div>
      )}

      {filteredLeads.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          No leads found matching the selected filter.
        </div>
      )}
    </div>
  );
}
