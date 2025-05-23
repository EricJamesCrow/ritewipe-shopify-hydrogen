import {NavLink, Await} from '@remix-run/react';
import {Fragment, Suspense} from 'react';
import {Dialog, Popover, Tab, Transition} from '@headlessui/react';
import {
  Bars3Icon,
  MagnifyingGlassIcon,
  ShoppingBagIcon,
  XMarkIcon,
  UserIcon,
} from '@heroicons/react/24/outline';
import type {CartApiQueryFragment} from 'storefrontapi.generated';
import type {THeader} from '~/lib/header';
import {Image} from '@shopify/hydrogen-react';

// state management
import useStore from '~/store/useStore';
import {useShallow} from 'zustand/react/shallow';

// components
import {CartMain} from '~/components/Cart';
import {
  PredictiveSearchForm,
  PredictiveSearchResults,
} from '~/components/Search';

const logoData = {
  mobileLogo:
    'https://cdn.shopify.com/s/files/1/0715/4991/files/xandra-mobile-logo.webp',
  desktopLogo:
    'https://cdn.shopify.com/s/files/1/0715/4991/files/xandra-swimwear-logo.webp',
};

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
  navigation,
  cart,
  showDiscount,
}: {
  navigation: LayoutProps['header'];
  cart: LayoutProps['cart'];
  showDiscount: boolean;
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
      <MobileMenuAside
        open={mobileOpen}
        setOpen={setMobileOpen}
        navigation={navigation}
      />
      <SearchAside open={searchOpen} setOpen={setSearchOpen} />
      <CartAside open={cartOpen} setOpen={setCartOpen} cart={cart} />

      <header className="relative bg-white">
        <nav
          aria-label="Top"
          className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8"
        >
          <div className="border-b border-gray-200">
            <div className="h-16 grid grid-cols-3 items-center">
              <button
                type="button"
                className="relative rounded-md bg-white p-2 text-gray-400 lg:hidden"
                onClick={() => setMobileOpen(true)}
              >
                <span className="absolute -inset-0.5" />
                <span className="sr-only">Open menu</span>
                <Bars3Icon className="h-6 w-6" aria-hidden="true" />
              </button>
              {/* Flyout menus */}
              <Popover.Group className="hidden lg:ml-4 lg:block lg:self-stretch">
                <div className="flex h-full space-x-8">
                  <NavLink
                    prefetch="intent"
                    to={`/collections/${navigation.pages[0].href}`}
                    key={navigation.pages[0].name}
                    className="flex items-center text-sm font-medium text-gray-700 hover:text-pink-600 whitespace-nowrap hover:no-underline transition-colors duration-200 ease-out"
                  >
                    {navigation.pages[0].name}
                  </NavLink>

                  {navigation.categories.map((category) => (
                    <Popover key={category.name} className="flex">
                      {({open, close}) => (
                        <>
                          <div className="relative flex">
                            <Popover.Button
                              className={classNames(
                                open
                                  ? 'border-pink-600 text-pink-600'
                                  : 'border-transparent text-gray-700 hover:text-pink-600',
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
                              {/* Presentational element used to render the bottom shadow, if we put the shadow on the actual panel it pokes out the top, so we use this shorter element to hide the top of the shadow */}
                              <div
                                className="absolute inset-0 top-1/2 bg-white shadow"
                                aria-hidden="true"
                              />

                              <div className="relative bg-white">
                                <div className="mx-auto max-w-7xl px-8">
                                  <div className="grid grid-cols-2 gap-x-8 gap-y-10 py-16">
                                    <div className="col-start-2 grid grid-cols-2 gap-x-8">
                                      {category.featured.map((item) => (
                                        <NavLink
                                          onClick={() => close()}
                                          prefetch="intent"
                                          to={`/collections/${item.href}`}
                                          key={item.name}
                                          className="group relative text-base sm:text-sm"
                                        >
                                          <div className="aspect-h-1 aspect-w-1 overflow-hidden bg-gray-100">
                                            <Image
                                              src={item.imageSrc}
                                              alt={item.imageAlt}
                                              width={280}
                                              height={280}
                                              // style={{aspectRatio: '1/1'}}
                                              aspectRatio="1/1"
                                              loading="eager"
                                              className="object-cover object-center"
                                            />
                                          </div>
                                          <div className="mt-6 block font-medium text-gray-900">
                                            <span
                                              className="absolute inset-0 z-10"
                                              aria-hidden="true"
                                            />
                                            {item.name}
                                          </div>
                                          <p
                                            aria-hidden="true"
                                            className="mt-1 group-hover:underline"
                                          >
                                            Shop now
                                          </p>
                                        </NavLink>
                                      ))}
                                    </div>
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
                                                  onClick={() => close()}
                                                  prefetch="intent"
                                                  to={`/collections/${item.href}`}
                                                  className="hover:text-gray-800 hover:underline focus:ring-0"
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
                  <NavLink
                    prefetch="intent"
                    to={`/collections/${navigation.pages[1].href}`}
                    key={navigation.pages[1].name}
                    className="flex items-center text-sm font-medium text-gray-700 hover:text-pink-600 focus:ring-0 hover:no-underline"
                  >
                    {navigation.pages[1].name}
                  </NavLink>
                  <NavLink
                    prefetch="intent"
                    to={`/collections/${navigation.pages[2].href}`}
                    key={navigation.pages[2].name}
                    className="flex items-center text-sm font-medium text-red-400 hover:text-red-500 focus:ring-0 hover:no-underline"
                  >
                    {navigation.pages[2].name}
                  </NavLink>
                </div>
              </Popover.Group>

              {/* <NavLink
                prefetch="intent"
                to="/"
                className="lg:hidden mx-auto focus:ring-0 hover:no-underline"
              >
                <img
                  src={
                    'https://ritewipe.com/wp-content/uploads/2018/03/RiteWipe-Logo-02.png'
                  }
                  alt="RiteWipe Logo"
                  // width={44.84}
                  // height={35.28}
                  className="h-11 w-auto aspect-[1.27]"
                  loading="eager"
                />
              </NavLink> */}

              <NavLink
                prefetch="intent"
                to="/"
                className="mx-auto focus:ring-0 hover:no-underline"
              >
                <img
                  src={
                    'https://ritewipe.com/wp-content/uploads/2018/03/RiteWipe-Logo-02.png'
                  }
                  // height={44}
                  // width={99}
                  alt="RiteWipe Logo"
                  className="h-11 w-auto"
                  loading="eager"
                />
              </NavLink>

              <div className="ml-auto flex items-center">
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
                <div className="flex lg:ml-6">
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
                        <span className="ml-2 text-sm font-medium text-gray-700 group-hover:text-gray-800">
                          0
                        </span>
                      }
                    >
                      <Await resolve={cart}>
                        {(cart) => {
                          return (
                            <span className="ml-2 text-sm font-medium text-gray-700 group-hover:text-gray-800">
                              {cart?.lines.nodes.length}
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
  navigation,
}: {
  open: boolean;
  setOpen: (open: boolean) => void;
  navigation: LayoutProps['header'];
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
              <Tab.Group as="div" className="mt-2">
                <div className="border-b border-gray-200">
                  <Tab.List className="-mb-px flex space-x-8 px-4">
                    {navigation.categories.map((category) => (
                      <Tab
                        key={category.name}
                        className={({selected}) =>
                          classNames(
                            selected
                              ? 'border-pink-600 text-pink-600'
                              : 'border-transparent text-gray-900 focus:ring-0 hover:no-underline',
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
                      className="space-y-10 px-4 pb-8 pt-10"
                    >
                      <div className="grid grid-cols-2 gap-x-4">
                        {category.featured.map((item) => (
                          <div
                            key={item.name}
                            className="group relative text-sm"
                          >
                            <div className="aspect-h-1 aspect-w-1 overflow-hidden bg-gray-100 group-hover:opacity-75">
                              <Image
                                src={item.imageSrc}
                                alt={item.imageAlt}
                                height={127.67}
                                width={127.67}
                                loading="eager"
                                className="object-cover object-center h-full w-full"
                              />
                            </div>
                            <NavLink
                              onClick={() => setOpen(false)}
                              prefetch="intent"
                              to={`/collections/${item.href}`}
                              className="mt-6 block font-medium text-gray-900 hover:no-underline"
                            >
                              <span
                                className="absolute inset-0 z-10"
                                aria-hidden="true"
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
                      {category.sections.map((section) => (
                        <div key={section.name}>
                          <p
                            id={`${category.id}-${section.id}-heading-mobile`}
                            className="font-medium text-gray-900"
                          >
                            {section.name}
                          </p>
                          <ul
                            role="list"
                            aria-labelledby={`${category.id}-${section.id}-heading-mobile`}
                            className="mt-4 flex flex-col gap-4"
                          >
                            {section.items.map((item) => (
                              <li key={item.name} className="flow-root">
                                <NavLink
                                  onClick={() => setOpen(false)}
                                  prefetch="intent"
                                  to={`/collections/${item.href}`}
                                  className="-m-2 block p-2 text-gray-500 hover:no-underline"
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

              <div className="space-y-6 border-t border-gray-200 px-4 py-6">
                {navigation.pages.map((page) => (
                  <div key={page.name} className="flow-root">
                    <NavLink
                      onClick={() => setOpen(false)}
                      prefetch="intent"
                      to={`/collections/${page.href}`}
                      className="-m-2 block p-2 font-medium text-gray-900 hover:no-underline"
                    >
                      {page.name}
                    </NavLink>
                  </div>
                ))}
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
