import './page.css'
import {GenreBadgesComponent} from "@/components/genre-badges-component/GenreBadgesComponent";
import MovieListComponent from "@/components/movies-list-component/MovieListComponent";
import {Pagination} from "@/components/pagination/Pagination";
import {SearchParams} from "next/dist/server/request/search-params";

type Props = {
    searchParams: Promise<SearchParams>;
}
export default function Home({searchParams}: Props) {
    return (
        <div>
            <GenreBadgesComponent/>
            <MovieListComponent searchParams={searchParams}/>
            <Pagination searchParams={searchParams}/>
        </div>
    )
}
