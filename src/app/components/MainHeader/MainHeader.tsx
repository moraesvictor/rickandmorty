import Image from "next/image";
import banner from '../../../../public/rick_banner.jpg'

export const MainHeader = () => {
  return (
    <header>
      <Image
        alt="Rick and Morty Explorer"
        src={banner}
        sizes="100vw"
        className="w-full h-auto max-h-32 object-cover md:max-h-none"
      />
    </header>
  );
};
