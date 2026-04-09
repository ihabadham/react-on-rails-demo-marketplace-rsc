// No 'use client' — this is a server component (RSC bundle).
//
// V3: RSC Streaming — Shell streams immediately, each data section streams independently.
//
// Chart libraries stay SERVER-SIDE (zero shipped to browser):
//   - d3-scale, d3-shape, d3-array, d3-time-format (~80KB) — chart rendering
//   - d3-format (~5KB) — number formatting
//   - date-fns (~30KB) — date formatting
//   - RevenueChart, OrderStatusChart, HourlyChart, StatCards — server components
//
// Interactive 'use client' islands (small, fast to hydrate):
//   - DashboardFilters (~3KB) — time range + status filter buttons
//   - SortableOrdersTable (~4KB) — click-to-sort columns
//   - InteractiveTopItems (~3KB) — category filter buttons
//   - INPOverlay (~2KB) — interaction monitoring
//
// Total client JS: ~12KB interactive components vs ~120KB+ for SSR/Client (d3+date-fns+components)
// Plus: streaming means shell appears in <50ms instead of waiting for ALL queries.

import React, { Suspense } from 'react';
import type { DashboardRestaurant } from '../../types/dashboard';
import DashboardHeader from './DashboardHeader';
import AsyncKpiStatsRSC from './AsyncKpiStatsRSC';
import AsyncRevenueChartRSC from './AsyncRevenueChartRSC';
import AsyncOrderStatusRSC from './AsyncOrderStatusRSC';
import AsyncHourlyChartRSC from './AsyncHourlyChartRSC';
import AsyncRecentOrdersRSC from './AsyncRecentOrdersRSC';
import AsyncTopItemsRSC from './AsyncTopItemsRSC';
import { StatCardsSkeleton, ChartSkeleton, TableSkeleton, TopItemsSkeleton } from './DashboardSkeletons';
import ErrorBoundary from '../shared/ErrorBoundary';
// INPOverlay removed from RSC page — its chunk group pulls in charting-libs
// import { INPOverlay } from '../blog/INPOverlay';

interface Props {
  restaurant: DashboardRestaurant;
  getReactOnRailsAsyncProp: (propName: string) => Promise<any>;
}

export default function DashboardPageRSC({ restaurant, getReactOnRailsAsyncProp }: Props) {
  return (
    <div className="min-h-screen bg-gray-50/50">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 py-6">
        {/* Version indicator */}
        <p className="text-sm text-green-700 bg-green-50 border border-green-200 rounded-lg px-4 py-2 mb-6">
          V3: RSC Streaming — d3 charting + date-fns stay server-side. Only ~12KB of interactive components (sort, filter) shipped to client.
        </p>

        {/* Header — renders IMMEDIATELY (no data dependencies) */}
        <DashboardHeader restaurant={restaurant} />

        <div className="mb-6 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          Filters are interactive in the Client version. This RSC page focuses on streamed server-rendered analytics instead of client-side filtering.
        </div>

        {/* KPI Stats — streams first (simple aggregation queries) */}
        <div className="mb-6">
          <ErrorBoundary sectionName="KPI stats">
            <Suspense fallback={<StatCardsSkeleton />}>
              <AsyncKpiStatsRSC getReactOnRailsAsyncProp={getReactOnRailsAsyncProp} />
            </Suspense>
          </ErrorBoundary>
        </div>

        {/* Revenue Chart — streams as time-series aggregation completes */}
        <div className="mb-6">
          <ErrorBoundary sectionName="revenue chart">
            <Suspense fallback={<ChartSkeleton title="Loading revenue chart..." />}>
              <AsyncRevenueChartRSC getReactOnRailsAsyncProp={getReactOnRailsAsyncProp} />
            </Suspense>
          </ErrorBoundary>
        </div>

        {/* Two-column: Order Status + Hourly Distribution */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <ErrorBoundary sectionName="order status chart">
            <Suspense fallback={<ChartSkeleton title="Loading status chart..." height="h-60" />}>
              <AsyncOrderStatusRSC getReactOnRailsAsyncProp={getReactOnRailsAsyncProp} />
            </Suspense>
          </ErrorBoundary>
          <ErrorBoundary sectionName="hourly chart">
            <Suspense fallback={<ChartSkeleton title="Loading hourly chart..." height="h-60" />}>
              <AsyncHourlyChartRSC getReactOnRailsAsyncProp={getReactOnRailsAsyncProp} />
            </Suspense>
          </ErrorBoundary>
        </div>

        {/* Recent Orders — interactive sortable table ('use client' island) */}
        <div className="mb-6">
          <ErrorBoundary sectionName="recent orders">
            <Suspense fallback={<TableSkeleton />}>
              <AsyncRecentOrdersRSC getReactOnRailsAsyncProp={getReactOnRailsAsyncProp} />
            </Suspense>
          </ErrorBoundary>
        </div>

        {/* Top Menu Items — interactive category filter ('use client' island) */}
        <div className="mb-6">
          <ErrorBoundary sectionName="top menu items">
            <Suspense fallback={<TopItemsSkeleton />}>
              <AsyncTopItemsRSC getReactOnRailsAsyncProp={getReactOnRailsAsyncProp} />
            </Suspense>
          </ErrorBoundary>
        </div>

      </div>
    </div>
  );
}
