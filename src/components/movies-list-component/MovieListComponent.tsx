"use server"
import {MovieListCardComponent} from "@/components/movie-list-card-component/MovieListCardComponent";
import {getAllMovie, searchMovie} from "@/services/api.services";

type Props = {
    searchParams: Promise<URLSearchParams>;
}

const MovieListComponent = async ({searchParams}: Props) => {
    const paramObj = await searchParams; // отримали { query?: string, page?: string }
    const params = new URLSearchParams(Object.entries(paramObj || {})); // тепер URLSearchParams
    let movies;
    const query = params.get("query");       // safe
    if (query) {
        console.log(query.toString());
        movies = await searchMovie(params.toString());
    } else {
        console.log(params.toString());
        movies = await getAllMovie(params.toString())
    }

    return (
        <>
            <div className="movie-list-box">
                {
                    movies.map((movie) => (<MovieListCardComponent key={movie.id} movie={movie}/>))
                }
            </div>
            <hr/>
        </>
    );
};
export default MovieListComponent;