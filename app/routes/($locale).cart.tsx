import {Await, type MetaFunction} from '@remix-run/react';
import {useAnalytics, type CartQueryDataReturn} from '@shopify/hydrogen';
import {
  json,
  type ActionFunctionArgs,
  defer,
  type LoaderFunctionArgs,
} from '@shopify/remix-oxygen';
import {seoPayload} from '~/lib/seo.server';
import {useRootLoaderData} from '~/root';
import type {CartApiQueryFragment} from 'storefrontapi.generated';
import {CartForm, Image, Money, Analytics} from '@shopify/hydrogen';
import {useVariantUrl} from '~/lib/variants';
import {NavLink} from '@remix-run/react';
import {CheckIcon, XMarkIcon} from '@heroicons/react/20/solid';
import type {CartLineUpdateInput} from '@shopify/hydrogen/storefront-api-types';
import Cookies from 'js-cookie';

type CartLine = CartApiQueryFragment['lines']['nodes'][0];

type CartMainProps = {
  cart: CartApiQueryFragment | null;
};

export const meta: MetaFunction<typeof loader> = ({data}) => {
  return data?.seo ? [] : [{title: ` Your Shopping Cart - RiteWipe `}];
};

export async function loader({
  context: {env, withCache, storefront},
}: LoaderFunctionArgs) {
  const seo = seoPayload.cart();
  return defer({seo});
}

export async function action({request, context}: ActionFunctionArgs) {
  const {cart} = context;

  const [formData, customerAccessToken] = await Promise.all([
    request.formData(),
    await context.customerAccount.getAccessToken(),
  ]);

  const {action, inputs} = CartForm.getFormInput(formData);

  if (!action) {
    throw new Error('No action provided');
  }

  let status = 200;
  let result: CartQueryDataReturn;

  switch (action) {
    case CartForm.ACTIONS.LinesAdd:
      result = await cart.addLines(inputs.lines);
      break;
    case CartForm.ACTIONS.LinesUpdate:
      result = await cart.updateLines(inputs.lines);
      break;
    case CartForm.ACTIONS.LinesRemove:
      result = await cart.removeLines(inputs.lineIds);
      break;
    case CartForm.ACTIONS.DiscountCodesUpdate: {
      const formDiscountCode = inputs.discountCode;

      // User inputted discount code
      const discountCodes = (
        formDiscountCode ? [formDiscountCode] : []
      ) as string[];

      // Combine discount codes already applied on cart
      discountCodes.push(...inputs.discountCodes);

      result = await cart.updateDiscountCodes(discountCodes);
      break;
    }
    case CartForm.ACTIONS.BuyerIdentityUpdate: {
      result = await cart.updateBuyerIdentity({
        ...inputs.buyerIdentity,
        customerAccessToken,
      });
      break;
    }
    default:
      throw new Error(`${action} cart action is not defined`);
  }

  const {cart: cartResult, errors} = result;

  if (errors) {
    console.error(errors);
  }

  // Check if cart exists before trying to access its ID
  if (!result.cart?.id) {
    // Return early with error response when cart limit is reached
    return json(
      {
        cart: null,
        errors: errors || [
          {
            message:
              'Thanks for the support! It looks like you’re trying to order more than 12 items. For larger orders, please contact us at sales@ritewipe.com so we can assist you with special pricing!',
          },
        ],
      },
      {
        status: 400,
        headers: {
          'Set-Cookie': await context.session.commit(),
        },
      },
    );
  }

  const redirectTo = formData.get('redirectTo') ?? null;
  const headers = cart.setCartId(result.cart.id);
  if (typeof redirectTo === 'string') {
    status = 303;
    headers.set('Location', redirectTo);
  }

  if (inputs.redirectToCheckout === true) {
    status = 303;
    headers.set('Location', result.cart.checkoutUrl);
  }

  headers.append('Set-Cookie', await context.session.commit());
  return json(
    {
      cart: cartResult,
      errors,
    },
    {status, headers},
  );
}

export default function Cart() {
  const rootData = useRootLoaderData();
  return (
    <div className="cart">
      <h1 className="sr-only">Shopping Cart</h1>
      <Await resolve={rootData?.cart}>
        {(cart) => <CartMain cart={cart} />}
      </Await>
      <Analytics.CartView />
    </div>
  );
}

function CartMain({cart}: CartMainProps) {
  const cartHasItems = !!cart && cart.totalQuantity > 0;

  return (
    <div className="bg-white">
      <div className="mx-auto max-w-2xl px-4 pb-24 pt-8 sm:px-6 lg:max-w-[1440px] lg:px-8">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
          Shopping Cart
        </h1>
        {!cartHasItems ? (
          <div className="mt-8 text-center">
            <p className="font-medium text-gray-900">Your cart is empty</p>
            <NavLink
              to="/products/the-handpiece-wipe"
              prefetch="intent"
              className="mt-4 font-medium text-blue-600 hover:text-blue-500"
            >
              Click here to continue shopping
              <span aria-hidden="true"> &rarr;</span>
            </NavLink>
          </div>
        ) : (
          <div className="mt-12 lg:grid lg:grid-cols-12 lg:items-start lg:gap-x-12 xl:gap-x-16">
            <section aria-labelledby="cart-heading" className="lg:col-span-7">
              <h2 id="cart-heading" className="sr-only">
                Items in your shopping cart
              </h2>

              <CartLines lines={cart?.lines} />
            </section>
            {cartHasItems && <CartSummary cart={cart} />}
          </div>
        )}
      </div>
    </div>
  );
}

function CartLines({
  lines,
}: {
  lines: CartApiQueryFragment['lines'] | undefined;
}) {
  if (!lines) return null;
  return (
    <ul
      role="list"
      className="divide-y divide-gray-200 border-b border-t border-gray-200"
    >
      {lines.nodes.map((line) => (
        <CartLineItem key={line.id} line={line} />
      ))}
    </ul>
  );
}

function CartLineItem({line}: {line: CartLine}) {
  const {id, merchandise} = line;
  const {product, title, image, selectedOptions} = merchandise;
  const lineItemUrl = useVariantUrl(product.handle, selectedOptions);

  return (
    <li key={product.id} className="flex py-6 sm:py-10">
      <div className="flex-shrink-0">
        {image && (
          <Image
            data={image}
            alt={title}
            loading="lazy"
            aspectRatio="1/1"
            className="h-24 w-24 object-cover object-top sm:h-48 sm:w-48"
          />
        )}
      </div>

      <div className="ml-4 flex flex-1 flex-col justify-between sm:ml-6">
        <div className="relative pr-9 sm:grid sm:grid-cols-2 sm:gap-x-6 sm:pr-0">
          <div>
            <div className="flex justify-between">
              <h3 className="text-sm">
                <NavLink
                  prefetch="intent"
                  to={lineItemUrl}
                  className="font-helvetica font-semibold text-gray-700 hover:text-gray-800"
                >
                  {product.title}
                </NavLink>
              </h3>
            </div>
            {/* <div className="mt-1 flex text-sm">
            <p className="text-gray-500">{product.color}</p>
            {product.size ? (
              <p className="ml-4 border-l border-gray-200 pl-4 text-gray-500">{product.size}</p>
            ) : null}
          </div> */}

            <div className="mt-1 flex text-sm gap-4">
              {selectedOptions.map((option) => {
                // Check if this option contains wipes count
                const wipesMatch = option.value.match(/(\d+)\s*wipes/i);
                let displayValue = option.value;

                if (wipesMatch && line.quantity > 1) {
                  const wipesPerUnit = parseInt(wipesMatch[1]);
                  const totalWipes = wipesPerUnit * line.quantity;
                  displayValue = `${totalWipes} wipes`;
                }

                return (
                  <p
                    key={option.name}
                    className={
                      option.name === 'Size' && selectedOptions.length === 2
                        ? 'ml-4 border-l border-gray-200 pl-4 text-gray-500'
                        : 'text-gray-500'
                    }
                  >
                    {displayValue}
                  </p>
                );
              })}
            </div>
            <div className="mt-1 text-sm font-medium text-gray-900">
              <CartLinePrice line={line} />
            </div>
          </div>

          <div className="mt-4 sm:mt-0 sm:pr-9">
            <CartLineQuantity line={line} />

            <div className="absolute right-0 top-0">
              <CartLineRemoveButton lineIds={[id]} />
            </div>
          </div>
        </div>

        <p className="mt-4 flex space-x-2 text-sm text-gray-700">
          {merchandise.availableForSale ? (
            <CheckIcon
              className="h-5 w-5 flex-shrink-0 text-green-500"
              aria-hidden="true"
            />
          ) : (
            <XMarkIcon
              className="h-5 w-5 flex-shrink-0 text-red-500"
              aria-hidden="true"
            />
          )}

          <span>
            {merchandise.availableForSale ? 'In stock' : `Out of stock`}
          </span>
        </p>
      </div>
    </li>
  );
}

function CartLinePrice({
  line,
  priceType = 'regular',
  ...passthroughProps
}: {
  line: CartLine;
  priceType?: 'regular' | 'compareAt';
  [key: string]: any;
}) {
  if (!line?.cost?.amountPerQuantity || !line?.cost?.totalAmount) return null;

  const moneyV2 =
    priceType === 'regular'
      ? line.cost.totalAmount
      : line.cost.compareAtAmountPerQuantity;

  if (moneyV2 == null) {
    return null;
  }

  return (
    <div>
      <Money withoutTrailingZeros {...passthroughProps} data={moneyV2} />
    </div>
  );
}

function CartLineRemoveButton({lineIds}: {lineIds: string[]}) {
  return (
    <CartForm
      route="/cart"
      action={CartForm.ACTIONS.LinesRemove}
      inputs={{lineIds}}
    >
      <button
        type="submit"
        className="-m-2 inline-flex p-2 text-gray-400 hover:text-gray-500"
      >
        <span className="sr-only">Remove</span>
        <XMarkIcon className="h-5 w-5" aria-hidden="true" />
      </button>
    </CartForm>
  );
}

function CartSummary({cart}: {cart: CartApiQueryFragment}) {
  const {publish} = useAnalytics();
  function publishCheckoutInitiated() {
    publish('checkout_initiated' as any, {cart});
  }

  function getFbcCookie() {
    return Cookies.get('_fbc');
  }

  const fbcValue = getFbcCookie();
  let checkoutUrl = cart.checkoutUrl;
  if (fbcValue) {
    const url = new URL(checkoutUrl);
    const fbclid = fbcValue.split('.');
    url.searchParams.set('fbclid', fbclid[3]);
    checkoutUrl = url.toString();
  }

  const handleCheckout = (event: React.FormEvent) => {
    event.preventDefault();
    publishCheckoutInitiated();
    window.location.href = checkoutUrl;
  };
  return (
    <section
      aria-labelledby="summary-heading"
      className="mt-16 rounded-lg bg-gray-50 px-4 py-6 sm:p-6 lg:col-span-5 lg:mt-0 lg:p-8"
    >
      <div>
        <dl className="space-y-4">
          <div className="flex items-center justify-between">
            <dt className="text-base font-medium text-gray-900">Subtotal</dt>
            <dd className="ml-4 text-base font-medium text-gray-900">
              {cart.cost?.subtotalAmount?.amount ? (
                <Money data={cart.cost?.subtotalAmount} />
              ) : (
                '-'
              )}
            </dd>
          </div>
        </dl>
        <p className="mt-1 text-sm text-gray-500">
          Shipping and taxes will be calculated at checkout.
        </p>
      </div>

      <div className="mt-6 w-full">
        <form onSubmit={handleCheckout}>
          <button
            type="submit"
            className="w-full rounded-md border border-transparent bg-blue-600 px-4 py-3 text-base font-medium text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring--500 focus:ring-offset-2 focus:ring-offset-gray-50"
          >
            Checkout
          </button>
        </form>
      </div>
      <div className="mt-6 flex justify-center text-center text-sm text-gray-500">
        <p>
          or{' '}
          <NavLink
            prefetch="intent"
            to="/collections/gifts-under-50"
            className="font-medium text-ritewipe-primary hover:text-ritewipe-secondary"
          >
            Continue Shopping
            <span aria-hidden="true"> &rarr;</span>
          </NavLink>
        </p>
      </div>
    </section>
  );
}

function CartLineQuantity({line}: {line: CartLine}) {
  if (!line || typeof line?.quantity === 'undefined') return null;
  const {id: lineId, quantity} = line;
  const prevQuantity = Number(Math.max(0, quantity - 1).toFixed(0));
  const nextQuantity = Number((quantity + 1).toFixed(0));

  return (
    <div className="inline-flex items-center space-x-2 border">
      <CartLineUpdateButton lines={[{id: lineId, quantity: prevQuantity}]}>
        <button
          aria-label="Decrease quantity"
          disabled={quantity <= 1}
          className="px-3 py-1 text-gray-600 hover:text-gray-700 hover:cursor-pointer focus:outline-none"
        >
          &#8722;
        </button>
      </CartLineUpdateButton>
      <div className="text-sm text-gray-500">{quantity}</div>
      <CartLineUpdateButton lines={[{id: lineId, quantity: nextQuantity}]}>
        <button
          aria-label="Increase quantity"
          className="px-3 py-1 text-gray-600 hover:text-gray-700 hover:cursor-pointer focus:outline-none"
        >
          &#43;
        </button>
      </CartLineUpdateButton>
    </div>
  );
}

function CartLineUpdateButton({
  children,
  lines,
}: {
  children: React.ReactNode;
  lines: CartLineUpdateInput[];
}) {
  return (
    <CartForm
      route="/cart"
      action={CartForm.ACTIONS.LinesUpdate}
      inputs={{lines}}
    >
      {children}
    </CartForm>
  );
}
