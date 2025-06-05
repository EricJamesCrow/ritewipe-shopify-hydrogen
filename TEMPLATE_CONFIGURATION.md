# Template Configuration Guide

This Shopify Hydrogen template is designed to be reusable across different brands and websites. By configuring environment variables, you can quickly adapt this template for any e-commerce brand.

## Quick Setup for New Brands

### 1. Copy Environment Variables
```bash
cp .env.example .env
```

### 2. Configure Brand Settings
Update these key environment variables in your `.env` file:

```env
# Brand Identity
PUBLIC_BRAND_NAME=YourBrandName
PUBLIC_BRAND_DOMAIN=yourdomain.com
PUBLIC_METRICS_DOMAIN=metrics.yourdomain.com

# Logo Assets
PUBLIC_MOBILE_LOGO_URL=https://cdn.shopify.com/s/files/1/your/path/mobile-logo.webp
PUBLIC_DESKTOP_LOGO_URL=https://cdn.shopify.com/s/files/1/your/path/desktop-logo.webp

# Shopify Store Configuration
PUBLIC_STORE_DOMAIN=your-store.myshopify.com
PUBLIC_STOREFRONT_ID=your_storefront_id
PUBLIC_STOREFRONT_API_TOKEN=your_storefront_api_token
```

### 3. Update Content
After configuring environment variables, you'll want to update:

- **SEO Content**: Update descriptions in `app/lib/seo.server.ts`
- **Homepage Content**: Modify collections and messaging in `app/routes/($locale)._index.tsx`
- **Blog Content**: Update blog descriptions in `app/routes/($locale).blogs.$blogHandle._index.tsx`
- **Colors**: Customize brand colors in `tailwind.config.js`

## Environment Variables Reference

### Brand Configuration
| Variable | Purpose | Example |
|----------|---------|---------|
| `PUBLIC_BRAND_NAME` | Brand name used throughout the site | `RiteWipe` |
| `PUBLIC_BRAND_DOMAIN` | Main domain for CSP and security headers | `ritewipe.com` |
| `PUBLIC_METRICS_DOMAIN` | Analytics/metrics subdomain | `metrics.ritewipe.com` |
| `PUBLIC_MOBILE_LOGO_URL` | Logo for mobile devices | URL to mobile logo image |
| `PUBLIC_DESKTOP_LOGO_URL` | Logo for desktop devices | URL to desktop logo image |

### Shopify Configuration
| Variable | Purpose | Required |
|----------|---------|----------|
| `PUBLIC_STORE_DOMAIN` | Your Shopify store domain | ✅ |
| `PUBLIC_STOREFRONT_ID` | Shopify storefront ID | ✅ |
| `PUBLIC_STOREFRONT_API_TOKEN` | Public storefront API token | ✅ |
| `PRIVATE_STOREFRONT_API_TOKEN` | Private storefront API token | ✅ |
| `PUBLIC_CUSTOMER_ACCOUNT_API_CLIENT_ID` | Customer account API client ID | ✅ |

## Template Features

### ✅ Environment-Driven Configuration
- All domain references use environment variables
- Brand name and logos are configurable
- Easy switching between development/staging/production

### ✅ Reusable Components
- Header component adapts to any brand
- Footer displays configured brand name
- SEO components use environment-based configuration

### ✅ Security
- Content Security Policy (CSP) headers use configured domains
- No hardcoded domain references in security configurations

## Example Configurations

### RiteWipe (Cleaning Products)
```env
PUBLIC_BRAND_NAME=RiteWipe
PUBLIC_BRAND_DOMAIN=ritewipe.com
PUBLIC_METRICS_DOMAIN=metrics.ritewipe.com
PUBLIC_MOBILE_LOGO_URL=https://cdn.shopify.com/s/files/1/0715/4991/files/ritewipe-mobile-logo.webp
PUBLIC_DESKTOP_LOGO_URL=https://cdn.shopify.com/s/files/1/0715/4991/files/ritewipe-logo.webp
```

### Fashion Brand Example
```env
PUBLIC_BRAND_NAME=StyleCo
PUBLIC_BRAND_DOMAIN=styleco.com
PUBLIC_METRICS_DOMAIN=metrics.styleco.com
PUBLIC_MOBILE_LOGO_URL=https://cdn.shopify.com/s/files/1/xxxx/xxxx/files/styleco-mobile-logo.webp
PUBLIC_DESKTOP_LOGO_URL=https://cdn.shopify.com/s/files/1/xxxx/xxxx/files/styleco-logo.webp
```

## Deployment Checklist

- [ ] Update all environment variables in `.env`
- [ ] Configure Shopify store settings
- [ ] Upload brand logos to Shopify CDN
- [ ] Update content descriptions and messaging
- [ ] Customize brand colors in Tailwind config
- [ ] Test all functionality with new configuration
- [ ] Update favicon and meta images
- [ ] Configure analytics and tracking IDs

## Troubleshooting

### Logo Not Displaying
- Verify logo URLs are accessible
- Check Shopify CDN permissions
- Ensure image files are optimized (WebP recommended)

### Domain Errors
- Verify all domain environment variables are set
- Check CSP configuration in `app/entry.server.tsx`
- Ensure domains match in security headers

### Build Errors
- Check TypeScript definitions in `remix.env.d.ts`
- Verify all required environment variables are defined
- Run `npm run build` to catch configuration issues

## Support

This template is designed to be brand-agnostic and easily configurable. The environment variable approach ensures that the same codebase can be used across multiple brands and websites with minimal changes.

For additional customization beyond environment variables, focus on:
1. Content updates in route files
2. Brand color schemes in Tailwind config
3. Typography and font selections
4. Custom component styling