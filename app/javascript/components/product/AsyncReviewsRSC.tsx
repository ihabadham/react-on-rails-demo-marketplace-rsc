// No 'use client' — this is a server component (RSC bundle).
// date-fns (~30KB) used in ReviewCard stays server-side.

import React from 'react';
import { ReviewsList } from './ReviewsList';
import { AsyncSectionError } from '../shared/AsyncSectionError';

interface Props {
  getReactOnRailsAsyncProp: (propName: string) => Promise<any>;
}

export default async function AsyncReviewsRSC({ getReactOnRailsAsyncProp }: Props) {
  try {
    const data = await getReactOnRailsAsyncProp('reviews');

    return <ReviewsList reviews={data.reviews} />;
  } catch (error) {
    console.error('Failed to load product reviews', error);
    return <AsyncSectionError title="Could not load customer reviews" />;
  }
}
