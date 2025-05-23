import {json, type ActionFunctionArgs} from '@shopify/remix-oxygen';
import invariant from 'tiny-invariant';

type Review = {
  status: string;
  date: string;
  title: string;
  review: string;
  name: string;
  email: string;
  rating: number;
  createdAt: string;
};

export async function action({request, context}: ActionFunctionArgs) {
  if (request.method !== 'POST') {
    return json({error: 'Method not allowed'}, {status: 405});
  }

  const formData = await request.formData();

  try {
    const fields = validateFormData(formData);

    // fetch product with reviews
    const {product} = await context.admin(PRODUCT_REVIEWS_QUERY, {
      variables: {id: fields.productId},
    });

    if (!product) {
      return json({error: 'Product not found'}, {status: 404});
    }

    // Create a new review object
    const review = createReviewObject(fields);

    const variables = getVariablesForAddingReview(
      review,
      fields.productId.toString(),
      product.metafield?.value,
      product?.metafield?.id,
    );

    const {productUpdate} = await context.admin(ADD_REVIEW_MUTATION, {
      variables: variables,
    });

    if (productUpdate.userErrors.length) {
      const [{field, message}] = productUpdate.userErrors;
      console.error('error', productUpdate.userErrors[0]);
      return {error: {field, message}};
    }
    return json({
      form: productUpdate,
      reviews: productUpdate.product.metafield.value,
    });
  } catch (error) {
    console.error(error);
    return json({error: error}, {status: 400});
  }
}

function getVariablesForAddingReview(
  review: Review,
  productId: string,
  previousReviews: string,
  metafieldId?: string,
) {
  if (metafieldId) {
    // If there are reviews, add the new review to the existing metafield
    let reviews = JSON.parse(previousReviews) as Review[];
    reviews.push(review);
    const updatedReviews = JSON.stringify(reviews);

    return {
      productId: productId,
      metafieldInput: [
        {
          id: metafieldId,
          value: updatedReviews,
        },
      ],
    };
  }

  // If there are no reviews, create a new metafield
  const newReview = JSON.stringify(review);
  return {
    productId: productId,
    metafieldInput: [
      {
        namespace: 'custom',
        key: 'reviews',
        value: `[${newReview}]`,
      },
    ],
  };
}

function createReviewObject(fields: any): Review {
  const review: Review = {
    status: 'PUBLISHED',
    date: new Date().toISOString(),
    title: fields.title.toString(),
    review: fields.body.toString(),
    name: fields.name.toString(),
    email: fields.email.toString(),
    rating: parseInt(fields.rating.toString()),
    createdAt: new Date().toISOString(),
  };
  return review;
}

function validateFormData(formData: FormData) {
  const fields = Object.fromEntries(formData);
  invariant(fields.productId, 'Product ID is required');
  invariant(fields.name, 'Name is required');
  invariant(fields.email, 'Email is required');
  invariant(fields.title, 'Review title is required');
  invariant(fields.rating, 'Rating is required');
  invariant(fields.body, 'Body of review is required');
  return fields;
}

const PRODUCT_REVIEWS_QUERY = `#graphql
  query Product($id: ID!) {
    product(id: $id) {
      metafield(namespace: "custom", key: "reviews") {
        id
        key
        namespace
        value
      }
    }
  }`;

const ADD_REVIEW_MUTATION = `#graphql
  mutation ProductUpdate(
    $metafieldInput: [MetafieldInput!]
    $productId: ID
    ) {
    productUpdate(input:
      { metafields: $metafieldInput , id: $productId }) {
        product {
            metafield(namespace: "custom", key: "reviews") {
                id
                key
                namespace
                value
            }
        }
        userErrors {
            field
            message
        }
    }
  }`;
