import {motion} from 'framer-motion';
import {CheckIcon} from '@heroicons/react/24/solid';

interface PromotionTier {
  buy: number;
  get: number;
  total: number;
  savings: number;
  isActive?: boolean;
  isQualified?: boolean;
}

interface PromotionTiersDisplayProps {
  currentQuantity: number;
  pricePerUnit: number;
  currencyCode: string;
  onSelectTier: (quantity: number) => void;
}

export default function PromotionTiersDisplay({
  currentQuantity,
  pricePerUnit,
  currencyCode,
  onSelectTier,
}: PromotionTiersDisplayProps) {
  const tiers: PromotionTier[] = [
    {
      buy: 3,
      get: 2,
      total: 5,
      savings: pricePerUnit * 2,
    },
    {
      buy: 6,
      get: 4,
      total: 10,
      savings: pricePerUnit * 4,
    },
    {
      buy: 9,
      get: 6,
      total: 15,
      savings: pricePerUnit * 6,
    },
    {
      buy: 12,
      get: 8,
      total: 20,
      savings: pricePerUnit * 8,
    },
  ];

  // Mark active and qualified tiers
  const tiersWithStatus = tiers.map((tier) => ({
    ...tier,
    isActive: currentQuantity === tier.buy,
    isQualified: currentQuantity >= tier.buy,
  }));

  const formatPrice = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currencyCode,
    }).format(amount);
  };

  return (
    <div className="bg-gradient-to-br from-blue-50 to-pink-50 rounded-xl p-6 my-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        Volume Discounts - The More You Buy, The More You Save!
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {tiersWithStatus.map((tier, index) => (
          <motion.button
            key={tier.buy}
            onClick={() => onSelectTier(tier.buy)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`relative p-4 rounded-lg border-2 transition-all duration-300 ${
              tier.isActive
                ? 'border-blue-500 bg-blue-50 shadow-lg'
                : tier.isQualified
                ? 'border-green-500 bg-green-50'
                : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-md'
            }`}
          >
            {/* Qualified Badge */}
            {tier.isQualified && (
              <div className="absolute -top-2 -right-2 bg-green-500 rounded-full p-1">
                <CheckIcon className="w-4 h-4 text-white" />
              </div>
            )}

            {/* Active Badge */}
            {tier.isActive && (
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-blue-600 text-white text-xs font-bold px-2 py-1 rounded-full">
                SELECTED
              </div>
            )}

            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900 mb-1">
                Buy {tier.buy}
              </div>
              <div className="text-lg text-green-600 font-semibold mb-2">
                Get {tier.get} FREE
              </div>
              <div className="text-sm text-gray-600 mb-3">
                Total: {tier.total} pouches
              </div>
              <div className="bg-gradient-to-r from-blue-600 to-pink-600 text-transparent bg-clip-text font-bold">
                Save {formatPrice(tier.savings)}
              </div>

              {/* Percentage Saved */}
              <div className="mt-2 text-xs text-gray-500">
                {Math.round((tier.get / tier.total) * 100)}% OFF
              </div>
            </div>

            {/* Call to action text */}
            {!tier.isQualified && currentQuantity > 0 && (
              <div className="mt-3 text-xs text-blue-600 font-medium">
                Add {tier.buy - currentQuantity} more
              </div>
            )}
          </motion.button>
        ))}
      </div>

      {/* Savings Summary */}
      {currentQuantity > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-6 p-4 bg-white rounded-lg border border-gray-200"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Your current selection:</p>
              <p className="font-semibold text-gray-900">
                {currentQuantity} {currentQuantity === 1 ? 'pouch' : 'pouches'}
              </p>
            </div>
            {tiersWithStatus.some(tier => tier.isQualified) && (
              <div className="text-right">
                <p className="text-sm text-gray-600">You're saving:</p>
                <p className="font-bold text-green-600">
                  {formatPrice(
                    tiersWithStatus.find(tier => tier.isActive)?.savings || 0
                  )}
                </p>
              </div>
            )}
          </div>
        </motion.div>
      )}

      {/* Educational Message */}
      <div className="mt-4 text-center">
        <p className="text-xs text-gray-500">
          Free pouches are automatically added to your cart when you qualify
        </p>
      </div>
    </div>
  );
}
