import { LocationCard } from "../../components/LocationCard";

type PlanetCardProps = {
  id: number;
  name: string;
  dimension: string;
  residents: number;
};

export const formatDimension = (dimension: string) =>
  !dimension || dimension.toLowerCase() === "unknown" ? "Unknown dimension" : dimension;

export const formatResidents = (residents: number) => `${residents} ${residents === 1 ? "resident" : "residents"}`;

export const PlanetCard = ({ id, name, dimension, residents }: PlanetCardProps) => (
  <LocationCard
    href={`/locations/planets/${id}`}
    name={name}
    details={
      <>
        {formatDimension(dimension)} · <span className="whitespace-nowrap">{formatResidents(residents)}</span>
      </>
    }
  />
);
