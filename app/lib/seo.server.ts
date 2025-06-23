import {type SeoConfig} from '@shopify/hydrogen';
import type {
  Article,
  Blog,
  Collection,
  Page,
  Product,
  ProductVariant,
  ShopPolicy,
  Image,
} from '@shopify/hydrogen/storefront-api-types';
import type {
  Article as SeoArticle,
  BreadcrumbList,
  Blog as SeoBlog,
  CollectionPage,
  Offer,
  Organization,
  Product as SeoProduct,
  WebPage,
} from 'schema-dts';

import type {ShopFragment} from 'storefrontapi.generated';

function root({
  shop,
  url,
}: {
  shop: ShopFragment;
  url: Request['url'];
}): SeoConfig {
  return {
    title: shop?.name,
    titleTemplate: '',
    description: truncate(shop?.description ?? ''),
    handle: '@ritewipe',
    url,
    robots: {
      noIndex: false,
      noFollow: false,
    },
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: shop.name,
      logo: shop.brand?.logo?.image?.url,
      sameAs: [
        'https://facebook.com/ritewipe',
        'https://instagram.com/ritewipe',
        'https://tiktok.com/ritewipe',
      ],
      url,
      potentialAction: {
        '@type': 'SearchAction',
        target: `${url}search?q={search_term}`,
        query: "required name='search_term'",
      },
    },
  };
}

function home(): SeoConfig {
  return {
    title: 'Dental Handpiece Cleaning Wipes | RiteWipe™',
    titleTemplate: '',
    description:
      "RiteWipe offers superior dental handpiece cleaning wipes featuring Blue Dot Technology™. Our meticulously crafted wipes will enhance your practice's efficiency and safety.",
    robots: {
      noIndex: false,
      noFollow: false,
    },
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Home page',
    },
  };
}

type SelectedVariantRequiredFields = Pick<ProductVariant, 'sku'> & {
  image?: null | Partial<Image>;
};

type ProductRequiredFields = Pick<
  Product,
  'title' | 'description' | 'vendor' | 'seo'
> & {
  variants: {
    nodes: Array<
      Pick<
        ProductVariant,
        'sku' | 'price' | 'selectedOptions' | 'availableForSale'
      >
    >;
  };
};

function productJsonLd({
  product,
  selectedVariant,
  url,
}: {
  product: ProductRequiredFields;
  selectedVariant: SelectedVariantRequiredFields;
  url: Request['url'];
}): SeoConfig['jsonLd'] {
  const origin = new URL(url).origin;
  const variants = product.variants.nodes;
  const description = truncate(
    product?.seo?.description ?? product?.description,
  );
  const offers: Offer[] = (variants || []).map((variant) => {
    const variantUrl = new URL(url);
    for (const option of variant.selectedOptions) {
      variantUrl.searchParams.set(option.name, option.value);
    }
    const availability = variant.availableForSale
      ? 'https://schema.org/InStock'
      : 'https://schema.org/OutOfStock';

    return {
      '@type': 'Offer',
      availability,
      price: parseFloat(variant.price.amount),
      priceCurrency: variant.price.currencyCode,
      sku: variant?.sku ?? '',
      url: variantUrl.toString(),
    };
  });
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Products',
          item: `${origin}/products`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: product.title,
        },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Product',
      brand: {
        '@type': 'Brand',
        name: product.vendor,
      },
      description,
      image: [selectedVariant?.image?.url ?? ''],
      name: product.title,
      offers,
      sku: selectedVariant?.sku ?? '',
      url,
    },
  ];
}

function product({
  product,
  url,
  selectedVariant,
}: {
  product: ProductRequiredFields;
  selectedVariant: SelectedVariantRequiredFields;
  url: Request['url'];
}): SeoConfig {
  const description = truncate(
    product?.seo?.description ?? product?.description ?? '',
  );
  return {
    title: `${product?.seo?.title ?? product?.title} - RiteWipe `,
    description,
    media: selectedVariant?.image,
    jsonLd: productJsonLd({product, selectedVariant, url}),
  };
}

type CollectionRequiredFields = Omit<
  Collection,
  'products' | 'descriptionHtml' | 'metafields' | 'image' | 'updatedAt'
> & {
  products: {nodes: Pick<Product, 'handle'>[]};
  image?: null | Pick<Image, 'url' | 'height' | 'width' | 'altText'>;
  descriptionHtml?: null | Collection['descriptionHtml'];
  updatedAt?: null | Collection['updatedAt'];
  metafields?: null | Collection['metafields'];
};

function collectionJsonLd({
  url,
  collection,
}: {
  url: Request['url'];
  collection: CollectionRequiredFields;
}): SeoConfig['jsonLd'] {
  const siteUrl = new URL(url);
  const itemListElement: CollectionPage['mainEntity'] =
    collection.products.nodes.map((product, index) => {
      return {
        '@type': 'ListItem',
        position: index + 1,
        url: `/products/${product.handle}`,
      };
    });

  return [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Collections',
          item: `${siteUrl.host}/collections`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: collection.title,
        },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: collection?.seo?.title ?? collection?.title ?? '',
      description: truncate(
        collection?.seo?.description ?? collection?.description ?? '',
      ),
      image: collection?.image?.url,
      url: `/collections/${collection.handle}`,
      mainEntity: {
        '@type': 'ItemList',
        itemListElement,
      },
    },
  ];
}

function collection({
  collection,
  url,
}: {
  collection: CollectionRequiredFields;
  url: Request['url'];
}): SeoConfig {
  return {
    title: collection?.seo?.title,
    description: truncate(
      collection?.seo?.description ?? collection?.description ?? '',
    ),
    titleTemplate: '%s | Collection',
    media: {
      type: 'image',
      url: collection?.image?.url,
      height: collection?.image?.height,
      width: collection?.image?.width,
      altText: collection?.image?.altText,
    },
    jsonLd: collectionJsonLd({collection, url}),
  };
}

type CollectionListRequiredFields = {
  nodes: Omit<CollectionRequiredFields, 'products'>[];
};

function collectionsJsonLd({
  url,
  collections,
}: {
  url: Request['url'];
  collections: CollectionListRequiredFields;
}): SeoConfig['jsonLd'] {
  const itemListElement: CollectionPage['mainEntity'] = collections.nodes.map(
    (collection, index) => {
      return {
        '@type': 'ListItem',
        position: index + 1,
        url: `/collections/${collection.handle}`,
      };
    },
  );

  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Collections',
    description: 'All collections',
    url,
    mainEntity: {
      '@type': 'ItemList',
      itemListElement,
    },
  };
}

function listCollections({
  collections,
  url,
}: {
  collections: CollectionListRequiredFields;
  url: Request['url'];
}): SeoConfig {
  return {
    title: 'Collections',
    titleTemplate: '%s | Collections',
    description: 'All hydrogen collections',
    url,
    jsonLd: collectionsJsonLd({collections, url}),
  };
}

function article({
  article,
  url,
}: {
  article: Pick<
    Article,
    'title' | 'contentHtml' | 'seo' | 'publishedAt' | 'excerpt'
  > & {
    image?: null | Pick<
      NonNullable<Article['image']>,
      'url' | 'height' | 'width' | 'altText'
    >;
  };
  url: Request['url'];
}): SeoConfig {
  return {
    title: article?.seo?.title ?? article?.title,
    description: truncate(article?.seo?.description ?? ''),
    titleTemplate: '%s | Journal',
    url,
    media: {
      type: 'image',
      url: article?.image?.url,
      height: article?.image?.height,
      width: article?.image?.width,
      altText: article?.image?.altText,
    },
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      alternativeHeadline: article.title,
      articleBody: article.contentHtml,
      datePublished: article?.publishedAt,
      description: truncate(
        article?.seo?.description || article?.excerpt || '',
      ),
      headline: article?.seo?.title || '',
      image: article?.image?.url,
      url,
    },
  };
}

function blog({
  blog,
  url,
}: {
  blog: Pick<Blog, 'seo' | 'title'>;
  url: Request['url'];
}): SeoConfig {
  return {
    title: blog?.seo?.title,
    description: truncate(blog?.seo?.description || ''),
    titleTemplate: '%s | Blog',
    url,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Blog',
      name: blog?.seo?.title || blog?.title || '',
      description: blog?.seo?.description || '',
      url,
    },
  };
}

function page({
  page,
  url,
}: {
  page: Pick<Page, 'title' | 'seo'>;
  url: Request['url'];
}): SeoConfig {
  return {
    description: truncate(page?.seo?.description || ''),
    title: page?.seo?.title ?? page?.title,
    titleTemplate: '%s | Page',
    url,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: page.title,
    },
  };
}

function policy({
  policy,
  url,
}: {
  policy: Pick<ShopPolicy, 'title' | 'body'>;
  url: Request['url'];
}): SeoConfig {
  return {
    description: truncate(policy?.body ?? ''),
    title: policy?.title,
    titleTemplate: '%s | Policy',
    url,
  };
}

function policies({
  policies,
  url,
}: {
  policies: Array<Pick<ShopPolicy, 'title' | 'handle'>>;
  url: Request['url'];
}): SeoConfig {
  const origin = new URL(url).origin;
  const itemListElement: BreadcrumbList['itemListElement'] = policies
    .filter(Boolean)
    .map((policy, index) => {
      return {
        '@type': 'ListItem',
        position: index + 1,
        name: policy.title,
        item: `${origin}/policies/${policy.handle}`,
      };
    });
  return {
    title: 'Policies',
    titleTemplate: '%s | Policies',
    description: 'Hydroge store policies',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement,
      },
      {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        description: 'Hydrogen store policies',
        name: 'Policies',
        url,
      },
    ],
  };
}

function about(): SeoConfig {
  return {
    title: 'About RiteWipe - The Handpiece Wipe',
    titleTemplate: '%s | About',
    description:
      'Learn about RiteWipe, the revolutionary handpiece cleaning solution that protects your dental instruments while ensuring CDC compliance.',
    robots: {
      noIndex: false,
      noFollow: false,
    },
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'About page',
    },
  };
}

function contact(): SeoConfig {
  return {
    title: 'Contact RiteWipe - Get In Touch',
    titleTemplate: '%s | Contact',
    description:
      "Contact RiteWipe for questions about handpiece cleaning, order assistance, or to request free samples. We're here to help your dental practice.",
    robots: {
      noIndex: false,
      noFollow: false,
    },
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Contact page',
    },
  };
}

function distributors(): SeoConfig {
  return {
    title: 'Find RiteWipe Distributors - Authorized Dealers',
    titleTemplate: '%s | Distributors',
    description:
      'Find authorized RiteWipe distributors and dealers near you. Connect with trusted partners who can provide RiteWipe handpiece cleaning wipes for your dental practice.',
    robots: {
      noIndex: false,
      noFollow: false,
    },
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Distributors page',
    },
  };
}

function blueDotTechnology(): SeoConfig {
  return {
    title: 'Blue Dot Technology - RiteWipe Innovation',
    titleTemplate: '%s | Blue Dot Technology',
    description:
      "Discover RiteWipe's revolutionary Blue Dot Technology - precision-engineered microscrubbers that deliver safe and effective handpiece cleaning.",
    robots: {
      noIndex: false,
      noFollow: false,
    },
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Blue Dot Technology page',
    },
  };
}

function resources(): SeoConfig {
  return {
    title: 'Resources - RiteWipe Educational Materials',
    titleTemplate: '%s | Resources',
    description:
      'Access educational resources, research studies, and best practices for dental handpiece maintenance and CDC compliance.',
    robots: {
      noIndex: false,
      noFollow: false,
    },
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Resources page',
    },
  };
}

function whyRitewipe(): SeoConfig {
  return {
    title: 'Why RiteWipe - The Handpiece Cleaning Solution',
    titleTemplate: '%s | Why RiteWipe',
    description:
      'Discover why RiteWipe is the only safe and effective handpiece cleaning solution. Learn about Blue Dot Technology and regulatory compliance.',
    robots: {
      noIndex: false,
      noFollow: false,
    },
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Why RiteWipe page',
    },
  };
}

function faq(): SeoConfig {
  return {
    title: 'Frequently Asked Questions | RiteWipe',
    titleTemplate: '%s | FAQ',
    description:
      'Frequently asked questions about RiteWipe handpiece cleaning wipes. Learn how to use, dispose, and get the most out of your RiteWipe products.',
    robots: {
      noIndex: false,
      noFollow: false,
    },
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'FAQ page',
    },
  };
}

function cart(): SeoConfig {
  return {
    title: 'Your Shopping Cart - RiteWipe',
    titleTemplate: '%s',
    description:
      'Review your RiteWipe handpiece cleaning wipe selections and proceed to checkout.',
    robots: {
      noIndex: false,
      noFollow: false,
    },
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Shopping Cart',
    },
  };
}

function promotionRedemption(): SeoConfig {
  return {
    title: 'Launch Promotion | RiteWipe',
    titleTemplate: '%s',
    description:
      'Take advantage of our special launch promotion! Buy 3 RiteWipe pouches, get 2 free.',
    robots: {
      noIndex: false,
      noFollow: false,
    },
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Launch Promotion page',
    },
  };
}

function sampleRequest(): SeoConfig {
  return {
    title: 'Request a Sample | RiteWipe',
    titleTemplate: '%s',
    description:
      'Request a free sample of RiteWipe handpiece cleaning wipes with Blue Dot Technology.',
    robots: {
      noIndex: false,
      noFollow: false,
    },
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Sample Request page',
    },
  };
}

function qualityAssurance(): SeoConfig {
  return {
    title: 'Quality Assurance | RiteWipe',
    titleTemplate: '%s',
    description:
      "Learn about RiteWipe's state-of-the-art manufacturing processes and quality assurance standards for handpiece cleaning wipes.",
    robots: {
      noIndex: false,
      noFollow: false,
    },
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Quality Assurance page',
    },
  };
}

function roi(): SeoConfig {
  return {
    title: 'ROI Calculator | RiteWipe',
    titleTemplate: '%s',
    description:
      'Calculate your return on investment with RiteWipe handpiece cleaning wipes. See how much you can save on handpiece repairs.',
    robots: {
      noIndex: false,
      noFollow: false,
    },
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'ROI Calculator page',
    },
  };
}

function collectionsIndex(): SeoConfig {
  return {
    title: 'All Collections | RiteWipe',
    titleTemplate: '%s',
    description:
      'Browse all RiteWipe product collections. Find handpiece cleaning wipes and accessories organized by category for your dental practice needs.',
    robots: {
      noIndex: false,
      noFollow: false,
    },
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Collections Index page',
    },
  };
}

function mailingList(): SeoConfig {
  return {
    title: 'Join Our Mailing List | RiteWipe',
    titleTemplate: '%s',
    description:
      'Sign up for the RiteWipe newsletter to receive exclusive updates on dental care innovations, special offers, and product news.',
    robots: {
      noIndex: false,
      noFollow: false,
    },
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Mailing List Signup page',
    },
  };
}

function search(): SeoConfig {
  return {
    title: 'Search Results | RiteWipe',
    titleTemplate: '%s',
    description:
      'Search RiteWipe products and find the perfect handpiece cleaning solutions for your dental practice. Browse wipes, accessories, and more.',
    robots: {
      noIndex: false,
      noFollow: false,
    },
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'SearchResultsPage',
      name: 'Search Results page',
    },
  };
}

function accountLayout(): SeoConfig {
  return {
    title: 'My Account | RiteWipe',
    titleTemplate: '%s',
    description:
      'Manage your RiteWipe account. View orders, update profile information, and manage shipping addresses.',
    robots: {
      noIndex: true,
      noFollow: true,
    },
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Account page',
    },
  };
}

function accountOrders(): SeoConfig {
  return {
    title: 'Order History | RiteWipe',
    titleTemplate: '%s',
    description:
      'View your RiteWipe order history and track current orders. Access order details and reorder your favorite products.',
    robots: {
      noIndex: true,
      noFollow: true,
    },
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Order History page',
    },
  };
}

function accountProfile(): SeoConfig {
  return {
    title: 'Profile Settings | RiteWipe',
    titleTemplate: '%s',
    description:
      'Update your RiteWipe account profile information, including contact details and preferences.',
    robots: {
      noIndex: true,
      noFollow: true,
    },
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Profile Settings page',
    },
  };
}

function accountAddresses(): SeoConfig {
  return {
    title: 'Address Book | RiteWipe',
    titleTemplate: '%s',
    description:
      'Manage your shipping and billing addresses for faster checkout on future RiteWipe orders.',
    robots: {
      noIndex: true,
      noFollow: true,
    },
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Address Book page',
    },
  };
}

function accountOrderDetail(): SeoConfig {
  return {
    title: 'Order Details | RiteWipe',
    titleTemplate: '%s',
    description:
      'View detailed information about your RiteWipe order including items, shipping, and tracking information.',
    robots: {
      noIndex: true,
      noFollow: true,
    },
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Order Details page',
    },
  };
}

export const seoPayload = {
  about,
  accountAddresses,
  accountLayout,
  accountOrderDetail,
  accountOrders,
  accountProfile,
  article,
  blog,
  blueDotTechnology,
  cart,
  collection,
  collectionsIndex,
  contact,
  distributors,
  faq,
  home,
  listCollections,
  mailingList,
  page,
  policies,
  policy,
  product,
  promotionRedemption,
  qualityAssurance,
  resources,
  roi,
  root,
  sampleRequest,
  search,
  whyRitewipe,
};

/**
 * Truncate a string to a given length, adding an ellipsis if it was truncated
 * @param str - The string to truncate
 * @param num - The maximum length of the string
 * @returns The truncated string
 * @example
 * ```js
 * truncate('Hello world', 5) // 'Hello...'
 * ```
 */
function truncate(str: string, num = 155): string {
  if (typeof str !== 'string') return '';
  if (str.length <= num) {
    return str;
  }
  return str.slice(0, num - 3) + '...';
}
