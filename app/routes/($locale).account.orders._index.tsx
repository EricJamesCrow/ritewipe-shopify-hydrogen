import {
  Link,
  NavLink,
  useLoaderData,
  type MetaFunction,
} from '@remix-run/react';
import {seoPayload} from '~/lib/seo.server';
import {Money, Pagination, getPaginationVariables} from '@shopify/hydrogen';
import {json, type LoaderFunctionArgs} from '@shopify/remix-oxygen';
import {CUSTOMER_ORDERS_QUERY} from '~/graphql/customer-account/CustomerOrdersQuery';
import type {
  CustomerOrdersFragment,
  OrderItemFragment,
} from 'customer-accountapi.generated';
import {Menu, Transition} from '@headlessui/react';
import {EllipsisVerticalIcon} from '@heroicons/react/24/outline';
import {Fragment} from 'react';
import {CheckCircleIcon, ClockIcon} from '@heroicons/react/20/solid';
import {useInView} from 'react-intersection-observer';

function classNames(...classes: string[]): string {
  return classes.filter(Boolean).join(' ');
}

export const meta: MetaFunction<typeof loader> = ({data}) => {
  return data?.seo ? [] : [{title: 'Orders'}];
};

export async function loader({request, context}: LoaderFunctionArgs) {
  const paginationVariables = getPaginationVariables(request, {
    pageBy: 250,
  });

  const {data, errors} = await context.customerAccount.query(
    CUSTOMER_ORDERS_QUERY,
    {
      variables: {
        ...paginationVariables,
      },
    },
  );

  if (errors?.length || !data?.customer) {
    throw Error('Customer orders not found');
  }

  const seo = seoPayload.accountOrders();

  return json(
    {customer: data.customer, seo},
    {
      headers: {
        'Cache-Control': 'no-cache, no-store, must-revalidate',
      },
    },
  );
}

// function Orders() {
//   const {customer} = useLoaderData<{customer: CustomerOrdersFragment}>();
//   const {orders} = customer;
//   return (
//     <div className="orders">
//       {orders.nodes.length ? <OrdersTable orders={orders} /> : <EmptyOrders />}
//     </div>
//   );
// }

export default function TailwindOrders() {
  const {customer} = useLoaderData<{customer: CustomerOrdersFragment}>();
  const {orders} = customer;

  return (
    <>
      {orders.nodes.length ? (
        <TailwindOrdersTable orders={orders} />
      ) : (
        <EmptyOrders />
      )}
    </>
  );
}

function TailwindOrdersTable({orders}: Pick<CustomerOrdersFragment, 'orders'>) {
  const {ref} = useInView();
  return (
    <main className="pb-24">
      <div className="mx-auto max-w-[1440px] px-4 lg:px-8">
        <div className="mx-auto">
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
            Order history
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Check the status of recent orders, manage returns, and discover
            similar products.
          </p>
        </div>
      </div>

      <section aria-labelledby="recent-heading" className="mt-16">
        <h2 id="recent-heading" className="sr-only">
          Recent orders
        </h2>
        <div className="mx-auto max-w-[1440px] sm:px-2 lg:px-8">
          <div className="mx-auto space-y-8 sm:px-4 max-w-[1440px] lg:px-0">
            {orders?.nodes.length ? (
              <Pagination connection={orders}>
                {({nodes, NextLink}) => {
                  return (
                    <>
                      {nodes.map((order) => {
                        return (
                          <TailwindOrderItem key={order.id} order={order} />
                        );
                      })}
                      <div className="min-w-0 text-center mt-12">
                        <NextLink
                          className="inline-flex h-10 items-center rounded-md border border-gray-300 bg-white px-4 hover:bg-gray-100 focus:border-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-600 focus:ring-opacity-25 focus:ring-offset-1 focus:ring-offset-gray-600"
                          ref={ref}
                        >
                          Load more
                        </NextLink>
                      </div>
                    </>
                  );
                }}
              </Pagination>
            ) : (
              <EmptyOrders />
            )}
          </div>
        </div>
      </section>
    </main>
  );
}

function TailwindOrderItem({order}: {order: OrderItemFragment}) {
  const products = order.lineItems.nodes;

  return (
    <div
      key={order.number}
      className="border-b border-t border-gray-200 bg-white shadow-sm sm:rounded-lg sm:border"
    >
      <h3 className="sr-only">
        Order placed on{' '}
        <time dateTime={new Date(order.processedAt).toDateString()}>
          {new Date(order.processedAt).toDateString()}
        </time>
      </h3>

      <div className="flex items-center border-b border-gray-200 p-4 sm:grid sm:grid-cols-4 sm:gap-x-6 sm:p-6">
        <dl className="grid flex-1 grid-cols-2 gap-x-6 text-sm sm:col-span-3 sm:grid-cols-3 lg:col-span-2">
          <div>
            <dt className="font-medium text-gray-900">Order number</dt>
            <dd className="mt-1 text-gray-500">{order.number}</dd>
          </div>
          <div className="hidden sm:block">
            <dt className="font-medium text-gray-900">Date placed</dt>
            <dd className="mt-1 text-gray-500">
              <time dateTime={new Date(order.processedAt).toDateString()}>
                {new Date(order.processedAt).toDateString()}
              </time>
            </dd>
          </div>
          <div>
            <dt className="font-medium text-gray-900">Total amount</dt>
            <dd className="mt-1 font-medium text-gray-900">
              <Money data={order.totalPrice} />
            </dd>
          </div>
        </dl>

        <Menu as="div" className="relative flex justify-end lg:hidden">
          <div className="flex items-center">
            <Menu.Button className="-m-2 flex items-center p-2 text-gray-400 hover:text-gray-500">
              <span className="sr-only">Options for order {order.number}</span>
              <EllipsisVerticalIcon className="h-6 w-6" aria-hidden="true" />
            </Menu.Button>
          </div>

          <Transition
            as={Fragment}
            enter="transition ease-out duration-100"
            enterFrom="transform opacity-0 scale-95"
            enterTo="transform opacity-100 scale-100"
            leave="transition ease-in duration-75"
            leaveFrom="transform opacity-100 scale-100"
            leaveTo="transform opacity-0 scale-95"
          >
            <Menu.Items className="absolute right-0 z-10 mt-2 w-40 origin-bottom-right rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
              <div className="py-1">
                <Menu.Item>
                  {({active}) => (
                    <Link
                      to={`/account/orders/${order.id}`}
                      className={classNames(
                        active ? 'bg-gray-100 text-gray-900' : 'text-gray-700',
                        'block px-4 py-2 text-sm',
                      )}
                    >
                      View
                    </Link>
                  )}
                </Menu.Item>
              </div>
            </Menu.Items>
          </Transition>
        </Menu>

        <div className="hidden lg:col-span-2 lg:flex lg:items-center lg:justify-end lg:space-x-4">
          <a
            target="_blank"
            href={order.statusPageUrl}
            rel="noreferrer"
            className="flex items-center justify-center rounded-md border border-gray-300 bg-white px-2.5 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:ring-offset-2"
          >
            <span>View Order Status</span>
            <span className="sr-only">#{order.number}</span>
          </a>
        </div>
      </div>

      {/* Products */}
      <h4 className="sr-only">Items</h4>
      <ul role="list" className="divide-y divide-gray-200">
        {products.map((product: any) => {
          if (
            !product.id ||
            !product.image ||
            !product.currentTotalPrice ||
            !product.name
          )
            return null;
          return (
            <li key={product.id} className="p-4 sm:p-6">
              <div className="flex items-center sm:items-start">
                <div className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-lg bg-gray-200 sm:h-40 sm:w-40">
                  <img
                    src={product.image.url}
                    alt={product.image.altText}
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <div className="ml-6 flex-1 text-sm">
                  <div className="font-medium text-gray-900 sm:flex sm:justify-between">
                    <h5>{product.name}</h5>
                    <div className="mt-2 sm:mt-0">
                      <Money data={product.currentTotalPrice} />
                    </div>
                  </div>
                  <p className="hidden text-gray-500 sm:mt-2 sm:block">
                    Quantity: {product.quantity}
                  </p>
                </div>
              </div>

              <div className="mt-6 sm:flex sm:justify-between">
                <div className="flex items-center">
                  {order.fulfillments?.nodes[0]?.status === 'SUCCESS' ? (
                    <>
                      <CheckCircleIcon
                        className="h-5 w-5 text-green-500"
                        aria-hidden="true"
                      />
                      <p className="ml-2 text-sm font-medium text-gray-500">
                        Fulfilled
                      </p>
                    </>
                  ) : (
                    <>
                      <ClockIcon
                        className="h-5 w-5 text-gray-400"
                        aria-hidden="true"
                      />
                      <p className="ml-2 text-sm font-medium text-gray-500">
                        Unfulfilled
                      </p>
                    </>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function EmptyOrders() {
  return (
    <div className="text-center min-h-[65vh]">
      <p className="font-medium text-gray-900">You haven't placed any orders</p>
      <NavLink
        to="/collections/gifts-under-50"
        prefetch="intent"
        className="mt-4 font-medium text-pink-600 hover:text-pink-500"
      >
        Click here to continue shopping
        <span aria-hidden="true"> &rarr;</span>
      </NavLink>
    </div>
  );
}
