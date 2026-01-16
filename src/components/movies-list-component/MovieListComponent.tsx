import {getAllMovie} from "@/services/client-actions/api.services";
import {MovieListCardComponent} from "@/components/movie-list-card-component/MovieListCardComponent";

const MovieListComponent = async () => {
    const movies = await getAllMovie();
type searchParams = {}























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