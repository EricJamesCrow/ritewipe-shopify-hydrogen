import {NavLink, Await} from '@remix-run/react';
import {Fragment, Suspense} from 'react';
import {Dialog, Popover, Transition} from '@headlessui/react';
import {
  Bars3Icon,
  MagnifyingGlassIcon,
  ShoppingBagIcon,
  XMarkIcon,
  UserIcon,
} from '@heroicons/react/24/outline';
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

// Logo data will be provided via props from environment variables

type LayoutProps = {
  cart: Promise<CartApiQueryFragment | null>;
  children?: React.ReactNode;
  header: THeader;
  isLoggedIn: Promise<boolean>;
};

function classNames(...classes: string[]): string {
  return classes.filter(Boolean).join(' ');
}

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

  return (
    <div className="bg-white sticky top-0 z-40">
      <MobileMenuAside open={mobileOpen} setOpen={setMobileOpen} />
      <SearchAside open={searchOpen} setOpen={setSearchOpen} />
      <CartAside open={cartOpen} setOpen={setCartOpen} cart={cart} />

      <header className="relative bg-white">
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
              <Popover.Group className="hidden lg:ml-8 lg:block lg:self-stretch">
                <div className="flex h-full space-x-8">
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
                                'relative z-10 -mb-px flex items-center border-b-2 pt-px text-sm font-medium transition-colors duration-200 ease-out focus:outline-none focus:ring-0',
                              )}
                            >
                              {category.name}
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
                                <div className="mx-auto max-w-7xl px-8">
                                  <div className="grid grid-cols-2 gap-x-8 gap-y-10 py-16">
                                    <div className="row-start-1 grid grid-cols-3 gap-x-8 gap-y-10 text-sm">
                                      {category.sections.map((section) => (
                                        <div key={section.name}>
                                          <p
                                            id={`${section.name}-heading`}
                                            className="font-medium text-gray-900"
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

                  {navigation.pages.map((page) => (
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
                className="hidden lg:block mx-auto focus:ring-0 hover:no-underline"
              >
                <img
                  src={
                    desktopLogo ||
                    'https://cdn.shopify.com/s/files/1/0934/3519/9809/files/RiteWipe-Logo-02.png'
                  }
                  // height={44}
                  // width={99}
                  alt={`${brandName || 'RiteWipe'} Logo`}
                  className="h-11 w-auto"
                  loading="eager"
                />
              </NavLink>

              <div className="ml-auto flex items-center lg:ml-auto">
                {/* User*/}
                <NavLink
                  prefetch="intent"
                  to="/account"
                  className="hidden lg:flex lg:ml-6"
                >
                  <div className="p-1 text-gray-400 hover:text-gray-500">
                    <span className="sr-only">Sign in</span>
                    <UserIcon className="h-6 w-6" aria-hidden="true" />
                  </div>
                </NavLink>

                {/* Search */}
                <div className="hidden lg:flex lg:ml-6">
                  <button
                    className="p-1 text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-0"
                    onClick={() => setSearchOpen(true)}
                  >
                    <span className="sr-only">Search</span>
                    <MagnifyingGlassIcon
                      className="h-6 w-6"
                      aria-hidden="true"
                    />
                  </button>
                </div>

                {/* Cart */}
                <div className="flow-root lg:ml-6">
                  <button
                    className="group flex items-center p-1 focus:outline-none focus:ring-0 relative"
                    onClick={() => setCartOpen(true)}
                  >
                    <span className="sr-only">View cart</span>
                    <ShoppingBagIcon
                      className="h-6 w-6 text-gray-400 group-hover:text-gray-500"
                      aria-hidden="true"
                    />
                    <Suspense
                      fallback={
                        <span className="ml-2 text-sm font-medium text-gray-700 group-hover:text-gray-800 lg:inline hidden">
                          0
                        </span>
                      }
                    >
                      <Await resolve={cart}>
                        {(cart) => {
                          return (
                            <span className="ml-2 text-sm font-medium text-gray-700 group-hover:text-gray-800 lg:inline hidden">
                              {cart?.lines?.nodes?.length || 0}
                            </span>
                          );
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
}: {
  open: boolean;
  setOpen: (open: boolean) => void;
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
            <Dialog.Panel className="relative flex w-full max-w-xs flex-col overflow-y-auto bg-white pb-12 shadow-xl focus:ring-0 hover:no-underline">
              <div className="flex px-4 pb-2 pt-5">
                <button
                  type="button"
                  className="relative -m-2 inline-flex items-center justify-center rounded-md p-2 text-gray-400"
                  onClick={() => setOpen(false)}
                >
                  <span className="absolute -inset-0.5" />
                  <span className="sr-only">Close menu</span>
                  <XMarkIcon
                    className="h-6 w-6 focus:ring-0 hover:no-underline "
                    aria-hidden="true"
                  />
                </button>
              </div>

              {/* Links */}
              <div className="space-y-6 border-t border-gray-200 px-4 py-6 mt-2">
                <div className="flow-root">
                  <NavLink
                    onClick={() => setOpen(false)}
                    prefetch="intent"
                    to="/about"
                    className="-m-2 block p-2 font-medium text-gray-900 hover:no-underline"
                  >
                    About
                  </NavLink>
                </div>
                <div className="flow-root">
                  <NavLink
                    onClick={() => setOpen(false)}
                    prefetch="intent"
                    to="/blue-dot-technology"
                    className="-m-2 block p-2 font-medium text-gray-900 hover:no-underline"
                  >
                    Blue Dot Technology
                  </NavLink>
                </div>
                <div className="flow-root">
                  <NavLink
                    onClick={() => setOpen(false)}
                    prefetch="intent"
                    to="/resources"
                    className="-m-2 block p-2 font-medium text-gray-900 hover:no-underline"
                  >
                    Resources
                  </NavLink>
                </div>

                <div className="flow-root">
                  <NavLink
                    onClick={() => setOpen(false)}
                    prefetch="intent"
                    to="/distributors"
                    className="-m-2 block p-2 font-medium text-gray-900 hover:no-underline"
                  >
                    Distributors
                  </NavLink>
                </div>
                <div className="flow-root">
                  <NavLink
                    onClick={() => setOpen(false)}
                    prefetch="intent"
                    to="/products/the-handpiece-wipe"
                    className="-m-2 block p-2 font-medium text-gray-900 hover:no-underline"
                  >
                    Purchase Now
                  </NavLink>
                </div>
              </div>

              <div className="space-y-6 border-t border-gray-200 px-4 py-6">
                <div className="flow-root">
                  <NavLink
                    onClick={() => setOpen(false)}
                    prefetch="intent"
                    to="/account/login"
                    className="-m-2 block p-2 font-medium text-gray-900 hover:no-underline"
                  >
                    Sign in
                  </NavLink>
                </div>
                <div className="flow-root">
                  <NavLink
                    onClick={() => setOpen(false)}
                    prefetch="intent"
                    to="/account/register"
                    className="-m-2 block p-2 font-medium text-gray-900 hover:no-underline"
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
