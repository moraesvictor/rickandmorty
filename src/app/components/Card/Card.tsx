import { capitalizeFirstLetter, renderStatus } from "@/app/lib/utils";
import Image from "next/image";


type CardProps = {
  imageUrl: string;
  status: string;
  name: string;
  onClick?: () => void;
};

export const Card = ({ imageUrl, status, name, onClick }: CardProps) => {
  return (
    <div className="flex flex-col shadow-md border-stone-900 rounded-md cursor-pointer" onClick={onClick}>
      <Image
        className="rounded-t-md w-full h-auto"
        src={imageUrl || ""}
        alt={name}
        width="300"
        height="300"
        sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, (min-width: 480px) 50vw, 100vw"
      />
      <div className="bg-white px-2 py-3 pb-2 flex flex-col rounded-b-md flex-grow">
        <div className="flex items-start justify-between gap-2">
          <span className="text-gray-600 text-sm ml-2 poppins font-bold min-w-0 break-words">{name}</span>

          <div className="flex items-center shrink-0">
            {renderStatus(status)}
            <span className="text-gray-600 text-sm ml-2 poppins">{capitalizeFirstLetter(status)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
