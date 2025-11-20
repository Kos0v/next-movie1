import Link from "next/link";
import {IMovie} from "@/model/IMovie";

interface PosterPreviewComponentProps {
    movie: IMovie
}

export const PosterPreviewComponent = ({movie}: PosterPreviewComponentProps) => {
    return (
        <Link href={{pathname:'/movie/'+movie.id,query:{data:JSON.stringify(movie)}}}>
        <div className="img-wraper">
                <img src={'https://image.tmdb.org/t/p/w500' + movie.poster_path} alt="PosterPreview IMG"/>
        </div>
        </Link>
    );
};