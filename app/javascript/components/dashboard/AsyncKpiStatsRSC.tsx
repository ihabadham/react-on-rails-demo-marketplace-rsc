// Server-only async component — streams KPI stat cards
import React from 'react';
import StatCards from './StatCards';
import { AsyncSectionError } from '../shared/AsyncSectionError';

interface Props {
  getReactOnRailsAsyncProp: (propName: string) => Promise<any>;
}

export default async function AsyncKpiStatsRSC({ getReactOnRailsAsyncProp }: Props) {
  try {
    const stats = await getReactOnRailsAsyncProp('kpi_stats');
    return <StatCards stats={stats} />;
  } catch (error) {
    console.error('Failed to load KPI stats', error);
    return <AsyncSectionError title="Could not load KPI stats" />;
  }
}
