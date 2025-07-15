import {useAnalytics} from '@shopify/hydrogen';
import {useEffect} from 'react';

export function CustomAnalytics() {
  const {subscribe} = useAnalytics();

  useEffect(() => {
    (window as any).dataLayer = (window as any).dataLayer || [];

    const pushToDataLayer = (eventName: string, data: any) => {
      (window as any).dataLayer.push({
        event: eventName,
        eventModel: data,
      });
      process.env.NODE_ENV === 'development' &&
        console.log(`CustomAnalytics - ${eventName}:`, data);
    };

    // Standard events
    subscribe('page_viewed', (data) => {
      pushToDataLayer('page_viewed', data);
    });
    subscribe('product_viewed', (data) => {
      pushToDataLayer('product_viewed', data);
    });
    subscribe('collection_viewed', (data) => {
      pushToDataLayer('collection_viewed', data);
    });
    subscribe('cart_viewed', (data) => {
      pushToDataLayer('cart_viewed', data);
    });
    subscribe('cart_updated', (data) => {
      pushToDataLayer('cart_updated', data);
    });
    subscribe('product_added_to_cart', (data) => {
      pushToDataLayer('product_added_to_cart', data);
    });
    subscribe('product_removed_from_cart', (data) => {
      pushToDataLayer('product_removed_from_cart', data);
    });
    subscribe('search_viewed', (data) => {
      pushToDataLayer('search_viewed', data);
    });
    subscribe('checkout_initiated' as any, (data) => {
      pushToDataLayer('checkout_initiated', data);
    });
    subscribe('checkout_completed' as any, (data) => {
      pushToDataLayer('checkout_completed', data);
    });
    subscribe('roi_calculator_shared' as any, (data) => {
      pushToDataLayer('roi_calculator_shared', data);
    });
  }, [subscribe]);

  return null;
}
