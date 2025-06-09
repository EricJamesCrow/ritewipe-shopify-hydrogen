import {ReactNode} from 'react';

interface TwoColumnSectionProps {
  leftColumn: ReactNode;
  rightColumn: ReactNode;
  className?: string;
  gutter?: 'small' | 'medium' | 'large';
  verticalAlign?: 'top' | 'center' | 'bottom';
}

export default function TwoColumnSection({
  leftColumn,
  rightColumn,
  className = '',
  gutter = 'large',
  verticalAlign = 'center',
}: TwoColumnSectionProps) {
  const gutterClasses = {
    small: 'gap-4 lg:gap-6',
    medium: 'gap-6 lg:gap-8',
    large: 'gap-8 lg:gap-12',
  };

  const alignClasses = {
    top: 'items-start',
    center: 'items-center',
    bottom: 'items-end',
  };

  return (
    <section className={`w-full ${className}`}>
      <div className="container mx-auto px-4">
        <div className="max-w-[1260px] mx-auto">
          <div className={`flex flex-col lg:flex-row ${gutterClasses[gutter]} ${alignClasses[verticalAlign]}`}>
            {/* Left Column */}
            <div className="w-full lg:w-1/2">
              <div className="flex justify-center lg:justify-start">
                {leftColumn}
              </div>
            </div>
            
            {/* Right Column */}
            <div className="w-full lg:w-1/2">
              {rightColumn}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}