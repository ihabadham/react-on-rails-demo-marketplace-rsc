// Server-only async component — streams order status donut chart
import React from 'react';
import OrderStatusChart from './OrderStatusChart';
import { AsyncSectionError } from '../shared/AsyncSectionError';

interface Props {
  getReactOnRailsAsyncProp: (propName: string) => Promise<any>;
}

export default async function AsyncOrderStatusRSC({ getReactOnRailsAsyncProp }: Props) {
  try {
    const data = await getReactOnRailsAsyncProp('order_status');
    return <OrderStatusChart data={data} />;
  } catch (error) {
    console.error('Failed to load order status chart', error);
    return <AsyncSectionError title="Could not load order status chart" />;
  }
}
