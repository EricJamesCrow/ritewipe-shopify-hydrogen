import { useState, Fragment } from 'react';
import { Dialog, Transition } from '@headlessui/react'
import { XMarkIcon } from '@heroicons/react/24/outline'

// lib
import {classNames} from '~/lib/tailwind';

type SizingChartMap = {
    [key: string]: React.ElementType;
};

const sizingChartMap: SizingChartMap = {
    'Elan': ElanSizingChart,
    'Malai': MalaiSizingChart,
    'Indah': IndahSizingChart,
    'peixoto': PeixotoSizingChart,
    'Lise Charmel': LiseCharmelSizingChart,
    'Sea Level': SeaLevelSizingChart,
    'Beach Riot': BeachRiotSizingChart,
    'L Space': LSpaceSizingChart,
    'agua bendita': AguaBenditaSizingChart,
    'gaya': GayaSizingChart,
    'Palmacea': PalmaceaSizingChart,
}

export default function SizingChart({ brand }: { brand: string }) {
    const [open, setOpen] = useState(false);
    const handleOpen: React.MouseEventHandler<HTMLButtonElement> = (e) => {
        e.preventDefault();
        setOpen(true);
      }
    const SizingChartComponent = sizingChartMap[brand];
    if(!SizingChartComponent) return null;

    return (
    <>
        <SizingChartComponent open={open} setOpen={setOpen} />
        <button onClick={handleOpen} className="text-sm font-medium text-pink-600 hover:text-pink-500" >
            See sizing chart
        </button>
    </>
    )
}

function ElanSizingChart({
    open,
    setOpen
}: {
    open: boolean,
    setOpen: React.Dispatch<React.SetStateAction<boolean>>
}) {
    const elanSizingDataTops = [
      {
        category: 'Size',
        XS: '2-4',
        S: '4-6',
        M: '8-10',
        L: '12-14',
        XL: '16-18',
      },
      {
        category: 'Chest',
        XS: '31-33',
        S: '34-35',
        M: '36-37.5',
        L: '38.5-40',
        XL: '42-43.5',
      },
      {
        category: 'Waist',
        XS: '23-25',
        S: '26-27',
        M: '28-29.5',
        L: '31-32',
        XL: '33-34.5',
      },
      {
        category: 'Hips',
        XS: '33-35',
        S: '36-37',
        M: '39-40.5',
        L: '42-43.5',
        XL: '44.5-46',
      },
    ];
    const elanSizingDataBottoms = [
      {
          category: 'Size',
          XS: '2-4',
          S: '4-6',
          M: '8-10',
          L: '12-14',
          XL: '16-18',
        },
        {
          category: 'Waist',
          XS: '21-23',
          S: '26-27',
          M: '28-29.5',
          L: '31-32',
          XL: '33-35',
        },
        {
          category: 'Hips',
          XS: '33-35',
          S: '36-37',
          M: '39-40.5',
          L: '42-43.5',
          XL: '43-45',
        },
        {
          category: 'Inseam Jogger',
          XS: '26',
          S: '26',
          M: '26',
          L: '26',
          XL: '26',
        },
        {
          category: 'Inseam Pant',
          XS: '32',
          S: '32',
          M: '32',
          L: '32',
          XL: '32',
        },
    ];
    const [selectedTab, setSelectedTab] = useState('Tops');
    const sizingData = selectedTab === 'Tops' ? elanSizingDataTops : elanSizingDataBottoms;
    const tabs = [
      { name: 'Tops'},
      { name: 'Bottoms'},
    ]
    return (
    <Transition appear show={open} as={Fragment}>
        <Dialog as="div" className="relative z-40" onClose={setOpen}>
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black/25" />
          </Transition.Child>

          <div className="fixed inset-0 overflow-y-auto">
            <div className="flex h-full sm:min-h-full items-center justify-center sm:p-4 text-center">
              <Transition.Child
                as={Fragment}
                enter="ease-out duration-300"
                enterFrom="opacity-0 scale-95"
                enterTo="opacity-100 scale-100"
                leave="ease-in duration-200"
                leaveFrom="opacity-100 scale-100"
                leaveTo="opacity-0 scale-95"
              >
                <Dialog.Panel className="h-full sm:h-auto w-full max-w-2xl transform overflow-hidden sm:rounded-2xl bg-white p-6 text-left align-middle shadow-xl transition-all">
                  <div className="flex items-start justify-between">
                    <div>
                        <Dialog.Title
                        as="h3"
                        className="text-xl font-bold tracking-tight text-gray-900"
                        >
                        Sizing Chart
                        </Dialog.Title>
                        <span className="text-gray-500 font-medium">Elan</span>
                    </div>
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

                  {/* Tabs */}
                  <div className="mt-2">
                    <div className="sm:hidden">
                        <label htmlFor="tabs" className="sr-only">
                        Select a tab
                        </label>
                        <select
                        id="tabs"
                        name="tabs"
                        className="mt-2 block w-full rounded-md border-0 py-1.5 pl-3 pr-10 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-pink-500 sm:text-sm sm:leading-6 focus:outline-none"
                        value={selectedTab}
                        onChange={(e) => setSelectedTab(e.target.value)}
                        >
                        {tabs.map((tab) => (
                            <option key={tab.name}>{tab.name}</option>
                        ))}
                        </select>
                    </div>
                    <div className="hidden sm:block">
                        <div className="">
                            <nav className="-mb-px flex" aria-label="Tabs">
                                {tabs.map((tab) => (
                                    <button
                                    onClick={() => setSelectedTab(tab.name)}
                                    key={tab.name}
                                    className={classNames(
                                    tab.name === selectedTab
                                        ? 'border-pink-500 text-pink-600'
                                        : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700',
                                    'w-32 border-b-2 py-2 px-1 text-center text-sm font-medium'
                                    )}
                                    aria-current={tab.name === selectedTab ? 'page' : undefined}
                                    >
                                        {tab.name}
                                    </button>
                                ))}
                            </nav>
                        </div>
                    </div>
                  </div>

                  {/* Table */}
                  <div className="">
                    <div className="align-middle min-w-full overflow-x-auto">
                        <div className="">
                            <table className="min-w-full text-center">
                                <thead className="border-b">
                                    <tr>
                                    <th scope="col" className="text-sm font-semibold px-6 py-4"/>
                                    <th scope="col" className="text-sm font-semibold px-6 py-4">XS</th>
                                    <th scope="col" className="text-sm font-semibold px-6 py-4">S</th>
                                    <th scope="col" className="text-sm font-semibold px-6 py-4">M</th>
                                    <th scope="col" className="text-sm font-semibold px-6 py-4">L</th>
                                    <th scope="col" className="text-sm font-semibold px-6 py-4">XL</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {sizingData.map((row) => (
                                    <tr key={row.category} className="text-sm">
                                        <td className="px-6 py-4 font-semibold text-left w-[95.66px]">{row.category}</td>
                                        <td className="px-6 py-4 text-gray-900 min-w-24">{row.XS}</td>
                                        <td className="px-6 py-4 text-gray-900 min-w-24">{row.S}</td>
                                        <td className="px-6 py-4 text-gray-900 min-w-24">{row.M}</td>
                                        <td className="px-6 py-4 text-gray-900 min-w-24">{row.L}</td>
                                        <td className="px-6 py-4 text-gray-900 min-w-24">{row.XL}</td>
                                    </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                  </div>

                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </Dialog>
    </Transition>
    )
}

function MalaiSizingChart({
  open,
  setOpen
}: {
  open: boolean,
  setOpen: React.Dispatch<React.SetStateAction<boolean>>
}) {
  const sizingData = [
    {
      category: 'Cup',
      S: '32B-34A',
      M: '32C-34B',
      L: '34C-36C',
    },
    {
      category: 'Waist',
      S: '23.5-25',
      M: '26-27',
      L: '28-30',
    },
    {
      category: 'Hips',
      S: '34-35',
      M: '36-37',
      L: '38-39.5',
    },
  ];
  return (
  <Transition appear show={open} as={Fragment}>
      <Dialog as="div" className="relative z-40" onClose={setOpen}>
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black/25" />
        </Transition.Child>

        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex h-full sm:min-h-full items-center justify-center sm:p-4 text-center">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <Dialog.Panel className="h-full sm:h-auto w-full max-w-2xl transform overflow-hidden sm:rounded-2xl bg-white p-6 text-left align-middle shadow-xl transition-all">
                <div className="flex items-start justify-between">
                  <div>
                      <Dialog.Title
                      as="h3"
                      className="text-xl font-bold tracking-tight text-gray-900"
                      >
                      Sizing Chart
                      </Dialog.Title>
                      <span className="text-gray-500 font-medium">Malai</span>
                  </div>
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

                {/* Table */}
                <div className="">
                  <div className="align-middle min-w-full overflow-x-auto">
                      <div className="">
                          <table className="min-w-full text-center">
                              <thead className="border-b">
                                  <tr>
                                  <th scope="col" className="text-sm font-semibold px-6 py-4">Size</th>
                                  <th scope="col" className="text-sm font-semibold px-6 py-4">S</th>
                                  <th scope="col" className="text-sm font-semibold px-6 py-4">M</th>
                                  <th scope="col" className="text-sm font-semibold px-6 py-4">L</th>
                                  </tr>
                              </thead>
                              <tbody>
                                  {sizingData.map((row) => (
                                  <tr key={row.category} className="text-sm">
                                      <td className="px-6 py-4 font-semibold">{row.category}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.S}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.M}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.L}</td>
                                  </tr>
                                  ))}
                              </tbody>
                          </table>
                      </div>
                  </div>
                </div>

              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
  </Transition>
  )
}

function IndahSizingChart({
  open,
  setOpen
}: {
  open: boolean,
  setOpen: React.Dispatch<React.SetStateAction<boolean>>
}) {
  const sizingData = [
    {
      size: 'XSMALL',
      body: '0',
      bust: '32-34A',
      waist: '24-25',
      hips: '34-36',
    },
    {
      size: 'SMALL',
      body: '1',
      bust: '32-34B',
      waist: '26-27',
      hips: '36-38',
    },
    {
      size: 'MEDIUM',
      body: '2',
      bust: '34C-36B',
      waist: '28-29',
      hips: '38-40',
    },
    {
      size: 'LARGE',
      body: '3',
      bust: '36D',
      waist: '30-31',
      hips: '40-42',
    },
  ];
  return (
  <Transition appear show={open} as={Fragment}>
      <Dialog as="div" className="relative z-40" onClose={setOpen}>
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black/25" />
        </Transition.Child>

        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex h-full sm:min-h-full items-center justify-center sm:p-4 text-center">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <Dialog.Panel className="h-full sm:h-auto w-full max-w-2xl transform overflow-hidden sm:rounded-2xl bg-white p-6 text-left align-middle shadow-xl transition-all">
                <div className="flex items-start justify-between">
                  <div>
                      <Dialog.Title
                      as="h3"
                      className="text-xl font-bold tracking-tight text-gray-900"
                      >
                      Sizing Chart
                      </Dialog.Title>
                      <span className="text-gray-500 font-medium">Indah</span>
                  </div>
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

                {/* Table */}
                <div className="">
                  <div className="align-middle min-w-full overflow-x-auto">
                      <div className="">
                          <table className="min-w-full text-center">
                              <thead className="border-b">
                                  <tr>
                                  <th scope="col" className="text-sm font-semibold px-6 py-4">Swim & RTW</th>
                                  <th scope="col" className="text-sm font-semibold px-6 py-4">Body</th>
                                  <th scope="col" className="text-sm font-semibold px-6 py-4">Bust</th>
                                  <th scope="col" className="text-sm font-semibold px-6 py-4">Waist</th>
                                  <th scope="col" className="text-sm font-semibold px-6 py-4">Hips</th>
                                  </tr>
                              </thead>
                              <tbody>
                                  {sizingData.map((row) => (
                                  <tr key={row.size} className="text-sm">
                                      <td className="px-6 py-4 text-gray-900">{row.size}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.body}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.bust}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.waist}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.hips}</td>
                                  </tr>
                                  ))}
                              </tbody>
                          </table>
                      </div>
                  </div>
                </div>

              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
  </Transition>
  )
}

function PeixotoSizingChart({
  open,
  setOpen
}: {
  open: boolean,
  setOpen: React.Dispatch<React.SetStateAction<boolean>>
}) {
  const peixotoSizingDataAdult = [
    {
      category: 'Size',
      XS: 'XS',
      S: 'SMALL',
      M: 'MED',
      L: 'LARGE',
      XL: 'XL',
    },
    {
      category: '',
      XS: '31 - 33"',
      S: '33.5 - 36.5"',
      M: '37 - 40"',
      L: '40.5 - 44"',
      XL: '44.5 - 47"',
    },
    {
      category: 'Cup/Bra',
      XS: '32A, 30B, 28C',
      S: '34A, 32B, 30C, 28D',
      M: '36A, 34B, 32C, 30D',
      L: '38A, 36B, 34C, 32D',
      XL: '40A, 38B, 36C, 34D',
    },
    {
      category: '',
      XS: '(0 - 2)',
      S: '(2 - 6)',
      M: '(6 - 8)',
      L: '(8 - 10)',
      XL: '(10 - 12)',
    },
    {
      category: 'Waist',
      XS: '22 - 24"',
      S: '24 - 27.5"',
      M: '28 - 31"',
      L: '31.5 - 35"',
      XL: '35.5 - 38"',
    },
    {
      category: 'Hip',
      XS: '32 - 35"',
      S: '35 - 39"',
      M: '39 - 43"',
      L: '43 - 47"',
      XL: '47 - 49"',
    },
    {
      category: '',
      XS: 'Bahia Cheeky',
      S: 'Skimpy/Latin',
      M: 'Full/American',
      L: 'High Waist Skimpy',
      XL: 'High Waist Full',
    },
  ];
  const peixotoSizingDataKids = [
    {
      category: 'Size 2',
      age: '1 yrs old',
      height: '37"',
      weight: '24 Lbs.',
      chest: '22.8"',
      waist: '18"',
      hip: '23.5"',
    },
    {
      category: 'Size 4',
      age: '2-3 yrs old',
      height: '40"',
      weight: '33 Lbs.',
      chest: '24.4"',
      waist: '20"',
      hip: '25"',
    },
    {
      category: 'Size 6',
      age: '4-5 yrs old',
      height: '43.5"',
      weight: '39 Lbs.',
      chest: '26"',
      waist: '21"',
      hip: '26.6"',
    },
    {
      category: 'Size 8',
      age: '6-7 yrs old',
      height: '47"',
      weight: '52 Lbs.',
      chest: '27.5"',
      waist: '22"',
      hip: '28.4"',
    },
    {
      category: 'Size 10',
      age: '8-9 yrs old',
      height: '52"',
      weight: '67 Lbs.',
      chest: '29"',
      waist: '23"',
      hip: '30"',
    },
    {
      category: 'Size 12',
      age: '10-11 yrs old',
      height: '56.5"',
      weight: '85 Lbs.',
      chest: '31"',
      waist: '24"',
      hip: '31.5"',
    },
    {
      category: 'Size 14',
      age: '12-13 yrs old',
      height: '61"',
      weight: '102.5 Lbs.',
      chest: '32.2"',
      waist: '25"',
      hip: '33.8"',
    },
    {
      category: 'Size 16',
      age: '14-15 yrs old',
      height: '66"',
      weight: '117 Lbs.',
      chest: '33.8"',
      waist: '26.5"',
      hip: '35"',
    },
  ];
  const peixotoAdditionalSizingDataKids = {
    XS: '(2-4)',
    S: '(6-8)',
    M: '(10-12)',
    L: '(14-16)',
  };

  const [selectedTab, setSelectedTab] = useState('Adult');
  const tabs = [
    { name: 'Adult'},
    { name: 'Kids'},
  ]
  return (
  <Transition appear show={open} as={Fragment}>
      <Dialog as="div" className="relative z-40" onClose={setOpen}>
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black/25" />
        </Transition.Child>

        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex h-full sm:min-h-full items-center justify-center sm:p-4 text-center">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <Dialog.Panel className="h-full sm:h-auto w-full max-w-6xl transform overflow-hidden overflow-y-auto sm:rounded-2xl bg-white p-6 text-left align-middle shadow-xl transition-all">
                <div className="flex items-start justify-between">
                  <div>
                      <Dialog.Title
                      as="h3"
                      className="text-xl font-bold tracking-tight text-gray-900"
                      >
                      Sizing Chart
                      </Dialog.Title>
                      <span className="text-gray-500 font-medium">Peixoto</span>
                  </div>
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

                {/* Tabs */}
                <div className="mt-2">
                  <div className="sm:hidden">
                      <label htmlFor="tabs" className="sr-only">
                      Select a tab
                      </label>
                      <select
                      id="tabs"
                      name="tabs"
                      className="mt-2 block w-full rounded-md border-0 py-1.5 pl-3 pr-10 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-pink-500 sm:text-sm sm:leading-6 focus:outline-none"
                      value={selectedTab}
                      onChange={(e) => setSelectedTab(e.target.value)}
                      >
                      {tabs.map((tab) => (
                          <option key={tab.name}>{tab.name}</option>
                      ))}
                      </select>
                  </div>
                  <div className="hidden sm:block">
                      <div className="">
                          <nav className="-mb-px flex" aria-label="Tabs">
                              {tabs.map((tab) => (
                                  <button
                                  onClick={() => setSelectedTab(tab.name)}
                                  key={tab.name}
                                  className={classNames(
                                  tab.name === selectedTab
                                      ? 'border-pink-500 text-pink-600'
                                      : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700',
                                  'w-32 border-b-2 py-2 px-1 text-center text-sm font-medium'
                                  )}
                                  aria-current={tab.name === selectedTab ? 'page' : undefined}
                                  >
                                      {tab.name}
                                  </button>
                              ))}
                          </nav>
                      </div>
                  </div>
                </div>

                {/* Table */}
                <div className="">
                  <div className="align-middle min-w-full overflow-x-auto">
                      <div className="">
                          <table className="min-w-full text-center">
                              {selectedTab === "Kids" && <thead className="border-b">
                                  <tr>
                                    <th scope="col" className="text-sm font-semibold px-6 py-4">Swimwear</th>
                                    <th scope="col" className="text-sm font-semibold px-6 py-4">Age</th>
                                    <th scope="col" className="text-sm font-semibold px-6 py-4">Height In.</th>
                                    <th scope="col" className="text-sm font-semibold px-6 py-4">Weight Lbs.</th>
                                    <th scope="col" className="text-sm font-semibold px-6 py-4">Chest</th>
                                    <th scope="col" className="text-sm font-semibold px-6 py-4">Waist</th>
                                    <th scope="col" className="text-sm font-semibold px-6 py-4">Hips</th>
                                  </tr>
                              </thead>}
                              <tbody>
                                  {selectedTab === "Adult" && peixotoSizingDataAdult.map((row) => (
                                  <tr key={row.category} className="text-sm">
                                      <td className="px-6 py-4 font-semibold">{row.category}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-44">{row.XS}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-44">{row.S}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-44">{row.M}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-44">{row.L}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-44">{row.XL}</td>
                                  </tr>
                                  ))}
                                  {selectedTab === "Kids" && peixotoSizingDataKids.map((row) => (
                                    <tr key={row.category} className="text-sm">
                                      <td className="px-6 py-4 font-semibold">{row.category}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.age}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.height}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.weight}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.chest}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.waist}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.hip}</td>
                                  </tr>))}
                              </tbody>
                          </table>
                      </div>
                  </div>
                </div>

                {selectedTab === "Kids" && (
                  <div className="mt-8">
                    <div className="align-middle min-w-full overflow-x-auto">
                      <div className="">
                        <table className="min-w-full text-center">
                          <thead className="border-b">
                            <tr>
                              <th scope="col" className="text-sm font-semibold px-6 py-4">CLOTHING</th>
                              <th scope="col" className="text-sm font-semibold px-6 py-4">XS</th>
                              <th scope="col" className="text-sm font-semibold px-6 py-4">SMALL</th>
                              <th scope="col" className="text-sm font-semibold px-6 py-4">MED</th>
                              <th scope="col" className="text-sm font-semibold px-6 py-4">LARGE</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr className="text-sm">
                              <td className="px-6 py-4 font-semibold">AGE/SIZE</td>
                              <td className="px-6 py-4 text-gray-900">{peixotoAdditionalSizingDataKids.XS}</td>
                              <td className="px-6 py-4 text-gray-900">{peixotoAdditionalSizingDataKids.S}</td>
                              <td className="px-6 py-4 text-gray-900">{peixotoAdditionalSizingDataKids.M}</td>
                              <td className="px-6 py-4 text-gray-900">{peixotoAdditionalSizingDataKids.L}</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                )}

              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
  </Transition>
  )
}

function LiseCharmelSizingChart({
  open,
  setOpen
}: {
  open: boolean,
  setOpen: React.Dispatch<React.SetStateAction<boolean>>
}) {
  const liseCharmelSizingDataBras = [
    {
      chest: '23/24.5',
      sizeUS: '28',
      sizeFR: '75',
      cupA: '28/29',
      cupB: '29/30',
      cupC: '-',
      cupD: '-',
      cupDD: '-',
      cupDDD: '-',
      cupG: '-',
    },
    {
      chest: '25/26.5',
      sizeUS: '30',
      sizeFR: '80',
      cupA: '30/31',
      cupB: '31/32',
      cupC: '-',
      cupD: '-',
      cupDD: '-',
      cupDDD: '-',
      cupG: '-',
    },
    {
      chest: '27/28.5',
      sizeUS: '32',
      sizeFR: '85',
      cupA: '32/33',
      cupB: '33/34',
      cupC: '34/34.5',
      cupD: '34.5/35.5',
      cupDD: '35.5/36',
      cupDDD: '-',
      cupG: '-',
    },
    {
      chest: '29/30.5',
      sizeUS: '34',
      sizeFR: '90',
      cupA: '34/35',
      cupB: '35/36',
      cupC: '36/36.5',
      cupD: '36.5/37.5',
      cupDD: '37.5/38',
      cupDDD: '38/39',
      cupG: '-',
    },
    {
      chest: '31/32',
      sizeUS: '36',
      sizeFR: '95',
      cupA: '36/37',
      cupB: '37/38',
      cupC: '38/38.5',
      cupD: '38.5/39.5',
      cupDD: '39.5/40',
      cupDDD: '40/41',
      cupG: '-',
    },
    {
      chest: '32.5/34',
      sizeUS: '38',
      sizeFR: '100',
      cupA: '-',
      cupB: '39/40',
      cupC: '40/41',
      cupD: '41/41.5',
      cupDD: '41.5/42',
      cupDDD: '42/43',
      cupG: '43/44',
    },
    {
      chest: '34.5/36',
      sizeUS: '40',
      sizeFR: '105',
      cupA: '-',
      cupB: '41/42',
      cupC: '42/42.5',
      cupD: '42.5/43.5',
      cupDD: '43.5/44',
      cupDDD: '44/45',
      cupG: '45/46',
    },
    {
      chest: '36.5/38',
      sizeUS: '42',
      sizeFR: '110',
      cupA: '-',
      cupB: '43/43.5',
      cupC: '43.5/44.5',
      cupD: '44.5/45.5',
      cupDD: '45.5/46',
      cupDDD: '46/47',
      cupG: '47/48',
    },
    {
      chest: '38.5/40',
      sizeUS: '44',
      sizeFR: '115',
      cupA: '-',
      cupB: '45/45.5',
      cupC: '45.5/46.5',
      cupD: '46.5/47.5',
      cupDD: '47.5/48',
      cupDDD: '48/49',
      cupG: '49/50',
    },
    {
      chest: '41/42',
      sizeUS: '46',
      sizeFR: '120',
      cupA: '-',
      cupB: '47/47.5',
      cupC: '47.5/48.5',
      cupD: '48.5/49',
      cupDD: '49/50',
      cupDDD: '50/51',
      cupG: '51/52',
    },
    {
      chest: '42.5/44',
      sizeUS: '48',
      sizeFR: '125',
      cupA: '-',
      cupB: '49/49.5',
      cupC: '49.5/50.5',
      cupD: '50.5/51',
      cupDD: '51/52',
      cupDDD: '52/53',
      cupG: '53/53.5',
    },
    {
      chest: '44.5/46',
      sizeUS: '50',
      sizeFR: '130',
      cupA: '-',
      cupB: '51/51.5',
      cupC: '51.5/52',
      cupD: '52.5/53',
      cupDD: '53/54',
      cupDDD: '54/55',
      cupG: '55/55.5',
    },
    {
      chest: '46.5/48',
      sizeUS: '52',
      sizeFR: '135',
      cupA: '-',
      cupB: '52/53.5',
      cupC: '53.5/54.5',
      cupD: '54.5/55',
      cupDD: '55/56',
      cupDDD: '56/57',
      cupG: '57/57.5',
    },
  ];
  const liseCharmelSizingDataPanties = [
    {
      hipBand: 'Lise Charmel',
      a: 'T0/T36',
      b: 'T1/T38-40',
      c: 'T2/T42',
      d: 'T3/T44',
      e: 'T4/T46',
      f: 'T5/T48',
      g: 'T6/T50',
      h: 'T7/T52',
      i: 'T8/T54'
    },
    {
      hipBand: 'Eprise',
      a: 'T36',
      b: 'T38',
      c: 'T40',
      d: 'T42',
      e: 'T44',
      f: 'T46',
      g: 'T48',
      h: 'T50',
      i: 'T52'
    }
  ];
  const liseCharmelSizingDataLoungewear = [
    {
      sizeNumber: '34',
      sizeLetter: 'S',
      waistBand: '23/24.5',
      chestBand: '31/32',
      hipBand: '33/34.5',
    },
    {
      sizeNumber: '36',
      sizeLetter: 'S',
      waistBand: '24.5/26',
      chestBand: '32/34',
      hipBand: '34.5/36',
    },
    {
      sizeNumber: '38',
      sizeLetter: 'M',
      waistBand: '26/27.5',
      chestBand: '34/35.5',
      hipBand: '36/38',
    },
    {
      sizeNumber: '40',
      sizeLetter: 'M',
      waistBand: '27.5/29',
      chestBand: '35.5/37',
      hipBand: '38/39.5',
    },
    {
      sizeNumber: '42',
      sizeLetter: 'L',
      waistBand: '29/31',
      chestBand: '37/38.5',
      hipBand: '39.5/41',
    },
    {
      sizeNumber: '44',
      sizeLetter: 'L',
      waistBand: '31/32',
      chestBand: '38.5/40',
      hipBand: '41/42.5',
    },
    {
      sizeNumber: '46',
      sizeLetter: 'XL',
      waistBand: '32/34',
      chestBand: '40/42',
      hipBand: '42.5/44',
    },
    {
      sizeNumber: '48',
      sizeLetter: 'XL',
      waistBand: '34/35.5',
      chestBand: '42/43.5',
      hipBand: '44/45.5',
    },
    {
      sizeNumber: '50',
      sizeLetter: 'XXL',
      waistBand: '35.5/38.5',
      chestBand: '43.5/45.5',
      hipBand: '45.5/48',
    },
    {
      sizeNumber: '52',
      sizeLetter: 'XXL',
      waistBand: '38.5/42',
      chestBand: '45.5/48',
      hipBand: '48/50.5',
    },
    {
      sizeNumber: '54',
      sizeLetter: '3XL',
      waistBand: '42/45',
      chestBand: '48/50.5',
      hipBand: '50.5/53',
    },
    {
      sizeNumber: '56',
      sizeLetter: '3XL',
      waistBand: '45/48',
      chestBand: '50.5/53',
      hipBand: '53/55',
    },
    {
      sizeNumber: '58',
      sizeLetter: '4XL',
      waistBand: '48/51',
      chestBand: '53/55',
      hipBand: '55/57.5',
    },
    {
      sizeNumber: '60',
      sizeLetter: '4XL',
      waistBand: '51/54.5',
      chestBand: '55/57.5',
      hipBand: '57.5/60',
    },
  ];


  const [selectedTab, setSelectedTab] = useState('Bras');
  const tabs = [
    { name: 'Bras'},
    { name: 'Loungewear'},
    { name: 'Panties'},
  ]
  return (
  <Transition appear show={open} as={Fragment}>
      <Dialog as="div" className="relative z-40" onClose={setOpen}>
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black/25" />
        </Transition.Child>

        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex h-full sm:min-h-full items-center justify-center sm:p-4 text-center">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <Dialog.Panel className="h-full sm:h-auto w-full sm:max-h-[800px] transform overflow-hidden overflow-y-auto sm:rounded-2xl bg-white p-6 text-left align-middle shadow-xl transition-all">
                <div className="flex items-start justify-between">
                  <div>
                      <Dialog.Title
                      as="h3"
                      className="text-xl font-bold tracking-tight text-gray-900"
                      >
                      Sizing Chart
                      </Dialog.Title>
                      <span className="text-gray-500 font-medium">Lise Charmel</span>
                  </div>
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

                {/* Tabs */}
                <div className="mt-2">
                  <div className="sm:hidden">
                      <label htmlFor="tabs" className="sr-only">
                      Select a tab
                      </label>
                      <select
                      id="tabs"
                      name="tabs"
                      className="mt-2 block w-full rounded-md border-0 py-1.5 pl-3 pr-10 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-pink-500 sm:text-sm sm:leading-6 focus:outline-none"
                      value={selectedTab}
                      onChange={(e) => setSelectedTab(e.target.value)}
                      >
                      {tabs.map((tab) => (
                          <option key={tab.name}>{tab.name}</option>
                      ))}
                      </select>
                  </div>
                  <div className="hidden sm:block">
                      <div className="">
                          <nav className="-mb-px flex" aria-label="Tabs">
                              {tabs.map((tab) => (
                                  <button
                                  onClick={() => setSelectedTab(tab.name)}
                                  key={tab.name}
                                  className={classNames(
                                  tab.name === selectedTab
                                      ? 'border-pink-500 text-pink-600'
                                      : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700',
                                  'w-32 border-b-2 py-2 px-1 text-center text-sm font-medium'
                                  )}
                                  aria-current={tab.name === selectedTab ? 'page' : undefined}
                                  >
                                      {tab.name}
                                  </button>
                              ))}
                          </nav>
                      </div>
                  </div>
                </div>

                {/* Table */}
                <div className="">
                  <div className="align-middle min-w-full overflow-x-auto">
                      <div className="">
                          <table className="min-w-full text-center">
                              <thead className="border-b">
                                  {selectedTab === "Bras" && <tr>
                                    <th scope="col" className="text-sm font-semibold px-6 py-4">Under Chest (in.)</th>
                                    <th scope="col" className="text-sm font-semibold px-6 py-4">Size US</th>
                                    <th scope="col" className="text-sm font-semibold px-6 py-4">Size FR</th>
                                    <th scope="col" className="text-sm font-semibold px-6 py-4">Cup A (in.)</th>
                                    <th scope="col" className="text-sm font-semibold px-6 py-4">Cup B (in.)</th>
                                    <th scope="col" className="text-sm font-semibold px-6 py-4">Cup C (in.)</th>
                                    <th scope="col" className="text-sm font-semibold px-6 py-4">Cup D (in.)</th>
                                    <th scope="col" className="text-sm font-semibold px-6 py-4">CUP DD = CUP E (in.)</th>
                                    <th scope="col" className="text-sm font-semibold px-6 py-4">CUP DDD = CUP F (in.)</th>
                                    <th scope="col" className="text-sm font-semibold px-6 py-4">CUP G (in.)</th>
                                  </tr>}
                                  {selectedTab === "Panties" && <tr>
                                    <th scope="col" className="text-sm font-semibold px-6 py-4">Hip Band</th>
                                    <th scope="col" className="text-sm font-semibold px-6 py-4">&lt;36 INCHES</th>
                                    <th scope="col" className="text-sm font-semibold px-6 py-4">36 AT 38 INCHES</th>
                                    <th scope="col" className="text-sm font-semibold px-6 py-4">38 AT 40 INCHES</th>
                                    <th scope="col" className="text-sm font-semibold px-6 py-4">40 AT 42 INCHES</th>
                                    <th scope="col" className="text-sm font-semibold px-6 py-4">42 AT 44 INCHES</th>
                                    <th scope="col" className="text-sm font-semibold px-6 py-4">44 AT 46.5 INCHES</th>
                                    <th scope="col" className="text-sm font-semibold px-6 py-4">46.5 AT 49 INCHES</th>
                                    <th scope="col" className="text-sm font-semibold px-6 py-4">49 AT 52 INCHES</th>
                                    <th scope="col" className="text-sm font-semibold px-6 py-4">52 AT 54.5 INCHES</th>
                                    </tr>}
                                    {selectedTab === "Loungewear" && <tr>
                                    <th scope="col" className="text-sm font-semibold px-6 py-4">Size Number</th>
                                      <th scope="col" className="text-sm font-semibold px-6 py-4">Size</th>
                                      <th scope="col" className="text-sm font-semibold px-6 py-4">Waist Band (in)</th>
                                      <th scope="col" className="text-sm font-semibold px-6 py-4">Chest Band (in)</th>
                                      <th scope="col" className="text-sm font-semibold px-6 py-4">Hip Band (in)</th>
                                      </tr>}
                              </thead>
                              <tbody>
                                  {selectedTab === "Bras" &&
                                    liseCharmelSizingDataBras.map((row) => (
                                    <tr key={row.chest} className="text-sm">
                                        <td className="px-6 py-4 font-semibold">{row.chest}</td>
                                        <td className="px-6 py-4 text-gray-900 min-w-24">{row.sizeUS}</td>
                                        <td className="px-6 py-4 text-gray-900 min-w-24">{row.sizeFR}</td>
                                        <td className="px-6 py-4 text-gray-900 min-w-24">{row.cupA}</td>
                                        <td className="px-6 py-4 text-gray-900 min-w-24">{row.cupB}</td>
                                        <td className="px-6 py-4 text-gray-900 min-w-24">{row.cupC}</td>
                                        <td className="px-6 py-4 text-gray-900 min-w-24">{row.cupD}</td>
                                        <td className="px-6 py-4 text-gray-900 min-w-24">{row.cupDD}</td>
                                        <td className="px-6 py-4 text-gray-900 min-w-24">{row.cupDDD}</td>
                                        <td className="px-6 py-4 text-gray-900 min-w-24">{row.cupG}</td>
                                    </tr>
                                  ))}
                                  {selectedTab === "Panties" &&
                                    liseCharmelSizingDataPanties.map((row) => (
                                      <tr key={row.hipBand} className="text-sm">
                                        <td className="px-6 py-4 font-semibold">{row.hipBand}</td>
                                        <td className="px-6 py-4 text-gray-900 min-w-24">{row.a}</td>
                                        <td className="px-6 py-4 text-gray-900 min-w-24">{row.b}</td>
                                        <td className="px-6 py-4 text-gray-900 min-w-24">{row.c}</td>
                                        <td className="px-6 py-4 text-gray-900 min-w-24">{row.d}</td>
                                        <td className="px-6 py-4 text-gray-900 min-w-24">{row.e}</td>
                                        <td className="px-6 py-4 text-gray-900 min-w-24">{row.f}</td>
                                        <td className="px-6 py-4 text-gray-900 min-w-24">{row.g}</td>
                                        <td className="px-6 py-4 text-gray-900 min-w-24">{row.h}</td>
                                        <td className="px-6 py-4 text-gray-900 min-w-24">{row.i}</td>
                                      </tr>
                                  ))}
                                  {selectedTab === "Loungewear" && liseCharmelSizingDataLoungewear.map((row, index) => (
                                    <tr key={index} className="text-sm">
                                      <td className="px-6 py-4 font-semibold">{row.sizeNumber}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.sizeLetter}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.waistBand}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.chestBand}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.hipBand}</td>
                                    </tr>
                                  ))}
                              </tbody>
                          </table>
                      </div>
                  </div>
                </div>

              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
  </Transition>
  )
}

function SeaLevelSizingChart({
  open,
  setOpen
}: {
  open: boolean,
  setOpen: React.Dispatch<React.SetStateAction<boolean>>
}) {
  const sizingData = [
    {
        category: 'Bust',
        xs: '33"',
        s: '34"',
        m: '36"',
        l: '38"',
        xl: '40"',
        xxl: '42"',
        xxxl: '44"',
    },
    {
        category: 'Underbust',
        xs: '28"',
        s: '29"',
        m: '31"',
        l: '33"',
        xl: '35"',
        xxl: '37"',
        xxxl: '38"',
    },
    {
        category: 'Waist',
        xs: '25"',
        s: '26"',
        m: '28"',
        l: '30"',
        xl: '32"',
        xxl: '34"',
        xxxl: '36"',
    },
    {
        category: 'Hip',
        xs: '37"',
        s: '38"',
        m: '40"',
        l: '42"',
        xl: '44"',
        xxl: '46"',
        xxxl: '47"',
    },
    {
        category: 'D',
        xs: '34.5"',
        s: '35"',
        m: '37"',
        l: '39"',
        xl: '41"',
        xxl: '43"',
        xxxl: '45"',
    },
    {
        category: 'DD',
        xs: '35.5"',
        s: '36"',
        m: '38"',
        l: '40"',
        xl: '42"',
        xxl: '44"',
        xxxl: '46"',
    },
    {
        category: 'E/F',
        xs: '36.5"',
        s: '37.5"',
        m: '39.5"',
        l: '41.5"',
        xl: '43.5"',
        xxl: '45.5"',
        xxxl: '47"',
    },
];
  return (
  <Transition appear show={open} as={Fragment}>
      <Dialog as="div" className="relative z-40" onClose={setOpen}>
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black/25" />
        </Transition.Child>

        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex h-full sm:min-h-full items-center justify-center sm:p-4 text-center">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <Dialog.Panel className="h-full sm:h-auto w-full max-w-4xl transform overflow-hidden sm:rounded-2xl bg-white p-6 text-left align-middle shadow-xl transition-all">
                <div className="flex items-start justify-between">
                  <div>
                      <Dialog.Title
                      as="h3"
                      className="text-xl font-bold tracking-tight text-gray-900"
                      >
                      Sizing Chart
                      </Dialog.Title>
                      <span className="text-gray-500 font-medium">Sea Level</span>
                  </div>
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

                {/* Table */}
                <div className="">
                  <div className="align-middle min-w-full overflow-x-auto">
                      <div className="">
                          <table className="min-w-full text-center">
                              <thead className="border-b">
                                  <tr>
                                    <th scope="col" className="text-sm font-semibold px-6 py-4">US (in)</th>
                                    <th scope="col" className="text-sm font-semibold px-6 py-4">4/XS</th>
                                    <th scope="col" className="text-sm font-semibold px-6 py-4">6/S</th>
                                    <th scope="col" className="text-sm font-semibold px-6 py-4">8/M</th>
                                    <th scope="col" className="text-sm font-semibold px-6 py-4">10/L</th>
                                    <th scope="col" className="text-sm font-semibold px-6 py-4">12/XL</th>
                                    <th scope="col" className="text-sm font-semibold px-6 py-4">14/XXL</th>
                                    <th scope="col" className="text-sm font-semibold px-6 py-4">16/XXXL</th>
                                  </tr>
                              </thead>
                              <tbody>
                                  {sizingData.map((row) => (
                                  <tr key={row.category} className="text-sm">
                                      <td className="px-6 py-4 font-semibold">{row.category}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.xs}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.s}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.m}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.l}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.xl}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.xxl}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.xxxl}</td>
                                  </tr>
                                  ))}
                              </tbody>
                          </table>
                      </div>
                  </div>
                </div>

              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
  </Transition>
  )
}

function BeachRiotSizingChart({
  open,
  setOpen
}: {
  open: boolean,
  setOpen: React.Dispatch<React.SetStateAction<boolean>>
}) {
  const beachRiotSizingDataTops = [
    {
      size: 'XS',
      bust: '31-32',
      underbust: '27-28',
      waist: '23-25',
    },
    {
      size: 'S',
      bust: '32-34',
      underbust: '28-29',
      waist: '25-27',
    },
    {
      size: 'M',
      bust: '34-36',
      underbust: '29-30.5',
      waist: '27-29',
    },
    {
      size: 'L',
      bust: '36-38',
      underbust: '30.5-32.5',
      waist: '27-29',
    },
    {
      size: 'XL',
      bust: '38-40',
      underbust: '32.5-35',
      waist: '31-33',
    },
    {
      size: 'XXL',
      bust: '40-44',
      underbust: '35-37',
      waist: '33-36',
    },
  ];
  const beachRiotSizingDataBottoms = [
    {
      size: 'XS',
      waist: '23-25',
      hips: '34-36',
    },
    {
      size: 'S',
      waist: '25-27',
      hips: '36-38',
    },
    {
      size: 'M',
      waist: '27-29',
      hips: '38-40',
    },
    {
      size: 'L',
      waist: '29-31',
      hips: '40-42',
    },
    {
      size: 'XL',
      waist: '31-33',
      hips: '42-44',
    },
    {
      size: 'XXL',
      waist: '33-36',
      hips: '44-48',
    },
  ];

  const beachRiotSizingDataOnePieces = [
    {
      size: 'XS',
      bust: '31-32',
      waist: '23-25',
      hips: '34-36',
    },
    {
      size: 'S',
      bust: '32-34',
      waist: '25-27',
      hips: '36-38',
    },
    {
      size: 'M',
      bust: '34-36',
      waist: '27-29',
      hips: '38-40',
    },
    {
      size: 'L',
      bust: '36-38',
      waist: '29-31',
      hips: '40-42',
    },
    {
      size: 'XL',
      bust: '38-40',
      waist: '31-33',
      hips: '42-44',
    },
    {
      size: 'XXL',
      bust: '40-44',
      waist: '33-36',
      hips: '44-48',
    },
  ];

  const [selectedTab, setSelectedTab] = useState('Tops');
  const tabs = [
    { name: 'Tops'},
    { name: 'Bottoms'},
    { name: 'One Pieces'},
  ]
  return (
  <Transition appear show={open} as={Fragment}>
      <Dialog as="div" className="relative z-40" onClose={setOpen}>
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black/25" />
        </Transition.Child>

        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex h-full sm:min-h-full items-center justify-center sm:p-4 text-center">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <Dialog.Panel className="h-full sm:h-auto w-full max-w-2xl transform overflow-hidden sm:rounded-2xl bg-white p-6 text-left align-middle shadow-xl transition-all">
                <div className="flex items-start justify-between">
                  <div>
                      <Dialog.Title
                      as="h3"
                      className="text-xl font-bold tracking-tight text-gray-900"
                      >
                      Sizing Chart
                      </Dialog.Title>
                      <div className="flex flex-col">
                        <span className="text-gray-500 font-medium">Beach Riot</span>
                        <span className="text-gray-900 font-medium text-sm">Swimwear</span>
                      </div>
                  </div>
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

                {/* Tabs */}
                <div className="mt-2">
                  <div className="sm:hidden">
                      <label htmlFor="tabs" className="sr-only">
                      Select a tab
                      </label>
                      <select
                      id="tabs"
                      name="tabs"
                      className="mt-2 block w-full rounded-md border-0 py-1.5 pl-3 pr-10 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-pink-500 sm:text-sm sm:leading-6 focus:outline-none"
                      value={selectedTab}
                      onChange={(e) => setSelectedTab(e.target.value)}
                      >
                      {tabs.map((tab) => (
                          <option key={tab.name}>{tab.name}</option>
                      ))}
                      </select>
                  </div>
                  <div className="hidden sm:block">
                      <div className="">
                          <nav className="-mb-px flex" aria-label="Tabs">
                              {tabs.map((tab) => (
                                  <button
                                  onClick={() => setSelectedTab(tab.name)}
                                  key={tab.name}
                                  className={classNames(
                                  tab.name === selectedTab
                                      ? 'border-pink-500 text-pink-600'
                                      : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700',
                                  'w-32 border-b-2 py-2 px-1 text-center text-sm font-medium'
                                  )}
                                  aria-current={tab.name === selectedTab ? 'page' : undefined}
                                  >
                                      {tab.name}
                                  </button>
                              ))}
                          </nav>
                      </div>
                  </div>
                </div>

                {/* Table */}
                <div className="">
                  <div className="align-middle min-w-full overflow-x-auto">
                      <div className="">
                          <table className="min-w-full text-center">
                              <thead className="border-b">
                                  {selectedTab === 'Tops' && <tr>
                                    <th scope="col" className="text-sm font-semibold px-6 py-4">Size</th>
                                    <th scope="col" className="text-sm font-semibold px-6 py-4">Bust</th>
                                    <th scope="col" className="text-sm font-semibold px-6 py-4">Underbust</th>
                                    <th scope="col" className="text-sm font-semibold px-6 py-4">Waist</th>
                                    </tr>}
                                    {selectedTab === 'Bottoms' && <tr>
                                    <th scope="col" className="text-sm font-semibold px-6 py-4">Size</th>
                                    <th scope="col" className="text-sm font-semibold px-6 py-4">Waist</th>
                                    <th scope="col" className="text-sm font-semibold px-6 py-4">Hips</th>
                                    </tr>}
                                    {selectedTab === 'One Pieces' && <tr>
                                    <th scope="col" className="text-sm font-semibold px-6 py-4">Size</th>
                                    <th scope="col" className="text-sm font-semibold px-6 py-4">Bust</th>
                                    <th scope="col" className="text-sm font-semibold px-6 py-4">Waist</th>
                                    <th scope="col" className="text-sm font-semibold px-6 py-4">Hips</th>
                                    </tr>}
                              </thead>
                              <tbody>
                                  {selectedTab === 'Tops' && beachRiotSizingDataTops.map((row) => (
                                    <tr key={row.size} className="text-sm">
                                      <td className="px-6 py-4 font-semibold w-[95.66px]">{row.size}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.bust}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.underbust}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.waist}</td>
                                    </tr>
                                  ))}
                                  {selectedTab === 'Bottoms' && beachRiotSizingDataBottoms.map((row) => (
                                    <tr key={row.size} className="text-sm">
                                      <td className="px-6 py-4 font-semibold w-[95.66px]">{row.size}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.waist}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.hips}</td>
                                    </tr>
                                  ))}
                                  {selectedTab === 'One Pieces' && beachRiotSizingDataOnePieces.map((row) => (
                                    <tr key={row.size} className="text-sm">
                                      <td className="px-6 py-4 font-semibold w-[95.66px]">{row.size}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.bust}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.waist}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.hips}</td>
                                    </tr>
                                  ))}
                              </tbody>
                          </table>
                      </div>
                  </div>
                </div>

              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
  </Transition>
  )
}

function LSpaceSizingChart({
  open,
  setOpen
}: {
  open: boolean,
  setOpen: React.Dispatch<React.SetStateAction<boolean>>
}) {
  const lSpaceSizingDataTops = [
    {
      size: 'Bust',
      xs: '32-33',
      s: '33-34',
      m: '35-36',
      l: '37-38',
      xl: '39-40',
      d: '37-38',
      dd: '38-39',
    },
    {
      size: 'Underbust',
      xs: '25.5-26.5',
      s: '27-28',
      m: '29-30',
      l: '30.5-31.5',
      xl: '32.5-33.5',
      d: '29-30',
      dd: '29-30',
    },
    {
      size: 'Waist',
      xs: '24-25',
      s: '26-27',
      m: '28-29',
      l: '30-31',
      xl: '32-33',
      d: '28-29',
      dd: '28-29',
    },
  ];
  const lSpaceSizingDataBottoms = [
    {
      size: 'Waist',
      xs: '24-25',
      s: '26-27',
      m: '28-29',
      l: '30-31',
      xl: '32-33',
    },
    {
      size: 'Hips',
      xs: '34-35',
      s: '36-37',
      m: '38-39',
      l: '40-41',
      xl: '42-43',
    },
  ];
  const lSpaceSizingDataOnePieces = [
    {
      size: 'Torso Length',
      xs: '56-57',
      s: '58-59',
      m: '59-60',
      l: '60-61',
      xl: '61-62',
    },
    {
      size: 'Bust',
      xs: '32-33',
      s: '34-35',
      m: '35-36',
      l: '37-38',
      xl: '38-39',
    },
    {
      size: 'Waist',
      xs: '24-25',
      s: '26-27',
      m: '27-28',
      l: '28-29',
      xl: '30-31',
    },
    {
      size: 'Hips',
      xs: '34-35',
      s: '36-37',
      m: '37-38',
      l: '39-40',
      xl: '41-42',
    },
  ];
  const lSpaceSizingDataApparel = [
    {
      size: 'Bust',
      xs: '32-33',
      s: '34-35',
      m: '36-37',
      l: '38-39',
      xl: '40-41',
    },
    {
      size: 'Waist',
      xs: '24-25',
      s: '26-27',
      m: '28-29',
      l: '30-31',
      xl: '32-33',
    },
    {
      size: 'Hips',
      xs: '34-35',
      s: '36-37',
      m: '38-39',
      l: '40-41',
      xl: '42-43',
    },
  ];

  const [selectedTab, setSelectedTab] = useState('Tops');
  const tabs = [
    { name: 'Tops'},
    { name: 'Bottoms'},
    { name: 'One Pieces'},
    { name: 'Apparel & Active'},
  ]
  return (
  <Transition appear show={open} as={Fragment}>
      <Dialog as="div" className="relative z-40" onClose={setOpen}>
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black/25" />
        </Transition.Child>

        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex h-full sm:min-h-full items-center justify-center sm:p-4 text-center">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <Dialog.Panel className="h-full sm:h-auto w-full max-w-5xl transform overflow-hidden sm:rounded-2xl bg-white p-6 text-left align-middle shadow-xl transition-all">
                <div className="flex items-start justify-between">
                  <div>
                      <Dialog.Title
                      as="h3"
                      className="text-xl font-bold tracking-tight text-gray-900"
                      >
                      Sizing Chart
                      </Dialog.Title>
                      <span className="text-gray-500 font-medium">L*Space</span>
                  </div>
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

                {/* Tabs */}
                <div className="mt-2">
                  <div className="sm:hidden">
                      <label htmlFor="tabs" className="sr-only">
                      Select a tab
                      </label>
                      <select
                      id="tabs"
                      name="tabs"
                      className="mt-2 block w-full rounded-md border-0 py-1.5 pl-3 pr-10 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-pink-500 sm:text-sm sm:leading-6 focus:outline-none"
                      value={selectedTab}
                      onChange={(e) => setSelectedTab(e.target.value)}
                      >
                      {tabs.map((tab) => (
                          <option key={tab.name}>{tab.name}</option>
                      ))}
                      </select>
                  </div>
                  <div className="hidden sm:block">
                      <div className="">
                          <nav className="-mb-px flex" aria-label="Tabs">
                              {tabs.map((tab) => (
                                  <button
                                  onClick={() => setSelectedTab(tab.name)}
                                  key={tab.name}
                                  className={classNames(
                                  tab.name === selectedTab
                                      ? 'border-pink-500 text-pink-600'
                                      : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700',
                                  'w-32 border-b-2 py-2 px-1 text-center text-sm font-medium'
                                  )}
                                  aria-current={tab.name === selectedTab ? 'page' : undefined}
                                  >
                                      {tab.name}
                                  </button>
                              ))}
                          </nav>
                      </div>
                  </div>
                </div>

                {/* Table */}
                <div className="">
                  <div className="align-middle min-w-full overflow-x-auto">
                      <div className="">
                          <table className="min-w-full text-center">
                              <thead className="border-b">
                                  {selectedTab === 'Tops' && <tr>
                                      <th scope="col" className="text-sm font-semibold px-6 py-4">Size</th>
                                      <th scope="col" className="text-sm font-semibold px-6 py-4">Extra Small</th>
                                      <th scope="col" className="text-sm font-semibold px-6 py-4">Small</th>
                                      <th scope="col" className="text-sm font-semibold px-6 py-4">Medium</th>
                                      <th scope="col" className="text-sm font-semibold px-6 py-4">Large</th>
                                      <th scope="col" className="text-sm font-semibold px-6 py-4">Extra Large</th>
                                      <th scope="col" className="text-sm font-semibold px-6 py-4">D Cup</th>
                                      <th scope="col" className="text-sm font-semibold px-6 py-4">DD Cup</th>
                                    </tr>}
                                    {selectedTab === 'Bottoms' && <tr>
                                      <th scope="col" className="text-sm font-semibold px-6 py-4">Size</th>
                                      <th scope="col" className="text-sm font-semibold px-6 py-4">Extra Small</th>
                                      <th scope="col" className="text-sm font-semibold px-6 py-4">Small</th>
                                      <th scope="col" className="text-sm font-semibold px-6 py-4">Medium</th>
                                      <th scope="col" className="text-sm font-semibold px-6 py-4">Large</th>
                                      <th scope="col" className="text-sm font-semibold px-6 py-4">Extra Large</th>
                                    </tr>}
                                    {selectedTab === 'One Pieces' && <tr>
                                      <th scope="col" className="text-sm font-semibold px-6 py-4">Size</th>
                                      <th scope="col" className="text-sm font-semibold px-6 py-4">Extra Small (4)</th>
                                      <th scope="col" className="text-sm font-semibold px-6 py-4">Small (6)</th>
                                      <th scope="col" className="text-sm font-semibold px-6 py-4">Medium (8)</th>
                                      <th scope="col" className="text-sm font-semibold px-6 py-4">Large (10)</th>
                                      <th scope="col" className="text-sm font-semibold px-6 py-4">Extra Large (12)</th>
                                      </tr>}
                                    {selectedTab === 'Apparel & Active' && <tr>
                                      <th scope="col" className="text-sm font-semibold px-6 py-4">Size</th>
                                      <th scope="col" className="text-sm font-semibold px-6 py-4">Extra Small (0-2)</th>
                                      <th scope="col" className="text-sm font-semibold px-6 py-4">Small (4-6)</th>
                                      <th scope="col" className="text-sm font-semibold px-6 py-4">Medium (8-10)</th>
                                      <th scope="col" className="text-sm font-semibold px-6 py-4">Large (12)</th>
                                      <th scope="col" className="text-sm font-semibold px-6 py-4">Extra Large (14)</th>
                                      </tr>}
                              </thead>
                              <tbody>
                                  {selectedTab === 'Tops' && lSpaceSizingDataTops.map((row) => (
                                    <tr key={row.size} className="text-sm">
                                      <td className="px-6 py-4 font-semibold w-[95.66px]">{row.size}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.xs}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.s}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.m}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.l}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.xl}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.d}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.dd}</td>
                                    </tr>
                                  ))}
                                  {selectedTab === 'Bottoms' && lSpaceSizingDataBottoms.map((row) => (
                                    <tr key={row.size} className="text-sm">
                                      <td className="px-6 py-4 font-semibold w-[95.66px]">{row.size}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.xs}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.s}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.m}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.l}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.xl}</td>
                                    </tr>
                                  ))}
                                  {selectedTab === 'One Pieces' && lSpaceSizingDataOnePieces.map((row) => (
                                    <tr key={row.size} className="text-sm">
                                      <td className="px-6 py-4 font-semibold w-[95.66px]">{row.size}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.xs}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.s}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.m}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.l}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.xl}</td>
                                    </tr>
                                  ))}
                                  {selectedTab === 'Apparel & Active' && lSpaceSizingDataApparel.map((row) => (
                                    <tr key={row.size} className="text-sm">
                                      <td className="px-6 py-4 font-semibold w-[95.66px]">{row.size}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.xs}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.s}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.m}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.l}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.xl}</td>
                                    </tr>
                                  ))}
                              </tbody>
                          </table>
                      </div>
                  </div>
                </div>

              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
  </Transition>
  )
}

function AguaBenditaSizingChart({
  open,
  setOpen
}: {
  open: boolean,
  setOpen: React.Dispatch<React.SetStateAction<boolean>>
}) {
  const aguaBenditaSizingDataBikini = [
    {
      size: 'Bust',
      xs: '31-32.7',
      s: '33-34.7',
      m: '35-36.2',
      l: '36.7-38.2',
      xl: '38.5-39.7',
      xxl: '40-41.5',
      xxxl: '42-45',
    },
    {
      size: 'Waist',
      xs: '24-25.2',
      s: '25.5-26.7',
      m: '27.2-28.5',
      l: '28.7-30',
      xl: '30.2-31.5',
      xxl: '32-33.5',
      xxxl: '34-36.2',
    },
    {
      size: 'Hips',
      xs: '26.2-36.5',
      s: '36.7-38.2',
      m: '38.7-40.2',
      l: '40.5-41.2',
      xl: '42.5-44.2',
      xxl: '44.5-45.7',
      xxxl: '46-48.5',
    },
  ];
  const aguaBenditaSizingDataClothing = [
    {
      size: 'Bust',
      xs: '31-32.7',
      s: '33-34.7',
      m: '35-36.2',
      l: '36.7-38.2',
      xl: '38.5-39.7',
      xxl: '40-41.5',
      u: '33-38.2',
    },
    {
      size: 'Waist',
      xs: '24-25.2',
      s: '25.5-26.7',
      m: '27.2-28.5',
      l: '28.7-30',
      xl: '30.2-31.5',
      xxl: '32-33.5',
      u: '25.5-30',
    },
    {
      size: 'Hips',
      xs: '26.2-36.5',
      s: '36.7-38.2',
      m: '38.7-40.2',
      l: '40.5-41.2',
      xl: '42.5-44.2',
      xxl: '44.5-45.7',
      u: '36.7-42.2',
    },
  ];
  const kidsSizingData = [
    {
      size: 'Chest',
      xs: '19-20.5', // typically size 2
      s: '20.7-22.5', // typically size 4
      m: '22.7-24.5', // typically size 6
      l: '24.7-26.7', // typically size 8
      xl: '27.2-28.5', // typically size 10
      xxl: '28.7-30', // typically size 12
      xxxl: '30.2-32', // typically size 14
    },
    {
      size: 'Hip',
      xs: '31.5-35.5', // typically size 2
      s: '37.7-41', // typically size 4
      m: '43.2-46.5', // typically size 6
      l: '50.5-52.5', // typically size 8
      xl: '52.5-55', // typically size 10
      xxl: '55-58', // typically size 12
      xxxl: '58.2-61', // typically size 14
    },
    {
      size: 'Height',
      xs: '20.5-21.7', // typically size 2
      s: '22-23', // typically size 4
      m: '24-25', // typically size 6
      l: '27.5-28.5', // typically size 8
      xl: '28.7-30', // typically size 10
      xxl: '30.5-32.2', // typically size 12
      xxxl: '32.5-34', // typically size 14
    },
  ];
  const mensSizingDataTShirts = [
    {
      size: 'Chest',
      xs: '35-36.7',
      s: '37-38.5',
      m: '39-40.5',
      l: '40.7-42.5',
      xl: '43-45',
    },
    {
      size: 'Low Waist',
      xs: '30-31.5',
      s: '32-33.5',
      m: '34-35.5',
      l: '35.7-37.5',
      xl: '37.7-39.7',
    },
    {
      size: 'Height',
      xs: '5\'6"-5\'7"',
      s: '5\'7.5"-5\'8"',
      m: '5\'9"-6\'0"',
      l: '6\'1"-6\'2"',
      xl: '6\'2.5"+',
    },
  ];
  const mensSizingDataTrunks = [
    {
      size: 'Low Waist',
      xs: '28.3-29.7', // typically size 28
      s: '30-31.5', // typically size 30
      m: '32-33.5', // typically size 32
      l: '34-35.5', // typically size 34
      xl: '35.7-37.5', // typically size 36
      xxl: '37.7-39.7', // typically size 38
      xxxl: '39.7-41.3', // typically size 40
    },
    {
      size: 'Height',
      xs: '5\'4"-5\'5"', // typically size 28
      s: '5\'6"-5\'7"', // typically size 30
      m: '5\'7.5"-5\'8"', // typically size 32
      l: '5\'9"-6\'0"', // typically size 34
      xl: '6\'1"-6\'2"', // typically size 36
      xxl: '6\'2.5"-6\'3"', // typically size 38
      xxxl: '6\'4"+', // typically size 40
    },
  ];

  const [selectedTab, setSelectedTab] = useState('Bikini');
  const tabs = [
    { name: 'Bikini'},
    { name: 'One Piece'},
    { name: 'Clothing'},
    { name: 'Kids'},
    { name: 'Men T-Shirts'},
    { name: 'Men Trunks'},
  ]
  return (
  <Transition appear show={open} as={Fragment}>
      <Dialog as="div" className="relative z-40" onClose={setOpen}>
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black/25" />
        </Transition.Child>

        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex h-full sm:min-h-full items-center justify-center sm:p-4 text-center">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <Dialog.Panel className="h-full sm:h-auto w-full max-w-4xl transform overflow-hidden sm:rounded-2xl bg-white p-6 text-left align-middle shadow-xl transition-all">
                <div className="flex items-start justify-between">
                  <div>
                      <Dialog.Title
                      as="h3"
                      className="text-xl font-bold tracking-tight text-gray-900"
                      >
                      Sizing Chart
                      </Dialog.Title>
                      <span className="text-gray-500 font-medium">Agua Bendita</span>
                  </div>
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

                {/* Tabs */}
                <div className="mt-2">
                  <div className="sm:hidden">
                      <label htmlFor="tabs" className="sr-only">
                      Select a tab
                      </label>
                      <select
                      id="tabs"
                      name="tabs"
                      className="mt-2 block w-full rounded-md border-0 py-1.5 pl-3 pr-10 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-pink-500 sm:text-sm sm:leading-6 focus:outline-none"
                      value={selectedTab}
                      onChange={(e) => setSelectedTab(e.target.value)}
                      >
                      {tabs.map((tab) => (
                          <option key={tab.name}>{tab.name}</option>
                      ))}
                      </select>
                  </div>
                  <div className="hidden sm:block">
                      <div className="">
                          <nav className="-mb-px flex" aria-label="Tabs">
                              {tabs.map((tab) => (
                                  <button
                                  onClick={() => setSelectedTab(tab.name)}
                                  key={tab.name}
                                  className={classNames(
                                  tab.name === selectedTab
                                      ? 'border-pink-500 text-pink-600'
                                      : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700',
                                  'w-32 border-b-2 py-2 px-1 text-center text-sm font-medium'
                                  )}
                                  aria-current={tab.name === selectedTab ? 'page' : undefined}
                                  >
                                      {tab.name}
                                  </button>
                              ))}
                          </nav>
                      </div>
                  </div>
                </div>

                {/* Table */}
                <div className="">
                  <div className="align-middle min-w-full overflow-x-auto">
                      <div className="">
                          <table className="min-w-full text-center">
                              <thead className="border-b">
                                  {(selectedTab === 'Bikini' || selectedTab === 'One Piece') && <tr>
                                    <th scope="col" className="text-sm font-semibold px-6 py-4">Size</th>
                                    <th scope="col" className="text-sm font-semibold px-6 py-4">XS</th>
                                    <th scope="col" className="text-sm font-semibold px-6 py-4">S</th>
                                    <th scope="col" className="text-sm font-semibold px-6 py-4">M</th>
                                    <th scope="col" className="text-sm font-semibold px-6 py-4">L</th>
                                    <th scope="col" className="text-sm font-semibold px-6 py-4">XL</th>
                                    <th scope="col" className="text-sm font-semibold px-6 py-4">2XL</th>
                                    <th scope="col" className="text-sm font-semibold px-6 py-4">3XL</th>
                                    </tr>}
                                    {selectedTab === 'Clothing' && <tr>
                                    <th scope="col" className="text-sm font-semibold px-6 py-4">Size</th>
                                    <th scope="col" className="text-sm font-semibold px-6 py-4">XS</th>
                                    <th scope="col" className="text-sm font-semibold px-6 py-4">S</th>
                                    <th scope="col" className="text-sm font-semibold px-6 py-4">M</th>
                                    <th scope="col" className="text-sm font-semibold px-6 py-4">L</th>
                                    <th scope="col" className="text-sm font-semibold px-6 py-4">XL</th>
                                    <th scope="col" className="text-sm font-semibold px-6 py-4">2XL</th>
                                    <th scope="col" className="text-sm font-semibold px-6 py-4">U</th>
                                    </tr>}
                                    {selectedTab === 'Kids' && <tr>
                                      <th scope="col" className="text-sm font-semibold px-6 py-4">Size</th>
                                      <th scope="col" className="text-sm font-semibold px-6 py-4">2</th>
                                      <th scope="col" className="text-sm font-semibold px-6 py-4">4</th>
                                      <th scope="col" className="text-sm font-semibold px-6 py-4">6</th>
                                      <th scope="col" className="text-sm font-semibold px-6 py-4">8</th>
                                      <th scope="col" className="text-sm font-semibold px-6 py-4">10</th>
                                      <th scope="col" className="text-sm font-semibold px-6 py-4">12</th>
                                      <th scope="col" className="text-sm font-semibold px-6 py-4">14</th>
                                      </tr>}
                                    {selectedTab === 'Men T-Shirts' && <tr>
                                      <th scope="col" className="text-sm font-semibold px-6 py-4">Size</th>
                                      <th scope="col" className="text-sm font-semibold px-6 py-4">XS</th>
                                      <th scope="col" className="text-sm font-semibold px-6 py-4">S</th>
                                      <th scope="col" className="text-sm font-semibold px-6 py-4">M</th>
                                      <th scope="col" className="text-sm font-semibold px-6 py-4">L</th>
                                      <th scope="col" className="text-sm font-semibold px-6 py-4">XL</th>
                                      </tr>}
                                    {selectedTab === 'Men Trunks' && <tr>
                                      <th scope="col" className="text-sm font-semibold px-6 py-4">Size</th>
                                      <th scope="col" className="text-sm font-semibold px-6 py-4">28</th>
                                      <th scope="col" className="text-sm font-semibold px-6 py-4">30</th>
                                      <th scope="col" className="text-sm font-semibold px-6 py-4">32</th>
                                      <th scope="col" className="text-sm font-semibold px-6 py-4">34</th>
                                      <th scope="col" className="text-sm font-semibold px-6 py-4">36</th>
                                      <th scope="col" className="text-sm font-semibold px-6 py-4">38</th>
                                      <th scope="col" className="text-sm font-semibold px-6 py-4">40</th>
                                      </tr>}
                              </thead>
                              <tbody>
                                  {(selectedTab === 'Bikini' || selectedTab === 'One Piece') && aguaBenditaSizingDataBikini.map((row) => (
                                    <tr key={row.size} className="text-sm">
                                      <td className="px-6 py-4 font-semibold w-[95.66px]">{row.size}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.xs}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.s}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.m}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.l}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.xl}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.xxl}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.xxxl}</td>
                                    </tr>
                                  ))}
                                  {selectedTab === 'Clothing' && aguaBenditaSizingDataClothing.map((row) => (
                                    <tr key={row.size} className="text-sm">
                                      <td className="px-6 py-4 font-semibold w-[95.66px]">{row.size}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.xs}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.s}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.m}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.l}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.xl}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.xxl}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.u}</td>
                                    </tr>
                                  ))}
                                  {selectedTab === 'Kids' && kidsSizingData.map((row) => (
                                    <tr key={row.size} className="text-sm">
                                      <td className="px-6 py-4 font-semibold w-[95.66px]">{row.size}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.xs}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.s}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.m}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.l}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.xl}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.xxl}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.xxxl}</td>
                                    </tr>
                                  ))}
                                  {selectedTab === 'Men T-Shirts' && mensSizingDataTShirts.map((row) => (
                                    <tr key={row.size} className="text-sm">
                                      <td className="px-6 py-4 font-semibold w-[95.66px]">{row.size}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.xs}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.s}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.m}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.l}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.xl}</td>
                                    </tr>
                                  ))}
                                  {selectedTab === 'Men Trunks' && mensSizingDataTrunks.map((row) => (
                                    <tr key={row.size} className="text-sm">
                                      <td className="px-6 py-4 font-semibold w-[95.66px]">{row.size}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.xs}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.s}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.m}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.l}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.xl}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.xxl}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.xxxl}</td>
                                    </tr>
                                  ))}
                              </tbody>
                          </table>
                      </div>
                  </div>
                </div>

              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
  </Transition>
  )
}

function GayaSizingChart({
  open,
  setOpen
}: {
  open: boolean,
  setOpen: React.Dispatch<React.SetStateAction<boolean>>
}) {
  const gayaSizingDataAlphabetical = [
    {
      us: 'XXXS · 0',
      bust: '31¾',
      waist: '23½',
    },
    {
      us: 'XXS · 2',
      bust: '32¼',
      waist: '24½',
    },
    {
      us: 'XS · 4',
      bust: '34',
      waist: '26',
    },
    {
      us: 'S · 6',
      bust: '36¼',
      waist: '28¼',
    },
    {
      us: 'M · 8',
      bust: '38½',
      waist: '30¾',
    },
    {
      us: 'L · 10',
      bust: '41',
      waist: '33½',
    },
    {
      us: 'XL · 12',
      bust: '42½',
      waist: '35½',
    },
  ];
  const gayaSizingDataNumerical = [
    {
      us: '1',
      bust: '31½',
      waist: '23½',
    },
    {
      us: '2',
      bust: '32¼',
      waist: '24½',
    },
    {
      us: '4',
      bust: '34',
      waist: '26',
    },
    {
      us: '6',
      bust: '35½',
      waist: '27½',
    },
    {
      us: '8',
      bust: '37',
      waist: '30',
    },
    {
      us: '10',
      bust: '38½',
      waist: '30¾',
    },
    {
      us: '12',
      bust: '40¼',
      waist: '32¾',
    },
    {
      us: '14',
      bust: '41¾',
      waist: '34½',
    },
    {
      us: '16',
      bust: '43¾',
      waist: '36½',
    },
  ];
  const [selectedTab, setSelectedTab] = useState('Alphabetical');
  const sizingData = selectedTab === 'Alphabetical' ? gayaSizingDataAlphabetical : gayaSizingDataNumerical;
  const tabs = [
    { name: 'Alphabetical'},
    { name: 'Numerical'},
  ]
  return (
  <Transition appear show={open} as={Fragment}>
      <Dialog as="div" className="relative z-40" onClose={setOpen}>
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black/25" />
        </Transition.Child>

        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex h-full sm:min-h-full items-center justify-center sm:p-4 text-center">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <Dialog.Panel className="h-full sm:h-auto w-full max-w-2xl transform overflow-hidden sm:rounded-2xl bg-white p-6 text-left align-middle shadow-xl transition-all">
                <div className="flex items-start justify-between">
                  <div>
                      <Dialog.Title
                      as="h3"
                      className="text-xl font-bold tracking-tight text-gray-900"
                      >
                      Sizing Chart
                      </Dialog.Title>
                      <span className="text-gray-500 font-medium">Gaya</span>
                  </div>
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

                {/* Tabs */}
                <div className="mt-2">
                  <div className="sm:hidden">
                      <label htmlFor="tabs" className="sr-only">
                      Select a tab
                      </label>
                      <select
                      id="tabs"
                      name="tabs"
                      className="mt-2 block w-full rounded-md border-0 py-1.5 pl-3 pr-10 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-pink-500 sm:text-sm sm:leading-6 focus:outline-none"
                      value={selectedTab}
                      onChange={(e) => setSelectedTab(e.target.value)}
                      >
                      {tabs.map((tab) => (
                          <option key={tab.name}>{tab.name}</option>
                      ))}
                      </select>
                  </div>
                  <div className="hidden sm:block">
                      <div className="">
                          <nav className="-mb-px flex" aria-label="Tabs">
                              {tabs.map((tab) => (
                                  <button
                                  onClick={() => setSelectedTab(tab.name)}
                                  key={tab.name}
                                  className={classNames(
                                  tab.name === selectedTab
                                      ? 'border-pink-500 text-pink-600'
                                      : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700',
                                  'w-32 border-b-2 py-2 px-1 text-center text-sm font-medium'
                                  )}
                                  aria-current={tab.name === selectedTab ? 'page' : undefined}
                                  >
                                      {tab.name}
                                  </button>
                              ))}
                          </nav>
                      </div>
                  </div>
                </div>

                {/* Table */}
                <div className="">
                  <div className="align-middle min-w-full overflow-x-auto">
                      <div className="">
                          <table className="min-w-full text-center">
                              <thead className="border-b">
                                  <tr>
                                    <th scope="col" className="text-sm font-semibold px-6 py-4">US</th>
                                    <th scope="col" className="text-sm font-semibold px-6 py-4">Bust</th>
                                    <th scope="col" className="text-sm font-semibold px-6 py-4">Waist</th>
                                  </tr>
                              </thead>
                              <tbody>
                                  {sizingData.map((row) => (
                                  <tr key={row.us} className="text-sm">
                                    <td className="px-6 py-4 font-semibold min-w-24">{row.us}</td>
                                    <td className="px-6 py-4 text-gray-900 min-w-24">{row.bust}</td>
                                    <td className="px-6 py-4 text-gray-900 min-w-24">{row.waist}</td>
                                  </tr>
                                  ))}
                              </tbody>
                          </table>
                      </div>
                  </div>
                </div>

              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
  </Transition>
  )
}

function PalmaceaSizingChart({
  open,
  setOpen
}: {
  open: boolean,
  setOpen: React.Dispatch<React.SetStateAction<boolean>>
}) {
  const sizingData = [
    {
      category: 'Bust',
      S: '31.2-33.4',
      M: '33.4-35.8',
      L: '35.8-38.1',
      XL: '38.1-40.5',
    },
    {
      category: 'Waist',
      S: '24.4-25.9',
      M: '25.9-27.5',
      L: '27.5-29.1',
      XL: '29.1-30.7',
    },
    {
      category: 'Hips',
      S: '35.4-37.4',
      M: '37.4-39.3',
      L: '39.3-41.3',
      XL: '41.3-43.3',
    },
  ];

  return (
  <Transition appear show={open} as={Fragment}>
      <Dialog as="div" className="relative z-40" onClose={setOpen}>
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black/25" />
        </Transition.Child>

        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex h-full sm:min-h-full items-center justify-center sm:p-4 text-center">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <Dialog.Panel className="h-full sm:h-auto w-full max-w-2xl transform overflow-hidden sm:rounded-2xl bg-white p-6 text-left align-middle shadow-xl transition-all">
                <div className="flex items-start justify-between">
                  <div>
                      <Dialog.Title
                      as="h3"
                      className="text-xl font-bold tracking-tight text-gray-900"
                      >
                      Sizing Chart
                      </Dialog.Title>
                      <span className="text-gray-500 font-medium">Palmacea</span>
                  </div>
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

                {/* Table */}
                <div className="">
                  <div className="align-middle min-w-full overflow-x-auto">
                      <div className="">
                          <table className="min-w-full text-center">
                              <thead className="border-b">
                                  <tr>
                                  <th scope="col" className="text-sm font-semibold px-6 py-4">Size</th>
                                  <th scope="col" className="text-sm font-semibold px-6 py-4">S</th>
                                  <th scope="col" className="text-sm font-semibold px-6 py-4">M</th>
                                  <th scope="col" className="text-sm font-semibold px-6 py-4">L</th>
                                  <th scope="col" className="text-sm font-semibold px-6 py-4">XL</th>
                                  </tr>
                              </thead>
                              <tbody>
                                  {sizingData.map((row) => (
                                  <tr key={row.category} className="text-sm">
                                      <td className="px-6 py-4 font-semibold">{row.category}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.S}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.M}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.L}</td>
                                      <td className="px-6 py-4 text-gray-900 min-w-24">{row.XL}</td>
                                  </tr>
                                  ))}
                              </tbody>
                          </table>
                      </div>
                  </div>
                </div>

              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
  </Transition>
  )
}
