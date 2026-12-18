import { notFound } from "next/navigation";
import { fetchLocation } from "@/app/lib/actions";

type Props = { children: React.ReactNode; params: Promise<{ id: string }> };

export default async function PlanetLayout({ children, params }: Props) {
    const { id } = await params;
    const location = await fetchLocation(id).catch(() => undefined);

    if (location === null) notFound();

    return children;
}
