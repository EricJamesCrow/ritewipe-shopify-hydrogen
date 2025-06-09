import TwoColumnSection from './TwoColumnSection';
import TitleContentSection from './TitleContentSection';

export default function OnlySafeSolution() {
  const leftColumn = (
    <a href="/purchase-options">
      <img 
        className="w-full max-w-lg mx-auto lg:mx-0" 
        src="https://ritewipe.com/wp-content/uploads/2024/08/RiteWipe-Handpiece-Images-3840_90.webp" 
        alt="RiteWipe handpiece cleaning wipes package, featuring the product branding 'Enhanced Cleaning with Blue Dot Technology.' The package displays 100 wipes, each measuring 5x7 inches, with one wipe partially pulled out of the pack." 
      />
    </a>
  );

  const rightColumn = (
    <TitleContentSection title="THE ONLY SAFE SOLUTION">
      <p>
        RiteWipe created Blue Dot Technology to deliver a safe and effective 
        dual-action cleaning solution. Precision-engineered blue dots serve as 
        microscrubbers, penetrating deep into handpiece grooves to break up 
        and lift tough bioburden. They work in synergy with our innovative safe 
        surfactant blend, which penetrates and removes stubborn debris—all 
        without the corrosive effects of disinfectants. This pH neutral solution 
        protects the integrity of your handpieces while ensuring thorough cleaning 
        of 99.99% of blood and bacteria. Let RiteWipe do the cleaning, and let 
        your autoclave do the sterilizing.
      </p>
    </TitleContentSection>
  );

  return (
    <TwoColumnSection 
      leftColumn={leftColumn}
      rightColumn={rightColumn}
      className="py-12 lg:py-16"
      gutter="large"
      verticalAlign="center"
    />
  );
}