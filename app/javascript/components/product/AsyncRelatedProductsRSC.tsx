// No 'use client' — this is a server component (RSC bundle).

import React from 'react';
import { RelatedProducts } from './RelatedProducts';
import { AsyncSectionError } from '../shared/AsyncSectionError';

interface Props {
  getReactOnRailsAsyncProp: (propName: string) => Promise<any>;
}

export default async function AsyncRelatedProductsRSC({ getReactOnRailsAsyncProp }: Props) {
  try {
    const data = await getReactOnRailsAsyncProp('related_products');

    return <RelatedProducts products={data.products} />;
  } catch (error) {
    console.error('Failed to load related products', error);
    return <AsyncSectionError title="Could not load related products" className="mt-8" />;
  }
}
