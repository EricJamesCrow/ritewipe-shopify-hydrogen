import {type MetaFunction} from '@remix-run/react';
import {InlineWidget} from 'react-calendly';

export const meta: MetaFunction = () => {
  return [{title: `Xandra Swimwear | Schedule an Appointment`}];
};

export default function Page() {
  return <BookingPage />;
}

function BookingPage() {
  return (
    <div className="bg-white">
      <div className="mx-auto px-6 pb-24 lg:pb-32 lg:px-8">
        <div className="mx-auto">
          <header>
            <h1 className="text-center mt-16 text-3xl font-bold tracking-tight text-gray-900">
              Schedule an Appointment
            </h1>
          </header>
          <main className="mt-4 h-full">
            <InlineWidget
              url="https://calendly.com/xandraswimwear?primary_color=DB2777"
              styles={{
                height: '100vh',
              }}
            />
          </main>
        </div>
      </div>
    </div>
  );
}
