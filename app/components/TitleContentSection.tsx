import {ReactNode} from 'react';
import Spacer from './Spacer';

interface TitleContentSectionProps {
  title?: string;
  children: ReactNode;
}

export default function TitleContentSection({
  title = 'KILL GERMS, NOT YOUR HANDPIECES',
  children,
}: TitleContentSectionProps) {
  return (
    <section className="w-full">
      {/* Heading Section */}
      <section className="w-full">
        <div className="container mx-auto px-4 pt-12">
          <h3 className="text-2xl md:text-3xl lg:text-4xl font-light font-montserrat text-ritewipe-primary uppercase text-center">
            {title}
          </h3>
        </div>
      </section>

      {/* Spacer Section */}
      <Spacer height={10} />

      {/* Content Section */}
      <section className="w-full">
        <div className="container mx-auto px-4">
          <div className="max-w-[1260px] mx-auto">
            <div className="prose prose-lg max-w-none text-gray-800 leading-relaxed">
              {children}
            </div>
          </div>
        </div>
      </section>
    </section>
  );
}
