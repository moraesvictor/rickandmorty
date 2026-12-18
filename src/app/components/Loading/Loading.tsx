import Image from "next/image";
import Morty from "../../../assets/morty.png";

export const Loading = () => {
  return (
    <div className="pointer-events-none fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-[max(1rem,env(safe-area-inset-right))] z-50">
      <span role="status" className="sr-only">
        Loading…
      </span>
      <Image
        src={Morty}
        alt=""
        width={56}
        height={56}
        loading="eager"
        className="h-14 w-14 object-contain drop-shadow-md motion-safe:animate-spin"
      />
    </div>
  );
};
