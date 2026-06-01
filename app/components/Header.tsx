import {NavLink, Await} from '@remix-run/react';
import {Fragment, Suspense, useState} from 'react';
import {Dialog, Popover, Tab, Transition, Menu} from '@headlessui/react';
import {
  Bars3Icon,
  MagnifyingGlassIcon,
  ShoppingBagIcon,
  XMarkIcon,
  UserIcon,
} from '@heroicons/react/24/outline';
import {ChevronDownIcon} from '@heroicons/react/20/solid';
import type {CartApiQueryFragment} from 'storefrontapi.generated';
import type {THeader} from '~/lib/header';

// state management
import useStore from '~/store/useStore';
import {useShallow} from 'zustand/react/shallow';

// components
import {CartMain} from '~/components/Cart';
import {
  PredictiveSearchForm,
  PredictiveSearchResults,
} from '~/components/Search';

// navigation data
import {navigationData} from '~/lib/navigation';

type LayoutProps = {
  cart: Promise<CartApiQueryFragment | null>;
  children?: React.ReactNode;
  header: THeader;
  isLoggedIn: Promise<boolean>;
};

function classNames(...classes: string[]): string {
  return classes.filter(Boolean).join(' ');
}

const currencies = [
  {code: 'USD', name: 'US Dollar', symbol: '$', flag: '🇺🇸'},
  {code: 'CAD', name: 'Canadian Dollar', symbol: 'C$', flag: '🇨🇦'},
  {code: 'EUR', name: 'Euro', symbol: '€', flag: '🇪🇺'},
  {code: 'GBP', name: 'British Pound', symbol: '£', flag: '🇬🇧'},
  {code: 'AUD', name: 'Australian Dollar', symbol: 'A$', flag: '🇦🇺'},
];

export default function Header({
  cart,
  showDiscount,
  brandName,
  brandDomain,
  metricsDomain,
  mobileLogo,
  desktopLogo,
}: {
  cart: LayoutProps['cart'];
  showDiscount: boolean;
  brandName?: string;
  brandDomain?: string;
  metricsDomain?: string;
  mobileLogo?: string;
  desktopLogo?: string;
}) {
  const {
    cartOpen,
    setCartOpen,
    searchOpen,
    setSearchOpen,
    mobileOpen,
    setMobileOpen,
  } = useStore(
    useShallow((state) => ({
      cartOpen: state.cartOpen,
      setCartOpen: state.setCartOpen,
      searchOpen: state.searchOpen,
      setSearchOpen: state.setSearchOpen,
      mobileOpen: state.mobileOpen,
      setMobileOpen: state.setMobileOpen,
    })),
  );

  const [selectedCurrency, setSelectedCurrency] = useState({
    code: 'CAD',
    name: 'Canadian Dollar',
    symbol: 'C$',
    flag: '🇨🇦',
  });

  // Use the navigation data
  const navigation = navigationData;

  return (
    <div className="bg-white sticky top-0 z-40">
      <MobileMenuAside
        open={mobileOpen}
        setOpen={setMobileOpen}
        navigation={navigation}
      />
      <SearchAside open={searchOpen} setOpen={setSearchOpen} />
      <CartAside open={cartOpen} setOpen={setCartOpen} cart={cart} />

      <header className="relative bg-white">
        {/* Main navigation */}
        <nav
          aria-label="Top"
          className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8"
        >
          <div className="border-b border-gray-200">
            <div className="h-16 flex items-center justify-between lg:grid lg:grid-cols-3">
              <button
                type="button"
                className="relative rounded-md bg-white p-2 text-gray-400 lg:hidden"
                onClick={() => setMobileOpen(true)}
              >
                <span className="absolute -inset-0.5" />
                <span className="sr-only">Open menu</span>
                <Bars3Icon className="h-6 w-6" aria-hidden="true" />
              </button>

              {/* Desktop navigation */}
              <Popover.Group className="hidden lg:ml-8 lg:block lg:self-stretch lg:col-start-1">
                <div className="flex h-full space-x-8">
                  {/* Render "Why RiteWipe" first */}
                  {navigation.pages
                    .filter((page) => page.name === 'Why RiteWipe')
                    .map((page) => (
                      <NavLink
                        key={page.name}
                        to={`/${page.href}`}
                        className="flex items-center text-sm font-medium text-gray-700 hover:text-blue-600 focus:ring-0 hover:no-underline"
                      >
                        {page.name}
                      </NavLink>
                    ))}

                  {/* Then render Resources dropdown */}
                  {navigation.categories.map((category, categoryIdx) => (
                    <Popover key={category.name} className="flex">
                      {({open, close}) => (
                        <>
                          <div className="relative flex">
                            <Popover.Button
                              className={classNames(
                                open
                                  ? 'border-blue-600 text-blue-600'
                                  : 'border-transparent text-gray-700 hover:text-blue-600',
                                'relative z-10 -mb-px flex items-center gap-1 border-b-2 pt-px text-sm font-medium transition-all duration-200 ease-out focus:outline-none focus:ring-0',
                              )}
                            >
                              {category.name}
                              <ChevronDownIcon
                                className={classNames(
                                  open ? 'rotate-180' : '',
                                  'h-4 w-4 transition-transform duration-200',
                                )}
                                aria-hidden="true"
                              />
                            </Popover.Button>
                          </div>

                          <Transition
                            as={Fragment}
                            enter="transition ease-out duration-200"
                            enterFrom="opacity-0"
                            enterTo="opacity-100"
                            leave="transition ease-in duration-150"
                            leaveFrom="opacity-100"
                            leaveTo="opacity-0"
                          >
                            <Popover.Panel className="absolute inset-x-0 top-full text-sm text-gray-500">
                              {/* Presentational element used to render the bottom shadow */}
                              <div
                                className="absolute inset-0 top-1/2 bg-white shadow"
                                aria-hidden="true"
                              />

                              <div className="relative bg-white">
                                <div className="max-w-7xl px-16">
                                  <div className="grid grid-cols-2 gap-x-8 gap-y-10 py-6">
                                    <div className="row-start-1 grid grid-cols-3 gap-x-8 gap-y-10 text-sm">
                                      {category.sections.map((section) => (
                                        <div key={section.name}>
                                          <p
                                            id={`${section.name}-heading`}
                                            className="font-semibold text-gray-900"
                                          >
                                            {section.name}
                                          </p>
                                          <ul
                                            role="list"
                                            aria-labelledby={`${section.name}-heading`}
                                            className="mt-6 space-y-6 sm:mt-4 sm:space-y-4"
                                          >
                                            {section.items.map((item) => (
                                              <li
                                                key={item.name}
                                                className="flex"
                                              >
                                                <NavLink
                                                  to={`/${item.href}`}
                                                  className="hover:text-gray-800 hover:underline focus:ring-0"
                                                  onClick={() => close()}
                                                >
                                                  {item.name}
                                                </NavLink>
                                              </li>
                                            ))}
                                          </ul>
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </Popover.Panel>
                          </Transition>
                        </>
                      )}
                    </Popover>
                  ))}

                  {/* Finally render the remaining pages */}
                  {navigation.pages
                    .filter((page) => page.name !== 'Why RiteWipe')
                    .map((page) => (
                      <NavLink
                        key={page.name}
                        to={`/${page.href}`}
                        className="flex items-center text-sm font-medium text-gray-700 hover:text-blue-600 focus:ring-0 hover:no-underline"
                      >
                        {page.name}
                      </NavLink>
                    ))}
                </div>
              </Popover.Group>

              {/* Logo */}
              <NavLink
                prefetch="intent"
                to="/"
                className="lg:hidden absolute left-1/2 transform -translate-x-1/2 focus:ring-0 hover:no-underline"
              >
                <img
                  src={
                    mobileLogo ||
                    'https://cdn.shopify.com/s/files/1/0934/3519/9809/files/RiteWipe-Logo-02.png'
                  }
                  alt={`${brandName || 'RiteWipe'} Logo`}
                  className="h-11 w-auto"
                />
              </NavLink>

              <NavLink
                prefetch="intent"
                to="/"
                className="hidden lg:flex lg:justify-center lg:col-start-2 focus:ring-0 hover:no-underline"
              >
                <img
                  src={
                    desktopLogo ||
                    'https://cdn.shopify.com/s/files/1/0934/3519/9809/files/RiteWipe-Logo-02.png'
                  }
                  alt={`${brandName || 'RiteWipe'} Logo`}
                  className="h-11 w-auto"
                  loading="eager"
                />
              </NavLink>

              <div className="ml-auto flex items-center lg:col-start-3 lg:justify-end">
                {/* User Account Dropdown */}
                <Menu as="div" className="relative hidden lg:block lg:ml-6">
                  <Menu.Button className="group relative flex rounded-lg p-2 text-gray-400 transition-all hover:bg-gray-100 hover:text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
                    <span className="sr-only">Account menu</span>
                    <UserIcon
                      className="h-6 w-6 transition-transform group-hover:scale-110"
                      aria-hidden="true"
                    />
                    <span className="absolute -bottom-1 -right-1 h-2 w-2 rounded-full bg-green-500 ring-2 ring-white"></span>
                  </Menu.Button>

                  <Transition
                    as={Fragment}
                    enter="transition ease-out duration-100"
                    enterFrom="transform opacity-0 scale-95"
                    enterTo="transform opacity-100 scale-100"
                    leave="transition ease-in duration-75"
                    leaveFrom="transform opacity-100 scale-100"
                    leaveTo="transform opacity-0 scale-95"
                  >
                    <Menu.Items className="absolute right-0 z-50 mt-2 w-64 origin-top-right divide-y divide-gray-100 rounded-xl bg-white shadow-xl ring-1 ring-black ring-opacity-5 focus:outline-none">
                      <div className="px-4 py-3">
                        <p className="text-sm font-medium text-gray-900">
                          Welcome back!
                        </p>
                        <p className="truncate text-sm text-gray-500">
                          user@example.com
                        </p>
                      </div>

                      <div className="p-1">
                        <Menu.Item>
                          {({active}) => (
                            <NavLink
                              to="/account"
                              className={classNames(
                                active
                                  ? 'bg-gray-100 text-gray-900'
                                  : 'text-gray-700',
                                'group flex items-center rounded-lg px-3 py-2.5 text-sm transition-all',
                              )}
                            >
                              <UserIcon className="mr-3 h-5 w-5 text-gray-400 group-hover:text-gray-500" />
                              My Account
                            </NavLink>
                          )}
                        </Menu.Item>
                        <Menu.Item>
                          {({active}) => (
                            <NavLink
                              to="/account/orders"
                              className={classNames(
                                active
                                  ? 'bg-gray-100 text-gray-900'
                                  : 'text-gray-700',
                                'group flex items-center rounded-lg px-3 py-2.5 text-sm transition-all',
                              )}
                            >
                              <svg
                                className="mr-3 h-5 w-5 text-gray-400 group-hover:text-gray-500"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                                />
                              </svg>
                              Order History
                            </NavLink>
                          )}
                        </Menu.Item>
                        <Menu.Item>
                          {({active}) => (
                            <NavLink
                              to="/account/addresses"
                              className={classNames(
                                active
                                  ? 'bg-gray-100 text-gray-900'
                                  : 'text-gray-700',
                                'group flex items-center rounded-lg px-3 py-2.5 text-sm transition-all',
                              )}
                            >
                              <svg
                                className="mr-3 h-5 w-5 text-gray-400 group-hover:text-gray-500"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                                />
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                                />
                              </svg>
                              Addresses
                            </NavLink>
                          )}
                        </Menu.Item>
                      </div>

                      <div className="p-1">
                        <Menu.Item>
                          {({active}) => (
                            <button
                              className={classNames(
                                active
                                  ? 'bg-red-50 text-red-700'
                                  : 'text-gray-700',
                                'group flex w-full items-center rounded-lg px-3 py-2.5 text-sm transition-all',
                              )}
                            >
                              <svg
                                className="mr-3 h-5 w-5 text-gray-400 group-hover:text-red-500"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                                />
                              </svg>
                              Sign Out
                            </button>
                          )}
                        </Menu.Item>
                      </div>
                    </Menu.Items>
                  </Transition>
                </Menu>

                {/* Currency Selector with Enhanced Design */}
                <Menu as="div" className="relative ml-4 hidden lg:block">
                  <Menu.Button className="group flex items-center gap-2 rounded-xl bg-gray-50 px-4 py-2.5 text-sm font-medium text-gray-700 transition-all hover:bg-gray-100 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
                    <span className="text-lg">{selectedCurrency.flag}</span>
                    <span>{selectedCurrency.code}</span>
                    <ChevronDownIcon
                      className="h-4 w-4 text-gray-500 transition-transform duration-200 group-hover:text-gray-700 ui-open:rotate-180"
                      aria-hidden="true"
                    />
                  </Menu.Button>

                  <Transition
                    as={Fragment}
                    enter="transition ease-out duration-200"
                    enterFrom="transform opacity-0 scale-95"
                    enterTo="transform opacity-100 scale-100"
                    leave="transition ease-in duration-150"
                    leaveFrom="transform opacity-100 scale-100"
                    leaveTo="transform opacity-0 scale-95"
                  >
                    <Menu.Items className="absolute right-0 z-50 mt-3 w-72 origin-top-right divide-y divide-gray-100 rounded-xl bg-white shadow-xl ring-1 ring-black ring-opacity-5 backdrop-blur-sm focus:outline-none">
                      <div className="p-2">
                        <p className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-gray-500">
                          Select Currency
                        </p>
                      </div>
                      <div className="p-2">
                        {currencies.map((currency) => (
                          <Menu.Item key={currency.code}>
                            {({active}) => (
                              <button
                                onClick={() => {
                                  setSelectedCurrency(currency);
                                  // Here you would typically also update the store/context
                                  // and potentially make an API call to update user preference
                                }}
                                className={classNames(
                                  active
                                    ? 'bg-blue-50 text-blue-700'
                                    : 'text-gray-700',
                                  selectedCurrency.code === currency.code
                                    ? 'font-semibold ring-2 ring-blue-500 ring-inset'
                                    : '',
                                  'group flex w-full items-center justify-between rounded-lg px-4 py-3 text-sm transition-all',
                                )}
                              >
                                <div className="flex items-center gap-3">
                                  <span className="text-2xl">
                                    {currency.flag}
                                  </span>
                                  <div className="text-left">
                                    <p className="font-medium">
                                      {currency.name}
                                    </p>
                                    <p className="text-xs text-gray-500">
                                      {currency.symbol} - {currency.code}
                                    </p>
                                  </div>
                                </div>
                                {selectedCurrency.code === currency.code && (
                                  <svg
                                    className="h-5 w-5 text-blue-600"
                                    fill="currentColor"
                                    viewBox="0 0 20 20"
                                  >
                                    <path
                                      fillRule="evenodd"
                                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                      clipRule="evenodd"
                                    />
                                  </svg>
                                )}
                              </button>
                            )}
                          </Menu.Item>
                        ))}
                      </div>
                      <div className="p-3">
                        <p className="text-xs text-gray-500 text-center">
                          Prices will be displayed in {selectedCurrency.name}
                        </p>
                      </div>
                    </Menu.Items>
                  </Transition>
                </Menu>

                {/* Search */}
                {/* Search with hover effect */}
                <div className="flex lg:ml-6">
                  <button
                    className="group relative p-2 text-gray-400 transition-all hover:text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded-lg"
                    onClick={() => setSearchOpen(true)}
                  >
                    <span className="sr-only">Search</span>
                    <MagnifyingGlassIcon
                      className="h-6 w-6 transition-transform group-hover:scale-110"
                      aria-hidden="true"
                    />
                    <span className="absolute inset-0 rounded-lg bg-gray-100 opacity-0 transition-opacity group-hover:opacity-100"></span>
                  </button>
                </div>

                {/* Cart */}
                {/* Cart with animated badge */}
                <div className="ml-4 flow-root lg:ml-6">
                  <button
                    className="group relative flex items-center rounded-lg p-2 transition-all hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                    onClick={() => setCartOpen(true)}
                  >
                    <span className="sr-only">View cart</span>
                    <ShoppingBagIcon
                      className="h-6 w-6 text-gray-400 transition-all group-hover:scale-110 group-hover:text-gray-600"
                      aria-hidden="true"
                    />
                    <Suspense
                      fallback={
                        <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-[10px] font-bold text-white ring-2 ring-white">
                          0
                        </span>
                      }
                    >
                      <Await resolve={cart}>
                        {(cart) => {
                          const itemCount = cart?.lines?.nodes?.length || 0;
                          return itemCount > 0 ? (
                            <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-[10px] font-bold text-white ring-2 ring-white animate-pulse">
                              {itemCount > 9 ? '9+' : itemCount}
                            </span>
                          ) : null;
                        }}
                      </Await>
                    </Suspense>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </nav>
      </header>
    </div>
  );
}

function MobileMenuAside({
  open,
  setOpen,
  navigation,
}: {
  open: boolean;
  setOpen: (open: boolean) => void;
  navigation: THeader;
}) {
  return (
    <Transition.Root show={open} as={Fragment}>
      <Dialog as="div" className="relative z-40 lg:hidden" onClose={setOpen}>
        <Transition.Child
          as={Fragment}
          enter="transition-opacity ease-linear duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="transition-opacity ease-linear duration-300"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black bg-opacity-25" />
        </Transition.Child>

        <div className="fixed inset-0 z-40 flex">
          <Transition.Child
            as={Fragment}
            enter="transition ease-in-out duration-300 transform"
            enterFrom="-translate-x-full"
            enterTo="translate-x-0"
            leave="transition ease-in-out duration-300 transform"
            leaveFrom="translate-x-0"
            leaveTo="-translate-x-full"
          >
            <Dialog.Panel className="relative flex w-full max-w-xs flex-col overflow-y-auto bg-white pb-12 shadow-xl">
              <div className="flex px-4 pb-2 pt-5">
                <button
                  type="button"
                  className="relative -m-2 inline-flex items-center justify-center rounded-md p-2 text-gray-400"
                  onClick={() => setOpen(false)}
                >
                  <span className="absolute -inset-0.5" />
                  <span className="sr-only">Close menu</span>
                  <XMarkIcon className="h-6 w-6" aria-hidden="true" />
                </button>
              </div>

              {/* Links */}
              {/* Why RiteWipe first */}
              <div className="space-y-6 border-b border-gray-200 px-4 py-6">
                {navigation.pages
                  .filter((page) => page.name === 'Why RiteWipe')
                  .map((page) => (
                    <div key={page.name} className="flow-root">
                      <NavLink
                        to={`/${page.href}`}
                        className="-m-2 block p-2 font-medium text-gray-900 hover:no-underline"
                        onClick={() => setOpen(false)}
                      >
                        {page.name}
                      </NavLink>
                    </div>
                  ))}
              </div>

              {/* Resources dropdown */}
              <Tab.Group as="div" className="mt-2">
                <div className="border-b-2 border-blue-600">
                  <Tab.List className="-mb-px flex px-4">
                    {navigation.categories.map((category) => (
                      <Tab
                        key={category.name}
                        className={({selected}) =>
                          classNames(
                            selected
                              ? 'border-blue-600 text-blue-600'
                              : 'border-transparent text-gray-900',
                            'whitespace-nowrap border-b-0 px-1 py-4 text-base font-medium focus:outline-none text-left',
                          )
                        }
                      >
                        {category.name}
                      </Tab>
                    ))}
                  </Tab.List>
                </div>
                <Tab.Panels as={Fragment}>
                  {navigation.categories.map((category) => (
                    <Tab.Panel
                      key={category.name}
                      className="space-y-10 px-4 pb-8 pt-10"
                    >
                      {category.sections.map((section) => (
                        <div key={section.name}>
                          {/* <p
                            id={`${category.id}-${section.id}-heading-mobile`}
                            className="font-medium text-gray-900"
                          >
                            {section.name}
                          </p> */}
                          <ul
                            role="list"
                            aria-labelledby={`${category.id}-${section.id}-heading-mobile`}
                            className="flex flex-col space-y-6"
                          >
                            {section.items.map((item) => (
                              <li key={item.name} className="flow-root">
                                <NavLink
                                  to={`/${item.href}`}
                                  className="-m-2 block p-2 text-gray-500 hover:no-underline"
                                  onClick={() => setOpen(false)}
                                >
                                  {item.name}
                                </NavLink>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </Tab.Panel>
                  ))}
                </Tab.Panels>
              </Tab.Group>

              {/* Remaining pages */}
              <div className="space-y-6 border-t border-gray-200 px-4 py-6">
                {navigation.pages
                  .filter((page) => page.name !== 'Why RiteWipe')
                  .map((page) => (
                    <div key={page.name} className="flow-root">
                      <NavLink
                        to={`/${page.href}`}
                        className="-m-2 block p-2 font-medium text-gray-900 hover:no-underline"
                        onClick={() => setOpen(false)}
                      >
                        {page.name}
                      </NavLink>
                    </div>
                  ))}
              </div>

              <div className="space-y-6 border-t border-gray-200 px-4 py-6">
                <div className="flow-root">
                  <NavLink
                    to="/account/login"
                    className="-m-2 block p-2 font-medium text-gray-900 hover:no-underline"
                    onClick={() => setOpen(false)}
                  >
                    Sign in
                  </NavLink>
                </div>
                <div className="flow-root">
                  <NavLink
                    to="/account/register"
                    className="-m-2 block p-2 font-medium text-gray-900 hover:no-underline"
                    onClick={() => setOpen(false)}
                  >
                    Create account
                  </NavLink>
                </div>
              </div>
            </Dialog.Panel>
          </Transition.Child>
        </div>
      </Dialog>
    </Transition.Root>
  );
}

function SearchAside({
  open,
  setOpen,
}: {
  open: boolean;
  setOpen: (open: boolean) => void;
}) {
  return (
    <Transition.Root show={open} as={Fragment}>
      <Dialog as="div" className="relative z-40" onClose={setOpen}>
        <Transition.Child
          as={Fragment}
          enter="ease-in-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in-out duration-300"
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
                    <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-6">
                      <div className="flex items-start justify-between">
                        <Dialog.Title className="text-lg font-medium text-gray-900 sm:text-xl">
                          Search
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
                      <div className="mt-4 text-center">
                        <PredictiveSearchForm>
                          {({fetchResults, inputRef}) => (
                            <>
                              <div className="py-2 flex items-center gap-1">
                                <label
                                  htmlFor="search-field"
                                  className="sr-only"
                                >
                                  Search
                                </label>
                                <MagnifyingGlassIcon
                                  className="w-5 h-5 text-gray-400"
                                  aria-hidden="true"
                                />
                                <input
                                  id="search-field"
                                  className="block h-full w-full border-0 py-0 pr-0 text-gray-900 placeholder:text-gray-400 bg-transparent focus:bg-white focus:outline-none sm:text-sm"
                                  placeholder="Search our store..."
                                  type="search"
                                  name="q"
                                  onChange={fetchResults}
                                  onFocus={fetchResults}
                                  ref={inputRef}
                                  spellCheck="false"
                                  autoComplete="off"
                                  autoCorrect="off"
                                />
                                <button type="submit" className="sr-only">
                                  Search
                                </button>
                              </div>
                              <hr />
                            </>
                          )}
                        </PredictiveSearchForm>
                        <PredictiveSearchResults />
                      </div>
                    </div>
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

function CartAside({
  open,
  setOpen,
  cart,
}: {
  open: boolean;
  setOpen: (open: boolean) => void;
  cart: LayoutProps['cart'];
}) {
  return (
    <Await resolve={cart}>
      {(cart) => {
        return <CartMain cart={cart} open={open} setOpen={setOpen} />;
      }}
    </Await>
  );
}
