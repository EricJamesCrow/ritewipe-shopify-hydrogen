import type {CartApiQueryFragment} from 'storefrontapi.generated';
import type {CartLineUpdateInput} from '@shopify/hydrogen/storefront-api-types';
import {CartForm, Image, Money, useAnalytics} from '@shopify/hydrogen';
import {useVariantUrl} from '~/lib/variants';
import {Link} from '@remix-run/react';
import {Dialog, Transition} from '@headlessui/react';
import {Fragment} from 'react';
import Cookies from 'js-cookie';
import {XMarkIcon} from '@heroicons/react/24/outline';
import MotionWrapper from './MotionWrapper';

type CartLine = CartApiQueryFragment['lines']['nodes'][0];

type CartMainProps = {
  open: boolean;
  setOpen: (open: boolean) => void;
  cart: CartApiQueryFragment | null;
};

export function CartMain({cart, open, setOpen}: CartMainProps) {
  const cartHasItems = !!cart && cart.totalQuantity > 0;
  return (
    <Transition.Root show={open} as={Fragment}>
      <Dialog as="div" className="relative z-40" onClose={setOpen}>
        <Transition.Child
          as={Fragment}
          enter="ease-in-out duration-500"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in-out duration-500"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" />
        </Transition.Child>

        <div className="fixed inset-0 overflow-hidden">
          <div className="absolute inset-0 overflow-hidden">
            <div className="pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-10">
              <Transition.Child
                as={Fragment}
                enter="transform transition ease-in-out duration-500"
                enterFrom="translate-x-full"
                enterTo="translate-x-0"
                leave="transform transition ease-in-out duration-500"
                leaveFrom="translate-x-0"
                leaveTo="translate-x-full"
              >
                <Dialog.Panel className="pointer-events-auto w-screen max-w-md">
                  <div className="flex h-full flex-col overflow-y-scroll bg-white shadow-xl">
                    <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-6 overflow-clip">
                      <div className="flex items-start justify-between">
                        <Dialog.Title className="text-lg font-medium text-gray-900 sm:text-xl">
                          Shopping cart
                        </Dialog.Title>
                        <div className="ml-3 flex h-7 items-center">
                          <button
                            type="button"
                            className="relative -m-2 p-2 text-gray-400 hover:text-gray-500"
                            onClick={() => setOpen(false)}
                          >
                            <span className="absolute -inset-0.5" />
                            <span className="sr-only">Close panel</span>
                            <XMarkIcon className="h-6 w-6" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                      <CartLines lines={cart?.lines} />
                      {!cartHasItems && (
                        <div className="mt-8 text-center">
                          <p className="font-medium text-gray-900">
                            Your cart is empty
                          </p>
                          <button
                            type="button"
                            className="mt-4 font-medium text-blue-600 hover:text-blue-500"
                            onClick={() => setOpen(false)}
                          >
                            Click here to continue shopping
                            <span aria-hidden="true"> &rarr;</span>
                          </button>
                        </div>
                      )}
                    </div>
                    {cartHasItems && (
                      <CartSummary cart={cart} setOpen={setOpen} />
                    )}
                  </div>
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </div>
      </Dialog>
    </Transition.Root>
  );
}

function CartLines({
  lines,
}: {
  lines: CartApiQueryFragment['lines'] | undefined;
}) {
  if (!lines) return null;
  return (
    <div className="mt-8">
      <div className="flow-root">
        <ul role="list" className="-my-6 divide-y divide-gray-200">
          {lines.nodes.map((line) => (
            <MotionWrapper>
              <CartLineItem key={line.id} line={line} />
            </MotionWrapper>
          ))}
        </ul>
      </div>
    </div>
  );
}

function CartLineItem({line}: {line: CartLine}) {
  const {id, merchandise} = line;
  const {product, title, image, selectedOptions} = merchandise;
  const lineItemUrl = useVariantUrl(product.handle, selectedOptions);

  return (
    <li key={id} className="flex py-6">
      <div className="h-28 w-28 flex-shrink-0 overflow-hidden border border-gray-200">
        {image && (
          <Image
            data={image}
            alt={product.title}
            aspectRatio="1/1"
            loading="lazy"
            className="object-cover object-top w-full h-full"
          />
        )}
      </div>

      <div className="ml-4 flex flex-1 flex-col">
        <div>
          <div className="flex justify-between text-sm font-helvetica font-semibold text-gray-900">
            <h3>
              <Link prefetch="intent" to={lineItemUrl}>
                {product.title}
              </Link>
            </h3>
            <div className="ml-4">
              <CartLinePrice line={line} />
            </div>
          </div>
          {selectedOptions.map((option) => (
            <li className="mt-1 text-sm text-gray-500" key={option.name}>
              <p>
                {option.name}: {option.value}
              </p>
            </li>
          ))}
        </div>
        <div className="mt-2 flex flex-1 items-end justify-between text-sm">
          <CartLineQuantity line={line} />

          <div className="flex">
            <CartLineRemoveButton lineIds={[id]} />
          </div>
        </div>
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
          className="px-2 py-1 text-gray-600 hover:text-gray-700 hover:cursor-pointer focus:outline-none" // Reduced px from 3 to 2
        >
          &#8722;
        </button>
      </CartLineUpdateButton>
      <div className="text-xs text-gray-500">{quantity}</div>{' '}
      {/* Optionally adjust text size here with "text-xs" for smaller text */}
      <CartLineUpdateButton lines={[{id: lineId, quantity: nextQuantity}]}>
        <button
          aria-label="Increase quantity"
          className="px-2 py-1 text-gray-600 hover:text-gray-700 hover:cursor-pointer focus:outline-none" // Reduced px from 3 to 2
        >
          &#43;
        </button>
      </CartLineUpdateButton>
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
        className="font-medium text-blue-600 hover:text-blue-500"
        type="submit"
      >
        Remove
      </button>
    </CartForm>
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

function CartSummary({
  cart,
  setOpen,
}: {
  cart: CartApiQueryFragment;
  setOpen: (open: boolean) => void;
}) {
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
    <div className="border-t border-gray-200 px-4 py-6 sm:px-6">
      <div className="flex justify-between text-base font-medium text-gray-900">
        <p>Subtotal</p>
        <div>
          {cart.cost?.subtotalAmount?.amount ? (
            <Money data={cart.cost.subtotalAmount} />
          ) : (
            '-'
          )}
        </div>
      </div>

      {/* Automatic Discounts Notice - Show if products have promotions */}
      {(() => {
        // Calculate expected subtotal based on quantity * price
        let expectedSubtotal = 0;
        cart.lines?.nodes?.forEach((line) => {
          const unitPrice = parseFloat(line.merchandise.price?.amount || '0');
          const quantity = line.quantity || 0;
          expectedSubtotal += unitPrice * quantity;
        });

        // Get actual subtotal from cart
        const actualSubtotal = parseFloat(
          cart.cost?.subtotalAmount?.amount || '0',
        );

        // Check if expected is greater than actual (indicating discount applied)
        const hasDiscount = expectedSubtotal > actualSubtotal;

        // Collect all unique promotions from cart items
        const promotions = new Set<string>();

        cart.lines?.nodes?.forEach((line) => {
          const product = line.merchandise.product as any;
          const promotionMetafield = product.metafields?.find(
            (m: any) => m.key === 'promo_auto_discount',
          );
          if (promotionMetafield?.value) {
            promotions.add(promotionMetafield.value);
          }
        });

        const uniquePromotions = Array.from(promotions);
        const hasDiscountCodes =
          cart.discountCodes && cart.discountCodes.length > 0;

        if (uniquePromotions.length > 0 && !hasDiscountCodes && hasDiscount) {
          return (
            <div className="mt-3 bg-blue-50 border border-blue-200 rounded-md p-3">
              <p className="text-sm font-semibold text-blue-800 mb-1">
                Active Promotions:
              </p>
              <ul className="text-sm text-blue-700 space-y-1">
                {uniquePromotions.map((promotion, index) => (
                  <li key={index} className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>{promotion}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        }
        return null;
      })()}

      {/* Discount Code Section */}
      <div className="mt-4 space-y-3">
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold text-gray-900">Discount code</p>
          {cart.discountCodes && cart.discountCodes.length > 0 && (
            <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded-full">
              {cart.discountCodes.length} active
            </span>
          )}
        </div>

        {cart.discountCodes && cart.discountCodes.length > 0 && (
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-3 border border-blue-100">
            <ul className="space-y-2">
              {cart.discountCodes.map((discount) => (
                <li
                  key={discount.code}
                  className="flex items-center justify-between bg-white rounded-md px-3 py-2 shadow-sm"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-blue-600">🎟️</span>
                    <span className="font-medium text-gray-900">
                      {discount.code}
                    </span>
                    {discount.applicable === false && (
                      <span className="text-xs text-red-600 bg-red-50 px-2 py-0.5 rounded-full">
                        Not applicable
                      </span>
                    )}
                  </div>
                  <CartForm
                    route="/cart"
                    action={CartForm.ACTIONS.DiscountCodesUpdate}
                    inputs={{
                      discountCodes:
                        cart.discountCodes
                          ?.filter((d) => d.code !== discount.code)
                          .map((d) => d.code) || [],
                    }}
                  >
                    <button
                      type="submit"
                      className="text-xs text-gray-500 hover:text-red-600 transition-colors"
                    >
                      Remove
                    </button>
                  </CartForm>
                </li>
              ))}
            </ul>
          </div>
        )}

        <CartForm
          route="/cart"
          action={CartForm.ACTIONS.DiscountCodesUpdate}
          inputs={{
            discountCodes:
              cart.discountCodes?.map((discount) => discount.code) || [],
          }}
        >
          <div className="flex gap-2">
            <input
              type="text"
              name="discountCode"
              placeholder={
                cart.discountCodes && cart.discountCodes.length > 0
                  ? 'Add another code'
                  : 'Enter discount code'
              }
              className="flex-1 rounded-lg border border-gray-200 px-4 py-2.5 text-sm placeholder-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-20 transition-all"
            />
            <button
              type="submit"
              className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
            >
              Apply
            </button>
          </div>
        </CartForm>
      </div>

      <p className="mt-0.5 text-sm text-gray-500">
        Shipping and taxes calculated at checkout.
      </p>
      <form className="mt-6" onSubmit={handleCheckout}>
        <button
          type="submit"
          className="hover:no-underline w-full flex items-center justify-center rounded-md border border-transparent bg-blue-600 px-6 py-3 text-base font-medium text-white shadow-sm hover:bg-blue-700"
        >
          Checkout
        </button>
      </form>

      <div className="mt-6 flex justify-center text-center text-sm text-gray-500">
        <p>
          or{' '}
          <button
            type="button"
            className="font-medium text-blue-600 hover:text-blue-500"
            onClick={() => setOpen(false)}
          >
            Continue Shopping
            <span aria-hidden="true"> &rarr;</span>
          </button>
        </p>
      </div>
    </div>
  );
}
