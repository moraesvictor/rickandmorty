import clsx from "clsx";
import Image, { StaticImageData } from "next/image";

export type FilterOption = {
  value: string;
  label: string;
  icon?: StaticImageData;
};

type FilterChipsProps = {
  name: string;
  legend: string;
  options: FilterOption[];
  value: string;
  onChange: (value: string) => void;
};

export const FilterChips = ({ name, legend, options, value, onChange }: FilterChipsProps) => {
  return (
    <fieldset className="min-w-0">
      <legend className="mb-1 text-sm font-bold">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => {
          const id = `${name}-${option.value || "all"}`;
          const checked = value === option.value;
          return (
            <div key={id} className="relative">
              <input
                id={id}
                type="radio"
                name={name}
                value={option.value}
                checked={checked}
                onChange={() => onChange(option.value)}
                className="peer sr-only"
              />
              <label
                htmlFor={id}
                className={clsx(
                  "flex min-h-11 cursor-pointer select-none items-center gap-2 rounded-full border px-3 text-sm sm:px-4 font-bold transition-colors",
                  "peer-focus-visible:outline-none peer-focus-visible:ring-4 peer-focus-visible:ring-gray-900 peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-white",
                  checked
                    ? "border-[#1F1F1F] bg-[#1F1F1F] text-white"
                    : "border-gray-300 bg-white text-gray-800 hover:border-gray-800"
                )}
              >
                {option.icon && <Image src={option.icon} alt="" width={18} height={18} />}
                {option.label}
              </label>
            </div>
          );
        })}
      </div>
    </fieldset>
  );
};
