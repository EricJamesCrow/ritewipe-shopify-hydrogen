import {NavLink, Await} from '@remix-run/react';
import {Fragment, Suspense, useState} from 'react';
import {Dialog, Popover, Tab, Transition} from '@headlessui/react';
import {
  Bars3Icon,
  MagnifyingGlassIcon,
  ShoppingBagIcon,
  XMarkIcon,
  UserIcon,
  QuestionMarkCircleIcon,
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

type LayoutProps = {
  cart: Promise<CartApiQueryFragment | null>;
  children?: React.ReactNode;
  header: THeader;
  isLoggedIn: Promise<boolean>;
};

function classNames(...classes: string[]) {
  return classes.filter(Boolean).join(' ');
}

const currencies = ['CAD', 'USD', 'AUD', 'EUR', 'GBP'];
const navigation = {
  categories: [
    {
      name: 'Products',
      featured: [
        {
          name: 'The Handpiece Wipe',
          href: '/products/the-handpiece-wipe',
          imageSrc:
            'https://cdn.shopify.com/s/files/1/0934/3519/9809/files/Pouch-Open-Blue-1.jpg',
          imageAlt: 'RiteWipe Handpiece Wipe Product',
        },
        {
          name: 'Blue Dot Technology',
          href: '/blue-dot-technology',
          imageSrc:
            'https://cdn.shopify.com/s/files/1/0934/3519/9809/files/RiteWipe-Handpiece-Images-3840_90.webp',
          imageAlt: 'Blue Dot Technology Feature',
        },
        {
          name: 'Why RiteWipe',
          href: '/why-ritewipe',
          imageSrc:
            'https://cdn.shopify.com/s/files/1/0934/3519/9809/files/RiteWipe-Pouch-Wipe-Blue.webp',
          imageAlt: 'Why Choose RiteWipe',
        },
        {
          name: 'Purchase Now',
          href: '/products/the-handpiece-wipe',
          imageSrc:
            'https://cdn.shopify.com/s/files/1/0934/3519/9809/files/Carton-Large-3840.webp',
          imageAlt: 'Purchase RiteWipe Products',
        },
      ],
    },
    {
      name: 'Resources',
      featured: [
        {
          name: 'About',
          href: '/about',
          imageSrc:
            'https://cdn.shopify.com/s/files/1/0934/3519/9809/files/RiteWipe-Pouch-Hand-desktop-xl-sleeved.webp',
          imageAlt: 'About RiteWipe',
        },
        {
          name: 'Resources',
          href: '/resources',
          imageSrc:
            'https://cdn.shopify.com/s/files/1/0934/3519/9809/files/RiteWipe-Handpiece-Images-3840_90.webp',
          imageAlt: 'RiteWipe Resources',
        },
        {
          name: 'Distributors',
          href: '/distributors',
          imageSrc:
            'https://cdn.shopify.com/s/files/1/0934/3519/9809/files/Mobile-Mockup-2-sleeved.webp',
          imageAlt: 'Find RiteWipe Distributors',
        },
        {
          name: 'Contact',
          href: '/contact',
          imageSrc:
            'https://cdn.shopify.com/s/files/1/0934/3519/9809/files/RiteWipe-Pouch-Hand-desktop-sleeved.webp',
          imageAlt: 'Contact RiteWipe',
        },
      ],
    },
  ],
  pages: [
    {name: 'Why RiteWipe', href: '/why-ritewipe'},
    {name: 'Distributors', href: '/distributors'},
  ],
};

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

      <header className="relative">
        <nav aria-label="Top">
          {/* Main navigation */}
          <div className="bg-white">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="border-b border-gray-200">
                <div className="flex h-16 items-center justify-between">
                  {/* Logo (lg+) */}
                  <div className="hidden lg:flex lg:flex-1 lg:items-center">
                    <NavLink prefetch="intent" to="/">
                      <span className="sr-only">{brandName || 'RiteWipe'}</span>
                      <img
                        alt=""
                        src={
                          desktopLogo ||
                          'https://cdn.shopify.com/s/files/1/0934/3519/9809/files/RiteWipe-Logo-02.png'
                        }
                        className="h-8 w-auto"
                      />
                    </NavLink>
                  </div>

                  <div className="hidden h-full lg:flex">
                    {/* Flyout menus */}
                    <Popover.Group className="inset-x-0 bottom-0 px-4">
                      <div className="flex h-full justify-center space-x-8">
                        {navigation.pages.map((page) => (
                          <NavLink
                            key={page.name}
                            prefetch="intent"
                            to={page.href}
                            className="flex items-center text-sm font-medium text-gray-700 hover:text-gray-800"
                          >
                            {page.name}
                          </NavLink>
                        ))}

                        {navigation.categories.map((category) => (
                          <Popover key={category.name} className="flex">
                            {({open}) => (
                              <>
                                <div className="relative flex">
                                  <Popover.Button
                                    className={classNames(
                                      open
                                        ? 'border-indigo-600 text-indigo-600'
                                        : 'border-transparent text-gray-700 hover:text-gray-800',
                                      'relative z-10 -mb-px flex items-center border-b-2 pt-px text-sm font-medium transition-colors duration-200 ease-out',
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
                                    {/* Presentational element used to render the bottom shadow, if we put the shadow on the actual panel it pokes out the top, so we use this shorter element to hide the top of the shadow */}
                                    <div
                                      aria-hidden="true"
                                      className="absolute inset-0 top-1/2 bg-white shadow-sm"
                                    />

                                    <div className="relative bg-white">
                                      <div className="mx-auto max-w-7xl px-8">
                                        <div className="grid grid-cols-4 gap-x-8 gap-y-10 py-16">
                                          {category.featured.map((item) => (
                                            <div
                                              key={item.name}
                                              className="group relative"
                                            >
                                              <img
                                                alt={item.imageAlt}
                                                src={item.imageSrc}
                                                className="aspect-square w-full rounded-md bg-gray-100 object-cover group-hover:opacity-75"
                                              />
                                              <NavLink
                                                prefetch="intent"
                                                to={item.href}
                                                className="mt-4 block font-medium text-gray-900"
                                              >
                                                <span
                                                  aria-hidden="true"
                                                  className="absolute inset-0 z-10"
                                                />
                                                {item.name}
                                              </NavLink>
                                              <p
                                                aria-hidden="true"
                                                className="mt-1"
                                              >
                                                Shop now
                                              </p>
                                            </div>
                                          ))}
                                        </div>
                                      </div>
                                    </div>
                                  </Popover.Panel>
                                </Transition>
                              </>
                            )}
                          </Popover>
                        ))}
                      </div>
                    </Popover.Group>
                  </div>

                  {/* Mobile menu and search (lg-) */}
                  <div className="flex flex-1 items-center lg:hidden">
                    <button
                      type="button"
                      onClick={() => setMobileOpen(true)}
                      className="-ml-2 rounded-md bg-white p-2 text-gray-400"
                    >
                      <span className="sr-only">Open menu</span>
                      <Bars3Icon aria-hidden="true" className="h-6 w-6" />
                    </button>

                    {/* Search */}
                    <button
                      onClick={() => setSearchOpen(true)}
                      className="ml-2 p-2 text-gray-400 hover:text-gray-500"
                    >
                      <span className="sr-only">Search</span>
                      <MagnifyingGlassIcon
                        aria-hidden="true"
                        className="h-6 w-6"
                      />
                    </button>
                  </div>

                  {/* Logo (lg-) */}
                  <NavLink prefetch="intent" to="/" className="lg:hidden">
                    <span className="sr-only">{brandName || 'RiteWipe'}</span>
                    <img
                      alt=""
                      src={
                        mobileLogo ||
                        'https://cdn.shopify.com/s/files/1/0934/3519/9809/files/RiteWipe-Logo-02.png'
                      }
                      className="h-8 w-auto"
                    />
                  </NavLink>

                  <div className="flex flex-1 items-center justify-end">
                    {/* User */}
                    <NavLink
                      prefetch="intent"
                      to="/account"
                      className="hidden lg:flex lg:ml-6"
                    >
                      <div className="p-1 text-gray-400 hover:text-gray-500">
                        <span className="sr-only">Account</span>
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
                    <div className="ml-4 flow-root lg:ml-6">
                      <button
                        onClick={() => setCartOpen(true)}
                        className="group -m-2 flex items-center p-2"
                      >
                        <ShoppingBagIcon
                          aria-hidden="true"
                          className="h-6 w-6 shrink-0 text-gray-400 group-hover:text-gray-500"
                        />
                        <Suspense
                          fallback={
                            <span className="ml-2 text-sm font-medium text-gray-700 group-hover:text-gray-800">
                              0
                            </span>
                          }
                        >
                          <Await resolve={cart}>
                            {(cart) => {
                              return (
                                <span className="ml-2 text-sm font-medium text-gray-700 group-hover:text-gray-800">
                                  {cart?.lines.nodes.length || 0}
                                </span>
                              );
                            }}
                          </Await>
                        </Suspense>
                        <span className="sr-only">items in cart, view bag</span>
                      </button>
                    </div>
                  </div>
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
            <Dialog.Panel className="relative flex w-full max-w-xs flex-col overflow-y-auto bg-white pb-12 shadow-xl">
              <div className="flex px-4 pt-5 pb-2">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="relative -m-2 inline-flex items-center justify-center rounded-md p-2 text-gray-400"
                >
                  <span className="absolute -inset-0.5" />
                  <span className="sr-only">Close menu</span>
                  <XMarkIcon aria-hidden="true" className="h-6 w-6" />
                </button>
              </div>

              {/* Links */}
              <div className="space-y-6 border-t border-gray-200 px-4 py-6 mt-2">
                {navigation.pages.map((page) => (
                  <div key={page.name} className="flow-root">
                    <NavLink
                      onClick={() => setOpen(false)}
                      prefetch="intent"
                      to={page.href}
                      className="-m-2 block p-2 font-medium text-gray-900"
                    >
                      {page.name}
                    </NavLink>
                  </div>
                ))}
              </div>

              <Tab.Group as="div" className="mt-2">
                <div className="border-b border-gray-200">
                  <Tab.List className="-mb-px flex space-x-8 px-4">
                    {navigation.categories.map((category) => (
                      <Tab
                        key={category.name}
                        className={({selected}) =>
                          classNames(
                            selected
                              ? 'border-indigo-600 text-indigo-600'
                              : 'border-transparent text-gray-900',
                            'flex-1 whitespace-nowrap border-b-2 px-1 py-4 text-base font-medium',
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
                      className="space-y-12 px-4 py-6"
                    >
                      <div className="grid grid-cols-2 gap-x-4 gap-y-10">
                        {category.featured.map((item) => (
                          <div key={item.name} className="group relative">
                            <img
                              alt={item.imageAlt}
                              src={item.imageSrc}
                              className="aspect-square w-full rounded-md bg-gray-100 object-cover group-hover:opacity-75"
                            />
                            <NavLink
                              prefetch="intent"
                              to={item.href}
                              className="mt-6 block text-sm font-medium text-gray-900"
                            >
                              <span
                                aria-hidden="true"
                                className="absolute inset-0 z-10"
                              />
                              {item.name}
                            </NavLink>
                            <p
                              aria-hidden="true"
                              className="mt-1 text-sm text-gray-500"
                            >
                              Shop now
                            </p>
                          </div>
                        ))}
                      </div>
                    </Tab.Panel>
                  ))}
                </Tab.Panels>
              </Tab.Group>

              <div className="space-y-6 border-t border-gray-200 px-4 py-6">
                <div className="flow-root">
                  <NavLink
                    onClick={() => setOpen(false)}
                    prefetch="intent"
                    to="/account/register"
                    className="-m-2 block p-2 font-medium text-gray-900"
                  >
                    Create an account
                  </NavLink>
                </div>
                <div className="flow-root">
                  <NavLink
                    onClick={() => setOpen(false)}
                    prefetch="intent"
                    to="/account/login"
                    className="-m-2 block p-2 font-medium text-gray-900"
                  >
                    Sign in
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
      <Dialog
        as="div"
        className="relative z-40"
        onClose={() => {
          setOpen(false);
        }}
      >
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
            enterFrom="translate-x-full"
            enterTo="translate-x-0"
            leave="transition ease-in-out duration-300 transform"
            leaveFrom="translate-x-0"
            leaveTo="translate-x-full"
          >
            <Dialog.Panel className="relative ml-auto flex h-full w-full max-w-xs flex-col overflow-y-auto bg-white py-4 pb-12 shadow-xl">
              <div className="flex items-center justify-between px-4">
                <h2 className="text-lg font-medium text-gray-900">Search</h2>
                <button
                  type="button"
                  className="relative -mr-2 flex h-10 w-10 items-center justify-center rounded-md bg-white p-2 text-gray-400"
                  onClick={() => setOpen(false)}
                >
                  <span className="absolute -inset-0.5" />
                  <span className="sr-only">Close panel</span>
                  <XMarkIcon className="h-6 w-6" aria-hidden="true" />
                </button>
              </div>

              {/* Search */}
              <div className="mt-4 border-t border-gray-200">
                <div className="p-4">
                  <PredictiveSearchForm>
                    {({fetchResults, inputRef}) => (
                      <div className="relative">
                        <input
                          name="q"
                          type="search"
                          autoComplete="off"
                          placeholder="Search products..."
                          ref={inputRef}
                          onChange={fetchResults}
                          className="block w-full rounded-md border-0 py-2 pr-10 text-gray-900 ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                        />
                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
                          <MagnifyingGlassIcon
                            className="h-5 w-5 text-gray-400"
                            aria-hidden="true"
                          />
                        </div>
                      </div>
                    )}
                  </PredictiveSearchForm>
                </div>
              </div>

              <div className="px-4">
                <PredictiveSearchResults />
              </div>
            </Dialog.Panel>
          </Transition.Child>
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
    <Transition.Root show={open} as={Fragment}>
      <Dialog as="div" className="relative z-40" onClose={setOpen}>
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
            enterFrom="translate-x-full"
            enterTo="translate-x-0"
            leave="transition ease-in-out duration-300 transform"
            leaveFrom="translate-x-0"
            leaveTo="translate-x-full"
          >
            <Dialog.Panel className="relative ml-auto flex h-full w-full max-w-md flex-col overflow-y-auto bg-white py-4 pb-12 shadow-xl">
              <div className="flex items-center justify-between px-4">
                <h2 className="text-lg font-medium text-gray-900">
                  Shopping cart
                </h2>
                <button
                  type="button"
                  className="relative -mr-2 flex h-10 w-10 items-center justify-center rounded-md bg-white p-2 text-gray-400"
                  onClick={() => setOpen(false)}
                >
                  <span className="absolute -inset-0.5" />
                  <span className="sr-only">Close panel</span>
                  <XMarkIcon className="h-6 w-6" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-8">
                <div className="flow-root">
                  <Suspense fallback={<p>Loading cart...</p>}>
                    <Await resolve={cart}>
                      {(cart) => {
                        return (
                          <CartMain cart={cart} open={open} setOpen={setOpen} />
                        );
                      }}
                    </Await>
                  </Suspense>
                </div>
              </div>
            </Dialog.Panel>
          </Transition.Child>
        </div>
      </Dialog>
    </Transition.Root>
  );
}
