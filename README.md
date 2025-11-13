# RiteWipe - Shopify Hydrogen Storefront

A custom headless e-commerce solution built for RiteWipe, the first regulatory-compliant handpiece cleaning wipe backed by two years of laboratory testing and six months of repair-record analysis from leading U.S. repair companies.

**Tech Stack:** Shopify Hydrogen • TypeScript • Remix • React Server Components • Tailwind CSS

---

## Project Overview

RiteWipe needed a high-performance, SEO-optimized e-commerce storefront that could effectively communicate their unique value proposition: a scientifically-validated medical device cleaning solution. This Hydrogen implementation delivered server-side rendering, edge optimization, and a modern shopping experience.

### Key Features

- **Hydrogen-Powered Performance** - Leveraged Shopify's Hydrogen framework for sub-second page loads and optimal SEO through React Server Components
- **Medical Compliance Positioning** - Custom product pages highlighting regulatory compliance, laboratory testing results, and repair company endorsements
- **Optimized Cart & Checkout** - Seamless integration with Shopify's checkout system with custom pre-checkout flow
- **Type-Safe Development** - Full TypeScript implementation across client and server components

### Architecture Highlights

**Remix-Based Routing** - Utilized file-based routing with nested layouts for efficient code splitting and optimal loading strategies

**Server Components Strategy** - Product data, collections, and content rendered server-side for instant perceived performance and SEO benefits

**Edge Deployment** - Deployed to Oxygen (Shopify's edge runtime) for globally distributed, low-latency responses

**Headless CMS Integration** - Structured content management separate from product data for flexible marketing page updates

### Technical Stack

```
Frontend:
- Shopify Hydrogen (Remix framework)
- React 18 (Server Components)
- TypeScript
- Tailwind CSS

Backend:
- Shopify Storefront API (GraphQL)
- Hydrogen's built-in caching strategies
- Edge runtime optimization

Deployment:
- Shopify Oxygen (Edge network)
```

### Development Approach

Built with performance and SEO as primary constraints:
- Minimized JavaScript bundle size through selective hydration
- Implemented aggressive server-side caching strategies
- Optimized for Core Web Vitals (LCP, CLS, FID)
- Structured data markup for medical product compliance

---

## Project Status

This was a client project delivered in 2024. The live site has since migrated to a different platform, but this codebase represents production-quality Hydrogen development and demonstrates modern headless e-commerce architecture.

The code showcases:
- ✅ Real-world Hydrogen/Remix patterns
- ✅ Type-safe Shopify Storefront API integration  
- ✅ Server Component optimization strategies
- ✅ Production-ready error handling and loading states

---

## Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

**Note:** Requires Shopify store credentials and Storefront API access token. See Hydrogen documentation for setup instructions.

---

## Lessons Learned

**Server Components require different thinking** - Moving from traditional React patterns to RSC meant rethinking data fetching, caching, and component boundaries.

**Hydrogen's caching is opinionated** - Worked within Hydrogen's built-in caching strategies rather than fighting them, resulting in simpler and more performant code.

**Type safety pays dividends** - Full TypeScript coverage caught numerous integration issues during development that would have been runtime errors.

---

## Why Hydrogen?

Chose Shopify Hydrogen over traditional Shopify themes for:
- **Performance** - Server components and edge deployment for instant loads
- **Developer Experience** - Modern React patterns, TypeScript support, and superior debugging
- **SEO** - Server-side rendering crucial for product discovery
- **Flexibility** - Full control over storefront experience while maintaining Shopify's checkout/admin

---

*Built by Eric as a client project demonstrating headless e-commerce expertise with cutting-edge frameworks.*
