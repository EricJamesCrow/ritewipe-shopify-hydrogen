import {json, type ActionFunctionArgs} from '@shopify/remix-oxygen';

// Document type for all incoming synced Shopify products
const SHOPIFY_PRODUCT_DOCUMENT_TYPE = 'product';
const SHOPIFY_COLLECTION_DOCUMENT_TYPE = 'collection';

// Prefix added to all Sanity product document ids
const SHOPIFY_PRODUCT_DOCUMENT_ID_PREFIX = 'shopifyProduct-';
const SHOPIFY_COLLECTION_DOCUMENT_ID_PREFIX = 'shopifyCollection-';

export async function action({request, context}: ActionFunctionArgs) {
  const method = request.method;

  const body = await request.json();
  // Ignore non-POST requests
  if (method !== 'POST') {
    return json({error: 'Method not allowed'}, {status: 405});
  }

  // added read/write token to client
  const sanityClient = context.sanity.client.withConfig({
    token: context.env.SANITY_DEVELOPER_TOKEN,
  });

  try {
    const transaction = sanityClient.transaction();
    // @ts-ignore
    switch (body.action) {
      case 'create':
      case 'update':
      case 'sync':
        // @ts-ignore
        if (body.collections) {
          await createOrUpdateCollections(
            sanityClient,
            transaction,
            // @ts-ignore
            body.collections,
          );
        }
        // @ts-ignore
        if (body.products) {
          await createOrUpdateProducts(
            sanityClient,
            transaction,
            // @ts-ignore
            body.products,
          );
        }
        break;
      case 'delete':
        // @ts-ignore
        const documentIds = body.productIds.map((id) =>
          getDocumentProductId(id),
        );
        await deleteProducts(transaction, documentIds);
        // @ts-ignore
        const collectionIds = body.collectionIds.map((id) =>
          getDocumentCollectionId(id),
        );
        await deleteProducts(transaction, collectionIds);
        break;
    }
    await transaction.commit();
  } catch (err) {
    // @ts-ignore
    console.error('Transaction failed: ', err.message);
    return json({error: 'Transaction failed'}, {status: 500});
  }

  return json({message: 'OK'});
}

/**
 * Creates (or updates if already existing) Sanity documents of type `shopify.product`.
 * Patches existing drafts too, if present.
 *
 * All products will be created with a deterministic _id in the format `product-${SHOPIFY_ID}`
 */
// @ts-ignore
async function createOrUpdateProducts(sanityClient, transaction, products) {
  // Extract draft document IDs from current update
  // @ts-ignore
  const draftDocumentIds = products.map((product) => {
    const productId = extractIdFromGid(product.id);
    return `drafts.${getDocumentProductId(productId)}`;
  });

  // Determine if drafts exist for any updated products
  const existingDrafts = await sanityClient.fetch(`*[_id in $ids]._id`, {
    ids: draftDocumentIds,
  });

  // @ts-ignore
  products.forEach((product) => {
    // Build Sanity product document
    const document = buildProductDocument(product);
    const draftId = `drafts.${document._id}`;

    // Create (or update) existing published document
    transaction
      .createIfNotExists(document)
      // @ts-ignore
      .patch(document._id, (patch) => patch.set(document));

    // Check if this product has a corresponding draft and if so, update that too.
    if (existingDrafts.includes(draftId)) {
      // @ts-ignore
      transaction.patch(draftId, (patch) =>
        patch.set({
          ...document,
          _id: draftId,
        }),
      );
    }
  });
}

/**
 * Delete corresponding Sanity documents of type `shopify.product`.
 * Published and draft documents will be deleted.
 */
// @ts-ignore
async function deleteProducts(transaction, documentIds) {
  // @ts-ignore
  documentIds.forEach((id) => {
    transaction.delete(id).delete(`drafts.${id}`);
  });
}

/**
 * Build Sanity document from product payload
 */
// @ts-ignore
function buildProductDocument(product: any) {
  const {
    featuredImage,
    id,
    options,
    productType,
    priceRange,
    status,
    title,
    variants,
    createdAt,
    descriptionHtml,
    handle,
    tags,
    vendor,
  } = product;

  const productId = extractIdFromGid(id);

  return {
    _id: getDocumentProductId(productId),
    _type: SHOPIFY_PRODUCT_DOCUMENT_TYPE,
    store: {
      createdAt,
      descriptionHtml,
      gid: id,
      id: productId,
      isDeleted: false,
      options: options?.map((option: any, index: number) => ({
        _key: String(index),
        _type: 'option',
        name: option.name,
        values: option.values,
      })),
      previewImageUrl: featuredImage?.src,
      priceRange,
      productType,
      slug: handle
        ? {
            _type: 'slug',
            current: handle,
          }
        : null,
      status,
      tags,
      title,
      variants: variants?.map((variant: any, index: number) => {
        const variantId = extractIdFromGid(variant.id);
        return {
          _key: String(index),
          id: variantId,
          compareAtPrice: Number(variant.compareAtPrice || 0),
          inStock: !!variant.inventoryManagement
            ? variant.inventoryPolicy === 'continue' ||
              variant.inventoryQuantity > 0
            : true,
          inventoryManagement: variant.inventoryManagement,
          inventoryPolicy: variant.inventoryPolicy,
          option1: variant?.selectedOptions?.[0]?.value,
          option2: variant?.selectedOptions?.[1]?.value,
          option3: variant?.selectedOptions?.[2]?.value,
          price: Number(variant.price || 0),
          sku: variant.sku,
          title: variant.title,
        };
      }),
      vendor,
    },
  };
}

/**
 * Extract ID from Shopify GID string (all values after the last slash)
 * e.g. gid://shopify/Product/12345 => 12345
 */
// @ts-ignore
function extractIdFromGid(gid) {
  return gid?.match(/[^\/]+$/i)[0];
}

/**
 * Map Shopify product ID number to a corresponding Sanity document ID string
 * e.g. 12345 => product-12345
 */
// @ts-ignore
function getDocumentProductId(productId) {
  return `${SHOPIFY_PRODUCT_DOCUMENT_ID_PREFIX}${productId}`;
}
// @ts-ignore
function getDocumentCollectionId(collectionId) {
  return `${SHOPIFY_COLLECTION_DOCUMENT_ID_PREFIX}${collectionId}`;
}

async function createOrUpdateCollections(
  sanityClient: any,
  transaction: any,
  collections: any,
) {
  // Extract draft document IDs from current update
  const draftDocumentIds = collections.map((collection: any) => {
    const collectionId = extractIdFromGid(collection.id);
    return `drafts.${getDocumentCollectionId(collectionId)}`;
  });

  // Determine if drafts exist for any updated collections
  const existingDrafts = await sanityClient.fetch(`*[_id in $ids]._id`, {
    ids: draftDocumentIds,
  });

  collections.forEach((collection: any) => {
    // Build Sanity collection document
    const document = buildCollectionDocument(collection);
    const draftId = `drafts.${document._id}`;

    // Create (or update) existing published document
    transaction
      .createIfNotExists(document)
      .patch(document._id, (patch: any) => patch.set(document));

    // Check if this collection has a corresponding draft and if so, update that too.
    if (existingDrafts.includes(draftId)) {
      transaction.patch(draftId, (patch: any) =>
        patch.set({
          ...document,
          _id: draftId,
        }),
      );
    }
  });
}

// Helper function to build the collection document
function buildCollectionDocument(collection: any) {
  const {
    id,
    gid,
    createdAt,
    descriptionHtml,
    disjunctive = false,
    image,
    rules = [],
    handle,
    sortOrder,
    title,
  } = collection;
  console.log('collection', collection);
  console.log('id', id);
  console.log('gid', gid);
  const collectionId = extractIdFromGid(id);

  return {
    _id: getDocumentCollectionId(collectionId),
    _type: SHOPIFY_COLLECTION_DOCUMENT_TYPE,
    store: {
      createdAt,
      descriptionHtml,
      disjunctive,
      gid: id,
      id: collectionId,
      imageUrl: image?.src || '',
      isDeleted: false,
      rules: rules.map((rule: any, index: number) => ({
        _key: rule._key || `${index}`,
        _type: 'object',
        column: rule.column,
        condition: rule.condition,
        relation: rule.relation,
      })),
      slug: handle
        ? {
            _type: 'slug',
            current: handle,
          }
        : null,
      sortOrder,
      title,
    },
  };
}
