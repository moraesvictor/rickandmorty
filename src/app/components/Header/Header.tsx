import clsx from "clsx";
import Image from "next/image";
import { ReactNode } from "react";
import Morty from "../../../assets/morty.png";

type HeaderProps = {
  title: string;
  className?: string;
  children?: ReactNode;
};

export const Header = ({ title, className, children }: HeaderProps) => {
  return (
    <header className={clsx("flex items-center gap-2 py-4", className)}>
      <div className="flex items-center">
        <Image src={Morty} alt="" width="40" height="40" />
        <h1 className="ml-2 text-3xl font-bold">{title}</h1>
      </div>
      {children}
    </header>
  );
};
