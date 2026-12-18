import { capitalizeFirstLetter, renderStatus } from "@/app/lib/utils";
import Image from "next/image";
import Link from "next/link";
import { useId } from "react";

type CardProps = {
  href: string;
  imageUrl: string;
  status: string;
  name: string;
};

export const Card = ({ href, imageUrl, status, name }: CardProps) => {
  const nameId = useId();
  const statusId = useId();

  return (
    <Link
      href={href}
      aria-labelledby={nameId}
      aria-describedby={statusId}
      className="flex flex-col shadow-md border-stone-900 rounded-md focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-gray-900 focus-visible:ring-offset-2 focus-visible:ring-offset-white"
    >
      <Image
        className="rounded-t-md w-full h-auto"
        src={imageUrl || ""}
        alt=""
        width="300"
        height="300"
        sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, (min-width: 480px) 50vw, 100vw"
      />
      <div className="bg-white px-2 py-3 pb-2 flex flex-col rounded-b-md flex-grow">
        <div className="flex items-start justify-between gap-2">
          <span id={nameId} className="text-gray-600 text-sm ml-2 poppins font-bold min-w-0 break-words">{name}</span>

          <div className="flex items-center shrink-0">
            {renderStatus(status)}
            <span id={statusId} className="text-gray-600 text-sm ml-2 poppins">{capitalizeFirstLetter(status)}</span>
          </div>
        </div>
      </div>
    </Link>
  );
};
