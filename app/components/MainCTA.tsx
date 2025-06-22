import {ReactNode} from 'react';
import Button, {ButtonGroup} from './Button';

interface CTAButton {
  name: string;
  link: string;
}

interface MainCTAProps {
  heading?: string;
  content?: ReactNode | string;
  buttons?: CTAButton[];
}

export default function MainCTA({
  heading = 'LEARN MORE',
  content = 'Experience the future of dental handpiece cleaning with Blue Dot Technology—because when it comes to maintaining the highest standards of hygiene, only the best will do.',
  buttons = [{name: 'Contact Us', link: '/contact'}],
}: MainCTAProps) {
  return (
    <section className="w-full">
      <div className="w-full px-4 xl:px-0 max-w-[1260px] mx-auto">
        <div
          className="main-cta relative z-10 rounded-[20px] bg-ritewipe-primary bg-cover bg-center overflow-hidden"
          style={{
            backgroundImage:
              "url('https://cdn.shopify.com/s/files/1/0934/3519/9809/files/Dot-Wave-Graphic-Var2.png')",
          }}
        >
          <div className="flex flex-col md:flex-row items-center justify-center gap-12 md:gap-32 px-8 md:px-16 pt-12 pb-16">
            {/* Content Column */}
            <div className="max-w-md text-center md:text-left">
              <h2 className="text-[2rem] font-normal text-white uppercase mb-[24px]">
                {heading}
              </h2>

              <div className="text-basefont-normal text-white leading-[1.8]">
                {typeof content === 'string' ? <p>{content}</p> : content}
              </div>
            </div>

            {/* Button Column */}
            <ButtonGroup className="flex flex-col items-center md:items-start gap-3">
              {buttons.map((button, index) => (
                <Button
                  key={index}
                  variant="light"
                  size="medium"
                  href={button.link}
                >
                  {button.name}
                </Button>
              ))}
            </ButtonGroup>
          </div>
        </div>
      </div>
    </section>
  );
}
