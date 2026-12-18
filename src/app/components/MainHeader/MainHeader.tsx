import Image from "next/image";
import bannerLeft from "../../../../public/banner-left.webp";
import bannerRight from "../../../../public/banner-right.webp";

export const MainHeader = () => {
  return (
    <header className="flex h-20 items-stretch justify-between overflow-hidden bg-[#252525] md:h-[140px]">
      <Image
        alt="Rick and Morty Explorer"
        src={bannerLeft}
        width={bannerLeft.width}
        height={bannerLeft.height}
        priority
        sizes="(min-width: 768px) 370px, 212px"
        className="h-full w-auto max-w-none"
      />
      <Image
        alt=""
        src={bannerRight}
        width={bannerRight.width}
        height={bannerRight.height}
        sizes="180px"
        className="hidden h-full w-auto max-w-none md:block"
      />
    </header>
  );
};
