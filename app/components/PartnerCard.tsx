import Button from '~/components/Button';

interface PartnerCardProps {
  name: string;
  image: string;
  url: string;
}

export default function PartnerCard({name, image, url}: PartnerCardProps) {
  const handleClick = () => {
    // Push event to dataLayer for Google Tag Manager
    if (typeof window !== 'undefined' && window.dataLayer) {
      window.dataLayer.push({
        event: 'dealer_clicked',
        dealer_name: name,
        dealer_url: url,
      });
      console.log('Dealer Click Event Sent:', {
        dealer_name: name,
        dealer_url: url,
      });
    }
  };

  return (
    <div className="rounded-[10px] border border-[#CBD5E1] bg-white w-full max-w-[450px] h-[240px] flex flex-col justify-between items-center py-5">
      <div className="w-full max-w-[300px] h-[100px] flex justify-center items-center mb-2.5 px-10">
        <img
          src={image}
          alt={name}
          className="max-w-full max-h-full object-contain"
        />
      </div>
      <Button
        variant="primary"
        size="small"
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleClick}
        className="rounded-md bg-[#0047AB] text-white py-2.5 px-5 text-base text-center hover:bg-[#003580] transition-colors duration-200 font-helvetica"
      >
        Purchase Now
      </Button>
    </div>
  );
}
