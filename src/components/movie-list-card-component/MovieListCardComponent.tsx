"use server"
import {IMovie} from "@/model/IMovie";
import {PosterPreviewComponent} from "@/components/poster-preview-component/PosterPreviewComponent";
import {GenreBadgeComponent} from "@/components/genre-badge-component/GenreBadgeComponent";
import {filterGenres} from "@/helper/filter-genres/useFilterGenres";
import dynamic from "next/dist/shared/lib/app-dynamic";
const StarRatingComponent = dynamic(
    () => import('@/components/star-rating-component/StarRatingComponent'),
    { ssr: false }
);
interface MovieListCardComponentProps {
    movie: IMovie
}

export const MovieListCardComponent = async ({movie}: MovieListCardComponentProps) => {
    const genre = await filterGenres(movie.genre_ids)
    return (
        <div className="movie-list-card">
            <PosterPreviewComponent movie={movie}/>
            <h3>{movie.title}</h3>
            <p>{movie.overview}</p>
            <StarRatingComponent rating={movie.vote_average}/>
            {genre.map((genre) => (<GenreBadgeComponent genre={genre} key={genre.id} isClickAble={false}/>))}
            {movie.adult && <p>movie is adult </p>}
        </div>
    );
};