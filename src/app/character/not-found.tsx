import Link from "next/link"

export default function CharacterNotFound() {
    return (
        <div className="flex flex-col items-center gap-4 px-6 py-16 text-center">
            <title>Character not found | Rick and Morty</title>
            <h1 className="font-bold text-3xl lg:text-4xl">Character not found</h1>
            <p className="text-gray-700">This character doesn&apos;t exist in any known dimension.</p>
            <Link
                href="/"
                className="inline-flex min-h-11 items-center rounded-3xl border-4 border-[#bfde42] px-6 font-bold text-[#42b4ca] hover:bg-[#bfde42] hover:text-gray-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#42b4ca]"
            >
                Back to Characters
            </Link>
        </div>
    )
}
