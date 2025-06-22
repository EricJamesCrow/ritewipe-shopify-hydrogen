export default function ADSComponent() {
  return (
    <>
      <h2 className="text-4xl font-light font-montserrat text-ritewipe-primary uppercase text-center">
        RiteWipe Sponsors ADS to Promote Dental Safety
      </h2>

      <div className="h-12"></div>

      <div className="flex flex-col lg:flex-row justify-center items-center mx-auto text-center lg:text-left lg:gap-32">
        {/* Image/anchor on the left */}
        <div className="py-10">
          <a
            href="https://www.myads.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="block"
          >
            <img
              src="https://cdn.shopify.com/s/files/1/0934/3519/9809/files/RiteWipeADSSuperSponsor.png"
              alt="ADS Logo"
              width={500}
              height={444}
              className="w-full max-w-[500px] h-auto"
            />
          </a>
        </div>

        {/* Textual content on the right */}
        <div className="flex-1 max-w-2xl">
          <div className="h-5"></div>

          <div className="prose prose-lg max-w-none text-gray-800 leading-relaxed">
            <p>
              RiteWipe is proud to announce our "Super Sponsor" partnership with
              the Association for Dental Safety (ADS, formerly OSAP). Together,
              we aim to advance education on the proper maintenance and cleaning
              of dental handpieces prior to sterilization.
            </p>

            <p>
              While CDC and AMI/ANSI guidelines outline best practices using
              non‑toxic chemicals, many in the dental community remain unaware
              of these standards. RiteWipe handpiece wipes, free of alcohol and
              chlorides, were developed to address this gap, ensuring effective
              cleaning without harmful chemicals—protecting both equipment and
              patient safety.
            </p>

            <p>
              Through our collaboration with ADS and fellow sponsors, we will
              deliver essential safety knowledge to dental practices nationwide,
              elevating patient care and operational standards.
            </p>

            <p>
              Your handpieces are among the most valuable and productive tools
              in your practice. RiteWipe provides the most effective cleaning
              process, enhancing their longevity and reducing downtime. This
              cleaning method is tested, proven, and safe*.
            </p>

            <p>
              <em>
                <a
                  href="/resources"
                  className="text-ritewipe-primary hover:underline"
                >
                  *Data on file.
                </a>
              </em>
            </p>
          </div>
        </div>
      </div>

      <div className="h-[120px]"></div>
    </>
  );
}
