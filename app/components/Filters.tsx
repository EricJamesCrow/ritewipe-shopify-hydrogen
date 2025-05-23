import {classNames} from '~/lib/tailwind';
import {
  ChevronDownIcon,
  Squares2X2Icon,
  CheckIcon,
} from '@heroicons/react/20/solid';
import {XMarkIcon} from '@heroicons/react/24/outline';
import {Menu, Popover, Transition, Dialog, Disclosure} from '@headlessui/react';
import {Fragment, useState} from 'react';
import type {SetURLSearchParams} from 'react-router-dom';
import * as Checkbox from '@radix-ui/react-checkbox';

// utils
import {toTitleCase} from '~/lib/utils';

export type Filter = {
  id: string;
  label: string;
  values: {
    id: string;
    label: string;
    count: number;
    selected: boolean;
  }[];
  selectedCount: number;
};

export default function Filters({
  isCollection = true,
  filters,
  searchParams,
  setSearchParams,
  newSearchParams,
  showGridView,
  setShowGridView,
}: {
  isCollection?: boolean;
  filters: Filter[];
  searchParams: URLSearchParams;
  setSearchParams: SetURLSearchParams;
  newSearchParams: URLSearchParams;
  showGridView: boolean;
  setShowGridView: (showGridView: boolean) => void;
}) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Transition.Root show={open} as={Fragment}>
        <Dialog as="div" className="relative z-40 sm:hidden" onClose={setOpen}>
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

          {/* <div className="fixed inset-0 z-40 flex">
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
                  <h2 className="text-lg font-medium text-gray-900">Filters</h2>
                  <button
                    type="button"
                    className="-mr-2 flex h-10 w-10 items-center justify-center rounded-md bg-white p-2 text-gray-400"
                    onClick={() => setOpen(false)}
                  >
                    <span className="sr-only">Close menu</span>
                    <XMarkIcon className="h-6 w-6" aria-hidden="true" />
                  </button>
                </div>

                <div className="mt-4">
                  {filters.map((section) => (
                    <Disclosure
                      as="div"
                      key={section.label}
                      className="border-t border-gray-200 px-4 py-6"
                    >
                      {({open}) => (
                        <>
                          <h3 className="-mx-2 -my-3 flow-root">
                            <Disclosure.Button className="flex w-full items-center justify-between bg-white px-2 py-3 text-sm text-gray-400">
                              <span className="font-medium text-gray-900">
                                {section.label}
                              </span>
                              <span className="ml-6 flex items-center">
                                <ChevronDownIcon
                                  className={classNames(
                                    open ? '-rotate-180' : 'rotate-0',
                                    'h-5 w-5 transform',
                                  )}
                                  aria-hidden="true"
                                />
                              </span>
                            </Disclosure.Button>
                          </h3>
                          <Disclosure.Panel className="pt-6">
                            <div className="space-y-6">
                              {section.values.map((option, optionIdx) => (
                                <div
                                  key={option.id}
                                  className="flex items-center"
                                >
                                  <StyledCheckbox
                                    section={section}
                                    option={option}
                                    optionIdx={optionIdx}
                                    searchParams={searchParams}
                                    setSearchParams={setSearchParams}
                                    newSearchParams={newSearchParams}
                                  />
                                  <label
                                    htmlFor={`filter-mobile-${section.id}-${optionIdx}`}
                                    className="ml-3 text-sm text-gray-500"
                                  >
                                    {section.label === 'Product type'
                                      ? `${toTitleCase(option.label)} (${
                                          option.count
                                        })`
                                      : `${option.label} (${option.count})`}
                                  </label>
                                </div>
                              ))}
                            </div>
                          </Disclosure.Panel>
                        </>
                      )}
                    </Disclosure>
                  ))}
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </div> */}
        </Dialog>
      </Transition.Root>
      <section aria-labelledby="filter-heading">
        <h2 id="filter-heading" className="sr-only">
          Filters
        </h2>

        <div className="bg-white pb-4">
          <div className="mx-auto flex max-w-8xl items-center justify-between px-4 sm:px-6 lg:px-8">
            <div className="flex gap-3">
              <SortBy
                setSearchParams={setSearchParams}
                newSearchParams={newSearchParams}
                isCollection={isCollection}
              />
              <button
                onClick={() => setShowGridView(!showGridView)}
                type="button"
                className={`-m-2 p-2 ${
                  showGridView ? 'text-gray-500' : 'text-gray-400'
                } hover:text-gray-500 sm:hidden`}
              >
                <span className="sr-only">View grid</span>
                {showGridView ? (
                  <Squares2X2Icon className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <SquareIcon aria-hidden="true" />
                )}
              </button>
            </div>
            {/* <button
              type="button"
              className="inline-block text-sm font-medium text-gray-700 hover:text-gray-900 sm:hidden"
              onClick={() => setOpen(true)}
            >
              Filters
            </button> */}

            <div className="hidden sm:block">
              <div className="flow-root">
                <Popover.Group className="-mx-4 flex items-center divide-x divide-gray-200">
                  {filters.map((section) => (
                    <Popover
                      key={section.label}
                      className="relative inline-block px-4 text-left"
                    >
                      <Popover.Button className="group inline-flex justify-center text-sm font-medium text-gray-700 hover:text-gray-900">
                        <span>{toTitleCase(section.label)}</span>
                        {section.selectedCount > 0 ? (
                          <span className="ml-1.5 rounded bg-gray-200 px-1.5 py-0.5 text-xs font-semibold tabular-nums text-gray-700">
                            {section.selectedCount}
                          </span>
                        ) : null}
                        <ChevronDownIcon
                          className="-mr-1 ml-1 h-5 w-5 flex-shrink-0 text-gray-400 group-hover:text-gray-500"
                          aria-hidden="true"
                        />
                      </Popover.Button>

                      <Transition
                        as={Fragment}
                        enter="transition ease-out duration-100"
                        enterFrom="transform opacity-0 scale-95"
                        enterTo="transform opacity-100 scale-100"
                        leave="transition ease-in duration-75"
                        leaveFrom="transform opacity-100 scale-100"
                        leaveTo="transform opacity-0 scale-95"
                      >
                        <Popover.Panel className="absolute right-0 z-10 mt-2 origin-top-right rounded-md bg-white p-4 shadow-2xl ring-1 ring-black ring-opacity-5 focus:outline-none">
                          <div className="space-y-4">
                            {section.values.map((option, optionIdx) => (
                              <div
                                key={option.id}
                                className="flex items-center"
                              >
                                <StyledCheckbox
                                  section={section}
                                  option={option}
                                  optionIdx={optionIdx}
                                  searchParams={searchParams}
                                  setSearchParams={setSearchParams}
                                  newSearchParams={newSearchParams}
                                />
                                <label
                                  htmlFor={`filter-${section.id}-${optionIdx}`}
                                  className="ml-3 whitespace-nowrap pr-6 text-sm font-medium text-gray-900"
                                >
                                  {section.label === 'Product type'
                                    ? `${toTitleCase(option.label)} (${
                                        option.count
                                      })`
                                    : `${option.label} (${option.count})`}
                                </label>
                              </div>
                            ))}
                          </div>
                        </Popover.Panel>
                      </Transition>
                    </Popover>
                  ))}
                </Popover.Group>
              </div>
            </div>
          </div>
        </div>

        {/* Active Filters */}
        {/* <div className="bg-gray-100">
          <div className="mx-auto max-w-8xl px-4 py-3 sm:flex sm:items-center sm:px-6 lg:px-8">
            <h3 className="text-sm font-medium text-gray-500">
              Filters
              <span className="sr-only">, active</span>
            </h3>

            <div
              aria-hidden="true"
              className="hidden h-5 w-px bg-gray-300 sm:ml-4 sm:block"
            />

            <div className="mt-2 sm:ml-4 sm:mt-0">
              <div className="-m-1 flex flex-wrap items-center">
                {filters.map((section) => (
                  <div key={section.id}>
                    {section.values
                      .filter((option) => option.selected)
                      .map((option) => (
                        <span
                          key={option.id}
                          className="m-1 inline-flex items-center rounded-full border border-gray-200 bg-white py-1.5 pl-3 pr-2 text-sm font-medium text-gray-900"
                        >
                          <span>
                            {section.label === 'Product type'
                              ? `${toTitleCase(option.label)}`
                              : `${option.label}`}
                          </span>
                          <button
                            type="button"
                            className="ml-1 inline-flex h-4 w-4 flex-shrink-0 rounded-full p-1 text-gray-400 hover:bg-gray-200 hover:text-gray-500"
                            onClick={() => {
                              if (section.id === 'filter.v.availability') {
                                newSearchParams.delete(
                                  section.id,
                                  option.id.split('.').pop(),
                                );
                              } else {
                                newSearchParams.delete(
                                  section.id,
                                  option.label,
                                );
                              }

                              // Remove the "direction" and "cursor" parameters
                              newSearchParams.delete('direction');
                              newSearchParams.delete('cursor');

                              setSearchParams(newSearchParams);
                            }}
                          >
                            <span className="sr-only">
                              Remove filter for {option.label}
                            </span>
                            <svg
                              className="h-2 w-2"
                              stroke="currentColor"
                              fill="none"
                              viewBox="0 0 8 8"
                            >
                              <path
                                strokeLinecap="round"
                                strokeWidth="1.5"
                                d="M1 1l6 6m0-6L1 7"
                              />
                            </svg>
                          </button>
                        </span>
                      ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div> */}
      </section>
    </>
  );
}

const SquareIcon: React.FC = () => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 512 512"
      height={24}
      width={24}
    >
      <path
        fill="#6B7280"
        d="M416 464H96a48.05 48.05 0 01-48-48V96a48.05 48.05 0 0148-48h320a48.05 48.05 0 0148 48v320a48.05 48.05 0 01-48 48z"
      />
    </svg>
  );
};

type SortByProps = {
  setSearchParams: SetURLSearchParams;
  newSearchParams: URLSearchParams;
  isCollection?: boolean;
};

function SortBy({
  setSearchParams,
  newSearchParams,
  isCollection = true,
}: SortByProps) {
  const sortOptions = isCollection
    ? [
        {name: 'Featured', href: 'manual'},
        {name: 'Best Selling', href: 'best-selling'},
        {name: 'Alphabetically, A-Z', href: 'title-ascending'},
        {name: 'Alphabetically, Z-A', href: 'title-descending'},
        {name: 'Price, low to high', href: 'price-ascending'},
        {name: 'Price, high to low', href: 'price-descending'},
        {name: 'Date, old to new', href: 'created-ascending'},
        {name: 'Date, new to old', href: 'created-descending'},
      ]
    : [
        {name: 'Relevance', href: 'relevance'},
        {name: 'Price, low to high', href: 'price-ascending'},
        {name: 'Price, high to low', href: 'price-descending'},
      ];
  const sortParam = newSearchParams.get('sort_by');
  const onSortParam = (param: string) => {
    newSearchParams.set('sort_by', param);
    setSearchParams(newSearchParams);
  };

  return (
    <Menu as="div" className="relative inline-block text-left">
      <div>
        <Menu.Button className="group inline-flex justify-center text-sm font-medium text-gray-700 hover:text-gray-900">
          Sort
          <ChevronDownIcon
            className="-mr-1 ml-1 h-5 w-5 flex-shrink-0 text-gray-400 group-hover:text-gray-500"
            aria-hidden="true"
          />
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
        <Menu.Items className="absolute left-0 z-10 mt-2 w-40 origin-top-left rounded-md bg-white shadow-2xl ring-1 ring-black ring-opacity-5 focus:outline-none">
          <div className="py-1">
            {sortOptions.map((option) => (
              <Menu.Item key={option.name}>
                {({active}) => (
                  <li
                    key={option.href}
                    onClick={() => onSortParam(option.href)}
                    className={classNames(
                      newSearchParams.get('sort_by') === option.href ||
                        (!sortParam && option.href === 'manual') ||
                        (!sortParam && option.href === 'relevance')
                        ? 'font-medium text-gray-900'
                        : 'text-gray-500',
                      active ? 'bg-gray-100' : '',
                      'block px-4 py-2 text-sm cursor-pointer',
                    )}
                  >
                    {option.name}
                  </li>
                )}
              </Menu.Item>
            ))}
          </div>
        </Menu.Items>
      </Transition>
    </Menu>
  );
}

type StyledCheckboxProps = {
  section: any;
  option: any;
  optionIdx: any;
  searchParams: URLSearchParams;
  setSearchParams: SetURLSearchParams;
  newSearchParams: URLSearchParams;
};

const StyledCheckbox: React.FC<StyledCheckboxProps> = ({
  section,
  option,
  optionIdx,
  searchParams,
  setSearchParams,
  newSearchParams,
}) => {
  const label = section.id;
  const id =
    label === 'filter.v.availability'
      ? option.id.split('.').pop()
      : option.label;
  const [checked, setChecked] = useState(
    searchParams.getAll(label).includes(id),
  );

  const handleCheckedChange = (state: boolean) => {
    if (state) {
      newSearchParams.append(label, id);
      setSearchParams(newSearchParams);
      setChecked(state);
      return;
    }
    newSearchParams.delete(label, id);
    setSearchParams(newSearchParams);
    setChecked(state);
  };

  return (
    <Checkbox.Root
      id={`filter-${section.id}-${optionIdx}`}
      name={`${section.id}[]`}
      defaultValue={option.value}
      checked={checked}
      onCheckedChange={handleCheckedChange}
      className={`h-4 w-4 rounded text-white ring-1  ${
        checked ? 'bg-pink-600 ring-pink-500' : 'ring-gray-300'
      }`}
    >
      <Checkbox.Indicator>
        <CheckIcon />
      </Checkbox.Indicator>
    </Checkbox.Root>
  );
};
