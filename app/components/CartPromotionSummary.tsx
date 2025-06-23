import {motion} from 'framer-motion';
import {GiftIcon} from '@heroicons/react/24/outline';

interface CartPromotionSummaryProps {
  quantity: number;
  freeQuantity: number;
  totalSaved: number;
  currencyCode: string;
}

export default function CartPromotionSummary({
  quantity,
  freeQuantity,
  totalSaved,
  currencyCode,
}: CartPromotionSummaryProps) {
  const formatPrice = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currencyCode,
    }).format(amount);
  };

  if (freeQuantity === 0) return null;

  return (
    <motion.div
      initial={{opacity: 0, y: -10}}
      animate={{opacity: 1, y: 0}}
      className="bg-gradient-to-r from-green-50 to-blue-50 border border-green-200 rounded-lg p-4 mb-4"
    >
      <div className="flex items-start space-x-3">
        <div className="flex-shrink-0">
          <div className="bg-green-100 rounded-full p-2">
            <GiftIcon className="h-5 w-5 text-green-600" />
          </div>
        </div>
        <div className="flex-1">
          <h3 className="text-sm font-semibold text-green-800 mb-1">
            Promotion Applied!
          </h3>
          <p className="text-sm text-green-700">
            Buy {quantity} Get {freeQuantity} FREE
          </p>
          <div className="mt-2 flex items-center justify-between">
            <span className="text-xs text-gray-600">
              {freeQuantity} free {freeQuantity === 1 ? 'pouch' : 'pouches'} included
            </span>
            <span className="text-sm font-bold text-green-700">
              You saved {formatPrice(totalSaved)}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
