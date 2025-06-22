import {ReactNode} from 'react';
import Spacer from './Spacer';
import type {TFooter} from '~/lib/footer';

interface SocialIcon {
  icon: ReactNode;
  link: string;
  label: string;
}

interface FooterProps {
  footerNavigation?: TFooter;
  brandName?: string;
  navigation?: ReactNode;
  phoneNumber?: string;
  socialIcons?: SocialIcon[];
  copyrightYear?: number;
}

export function Footer({
  footerNavigation,
  brandName,
  navigation,
  phoneNumber = '1-877-WIPE-123 (1-877-947-3123)',
  socialIcons = [
    {
      icon: <FacebookIcon />,
      link: 'https://www.facebook.com/ritewipe',
      label: 'Facebook',
    },
    {
      icon: <TwitterIcon />,
      link: 'https://www.twitter.com/ritewipe',
      label: 'Twitter',
    },
    {
      icon: <InstagramIcon />,
      link: 'https://www.instagram.com/ritewipe',
      label: 'Instagram',
    },
    {
      icon: <LinkedInIcon />,
      link: 'https://www.linkedin.com/company/ritewipe',
      label: 'LinkedIn',
    },
  ],
  copyrightYear = new Date().getFullYear(),
}: FooterProps) {
  // Default navigation links if none provided
  const defaultNavigation = [
    {name: 'Why RiteWipe', href: '/why-ritewipe'},
    {name: 'Resources', href: '/resources'},
    {name: 'Distributors', href: '/distributors'},
    {name: 'Purchase Now', href: '/products/the-handpiece-wipe'},
    {name: 'Contact', href: '/contact'},
    {name: 'Privacy Policy', href: '/privacy-policy'},
    {name: 'Terms of Service', href: '/terms-of-service'},
  ];

  const navLinks =
    footerNavigation && footerNavigation.length > 0
      ? footerNavigation
      : defaultNavigation;

  return (
    <footer aria-labelledby="footer-heading" className="w-full">
      <h2 id="footer-heading" className="sr-only">
        Footer
      </h2>
      <div className="container mx-auto text-center p-[50px]">
        {/* Navigation Menu */}
        <nav className="flex flex-wrap justify-center gap-6 md:gap-8 mb-2">
          {navLinks.map((link, index) => (
            <a
              key={index}
              href={link.href}
              className="text-sm text-ritewipe-dark-blue hover:text-ritewipe-primary transition-colors duration-100"
            >
              {link.name}
            </a>
          ))}
        </nav>
        <Spacer height={30} />

        {navigation && (
          <>
            {navigation}
            <Spacer height={30} />
          </>
        )}

        {/* Phone and Social Icons */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-5 md:gap-9">
          {/* Phone Number */}
          <div className="flex items-center gap-1">
            <PhoneIcon />
            <a
              href={`tel:${phoneNumber.replace(/[^\d]/g, '')}`}
              className="text-base text-ritewipe-primary hover:text-ritewipe-accent-1 transition-colors duration-100"
            >
              {phoneNumber}
            </a>
          </div>

          {/* Mobile Spacer */}
          <div className="block md:hidden">
            <Spacer height={20} />
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-1">
            {socialIcons.map((social, index) => (
              <a
                key={index}
                href={social.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ritewipe-primary hover:text-ritewipe-secondary transition-colors duration-100"
                aria-label={social.label}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        <Spacer height={20} />

        {/* Copyright */}
        <p className="text-[0.9rem] text-ritewipe-primary">
          &trade; RiteWipe and Blue Dot Technology are trademarks of RiteWipe,
          LLC. &copy; {copyrightYear} RiteWipe. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}

// Phone Icon Component
function PhoneIcon() {
  return (
    <svg
      className="w-4 h-4 text-ritewipe-primary"
      fill="currentColor"
      viewBox="0 0 20 20"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M2 3.5A1.5 1.5 0 013.5 2h1.148a1.5 1.5 0 011.465 1.175l.716 3.223a1.5 1.5 0 01-1.052 1.767l-.933.267c-.41.117-.643.555-.48.95a11.542 11.542 0 006.254 6.254c.395.163.833-.07.95-.48l.267-.933a1.5 1.5 0 011.767-1.052l3.223.716A1.5 1.5 0 0118 15.352V16.5a1.5 1.5 0 01-1.5 1.5H15c-1.149 0-2.263-.15-3.326-.43A13.022 13.022 0 012.43 8.326 13.019 13.019 0 012 5V3.5z"
        clipRule="evenodd"
      />
    </svg>
  );
}

// Social Media Icon Components
function FacebookIcon() {
  return (
    <div
      className="w-[30px] h-[30px] bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://cdn.shopify.com/s/files/1/0934/3519/9809/files/FB-Icon.png')",
      }}
      aria-hidden="true"
    />
  );
}

function InstagramIcon() {
  return (
    <div
      className="w-[30px] h-[30px] bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://cdn.shopify.com/s/files/1/0934/3519/9809/files/insta-icon.png')",
      }}
      aria-hidden="true"
    />
  );
}

function LinkedInIcon() {
  return (
    <div
      className="w-[30px] h-[30px] bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://cdn.shopify.com/s/files/1/0934/3519/9809/files/linkedin-icon.png')",
      }}
      aria-hidden="true"
    />
  );
}

function TwitterIcon() {
  return (
    <div
      className="w-[30px] h-[30px] bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://cdn.shopify.com/s/files/1/0934/3519/9809/files/twitter-icon.png')",
      }}
      aria-hidden="true"
    />
  );
}
