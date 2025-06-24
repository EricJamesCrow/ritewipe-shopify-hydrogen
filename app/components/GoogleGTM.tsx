import {Script} from '@shopify/hydrogen';
import {useNonce} from '@shopify/hydrogen';

export function GoogleGTM({id}: {id: string}) {
  if (!id) return null;

  const nonce = useNonce();

  return (
    <>
      {/* Initialize dataLayer first */}
      <Script
        id="gtm-datalayer"
        nonce={nonce}
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            window.dataLayer.push({'gtm.start': new Date().getTime(), event: 'gtm.js'});
          `,
        }}
      />

      {/* Load GTM script */}
      <Script
        id="gtm-script"
        src={`https://www.googletagmanager.com/gtm.js?id=${id}`}
        async
        nonce={nonce}
      />
    </>
  );
}
