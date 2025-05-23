import {Script} from '@shopify/hydrogen';

export function HextomQAB() {
    return (
        <Script
        id="hextom-qab"
        suppressHydrationWarning
        async={true}
        src='https://cdn.hextom.com/js/quickannouncementbar.js?shop=xandra-swimwear.myshopify.com'
      />
    )
}