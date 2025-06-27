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
                      {/* Quantity Limit Disclaimer - Show when approaching limit */}
                      {cart && cart.totalQuantity >= 11 && (
                        <div className="mt-4 rounded-md bg-blue-50 p-4">
                          <div className="flex">
                            <div className="flex-shrink-0">
                              <svg
                                className="h-5 w-5 text-blue-400"
                                viewBox="0 0 20 20"
                                fill="currentColor"
                                aria-hidden="true"
                              >
                                <path
                                  fillRule="evenodd"
                                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z"
                                  clipRule="evenodd"
                                />
                              </svg>
                            </div>
                            <div className="ml-3">
                              <p className="text-sm text-blue-700">
                                <strong>Note:</strong> Orders are currently
                                limited to 20 items total. For larger orders,
                                please contact us at{' '}
                                <a
                                  href="mailto:sales@ritewipe.com"
                                  className="font-medium underline"
                                >
                                  sales@ritewipe.com
                                </a>{' '}
                                for special pricing!
                              </p>
                            </div>
                          </div>
                        </div>
                      )}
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

  // Sort lines by total price (highest to lowest)
  const sortedLines = [...lines.nodes].sort((a, b) => {
    const priceA = parseFloat(a.cost?.totalAmount?.amount || '0');
    const priceB = parseFloat(b.cost?.totalAmount?.amount || '0');
    return priceB - priceA; // Sort in descending order (highest first)
  });

  return (
    <div className="mt-8">
      <div className="flow-root">
        <ul role="list" className="-my-6 divide-y divide-gray-200">
          {sortedLines.map((line) => (
            <MotionWrapper key={line.id}>
              <CartLineItem line={line} />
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
      <div className="flex flex-col items-center">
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
        <div className="mt-2">
          <CartLineQuantity line={line} />
        </div>
      </div>

      <div className="ml-4 flex flex-1 flex-col">
        <div className="flex justify-between">
          <div className="flex-1">
            <h3 className="text-sm font-helvetica font-semibold text-gray-900">
              <Link prefetch="intent" to={lineItemUrl}>
                {product.title}
              </Link>
            </h3>
            <div className="mt-1 text-sm text-gray-500">
              {merchandise.selectedOptions.find(opt => opt.name === 'Pouch')?.value || '100 wipes'}
            </div>
            <div className="mt-1 text-sm text-gray-500">
              {line.quantity * 100} wipes
            </div>
            {/* Display automatic discounts */}
            {line.discountAllocations && line.discountAllocations.length > 0 && (
              <>
                {line.discountAllocations.map((allocation, index) => {
                  if (
                    allocation.__typename === 'CartAutomaticDiscountAllocation'
                  ) {
                    return (
                      <div
                        key={index}
                        className="mt-1 flex items-center text-sm text-green-600"
                      >
                        <svg
                          className="w-4 h-4 mr-1"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                            clipRule="evenodd"
                          />
                        </svg>
                        <span>{allocation.title}</span>
                        {allocation.discountedAmount && parseFloat(allocation.discountedAmount.amount) > 0 && (
                          <span className="ml-1">(-${allocation.discountedAmount.amount})</span>
                        )}
                      </div>
                    );
                  }
                  return null;
                })}
              </>
            )}
          </div>
          <div className="ml-4 text-right">
            <CartLinePrice line={line} />
            <div className="mt-1">
              <CartLineRemoveButton lineIds={[id]} />
            </div>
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

  // Check if the item is free (price is 0)
  const isFree = parseFloat(moneyV2.amount) === 0;

  // Check if line has automatic discounts
  const hasAutomaticDiscount = line.discountAllocations?.some(
    (allocation) => allocation.__typename === 'CartAutomaticDiscountAllocation',
  );

  // Calculate original price before discounts
  const originalPrice =
    hasAutomaticDiscount && line.discountAllocations
      ? {
          amount: (
            parseFloat(line.cost.totalAmount.amount) +
            line.discountAllocations.reduce((sum, allocation) => {
              if (allocation.__typename === 'CartAutomaticDiscountAllocation') {
                return sum + parseFloat(allocation.discountedAmount.amount);
              }
              return sum;
            }, 0)
          ).toFixed(2),
          currencyCode: line.cost.totalAmount.currencyCode,
        }
      : null;

  return (
    <div className="text-right">
      {hasAutomaticDiscount && originalPrice ? (
        <div>
          <div className="font-semibold text-base">
            {isFree ? (
              <span className="flex items-center justify-end gap-2">
                <span className="text-green-600 flex items-center">
                  <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  FREE
                </span>
                <span className="text-gray-500 line-through text-sm">
                  ${originalPrice.amount}
                </span>
              </span>
            ) : (
              <span className="flex items-baseline justify-end gap-2">
                <Money withoutTrailingZeros {...passthroughProps} data={moneyV2} />
                <span className="text-gray-500 line-through text-sm">
                  ${originalPrice.amount}
                </span>
              </span>
            )}
          </div>
        </div>
      ) : isFree ? (
        <div>
          <span className="flex items-center justify-end gap-2">
            <span className="text-green-600 flex items-center">
              <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              FREE
            </span>
            <span className="text-gray-500 line-through text-sm">
              <Money withoutTrailingZeros data={line.merchandise.compareAtPrice || line.merchandise.price} />
            </span>
          </span>
        </div>
      ) : (
        <Money withoutTrailingZeros {...passthroughProps} data={moneyV2} />
      )}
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

  // Calculate promotion savings
  const calculatePromotionDetails = () => {
    let originalSubtotal = 0;
    let promotionalItems = 0;
    let hasBuy3Get2Free = false;

    cart.lines?.nodes?.forEach((line) => {
      const unitPrice = parseFloat(line.merchandise.price?.amount || '0');
      const quantity = line.quantity || 0;
      originalSubtotal += unitPrice * quantity;

      // Check for Buy 3, Get 2 Free promotion
      const product = line.merchandise.product as any;
      const promotionMetafield = product.metafields?.find(
        (m: any) => m.key === 'promo_auto_discount',
      );

      if (promotionMetafield?.value === 'Buy 3, Get 2 Free!') {
        hasBuy3Get2Free = true;
        // For Buy 3, Get 2 Free: customer pays for 3 out of every 5 items
        const setsOf5 = Math.floor(quantity / 5);
        const remainder = quantity % 5;

        // Calculate what customer actually pays
        const paidItems = setsOf5 * 3 + Math.min(remainder, 3);
        promotionalItems += quantity - paidItems;
      }
    });

    const actualSubtotal = parseFloat(cart.cost?.subtotalAmount?.amount || '0');
    const savings = originalSubtotal - actualSubtotal;

    return {
      originalSubtotal,
      actualSubtotal,
      savings,
      promotionalItems,
      hasBuy3Get2Free,
      hasDiscount: savings > 0.01, // Account for floating point
    };
  };

  const promotionDetails = calculatePromotionDetails();

  // Calculate total savings including automatic discounts
  const calculateTotalSavings = () => {
    let totalSavings = 0;

    // Add savings from line item discounts
    cart.lines?.nodes?.forEach((line) => {
      line.discountAllocations?.forEach((allocation) => {
        if (allocation.__typename === 'CartAutomaticDiscountAllocation') {
          totalSavings += parseFloat(allocation.discountedAmount.amount);
        }
      });
    });

    // Add savings from cart-level discounts
    cart.discountAllocations?.forEach((allocation) => {
      if (allocation.__typename === 'CartAutomaticDiscountAllocation') {
        totalSavings += parseFloat(allocation.discountedAmount.amount);
      }
    });

    return totalSavings;
  };

  const totalSavings = calculateTotalSavings();

  return (
    <div className="border-t border-gray-200 px-4 py-6 sm:px-6">
      <div className="flex justify-between items-baseline text-base text-gray-900">
        <p>Subtotal</p>
        <div className="text-right flex items-baseline gap-2">
          {totalSavings > 0 && (
            <span className="text-sm text-gray-500 line-through">
              ${(parseFloat(cart.cost?.subtotalAmount?.amount || '0') + totalSavings).toFixed(2)}
            </span>
          )}
          {cart.cost?.subtotalAmount?.amount ? (
            <Money data={cart.cost.subtotalAmount} />
          ) : (
            '-'
          )}
        </div>
      </div>

      {totalSavings > 0 && (
        <div className="mt-3 bg-green-50 rounded-lg p-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <svg className="w-5 h-5 mr-2 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="text-green-800 font-medium">Buy 3, Get 2 Free Applied!</span>
            </div>
            <div className="text-right">
              <p className="text-green-800 font-bold">Saving ${totalSavings.toFixed(2)}</p>
              <p className="text-green-600 text-xs">{Math.round((totalSavings / (parseFloat(cart.cost?.subtotalAmount?.amount || '0') + totalSavings)) * 100)}% off</p>
            </div>
          </div>
        </div>
      )}

      <div className="flex justify-between text-base text-gray-900 mt-2">
        <p>Shipping</p>
        <p className="text-gray-500">Enter shipping address</p>
      </div>

      <div className="flex justify-between text-lg font-medium text-gray-900 mt-2 pt-2 border-t">
        <p>Total</p>
        <div className="flex items-baseline">
          <span className="text-sm text-gray-500 mr-2">USD</span>
          {cart.cost?.totalAmount?.amount ? (
            <Money data={cart.cost.totalAmount} />
          ) : (
            '-'
          )}
        </div>
      </div>

      {totalSavings > 0 && (
        <div className="mt-4 flex items-center text-sm">
          <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
          </svg>
          <span className="font-semibold">TOTAL SAVINGS ${totalSavings.toFixed(2)}</span>
        </div>
      )}

      {/* Automatic Discounts Display */}
      {cart.discountAllocations && cart.discountAllocations.length > 0 && (
        <div className="mt-3 space-y-2">
          {cart.discountAllocations.map((allocation, index) => {
            if (allocation.__typename === 'CartAutomaticDiscountAllocation') {
              return (
                <div
                  key={index}
                  className="flex items-center justify-between text-sm"
                >
                  <div className="flex items-center text-green-600">
                    <svg
                      className="w-4 h-4 mr-1"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    <span className="mibold text-gray-900">Discount code</p>
          {cart.discountCodes && cart.discountCodes.length > 0 && (
            <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded-full">
              {cart.discountCodes.length} active
            </span>
          )}
        </div>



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
              placeholder="Enter discount code"
              className="flex-1 rounded-md border border-gray-300 px-3 py-2 text-sm placeholder-gray-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
            <button
              type="submit"
              className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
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

      <div className="mt-6 flex justify-center text-center text-sm">
        <p>
          or{' '}
          <button
            type="button"
            className="font-medium text-blue-600 hover:text-blue-500"
            onClick={() => setOpen(false)}
          >
            Continue Shopping
            <span aria-hidden="true"> →</span>
          </button>
        </p>
      </div>
    </div>
  );
}
