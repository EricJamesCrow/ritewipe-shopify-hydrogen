interface BetterForYouProps {
  title?: string;
}

export default function BetterForYou({
  title = 'Disinfectant Wipes are Great at Killing Germs, Let RiteWipe Stop Them from Killing your Dental Handpieces & Equipment!',
}: BetterForYouProps) {
  return (
    <section className="relative overflow-hidden bg-white text-white">
      {/* Main banner container */}
      <div className="relative flex flex-col justify-start min-h-[600px] sm:min-h-[800px] lg:min-h-[620px] xl:min-h-[820px]">
        {/* Background Image with responsive classes */}
        <div
          className="absolute inset-0 z-0 bg-gradient-to-b from-blue-600 to-pink-500
                     bg-contain bg-no-repeat bg-left-bottom
                     sm:bg-contain sm:bg-left-bottom
                     lg:bg-cover lg:bg-left-center"
        />

        {/* Mobile background */}
        <div
          className="absolute inset-0 z-0 sm:hidden bg-contain bg-no-repeat bg-left-bottom"
          style={{
            backgroundImage: `
              url('https://ritewipe.com/wp-content/uploads/2024/10/Mobile-Mockup-2-sleeved.webp'),
              linear-gradient(180deg, #0047bb 0%, #FF3EB5 75%)
            `,
          }}
        />

        {/* Tablet+ background override */}
        <div
          className="absolute inset-0 z-0 hidden sm:block lg:hidden bg-contain bg-no-repeat bg-left-bottom"
          style={{
            backgroundImage: `
              url('https://ritewipe.com/wp-content/uploads/2024/10/Tablet-Mockup-2-sleeved.webp'),
              linear-gradient(180deg, #0047bb 0%, #FF3EB5 75%)
            `,
          }}
        />

        {/* Desktop+ background override */}
        <div
          className="absolute inset-0 z-0 hidden lg:block xl:hidden bg-cover bg-no-repeat bg-left-center"
          style={{
            backgroundImage: `
              url('https://ritewipe.com/wp-content/uploads/2024/10/RiteWipe-Pouch-Hand-desktop-sleeved.webp'),
              linear-gradient(180deg, #0047bb 0%, #FF3EB5 75%)
            `,
          }}
        />

        {/* XL+ background override */}
        <div
          className="absolute inset-0 z-0 hidden xl:block bg-cover bg-no-repeat bg-left-center"
          style={{
            backgroundImage: `
              url('https://ritewipe.com/wp-content/uploads/2024/10/RiteWipe-Pouch-Hand-desktop-xl-sleeved.webp'),
              linear-gradient(180deg, #0047bb 0%, #FF3EB5 75%)
            `,
          }}
        />

        {/* Content container */}
        <div className="relative z-20 w-full max-w-[1260px] mx-auto px-6 sm:px-12 pt-8 pb-16 lg:pb-20">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-center lg:justify-end gap-8">
            {/* Empty left column for desktop layout */}
            <div className="hidden lg:block lg:w-1/2" />

            {/* Content column */}
            <div className="w-full lg:w-1/2">
              <div className="flex flex-col justify-start lg:items-start">
                {/* Main heading */}
                <h1 className="font-helvetica text-white text-2xl sm:text-[1.5rem] lg:text-[2rem] font-bold leading-tight lg:text-left mb-2 max-w-none w-full">
                  {title}
                </h1>

                {/* Banner copy */}
                <div className="w-full">
                  <h3
                    className="text-lg sm:text-xl lg:text-[1.25rem] font-thin mb-2 lg:text-left tracking-[0.02em]"
                    style={{fontFamily: 'Montserrat, Arial, sans-serif'}}
                  >
                    BETTER&nbsp;FOR&nbsp;YOUR&nbsp;HANDPIECES
                    <br />
                    BETTER&nbsp;FOR&nbsp;YOU
                  </h3>

                  {/* Content columns */}
                  <div className="flex flex-col lg:flex-row lg:flex-nowrap gap-4 lg:gap-6 mt-2">
                    <div className="flex-1">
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
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
