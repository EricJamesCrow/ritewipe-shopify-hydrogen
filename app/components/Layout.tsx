import type {CartApiQueryFragment} from 'storefrontapi.generated';
import type {THeader} from '~/lib/header';
import type {TFooter} from '~/lib/footer';
import {useMatches} from '@remix-run/react';

// components
import Header from '~/components/Header';
import {Footer} from './Footer';
import MainCTA from './MainCTA';

export type LayoutProps = {
  cart: Promise<CartApiQueryFragment | null>;
  children?: React.ReactNode;
  header: THeader;
  footer: TFooter;
  showDiscount: boolean;
  brandName?: string;
  brandDomain?: string;
  metricsDomain?: string;
  mobileLogo?: string;
  desktopLogo?: string;
};

export function Layout({
  cart,
  children = null,
  header,
  footer,
  showDiscount,
  brandName,
  brandDomain,
  metricsDomain,
  mobileLogo,
  desktopLogo,
}: LayoutProps) {
  const matches = useMatches();
  const isStudioRoute = matches.some((match) =>
    match.pathname.startsWith('/studio'),
  );
  const isROIRoute = matches.some((match) =>
    match.pathname.startsWith('/roi-calculator'),
  );
  // Footer navigation links
  const footerLinks = [
    {name: 'About', href: '/about'},
    {name: 'Blue Dot Technology', href: '/blue-dot-technology'},
    {name: 'Resources', href: '/resources'},
    {name: 'ROI Calculator', href: '/roi-calculator'},
    {name: 'Distributors', href: '/distributors'},
    {name: 'Purchase Now', href: '/products/the-handpiece-wipe'},
    {name: 'Contact', href: '/contact'},
  ];
  return (
    <>
      {!isStudioRoute && !isROIRoute && header && (
        <Header
          navigation={header}
          cart={cart}
          showDiscount={showDiscount}
          brandName={brandName}
          brandDomain={brandDomain}
          metricsDomain={metricsDomain}
          mobileLogo={mobileLogo}
          desktopLogo={desktopLogo}
        />
      )}
      <main className="mx-0">{children}</main>
      {!isStudioRoute && !isROIRoute && <MainCTA />}
      {!isStudioRoute && !isROIRoute && (
        <Footer footerNavigation={footerLinks} brandName={brandName} />
      )}
    </>
  );
}
