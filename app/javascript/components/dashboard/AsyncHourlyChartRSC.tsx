// Server-only async component — streams hourly distribution chart
import React from 'react';
import HourlyChart from './HourlyChart';
import { AsyncSectionError } from '../shared/AsyncSectionError';

interface Props {
  getReactOnRailsAsyncProp: (propName: string) => Promise<any>;
}

export default async function AsyncHourlyChartRSC({ getReactOnRailsAsyncProp }: Props) {
  try {
    const data = await getReactOnRailsAsyncProp('hourly_data');
    return <HourlyChart data={data} />;
  } catch (error) {
    console.error('Failed to load hourly chart', error);
    return <AsyncSectionError title="Could not load hourly chart" />;
  }
}
