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
      className="flex flex-col rounded-md border-stone-900 shadow-md focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-gray-900 focus-visible:ring-offset-2 focus-visible:ring-offset-white"
    >
      <Image
        className="h-auto w-full rounded-t-md"
        src={imageUrl || ""}
        alt=""
        width="300"
        height="300"
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, (min-width: 480px) 50vw, 100vw"
      />
      <div className="flex flex-grow flex-col rounded-b-md bg-white px-2 py-3 pb-2">
        <div className="flex flex-wrap items-start justify-between gap-x-2 gap-y-1">
          <span className="poppins ml-2 min-w-0 max-w-full break-words text-sm font-bold text-gray-600">{name}</span>

          <div className="ml-auto flex shrink-0 items-center">
            {renderStatus(status)}
            <span className="poppins ml-2 text-sm text-gray-600">{capitalizeFirstLetter(status)}</span>
          </div>
        </div>
      </div>
    </Link>
  );
};
