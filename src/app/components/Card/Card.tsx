import { capitalizeFirstLetter, renderStatus } from "@/app/lib/utils";
import Image from "next/image";
import Link from "next/link";

type CardProps = {
  href: string;
  imageUrl: string;
  status: string;
  name: string;
  priority?: boolean;
};

export const Card = ({ href, imageUrl, status, name, priority = false }: CardProps) => {
  return (
    <Link
      href={href}
      className="flex flex-col shadow-md border-stone-900 rounded-md focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-gray-900 focus-visible:ring-offset-2 focus-visible:ring-offset-white"
    >
      <Image
        className="rounded-t-md w-full h-auto"
        src={imageUrl || ""}
        alt=""
        width="300"
        height="300"
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, (min-width: 480px) 50vw, 100vw"
      />
      <div className="bg-white px-2 py-3 pb-2 flex flex-col rounded-b-md flex-grow">
        <div className="flex flex-wrap items-start justify-between gap-x-2 gap-y-1">
          <span className="text-gray-600 text-sm ml-2 poppins font-bold min-w-0 max-w-full break-words">{name}</span>

          <div className="flex items-center shrink-0 ml-auto">
            {renderStatus(status)}
            <span className="text-gray-600 text-sm ml-2 poppins">{capitalizeFirstLetter(status)}</span>
          </div>
        </div>
      </div>
    </Link>
  );
};
