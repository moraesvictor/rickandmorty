"use client"

import Link from "next/link"

export default function CharacterError({ reset }: { error: Error & { digest?: string }, reset: () => void }) {
    return (
        <div role="alert" className="flex flex-col items-center gap-4 px-6 py-16 text-center">
            <h1 className="font-bold text-3xl lg:text-4xl">Something went wrong</h1>
            <p className="text-gray-700">We couldn&apos;t load this character right now. Please try again.</p>
            <div className="flex flex-wrap justify-center gap-3">
                <button
                    type="button"
                    onClick={reset}
                    className="inline-flex min-h-11 items-center rounded-3xl bg-[#bfde42] px-6 font-bold text-gray-800 hover:brightness-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#42b4ca]"
                >
                    Try again
                </button>
                <Link
                    href="/"
                    className="inline-flex min-h-11 items-center rounded-3xl border-4 border-[#bfde42] px-6 font-bold text-[#42b4ca] hover:bg-[#bfde42] hover:text-gray-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#42b4ca]"
                >
                    Back to Characters
                </Link>
            </div>
        </div>
    )
}
