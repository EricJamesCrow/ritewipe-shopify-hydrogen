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
  // Placeholder for Sanity CMS
  const footerLinks = [
    {name: 'Home', href: '/'},
    {name: 'About Us', href: '/about'},
    {name: 'Blue Dot Technology', href: '/technology'},
    {name: 'Purchase Options', href: '/purchase'},
    {name: 'Privacy Policy', href: '/privacy'},
    {name: 'Terms of Service', href: '/terms'},
    {name: 'FAQ', href: '/faq'},
    {name: 'Contact Us', href: '/contact'},
  ];
  return (
    <>
      {!isStudioRoute && header && (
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
      {!isStudioRoute && <MainCTA />}
      {!isStudioRoute && (
        <Footer footerNavigation={footerLinks} brandName={brandName} />
      )}
    </>
  );
}
