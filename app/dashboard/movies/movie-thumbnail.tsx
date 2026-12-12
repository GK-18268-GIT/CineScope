"use client";

import Image from "next/image";
import { useState, useCallback } from "react";

interface MovieThumbnailProps {
    title: string;
    poster: string;
}

export function MovieThumbnail({ title, poster }: MovieThumbnailProps) {
    const [posterUrl, setPosterUrl] = useState(poster ?? "/placeholder.svg");

    const handleImageError = useCallback(() => {
        setPosterUrl("/placeholder.svg");
    }, []);

    return (
        <Image src={posterUrl} alt={title} width={28} height={28} className="h-10 rounded object-cover" onError={handleImageError} />
    );

}