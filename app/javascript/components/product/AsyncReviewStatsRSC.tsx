// No 'use client' — this is a server component (RSC bundle).
// ReviewDistributionChart rendering stays server-side.

import React from 'react';
import { ReviewDistributionChart } from './ReviewDistributionChart';
import { AsyncSectionError } from '../shared/AsyncSectionError';

interface Props {
  getReactOnRailsAsyncProp: (propName: string) => Promise<any>;
}

export default async function AsyncReviewStatsRSC({ getReactOnRailsAsyncProp }: Props) {
  try {
    const data = await getReactOnRailsAsyncProp('review_stats');

    return (
      <ReviewDistributionChart
        distribution={data.distribution}
        averageRating={data.average_rating}
        totalReviews={data.total_reviews}
      />
    );
  } catch (error) {
    console.error('Failed to load review summary', error);
    return <AsyncSectionError title="Could not load review summary" />;
  }
}
