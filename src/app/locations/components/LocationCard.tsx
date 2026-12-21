import clsx from "clsx";
import Link from "next/link";
import { ReactNode } from "react";

type LocationCardProps = {
  name: string;
  details: ReactNode;
  href?: string;
};

const cardClassName =
  "flex h-full min-h-[76px] items-center gap-4 rounded-xl border-2 border-[#bfde42] bg-white px-[18px] py-4 text-gray-800";

export const LocationCard = ({ name, details, href }: LocationCardProps) => {
  const content = (
    <>
      <span aria-hidden="true" className="h-11 w-11 shrink-0 rounded-full bg-[#42b4ca]" />
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <h2 className="break-words text-lg font-semibold leading-snug">{name}</h2>
        <p className="text-sm text-gray-600">{details}</p>
      </div>
    </>
  );

  if (!href) return <div className={cardClassName}>{content}</div>;

  return (
    <Link
      href={href}
      className={clsx(
        cardClassName,
        "hover:shadow-md focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-gray-900 focus-visible:ring-offset-2 focus-visible:ring-offset-white"
      )}
    >
      {content}
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-6 w-6 shrink-0 text-gray-500"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="m9 6 6 6-6 6" />
      </svg>
    </Link>
  );
};
