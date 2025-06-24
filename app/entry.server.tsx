import type {EntryContext, AppLoadContext} from '@shopify/remix-oxygen';
import {RemixServer} from '@remix-run/react';
import isbot from 'isbot';
import {renderToReadableStream} from 'react-dom/server';
import {createContentSecurityPolicy} from '@shopify/hydrogen';

export default async function handleRequest(
  request: Request,
  responseStatusCode: number,
  responseHeaders: Headers,
  remixContext: EntryContext,
  context: AppLoadContext,
) {
  const brandDomain = context.env.PUBLIC_BRAND_DOMAIN || 'ritewipe.com';
  const {nonce, header, NonceProvider} = createContentSecurityPolicy({
    defaultSrc: [
      "'self'",
      'localhost:*',
      `https://${brandDomain}`,
      `https://*.${brandDomain}`,
      `https://www.${brandDomain}`,
      `https://ritewipe.com`,
      `https://*.ritewipe.com`,
      `https://www.ritewipe.com`,
      'https://ritewipe.myshopify.com',
      'https://cdn.shopify.com',
      'https://*.hcaptcha.com',
      'https://d3hw6dc1ow8pp2.cloudfront.net',
      'https://d3g5hqndtiniji.cloudfront.net',
      'data:',
      'http://www.w3.org/2000/svg',
      'https://www.google.com/',
      'https://*.gorgias.chat',
      'https://fonts.gstatic.com',
      'https://config.gorgias.io',
      'https://www.gstatic.com',
      'https://config.gorgias.chat/gorgias-chat-bundle.js',
      'https://polyfill.io',
      'https://*.cdninstagram.com',
      'https://www.googletagmanager.com',
      'https://td.doubleclick.net/',
      'https://www.facebook.com/tr/',
      'https://www.facebook.com/privacy_sandbox/pixel/register/trigger/',
      'https://www.google-analytics.com/',
      'https://lh3.googleusercontent.com',
      'https://googleads.g.doubleclick.net',
      'https://avatars.githubusercontent.com',
      'https://*.pinterest.com',
      'https://www.googleadservices.com',
      `https://${context.env.PUBLIC_STORE_DOMAIN}/`,
      'https://calendly.com/',
      'https://player.vimeo.com',
      'https://*.hubspot.com',
      'https://js.hscollectedforms.net',
      'https://js.hs-scripts.com',
      'https://js.hs-analytics.net',
      'https://js.hubspot.com',
      'https://js.hs-banner.com',
      'https://*.hsforms.com',
      'https://api.hubapi.com',
      'https://api.hubspot.com',
      'https://forms.hsforms.com',
      'https://forms.hscollectedforms.net',
      'https://static.hsappstatic.net',
      'https://cdn2.hubspot.net',
      'https://www.hubspot.com',
      'https://*.hs-sites.com',
      'https://*.hs-analytics.net',
    ],
    scriptSrc: [
      "'self'",
      'nonce-dd636d03079049423f768216739ad562', // Add this temporarily for GTM
      'localhost:*',
      'https://cdn.shopify.com',
      'https://js.hcaptcha.com',
      'https://config.gorgias.chat/gorgias-chat-bundle.js',
      'https://*.gorgias.chat',
      'https://polyfill.io',
      'https://www.google.com/',
      'https://cdn.amplitude.com/',
      'https://*.amplitude.com/',
      'https://www.gstatic.com',
      'https://config.gorgias.io',
      'https://www.googletagmanager.com',
      'https://www.google-analytics.com',
      'https://googleads.g.doubleclick.net',
      'https://connect.facebook.net',
      'https://*.ritewipe.com',
      'https://*.adsmurai.com',
      'https://*.pinimg.com',
      'https://www.googleadservices.com',
      'https://*.pinterest.com',
      'https://cdn.hextom.com/*',
      'https://*.hubspot.com',
      'http://*.hsforms.com',
      'http://*.hsforms.net',
      'https://js.hscollectedforms.net',
      'https://js.hs-scripts.com',
      'https://js.hs-analytics.net',
      'https://js.hubspot.com',
      'https://js.hs-banner.com',
      'https://js.hsforms.com',
      'https://js.hs-forms.com',
      'https://js.usemessages.com',
      'https://static.hsappstatic.net',
      'https://script.crazyegg.com',
    ],
    styleSrc: [
      "'self'",
      "'unsafe-inline'",
      'https://cdn.shopify.com',
      'localhost:*',
      'https://d3hw6dc1ow8pp2.cloudfront.net',
      'https://fonts.googleapis.com',
      'https://www.googletagmanager.com/debug/badge.css',
      'https://static.hsappstatic.net',
      'https://*.hubspot.com',
    ],
    connectSrc: [
      "'self'",
      `https://${context.env.PUBLIC_STORE_DOMAIN}/`,
      `https://${brandDomain}`,
      `https://*.${brandDomain}`,
      `https://ritewipe.com`,
      `https://*.ritewipe.com`,
      `https://www.ritewipe.com`,
      'cdn.shopify.com',
      'https://monorail-edge.shopifysvc.com',
      'wss://*.pusher.com',
      'shopify-chat.shopifyapps.com',
      'localhost:*',
      'ws://localhost:*',
      'ws://127.0.0.1:*',
      'https://api.okendo.io',
      'https://*.gorgias.chat',
      'ws://*.gorgias.chat',
      'https://*.amplitude.com/',
      'https://ritewipe.com/api/unstable/graphql.json',
      'https://privacy-banner.shopifyapps.com/customization',
      'https://google.com',
      'https://www.google.com',
      'https://www.google-analytics.com',
      'https://analytics.google.com',
      'https://stats.g.doubleclick.net/',
      'https://www.facebook.com/tr/',
      'https://messaging-api.shopifyapps.com',
      'https://notify.bugsnag.com/',
      'https://*.pinterest.com',
      'http://*.hextom.com',
      'https://api.hubapi.com',
      'https://api.hubspot.com',
      'https://forms.hsforms.com',
      'https://forms.hscollectedforms.net',
      'https://*.hubspot.com',
      'https://*.hs-analytics.net',
      'https://script.crazyegg.com',
    ],
    frameAncestors: [`'self'`],
    shop: {
      checkoutDomain: context.env.PUBLIC_STORE_DOMAIN,
      storeDomain: context.env.PUBLIC_STORE_DOMAIN,
    },
  });

  const body = await renderToReadableStream(
    <NonceProvider>
      <RemixServer context={remixContext} url={request.url} />
    </NonceProvider>,
    {
      nonce,
      signal: request.signal,
      onError(error) {
        // eslint-disable-next-line no-console
        console.error(error);
        responseStatusCode = 500;
      },
    },
  );

  if (isbot(request.headers.get('user-agent'))) {
    await body.allReady;
  }

  responseHeaders.set('Content-Type', 'text/html');
  responseHeaders.set('Content-Security-Policy', header);

  return new Response(body, {
    headers: responseHeaders,
    status: responseStatusCode,
  });
}
