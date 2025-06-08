import {ReactNode} from 'react';
import Spacer from './Spacer';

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
  heading = "LEARN MORE",
  content = "Experience the future of dental handpiece cleaning with Blue Dot Technology—because when it comes to maintaining the highest standards of hygiene, only the best will do.",
  buttons = [
    { name: "Contact Us", link: "/contact" }
  ]
}: MainCTAProps) {
  return (
    <div className="w-full">
      <div className="container mx-auto px-4">
        <Spacer height={60} />
        
        <div 
          className="relative z-10 rounded-[20px] bg-ritewipe-primary bg-cover bg-center overflow-hidden"
          style={{
            backgroundImage: "url('https://ritewipe.com/wp-content/uploads/2024/07/Dot-Wave-Graphic-Var2.png')"
          }}
        >
          <div className="flex flex-col md:flex-row items-center justify-center gap-8 px-8 md:px-16 py-12">
            
            {/* Content Column */}
            <div className="flex-1 max-w-2xl text-center md:text-left">
              <h2 className="text-[2rem] font-montserrat font-normal text-white uppercase mb-8">
                {heading}
              </h2>
              
              <div className="text-base font-montserrat font-normal text-white leading-[1.8]">
                {typeof content === 'string' ? (
                  <p>{content}</p>
                ) : (
                  content
                )}
              </div>
            </div>
            
            {/* Button Column */}
            <div className="flex flex-col items-center md:items-start gap-3">
              {buttons.map((button, index) => (
                <a
                  key={index}
                  href={button.link}
                  className="
                    bg-white text-ritewipe-secondary 
                    hover:text-white hover:border-white hover:border-[3px]
                    transition-all duration-200
                    px-6 py-4 
                    text-base font-medium
                    rounded
                    w-full max-w-[250px] lg:max-w-[350px]
                    text-center
                    block
                  "
                >
                  {button.name}
                </a>
              ))}
            </div>
            
          </div>
        </div>
        
        <Spacer height={60} />
      </div>
    </div>
  );
}