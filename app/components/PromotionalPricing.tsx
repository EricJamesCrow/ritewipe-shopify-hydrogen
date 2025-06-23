import {useState, useEffect} from 'react';
import {motion, AnimatePresence} from 'framer-motion';
import {CartLineInput} from '@shopify/hydrogen/storefront-api-types';
import {ExclamationCircleIcon, GiftIcon} from '@heroicons/react/24/outline';

interface PromotionTier {
  minQuantity: number;
  freeQuantity: number;
  nextTier?: {
    minQuantity: number;
    freeQuantity: number;
    additionalNeeded: number;
  };
}

// Define promotion tiers based on the Shopify discount structure
const PROMOTION_TIERS: PromotionTier[] = [
  {
    minQuantity: 3,
    freeQuantity: 2,
    nextTier: {
      minQuantity: 6,
      freeQuantity: 4,
      additionalNeeded: 3,
    },
  },
  {
    minQuantity: 6,
    freeQuantity: 4,
    nextTier: {
      minQuantity: 9,
      freeQuantity: 6,
      additionalNeeded: 3,
    },
  },
  {
    minQuantity: 9,
    freeQuantity: 6,
    nextTier: {
      minQuantity: 12,
      freeQuantity: 8,
      additionalNeeded: 3,
    },
  },
  {
    minQuantity: 12,
    freeQuantity: 8,
  },
];

interface PromotionalPricingProps {
  selectedQuantity: number;
  variantId: string;
  onQuantityChange: (quantity: number) => void;
  onAddToCart: (lines: CartLineInput[]) => void;
  price: string;
  currencyCode: string;
}

export function PromotionalPricing({
  selectedQuantity,
  variantId,
  onQuantityChange,
  onAddToCart,
  price,
  currencyCode,
}: PromotionalPricingProps) {
  const [showUpsellMessage, setShowUpsellMessage] = useState(false);
  const [currentPromotion, setCurrentPromotion] = useState<PromotionTier | null>(null);
  const [upsellMessage, setUpsellMessage] = useState<string>('');

  useEffect(() => {
    // Check which promotion tier the customer qualifies for
    const qualifyingTier = PROMOTION_TIERS.find(
      (tier) => selectedQuantity >= tier.minQuantity
    );

    if (qualifyingTier) {
      setCurrentPromotion(qualifyingTier);
      setShowUpsellMessage(false);
    } else {
      // Check if customer is close to a promotion
      const nextTier = PROMOTION_TIERS[0];
      if (selectedQuantity > 0 && selectedQuantity < nextTier.minQuantity) {
        const needed = nextTier.minQuantity - selectedQuantity;
        setUpsellMessage(
          `Add ${needed} more ${needed === 1 ? 'pouch' : 'pouches'} to get ${
            nextTier.freeQuantity
          } FREE!`
        );
        setShowUpsellMessage(true);
      } else {
        setShowUpsellMessage(false);
      }
      setCurrentPromotion(null);
    }

    // Check for upsell opportunity even when qualified
    if (qualifyingTier && qualifyingTier.nextTier) {
      const needed = qualifyingTier.nextTier.minQuantity - selectedQuantity;
      if (needed > 0 && needed <= qualifyingTier.nextTier.additionalNeeded) {
        setUpsellMessage(
          `Add ${needed} more ${needed === 1 ? 'pouch' : 'pouches'} to get ${
            qualifyingTier.nextTier.freeQuantity - qualifyingTier.freeQuantity
          } additional FREE pouches!`
        );
        setShowUpsellMessage(true);
      }
    }
  }, [selectedQuantity]);

  const calculateSavings = () => {
    if (!currentPromotion) return 0;
    return parseFloat(price) * currentPromotion.freeQuantity;
  };

  const handlePromotionalAddToCart = () => {
    if (!currentPromotion) {
      // Regular add to cart
      onAddToCart([
        {
          merchandiseId: variantId,
          quantity: selectedQuantity,
        },
      ]);
    } else {
      // Add paid items + free items
      const totalQuantity = selectedQuantity + currentPromotion.freeQuantity;
      onAddToCart([
        {
          merchandiseId: variantId,
          quantity: totalQuantity,
          attributes: [
            {
              key: '_promotion',
              value: `Buy ${currentPromotion.minQuantity} Get ${currentPromotion.freeQuantity} Free`,
            },
          ],
        },
      ]);
    }
  };

  const formatPrice = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currencyCode,
    }).format(amount);
  };

  return (
    <div className="space-y-4">
      {/* Promotion Badge */}
      <AnimatePresence>
        {currentPromotion && (
          <motion.div
            initial={{opacity: 0, y: -10}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: -10}}
            className="bg-green-50 border border-green-200 rounded-lg p-4"
          >
            <div className="flex items-center space-x-2">
              <GiftIcon className="h-5 w-5 text-green-600" />
              <span className="font-semibold text-green-800">
                Promotion Applied!
              </span>
            </div>
            <p className="mt-2 text-green-700">
              Buy {currentPromotion.minQuantity} Get {currentPromotion.freeQuantity} FREE
            </p>
            <p className="text-sm text-green-600 mt-1">
              You're getting {currentPromotion.freeQuantity} FREE pouches!
            </p>
            {calculateSavings() > 0 && (
              <p className="text-sm font-semibold text-green-700 mt-2">
                You save: {formatPrice(calculateSavings())}
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Upsell Message */}
      <AnimatePresence>
        {showUpsellMessage && (
          <motion.div
            initial={{opacity: 0, y: -10}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: -10}}
            className="bg-blue-50 border border-blue-200 rounded-lg p-4"
          >
            <div className="flex items-start space-x-2">
              <ExclamationCircleIcon className="h-5 w-5 text-blue-600 mt-0.5" />
              <div className="flex-1">
                <p className="text-blue-800 font-medium">{upsellMessage}</p>
                {selectedQuantity < 3 && (
                  <button
                    onClick={() => onQuantityChange(3)}
                    className="mt-2 text-sm text-blue-600 hover:text-blue-700 underline font-medium"
                  >
                    Update quantity to 3
                  </button>
                )}
                {selectedQuantity >= 3 && selectedQuantity < 6 && (
                  <button
                    onClick={() => onQuantityChange(6)}
                    className="mt-2 text-sm text-blue-600 hover:text-blue-700 underline font-medium"
                  >
                    Update quantity to 6
                  </button>
                )}
                {selectedQuantity >= 6 && selectedQuantity < 9 && (
                  <button
                    onClick={() => onQuantityChange(9)}
                    className="mt-2 text-sm text-blue-600 hover:text-blue-700 underline font-medium"
                  >
                    Update quantity to 9
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Quick Promotion Buttons */}
      <div className="border-t pt-4">
        <p className="text-sm font-medium text-gray-700 mb-3">
          Quick add promotion bundles:
        </p>
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => onQuantityChange(3)}
            className={`py-2 px-3 rounded-md text-sm font-medium transition-colors ${
              selectedQuantity === 3
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            3 + 2 FREE
          </button>
          <button
            onClick={() => onQuantityChange(6)}
            className={`py-2 px-3 rounded-md text-sm font-medium transition-colors ${
              selectedQuantity === 6
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            6 + 4 FREE
          </button>
          <button
            onClick={() => onQuantityChange(9)}
            className={`py-2 px-3 rounded-md text-sm font-medium transition-colors ${
              selectedQuantity === 9
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            9 + 6 FREE
          </button>
          <button
            onClick={() => onQuantityChange(12)}
            className={`py-2 px-3 rounded-md text-sm font-medium transition-colors ${
              selectedQuantity === 12
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            12 + 8 FREE
          </button>
        </div>
      </div>

      {/* Summary */}
      {currentPromotion && (
        <div className="bg-gray-50 rounded-lg p-4 space-y-2">
          <div className="flex justify-between text-sm">
            <span>Subtotal ({selectedQuantity} pouches):</span>
            <span>{formatPrice(parseFloat(price) * selectedQuantity)}</span>
          </div>
          <div className="flex justify-between text-sm text-green-600">
            <span>FREE pouches ({currentPromotion.freeQuantity}):</span>
            <span>-{formatPrice(calculateSavings())}</span>
          </div>
          <div className="flex justify-between font-semibold pt-2 border-t">
            <span>Total items in cart:</span>
            <span>{selectedQuantity + currentPromotion.freeQuantity} pouches</span>
          </div>
        </div>
      )}
    </div>
  );
}

// Export helper function to calculate lines for cart
export function getPromotionalCartLines(
  variantId: string,
  quantity: number
): CartLineInput[] {
  const qualifyingTier = PROMOTION_TIERS.find(
    (tier) => quantity >= tier.minQuantity
  );

  if (!qualifyingTier) {
    return [
      {
        merchandiseId: variantId,
        quantity,
      },
    ];
  }

  // Return total quantity including free items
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
      ],
    },
  ];
}
