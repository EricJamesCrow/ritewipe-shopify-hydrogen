import {Link} from '@remix-run/react';

interface BetterForYouProps {
  title?: string;
  buttonText?: string;
  buttonLink?: string;
}

export default function BetterForYou({
  title = 'BETTER FOR YOUR HANDPIECES',
  buttonText = 'Shop Now',
  buttonLink = '/collections/handpiece-cleaning-wipes',
}: BetterForYouProps) {
  return (
    <section className="relative overflow-hidden bg-white text-white">
      {/* Floater element (positioned fixed) */}
      <div className="fixed right-0 top-[30%] h-60 w-20 bg-blue-600 transition-all duration-500 ease-in-out transform translate-x-0 z-[9999] hidden lg:block" />

      {/* Main banner container */}
      <div className="relative flex flex-col justify-start sm:justify-center lg:justify-center min-h-[600px] max-h-[90vh] sm:min-h-[800px] lg:min-h-[620px] lg:h-[620px] lg:max-h-none xl:h-[820px] xl:min-h-[820px]">
        {/* Background Image with responsive classes */}
        <div
          className="absolute inset-0 z-0 bg-gradient-to-b from-blue-600 to-pink-500
                     bg-contain bg-no-repeat bg-left-bottom
                     sm:bg-contain sm:bg-left-bottom
                     lg:bg-cover lg:bg-left-center"
        />

        {/* Tablet+ background override */}
        <div
          className="absolute inset-0 z-0 hidden sm:block lg:hidden bg-gradient-to-b from-blue-600 to-pink-500
                     bg-contain bg-no-repeat bg-left-bottom"
          style={{
            backgroundImage: `
              url('https://ritewipe.com/wp-content/uploads/2024/10/Tablet-Mockup-2-sleeved.webp')
            `,
          }}
        />

        {/* Desktop+ background override */}
        <div
          className="absolute inset-0 z-0 hidden lg:block xl:hidden bg-gradient-to-b from-blue-600 to-pink-500
                     bg-cover bg-no-repeat bg-left-center"
          style={{
            backgroundImage: `
              url('https://ritewipe.com/wp-content/uploads/2024/10/RiteWipe-Pouch-Hand-desktop-sleeved.webp')
            `,
          }}
        />

        {/* XL+ background override */}
        <div
          className="absolute inset-0 z-0 hidden xl:block bg-gradient-to-b from-blue-600 to-pink-500
                     bg-cover bg-no-repeat bg-left-center"
          style={{
            backgroundImage: `
              url('https://ritewipe.com/wp-content/uploads/2024/10/RiteWipe-Pouch-Hand-desktop-xl-sleeved.webp')
            `,
          }}
        />

        {/* Content container */}
        <div className="relative z-20 w-full max-w-[1260px] mx-auto px-6 sm:px-12 py-16 lg:py-20">
          <div className="flex flex-col lg:flex-row items-center justify-center lg:justify-end gap-8 h-full">
            {/* Empty left column for desktop layout */}
            <div className="hidden lg:block lg:w-1/2" />

            {/* Content column */}
            <div className="w-full lg:w-1/2">
              <div className="flex flex-col justify-center items-center lg:items-start h-full mx-6 lg:mx-0">
                {/* Main heading */}
                <h1 className="text-2xl sm:text-[2rem] lg:text-[2.3rem] font-normal leading-tight lg:leading-[1.8] text-center lg:text-left mb-4 max-w-md lg:max-w-none w-full">
                  Disinfectant Wipes are Great at Killing Germs, Let RiteWipe
                  Stop Them from Killing your Dental Handpieces & Equipment!
                </h1>

                {/* Banner copy */}
                <div className="mt-4 w-full">
                  <h3 className="text-lg sm:text-xl lg:text-[1.25rem] font-semibold mb-2 text-center lg:text-left tracking-[0.02em]">
                    BETTER&nbsp;FOR&nbsp;YOUR&nbsp;HANDPIECES
                    <br />
                    BETTER&nbsp;FOR&nbsp;YOU
                  </h3>

                  {/* Content columns */}
                  <div className="flex flex-col lg:flex-row lg:flex-nowrap gap-4 lg:gap-6 mt-4">
                    <div className="flex-1 lg:flex-[0_0_50%]">
                      <ul className="ml-5 space-y-1 text-sm sm:text-base lg:text-[1.1rem] leading-[1.45] list-disc flex flex-col">
                        <li>
                          <strong>NOT A DISINFECTANT</strong>&nbsp;- as
                          prohibited by the CDC
                        </li>
                        <li>
                          No chlorides, alcohols, or hydrogen peroxide&nbsp;-{' '}
                          <strong>
                            prevents&nbsp;rust&nbsp;and&nbsp;corrosion
                          </strong>
                        </li>
                        <li>
                          <strong>First&nbsp;Ever!</strong> - pre-sterilization
                          cleaning wipe
                        </li>
                        <li>No harsh chemicals or strong odors</li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Button */}
                {buttonLink && (
                  <div className="mt-8 w-full lg:w-auto">
                    <Link
                      to={buttonLink}
                      className="inline-block bg-transparent border-2 border-white text-white px-8 py-3 font-medium transition-all duration-300 hover:bg-white hover:text-blue-600 hover:shadow-[0_20px_20px_-10px_rgba(59,130,246,0.5)] text-center min-w-[160px]"
                      prefetch="intent"
                    >
                      {buttonText}
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
