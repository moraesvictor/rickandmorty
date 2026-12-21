import clsx from "clsx";
import { StaticImport } from "next/dist/shared/lib/get-img-props";
import Image from "next/image";
import { ReactNode } from "react";

export const InfoTag = ({
  title,
  description,
  className,
  icon,
}: {
  title: string;
  description: ReactNode;
  className?: string;
  icon: string | StaticImport;
}) => {
  return (
    <div className={clsx("flex w-full items-center", className)}>
      <Image className="mr-4" src={icon} alt="" width={36} height={36} />
      <div className="flex w-full flex-col">
        <span className="poppins font-bold text-brand-cyan-text">{title}</span>
        <span className="font-semibold">{description}</span>
      </div>
    </div>
  );
};
