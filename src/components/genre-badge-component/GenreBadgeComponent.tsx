'use client'

import {IGenre} from "@/model/IGenre";
import {useSearchParams} from "next/navigation";
import Link from "next/link";

interface GenreBadgeComponentProps {
    genre: IGenre
    isClickAble: boolean
}


export const GenreBadgeComponent = ({genre, isClickAble}: GenreBadgeComponentProps) => {
    const searchParams = useSearchParams();


    if (!isClickAble) {
        return (
            <div className="genre-badge">
                {genre.name}
            </div>
        );
    }
    return (
        <Link href={{pathname: "/", query: {with_genres: genre.id}}}>
            <div className="genre-badge"
                 style={{
                     backgroundColor: searchParams.get("with_genres") === genre.id.toString() ? "grey" : "white",
                 }}
            >
                {genre.name}
            </div>
        </Link>
    );
}
