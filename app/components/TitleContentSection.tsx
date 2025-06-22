import {ReactNode} from 'react';
import Spacer from './Spacer';
import {cn} from '~/lib/utils';

type AlignText = 'left' | 'center' | 'right' | 'justify';
type Width = 'full' | '680' | '720' | '840' | '1020' | '1260';

interface TitleContentSectionProps {
  title: string;
  children: ReactNode;
  alignText?: AlignText;
  width?: Width;
  className?: string;
  spacing?: number;
}

export default function TitleContentSection({
  title,
  children,
  alignText = 'left',
  width = '1260',
  className,
  spacing = 10,
}: TitleContentSectionProps) {
  return (
    <section className="w-full">
      {/* Heading Section */}
      <section className="w-full">
        <div className="container mx-auto px-4 pt-12">
          <h3 className="text-4xl font-light font-montserrat text-ritewipe-primary uppercase text-center">
            {title}
          </h3>
        </div>
      </section>

      {/* Spacer Section */}
      <Spacer height={spacing} />

      {/* Content Section */}
      <section className="w-full">
        <div className="container mx-auto px-4">
          <div
            className={cn(
              'mx-auto',
              width === 'full' && 'max-w-full',
              width === '680' && 'max-w-[680px]',
              width === '720' && 'max-w-[720px]',
              width === '840' && 'max-w-[840px]',
              width === '1020' && 'max-w-[1020px]',
              width === '1260' && 'max-w-[1260px]',
            )}
          >
            <div
              className={cn(
                'prose prose-lg max-w-none text-gray-800 leading-relaxed',
                alignText === 'left' && 'text-left',
                alignText === 'center' && 'text-center',
                alignText === 'right' && 'text-right',
                alignText === 'justify' && 'text-justify',
                className,
              )}
            >
              {children}
            </div>
          </div>
        </div>
      </section>
    </section>
  );
}
