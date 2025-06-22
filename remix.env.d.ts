/// <reference types="@remix-run/dev" />
/// <reference types="@shopify/remix-oxygen" />
/// <reference types="@shopify/oxygen-workers-types" />

// Enhance TypeScript's built-in typings.
import '@total-typescript/ts-reset';

import type {Storefront, CustomerClient, HydrogenCart} from '@shopify/hydrogen';
import type {
  LanguageCode,
  CountryCode,
} from '@shopify/hydrogen/storefront-api-types';
import type {AppSession} from '~/lib/session';
import type {AdminClient} from '~/utils/createAdminClient';

declare global {
  /**
   * A global `process` object is only available during build to access NODE_ENV.
   */
  const process: {env: {NODE_ENV: 'production' | 'development'}};

  /**
   * Google Tag Manager dataLayer
   */
  interface Window {
    dataLayer?: Record<string, any>[];
  }

  /**
   * Declare expected Env parameter in fetch handler.
   */
  interface Env {
    SESSION_SECRET: string;
    PUBLIC_STOREFRONT_API_TOKEN: string;
    PRIVATE_STOREFRONT_API_TOKEN: string;
    PUBLIC_STORE_DOMAIN: string;
    PUBLIC_STOREFRONT_ID: string;
    PUBLIC_CUSTOMER_ACCOUNT_API_CLIENT_ID: string;
    PUBLIC_CUSTOMER_ACCOUNT_API_URL: string;
    PRIVATE_ADMIN_API_TOKEN: string;
    PRIVATE_ADMIN_API_VERSION: string;
    PUBLIC_SHOPIFY_INBOX_SHOP_ID: string;
    RESEND_API_KEY: string;
    PUBLIC_CHECKOUT_DOMAIN: string;
    INSTAGRAM_ACCESS_TOKEN: string;
    INSTAGRAM_USER_ID: string;
    PUBLIC_GOOGLE_GTM_ID: string;
    PUBLIC_SHOP_ID: string;
    IP_GEOLOCATION_KEY: string;
    SANITY_PROJECT_ID: string;
    SANITY_DATASET: string;
    SANITY_API_VERSION: string;
    SANITY_API_TOKEN: string;
    SANITY_DEVELOPER_TOKEN: string;
    SHOP_ID: string;
    OKENDO_SUBSCRIBER_ID: string;
    PUBLIC_BRAND_NAME: string;
    PUBLIC_BRAND_DOMAIN: string;
    PUBLIC_METRICS_DOMAIN: string;
    PUBLIC_MOBILE_LOGO_URL: string;
    PUBLIC_DESKTOP_LOGO_URL: string;
  }

  /**
   * The I18nLocale used for Storefront API query context.
   */
  type I18nLocale = {
    language: LanguageCode;
    country: CountryCode;
    pathPrefix: string;
  };
}

declare module '@shopify/remix-oxygen' {
  /**
   * Declare local additions to the Remix loader context.
   */
  export interface AppLoadContext {
    env: Env;
    cart: HydrogenCart;
    storefront: Storefront<I18nLocale>;
    customerAccount: CustomerClient;
    admin: AdminClient;
    session: AppSession;
    waitUntil: ExecutionContext['waitUntil'];
    withCache: WithCache;
  }
}
