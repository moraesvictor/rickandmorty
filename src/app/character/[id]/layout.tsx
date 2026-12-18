import { fetchCharacter } from "@/app/lib/actions"
import { headers } from "next/headers"
import { notFound } from "next/navigation"

export default async function CharacterLayout({ children, params }: LayoutProps<"/character/[id]">) {
    const isClientNavigation = (await headers()).get("rsc") === "1"

    if (!isClientNavigation) {
        const { id } = await params
        if (!(await fetchCharacter(id))) notFound()
    }

    return children
}
