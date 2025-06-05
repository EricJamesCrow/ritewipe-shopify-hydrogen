import {Script} from '@shopify/hydrogen';

export function GoogleGTM({id, metricsDomain}: {id: string; metricsDomain?: string}) {
  return (
    <>
      {/* Initialize GTM container */}
      <Script
        dangerouslySetInnerHTML={{
          __html: `
              dataLayer = window.dataLayer || [];

              function gtag(){
                dataLayer.push(arguments)
              };

              gtag('js', new Date());
              gtag({'gtm.start': new Date().getTime(),event:'gtm.js'})
              gtag('config', "${id}");
          `,
        }}
      />

      {/* Load GTM script */}
      <Script
        async
        src={`https://${metricsDomain || 'metrics.ritewipe.com'}/gtm.js?id=${id}`}
      />
    </>
  );
}
