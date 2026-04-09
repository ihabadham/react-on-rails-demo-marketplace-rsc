// Server async component — streams recent orders data, renders interactive client table
// date-fns stays server-side → 30KB savings
// SortableOrdersTable is 'use client' — only the tiny sort/filter logic ships to browser
import React from 'react';
import SortableOrdersTable from './SortableOrdersTableForServer';
import { AsyncSectionError } from '../shared/AsyncSectionError';

interface Props {
  getReactOnRailsAsyncProp: (propName: string) => Promise<any>;
}

export default async function AsyncRecentOrdersRSC({ getReactOnRailsAsyncProp }: Props) {
  try {
    const orders = await getReactOnRailsAsyncProp('recent_orders');
    return <SortableOrdersTable orders={orders} statusFilter={null} />;
  } catch (error) {
    console.error('Failed to load recent orders', error);
    return <AsyncSectionError title="Could not load recent orders" />;
  }
}
