import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Other locations",
};

export default function OthersLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <h1 className="sr-only">Others</h1>
            {children}
        </>
    )
}
