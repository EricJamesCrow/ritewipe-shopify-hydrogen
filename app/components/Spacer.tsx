/**
 * Spacer component for adding vertical spacing between elements.
 * 
 * @param height - The height of the spacer. Can be:
 * - Number: Custom pixel value (e.g., 10, 60, 100)
 * - String options:
 *   - "10", "20", "30", "40", "50", "60" - Fixed pixel heights
 *   - "20x2", "30x2", "40x2", "50x2", "60x2" - Responsive (2x on larger screens)
 *   - "responsive" - Scales across all breakpoints (20px → 30px → 40px → 50px → 60px)
 * 
 * @example
 * // Fixed 60px spacing
 * <Spacer height={60} />
 * 
 * @example
 * // Responsive spacing (20px mobile, 40px tablet+)
 * <Spacer height="20x2" />
 * 
 * @example  
 * // Fully responsive across all breakpoints
 * <Spacer height="responsive" />
 */
interface SpacerProps {
  /** 
   * Height of the spacer. 
   * Number = pixels, String = predefined responsive options 
   */
  height: number | string;
}

export default function Spacer({ height }: SpacerProps) {
  // Convert height to appropriate CSS value
  const getHeightClass = () => {
    // Handle numeric values (convert to pixels)
    if (typeof height === 'number') {
      return `h-[${height}px]`;
    }
    
    // Handle string values (responsive options)
    const heightMap: { [key: string]: string } = {
      '10': 'h-[10px]',
      '20': 'h-[20px]',
      '30': 'h-[30px]',
      '40': 'h-[40px]',
      '50': 'h-[50px]',
      '60': 'h-[60px]',
      '20x2': 'h-[20px] sm:h-[40px]',
      '30x2': 'h-[30px] sm:h-[60px]',
      '40x2': 'h-[40px] sm:h-[80px]',
      '50x2': 'h-[50px] sm:h-[100px]',
      '60x2': 'h-[60px] sm:h-[120px]',
      'responsive': 'h-[20px] sm:h-[30px] md:h-[40px] lg:h-[50px] xl:h-[60px]',
    };

    return heightMap[height as string] || `h-[${height}px]`;
  };

  return <div className={`w-full ${getHeightClass()}`} />;
}