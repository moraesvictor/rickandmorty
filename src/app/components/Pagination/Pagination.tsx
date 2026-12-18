import clsx from "clsx";
import arrow from "../../../../public/arrow.svg"
import doubleArrow from "../../../../public/double_arrow.svg"

import Image from "next/image";
type PaginationProps = {
  currentPage: number;
  totalPages: number;
  onChangePage: (page: number) => void;
  className?: string;
};

const navButtonClass = "flex h-11 w-11 shrink-0 items-center justify-center rounded-md disabled:opacity-40 disabled:cursor-not-allowed";

export const Pagination = ({
  totalPages,
  onChangePage,
  currentPage,
  className
}: PaginationProps) => {
  const adjacentPages = () => {
    if (currentPage === 1) return 4;
    if (currentPage === 2) return 3;
    return 2;
  };
  const startPage = Math.max(1, currentPage - adjacentPages());
  const endPage = Math.min(totalPages, currentPage + adjacentPages());

  const pages = Array.from(
    { length: endPage - startPage + 1 },
    (_, index) => startPage + index
  );

  const isFirst = currentPage <= 1;
  const isLast = currentPage >= totalPages;

  return (
    <nav aria-label="Pagination" className={clsx("flex w-full justify-center items-center gap-1", className)}>
      <button
        type="button"
        aria-label="First page"
        onClick={() => onChangePage(1)}
        disabled={isFirst}
        className={navButtonClass}
      >
        <Image className="rotate-180" alt="" width={22} src={doubleArrow} />
      </button>
      <button
        type="button"
        aria-label="Previous page"
        onClick={() => onChangePage(Math.max(1, currentPage - 1))}
        disabled={isFirst}
        className={navButtonClass}
      >
        <Image className="rotate-180" src={arrow} alt="" width={22} />
      </button>

      {pages.map((page) => (
        <button
          type="button"
          onClick={() => onChangePage(page)}
          key={page}
          aria-label={`Page ${page}`}
          aria-current={currentPage === page ? "page" : undefined}
          className={clsx("border-2 border-[#42b4ca] rounded-[50%] h-11 w-11 shrink-0 items-center justify-center", {
            "bg-[#bfde42] text-gray-800 border-none": currentPage === page,
            "hidden sm:flex": Math.abs(page - currentPage) > 1,
            "flex": Math.abs(page - currentPage) <= 1,
          })}
        >
          {page}
        </button>
      ))}

      <button
        type="button"
        aria-label="Next page"
        onClick={() => onChangePage(Math.min(totalPages, currentPage + 1))}
        disabled={isLast}
        className={navButtonClass}
      >
        <Image src={arrow} alt="" width={22} />
      </button>
      <button
        type="button"
        aria-label="Last page"
        onClick={() => onChangePage(totalPages)}
        disabled={isLast}
        className={navButtonClass}
      >
        <Image alt="" width={22} src={doubleArrow} />
      </button>
    </nav>
  );
};
