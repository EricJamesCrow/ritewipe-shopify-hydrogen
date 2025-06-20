import {classNames} from '~/lib/tailwind';
import {StarIcon} from '@heroicons/react/20/solid';
import {XMarkIcon} from '@heroicons/react/24/outline';
import {Dialog, Transition} from '@headlessui/react';
import {useEffect, useState, Fragment} from 'react';
import {useFetcher} from '@remix-run/react';
import {ScrollArea} from '~/components/ui/scroll-area';
import Spinner from './Spinner';

export type Review = {
  status: string;
  date: string;
  title: string;
  review: string;
  name: string;
  email: string;
  rating: number;
  createdAt: string;
};

type RatingCount = {
  rating: number;
  count: number;
};

export type ReviewsSummary = {
  average: number;
  totalCount: number;
  counts: RatingCount[];
  featured: Review[];
};

export function getReviewsSummary(reviews: Review[]): ReviewsSummary {
  const publishedReviews = reviews.filter(
    (review) => review.status === 'PUBLISHED',
  );

  const sortedReviews = publishedReviews.sort((a, b) => {
    return b.date.localeCompare(a.date);
  });

  const ratingCounts: {[key: string]: number} = {
    '5': 0,
    '4': 0,
    '3': 0,
    '2': 0,
    '1': 0,
  };
  let totalRating = 0;

  sortedReviews.forEach((review) => {
    const rating = review.rating;
    totalRating += rating;
    if (ratingCounts.hasOwnProperty(rating.toString())) {
      ratingCounts[rating.toString()] += 1;
    }
  });

  const totalCount = sortedReviews.length;
  const averageRating = totalCount > 0 ? totalRating / totalCount : 0;

  // Convert the counts object to the desired array format
  const countsArray = Object.entries(ratingCounts).map(([rating, count]) => ({
    rating: parseInt(rating),
    count,
  }));

  const reviewsSummary = {
    average: parseFloat(averageRating.toFixed(1)),
    totalCount,
    counts: countsArray,
    featured: sortedReviews ?? [],
  };

  return reviewsSummary;
}

export function Reviews({
  reviews,
  productId,
  setReviews,
}: {
  reviews: ReviewsSummary;
  productId: string;
  setReviews: (reviews: Review[]) => void;
}) {
  const [open, setOpen] = useState(false);
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: '2-digit',
      year: 'numeric',
    }).format(date);
  };

  const handleOpen: React.MouseEventHandler<HTMLButtonElement> = (e) => {
    e.preventDefault();
    setOpen(true);
  };

  return (
    <>
      <WriteReview
        open={open}
        setOpen={setOpen}
        productId={productId}
        setReviews={setReviews}
      />
      <div className="bg-white">
        <div className="mx-auto max-w-2xl lg:grid lg:max-w-[1440px] lg:grid-cols-12 lg:gap-x-8">
          <div className="lg:col-span-4">
            <h2 className="text-2xl font-bold tracking-tight text-gray-900">
              Customer Reviews
            </h2>
            <div className="mt-3 flex items-center">
              <div>
                <div className="flex items-center">
                  {[0, 1, 2, 3, 4].map((rating) => (
                    <StarIcon
                      key={rating}
                      className={classNames(
                        reviews.totalCount === 0 || reviews.average > rating
                          ? 'text-blue-400'
                          : 'text-gray-300',
                        'h-5 w-5 flex-shrink-0',
                      )}
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="sr-only">{reviews.average} out of 5 stars</p>
              </div>
              {reviews.totalCount > 0 && reviews.totalCount > 0 ? (
                <p className="ml-2 text-sm text-gray-900">
                  Based on {reviews.totalCount} review
                  {reviews.totalCount > 1 && 's'}
                </p>
              ) : (
                <p className="ml-2 text-sm text-gray-900">No reviews yet</p>
              )}
            </div>

            {reviews.totalCount > 0 && (
              <div className="mt-6">
                <h3 className="sr-only">Review data</h3>

                <dl className="space-y-3">
                  {[...reviews.counts].reverse().map((count: RatingCount) => (
                    <div
                      key={count.rating}
                      className="flex items-center text-sm"
                    >
                      <dt className="flex flex-1 items-center">
                        <p className="w-3 font-medium text-gray-900">
                          {count.rating ?? 0}
                          <span className="sr-only"> star reviews</span>
                        </p>
                        <div
                          aria-hidden="true"
                          className="ml-1 flex flex-1 items-center"
                        >
                          <StarIcon
                            className={classNames(
                              count.count > 0
                                ? 'text-blue-400'
                                : 'text-gray-300',
                              'h-5 w-5 flex-shrink-0',
                            )}
                            aria-hidden="true"
                          />

                          <div className="relative ml-3 flex-1">
                            <div className="h-3 rounded-full border border-gray-200 bg-gray-100" />
                            {count.count > 0 ? (
                              <div
                                className="absolute inset-y-0 rounded-full border border-blue-400 bg-blue-400"
                                style={{
                                  width: `calc(${count.count} / ${reviews.totalCount} * 100%)`,
                                }}
                              />
                            ) : null}
                          </div>
                        </div>
                      </dt>
                      <dd className="ml-3 w-10 text-right text-sm tabular-nums text-gray-900">
                        {Math.round((count.count / reviews.totalCount) * 100)}%
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            <div className="mt-10">
              <h3 className="text-lg font-medium text-gray-900">
                Share your thoughts
              </h3>
              <p className="mt-1 text-sm text-gray-600">
                If you’ve used this product, share your thoughts with other
                customers
              </p>

              <button
                onClick={handleOpen}
                className="mt-6 inline-flex w-full items-center justify-center rounded-md border border-gray-300 bg-white px-8 py-2 text-sm font-medium text-gray-900 hover:bg-gray-50 sm:w-auto lg:w-full"
              >
                Write a review
              </button>
            </div>
          </div>

          <div className="my-8 lg:col-span-7 lg:col-start-6 lg:mt-0">
            <h3 className="sr-only">Recent reviews</h3>

            <ScrollArea
              className={`${
                reviews.featured.length > 1 ? 'h-[600px] pr-6' : ''
              } rounded-md`}
            >
              {reviews.featured.map((review: Review, index) => (
                <div key={index} className="pb-12">
                  <div className="flex items-center">
                    <div>
                      <div className={'mt-1 mb-2 flex items-center'}>
                        {[0, 1, 2, 3, 4].map((rating) => (
                          <StarIcon
                            key={rating}
                            className={classNames(
                              review.rating > rating
                                ? 'text-blue-400'
                                : 'text-gray-300',
                              'h-5 w-5 flex-shrink-0',
                            )}
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                      <h4 className="font-bold text-gray-900">
                        {review.title}
                      </h4>
                      <span className="flex text-xs gap-1">
                        <h5 className="font-bold italic text-gray-900">
                          {review.name}
                        </h5>
                        on{' '}
                        <time
                          dateTime={review.date}
                          className="italic font-bold"
                        >
                          {formatDate(review.date)}
                        </time>
                      </span>
                    </div>
                  </div>
                  <p className="mt-2 space-y-6 text-base text-gray-600">
                    {review.review}
                  </p>
                </div>
              ))}
            </ScrollArea>
          </div>
        </div>
      </div>
    </>
  );
}

function WriteReview({
  open,
  setOpen,
  productId,
  setReviews,
}: {
  open: boolean;
  setOpen: (open: boolean) => void;
  productId: string;
  setReviews: (reviews: Review[]) => void;
}) {
  const {Form, ...fetcher} = useFetcher();
  const {data}: any = fetcher;
  let formSubmitted = data?.form;
  const formError = data?.error;
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [selectedRating, setSelectedRating] = useState<number | undefined>(
    undefined,
  );
  const [hoveredRating, setHoveredRating] = useState<number | null>(null);

  useEffect(() => {
    if (formSubmitted) {
      setName('');
      setEmail('');
      setTitle('');
      setBody('');
      setSelectedRating(undefined);
    }
  }, [formSubmitted]);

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
              <Dialog.Panel className="h-full sm:h-auto w-full max-w-xl transform overflow-hidden sm:rounded-2xl bg-white p-6 text-left align-middle shadow-xl transition-all">
                <div className="flex items-start justify-between">
                  <Dialog.Title
                    as="h3"
                    className="text-xl font-bold tracking-tight text-gray-900"
                  >
                    Write a review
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
                <hr className="mt-4" />
                <Form method="POST" className="mt-4" action="/api/reviews">
                  <div className="flex flex-col gap-4">
                    <div className="w-full flex flex-col sm:flex-row gap-4 items-center justify-center">
                      <input type="hidden" name="productId" value={productId} />
                      <fieldset className="w-full">
                        <label
                          htmlFor="name"
                          className="block text-sm font-medium leading-6 text-gray-900"
                        >
                          Name
                        </label>
                        <div className="mt-2.5">
                          <input
                            id="name"
                            name="name"
                            type="name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="block w-full rounded-md border-0 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 focus:outline-none sm:text-sm sm:leading-6"
                          />
                        </div>
                      </fieldset>
                      <fieldset className="w-full">
                        <label
                          htmlFor="email"
                          className="block text-sm font-medium leading-6 text-gray-900"
                        >
                          Email
                        </label>
                        <div className="mt-2.5">
                          <input
                            id="email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="block w-full rounded-md border-0 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 focus:outline-none sm:text-sm sm:leading-6"
                          />
                        </div>
                      </fieldset>
                    </div>
                    <fieldset className="w-full">
                      <label
                        htmlFor="title"
                        className="block text-sm font-medium leading-6 text-gray-900"
                      >
                        Review Title
                      </label>
                      <div className="mt-2.5">
                        <input
                          type="text"
                          name="title"
                          id="title"
                          autoComplete="off"
                          value={title}
                          onChange={(e) => setTitle(e.target.value)}
                          className="block w-full rounded-md border-0 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 focus:outline-none sm:text-sm sm:leading-6"
                        />
                      </div>
                    </fieldset>
                    <fieldset className="w-full">
                      <label
                        htmlFor="rating"
                        className="block text-sm font-medium leading-6 text-gray-900"
                      >
                        Rating
                      </label>
                      <input
                        type="hidden"
                        name="rating"
                        value={selectedRating}
                      />
                      <div className="mt-2.5">
                        <div className="flex items-center">
                          {[1, 2, 3, 4, 5].map((rating) => (
                            <StarIcon
                              key={rating}
                              onMouseEnter={() => setHoveredRating(rating)}
                              onMouseLeave={() => setHoveredRating(null)}
                              onClick={() => setSelectedRating(rating)}
                              className={`h-5 w-5 flex-shrink-0 cursor-pointer ${
                                ((hoveredRating as number) ||
                                  (selectedRating as number)) >= rating
                                  ? 'text-blue-400'
                                  : 'text-gray-300'
                              }`}
                              aria-hidden="true"
                            />
                          ))}
                        </div>
                      </div>
                    </fieldset>
                    <fieldset className="w-full">
                      <div className="flex justify-between text-sm leading-6">
                        <label
                          htmlFor="body"
                          className="block text-sm font-medium leading-6 text-gray-900"
                        >
                          What did you think of the product?
                        </label>
                        <p id="body" className="text-gray-400 hidden sm:block">
                          Max 500 characters
                        </p>
                      </div>
                      <div className="mt-2.5">
                        <textarea
                          id="body"
                          name="body"
                          rows={4}
                          aria-describedby="body"
                          className="block w-full min-h-28 max-h-72 rounded-md border-0 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 focus:outline-none sm:text-sm sm:leading-6"
                          defaultValue={''}
                          value={body}
                          onChange={(e) => setBody(e.target.value)}
                          maxLength={500}
                        />
                      </div>
                      <p
                        id="body"
                        className="mt-2.5 text-gray-400 text-sm sm:hidden"
                      >
                        Max 500 characters
                      </p>
                    </fieldset>
                  </div>
                  <div
                    className={`sm:mt-8 flex items-center ${
                      formSubmitted || formError
                        ? 'justify-between'
                        : 'justify-end'
                    }`}
                  >
                    {formSubmitted && (
                      <p className="mt-2 text-sm text-green-500">
                        Review submitted! It will appear on the site shortly.
                      </p>
                    )}
                    {formError && (
                      <p className="mt-2 text-sm text-red-500">
                        Please make sure all fields are filled out.
                      </p>
                    )}
                    <button
                      type="submit"
                      disabled={fetcher.state === 'submitting'}
                      className="flex items-center justify-center rounded-md border border-transparent bg-blue-600 px-4 py-2 w-[83.4px] text-base font-medium text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                    >
                      {fetcher.state === 'submitting' ? (
                        <Spinner className="h-6" />
                      ) : (
                        'Submit'
                      )}
                    </button>
                  </div>
                </Form>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
}
