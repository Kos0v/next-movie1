'use client'

import {AddSearchParams} from "@/helper/add-search-params/addSeacrhParams";
import {IGenre} from "@/model/IGenre";
import {useSearchParams} from "next/navigation";
interface GenreBadgeComponentProps {
    genre: IGenre
    isClickAble: boolean
}


export const GenreBadgeComponent = ({genre, isClickAble}: GenreBadgeComponentProps) => {
    const {setSearchParams} = AddSearchParams()
    const searchParams = useSearchParams();



    if(!isClickAble){
        return (
            <div className="genre-badge"            >
                {genre.name}
            </div>
        );
    }
    return (
        <div className="genre-badge" onClick={() => setSearchParams({key: 'with_genres', value: genre.id.toString()})}
              style={{
                 backgroundColor: searchParams.get("with_genres") === genre.id.toString() ? "grey" : "white",
             }}
        >
            {genre.name}
        </div>
    );
}
