import { capitalizeFirstLetter, renderStatus } from "@/app/lib/utils";

export const StatusTag = ({ status }: { status: string }) => {
  return (
    <div className="flex rounded-3xl bg-white px-3 py-1">
      {renderStatus(status)}
      <span className="ml-1 font-bold text-gray-800">{capitalizeFirstLetter(status)}</span>
    </div>
  );
};
