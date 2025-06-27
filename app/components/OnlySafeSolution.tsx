import TwoColumnSection from './TwoColumnSection';

export default function OnlySafeSolution() {
  const leftColumn = (
    <a href="/products/the-handpiece-wipe">
      <img
        className="w-full max-w-lg mx-auto lg:mx-0"
        src="https://cdn.shopify.com/s/files/1/0934/3519/9809/files/RiteWipe-Handpiece-Images-3840_90.webp"
        alt="RiteWipe handpiece cleaning wipes package, featuring the product branding 'Enhanced Cleaning with Blue Dot Technology.' The package displays 100 wipes, each measuring 5x7 inches, with one wipe partially pulled out of the pack."
      />
    </a>
  );

  const rightColumn = (
    <div className="w-full">
      {/* Custom title section without top padding */}
      <div className="w-full mb-4">
        <h3 className="text-2xl md:text-3xl lg:text-4xl font-light font-montserrat text-ritewipe-primary uppercase text-center lg:text-left">
          THE ONLY SAFE SOLUTION
        </h3>
      </div>

      {/* Content section */}
      <div className="w-full">
        <div className="prose prose-lg max-w-none text-gray-800 leading-relaxed">
          <p>
            RiteWipe created Blue Dot Technology to deliver a safe and effective
            dual-action cleaning solution. Precision-engineered blue dots serve
            as microscrubbers, penetrating deep into handpiece grooves to break
            up and lift tough bioburden. They work in synergy with our
            innovative safe surfactant blend, which penetrates and removes
            stubborn debris—all without the corrosive effects of disinfectants.
            This pH neutral solution protects the integrity of your handpieces
            while ensuring thorough cleaning of 99.99% of blood and bacteria.
            Let RiteWipe do the cleaning, and let your autoclave do the
            sterilizing.
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <TwoColumnSection
      leftColumn={leftColumn}
      rightColumn={rightColumn}
      className="pt-12 lg:pt-5-16"
      gutter="large"
      verticalAlign="top"
    />
  );
}
