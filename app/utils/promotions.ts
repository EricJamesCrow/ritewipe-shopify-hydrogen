import type {CartLineInput} from '@shopify/hydrogen/storefront-api-types';

interface PromotionTier {
  minQuantity: number;
  freeQuantity: number;
}

// Define promotion tiers based on the Shopify discount structure
const PROMOTION_TIERS: PromotionTier[] = [
  {
    minQuantity: 4,
    freeQuantity: 1,
  },
  {
    minQuantity: 8,
    freeQuantity: 2,
  },
  {
    minQuantity: 12,
    freeQuantity: 3,
  },
  {
    minQuantity: 16,
    freeQuantity: 4,
  },
];

/**
 * Calculates cart lines including free promotional items
 * Automatically adds free pouches when customer qualifies for promotions
 */
export function getPromotionalCartLines(
  variantId: string,
  quantity: number,
): CartLineInput[] {
  // Find the highest qualifying tier based on quantity
  const qualifyingTier = PROMOTION_TIERS.reduce((best, current) => {
    if (quantity >= current.minQuantity) {
      return !best || current.minQuantity > best.minQuantity ? current : best;
    }
    return best;
  }, null as PromotionTier | null);

  if (!qualifyingTier) {
    // No promotion applies, return regular quantity
    return [
      {
        merchandiseId: variantId,
        quantity,
      },
    ];
  }

  // Calculate the total quantity including free items
  const totalQuantity = quantity + qualifyingTier.freeQuantity;

  return [
    {
      merchandiseId: variantId,
      quantity: totalQuantity,
      attributes: [
        {
          key: '_promotion',
          value: `Buy ${qualifyingTier.minQuantity} Get ${qualifyingTier.freeQuantity} Free`,
        },
        {
          key: '_paid_quantity',
          value: quantity.toString(),
        },
        {
          key: '_free_quantity',
          value: qualifyingTier.freeQuantity.toString(),
        },
      ],
    },
  ];
}

/**
 * Checks if a quantity qualifies for a promotion
 */
export function qualifiesForPromotion(quantity: number): boolean {
  return PROMOTION_TIERS.some((tier) => quantity >= tier.minQuantity);
}

/**
 * Gets the promotion details for a given quantity
 */
export function getPromotionDetails(quantity: number): {
  qualifies: boolean;
  freeQuantity: number;
  promotionText: string;
} | null {
  const qualifyingTier = PROMOTION_TIERS.find(
    (tier) => quantity >= tier.minQuantity,
  );

  if (!qualifyingTier) {
    return null;
  }

  return {
    qualifies: true,
    freeQuantity: qualifyingTier.freeQuantity,
    promotionText: `Buy ${qualifyingTier.minQuantity} Get ${qualifyingTier.freeQuantity} Free`,
  };
}
