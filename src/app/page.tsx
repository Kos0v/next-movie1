import './page.css'
import {GenreBadgesComponent} from "@/components/genre-badges-component/GenreBadgesComponent";
import MovieListComponent from "@/components/movies-list-component/MovieListComponent";
import {Pagination} from "@/components/pagination/Pagination";

export default function Home() {
    return (
        <div>
            <GenreBadgesComponent/>
            <MovieListComponent/>
            <Pagination/>
        </div>
    )
}
