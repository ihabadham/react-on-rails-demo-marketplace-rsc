// No 'use client' — server component that awaits streamed facet data.
// Only the SearchShellFilters interactive wrapper is a client component.

import React from 'react';
import type { Facets } from './types';
import { SearchShellFilters } from './SearchShellForServer';
import { AsyncSectionError } from '../shared/AsyncSectionError';

interface Props {
  getReactOnRailsAsyncProp: (propName: string) => Promise<any>;
}

export default async function AsyncFacetsRSC({ getReactOnRailsAsyncProp }: Props) {
  try {
    const facets: Facets = await getReactOnRailsAsyncProp('facets');

    return <SearchShellFilters facets={facets} />;
  } catch (error) {
    console.error('Failed to load product search facets', error);
    return <AsyncSectionError title="Could not load filters" />;
  }
}
