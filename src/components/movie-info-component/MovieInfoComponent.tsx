import {FC} from "react";
import {IMovie} from "@/model/IMovie";
import StarRatingComponent from "@/components/star-rating-component/StarRatingComponent";
import {getGenres} from "@/services/server-actions/api.services";
import {GenreBadgeComponent} from "@/components/genre-badge-component/GenreBadgeComponent";
import {filterGenres} from "@/helper/filter-genres/useFilterGenres";

type Props = {
    movie: IMovie
}

export const MovieInfoComponent: FC<Props> = async ({movie}) => {
    const genre = await filterGenres(movie.genre_ids)

    return (
        <>
            <div className="img-wrapper">
                <img src={'https://image.tmdb.org/t/p/w500' + movie.poster_path} alt="PosterPreview IMG"/>
                <img src={'https://image.tmdb.org/t/p/w500' + movie.backdrop_path} alt="PosterPreview IMG"/>
            </div>
            <div className="movie-info-wrapper">
                <h3>{movie.title}</h3>
                <h5>original title: {movie.original_title}</h5>
                <div className={"movie-rating"}><StarRatingComponent rating={movie.vote_average}/> <span><b>{movie.vote_average.toFixed(1)}</b></span></div>
                <p>release_date: {movie.release_date}</p>
                <p>popularity: {movie.popularity.toFixed(1)}</p>
                <p>{movie.overview}</p>
            </div>
            <div className="movie-genres">
                {genre.map((genre) => (<GenreBadgeComponent genre={genre} key={genre.id} isClickAble={false}/>))}
            </div>

        </>
    )

};