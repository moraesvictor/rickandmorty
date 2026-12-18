export default function PlanetsLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <h1 className="sr-only">Planets</h1>
            {children}
        </>
    )
}
