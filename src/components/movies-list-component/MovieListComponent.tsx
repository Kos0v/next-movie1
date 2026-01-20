"use server"
import {MovieListCardComponent} from "@/components/movie-list-card-component/MovieListCardComponent";
import { getMovies, searchMovie} from "@/services/api.services";

type Props = {
    searchParams: Promise<URLSearchParams>;
}

const MovieListComponent = async ({searchParams}: Props) => {
    const paramObj = await searchParams;
    const params = new URLSearchParams(Object.entries(paramObj || {}));
    let movies;
    const query = params.get("query");
    if (query) {
        console.log(query.toString());
        movies = await searchMovie(params.toString());
    } else {
        console.log(params.toString());
        movies = await getMovies(params.toString())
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