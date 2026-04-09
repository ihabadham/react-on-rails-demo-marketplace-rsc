// No 'use client' — server component that awaits streamed popular tags and brand highlights.
// These are additional sidebar sections that stream after the main facets.

import React from 'react';
import { SearchShellTags, SearchShellBrandHighlights } from './SearchShellForServer';
import { AsyncSectionError } from '../shared/AsyncSectionError';

interface Props {
  getReactOnRailsAsyncProp: (propName: string) => Promise<any>;
}

export default async function AsyncSidebarExtrasRSC({ getReactOnRailsAsyncProp }: Props) {
  try {
    const [popularTags, brandHighlights] = await Promise.all([
      getReactOnRailsAsyncProp('popular_tags'),
      getReactOnRailsAsyncProp('brand_highlights'),
    ]);

    return (
      <>
        <SearchShellTags tags={popularTags} />
        <SearchShellBrandHighlights brands={brandHighlights} />
      </>
    );
  } catch (error) {
    console.error('Failed to load product search sidebar extras', error);
    return <AsyncSectionError title="Could not load sidebar extras" />;
  }
}
