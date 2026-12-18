"use client";

import { ErrorState } from "@/app/components/ErrorState/ErrorState";

export default function PlanetError({ retry }: { error: unknown; retry: () => void }) {
    return (
        <ErrorState
            message="We couldn't load this planet right now. Check your connection and try again."
            onRetry={() => retry()}
        />
    );
}
