import { fetchCharacter } from "@/app/lib/actions"
import Image from "next/image"
import { notFound } from "next/navigation"
import species from '@/assets/species-icon.svg'
import subspecies from '@/assets/subspecies-icon.svg'
import gender from '@/assets/gender-icon.svg'
import origin from '@/assets/origin-icon.svg'
import location from '@/assets/localization-icon.svg'
import { StatusTag } from "../components/StatusTag"
import { InfoTag } from "@/app/components/infoTag/InfoTag"
import { Metadata } from "next"
import { baseOpenGraph } from "@/app/lib/site"

type Props = { params: Promise<{ id: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { id } = await params
    const character = await fetchCharacter(id)

    if (!character) return { title: 'Character not found' }

    const description = `${character.name}: ${character.species}, ${character.status}, from ${character.origin.name || 'unknown origin'}`
    const image = { url: character.image, width: 300, height: 300, alt: character.name }

    return {
        title: character.name,
        description,
        openGraph: {
            ...baseOpenGraph,
            url: `/character/${id}`,
            title: character.name,
            description,
            images: [image],
        },
        twitter: {
            card: 'summary',
            title: character.name,
            description,
            images: [image],
        },
    }
}

export default async function Character({ params }: Props) {
    const { id } = await params
    const character = await fetchCharacter(id)

    if (!character) notFound()

    return (
        <div className="flex flex-col items-center gap-8 px-6 py-10 sm:px-10 lg:flex-row lg:justify-center lg:gap-20 lg:px-20 lg:py-16">
            <Image
                width={300}
                height={300}
                preload
                fetchPriority="high"
                className="w-44 h-44 sm:w-56 sm:h-56 lg:w-[300px] lg:h-[300px] shrink-0 border-8 border-[#bfde42] rounded-[50%]"
                src={character.image}
                alt={character.name}
            />
            <div className="grid w-full max-w-[800px] grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-12 lg:gap-y-4 lg:gap-x-0">
                <div className="flex flex-col items-center gap-3 text-center sm:col-span-2 sm:flex-row sm:flex-wrap sm:justify-center lg:col-span-12 lg:justify-start lg:text-left">
                    <h1 className="font-bold text-4xl lg:text-[50px] lg:leading-tight lg:mr-2">{character.name}</h1>
                    <StatusTag status={character.status} />
                </div>
                <InfoTag icon={species} className="lg:col-span-4" title="Species" description={character.species} />
                <InfoTag icon={subspecies} className="lg:col-span-4" title="Type" description={character.type || "-"} />
                <InfoTag icon={gender} className="lg:col-span-4" title="Gender" description={character.gender} />
                <InfoTag icon={origin} className="lg:col-span-4" title="Origin" description={(character.origin.name || "-")} />
                <InfoTag icon={location} className="lg:col-span-6" title="Location" description={character.location.name} />
            </div>
        </div>
    )
}
