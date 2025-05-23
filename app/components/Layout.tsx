import type {CartApiQueryFragment} from 'storefrontapi.generated';
import type {THeader} from '~/lib/header';
import type {TFooter} from '~/lib/footer';
import {useMatches} from '@remix-run/react';

// components
import Header from '~/components/Header';
import {Footer} from './Footer';

export type LayoutProps = {
  cart: Promise<CartApiQueryFragment | null>;
  children?: React.ReactNode;
  header: THeader;
  footer: TFooter;
  showDiscount: boolean;
};

export function Layout({
  cart,
  children = null,
  header,
  footer,
  showDiscount,
}: LayoutProps) {
  const matches = useMatches();
  const isStudioRoute = matches.some((match) =>
    match.pathname.startsWith('/studio'),
  );
  return (
    <>
      {!isStudioRoute && header && (
        <Header navigation={header} cart={cart} showDiscount={showDiscount} />
      )}
      <main className="mx-0">{children}</main>
      {!isStudioRoute && <Footer footerNavigation={footer} />}
    </>
  );
}
