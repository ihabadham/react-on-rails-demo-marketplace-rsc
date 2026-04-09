// No "use client" — this is a server component (RSC bundle)

import React from 'react';
import { RelatedPosts } from './RelatedPosts';
import { AsyncSectionError } from '../shared/AsyncSectionError';

interface Props {
  getReactOnRailsAsyncProp: (propName: string) => Promise<any>;
}

export default async function AsyncRelatedPostsRSC({ getReactOnRailsAsyncProp }: Props) {
  try {
    const { posts } = await getReactOnRailsAsyncProp('related_posts');

    return <RelatedPosts posts={posts} />;
  } catch (error) {
    console.error('Failed to load related blog posts', error);
    return <AsyncSectionError title="Could not load related posts" />;
  }
}
