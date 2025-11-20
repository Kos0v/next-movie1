import {SearchParams} from "next/dist/server/request/search-params";
import {IMovie} from "@/model/IMovie";
import {MovieInfoComponent} from "@/components/movie-info-component/MovieInfoComponent";
import {FC} from "react";
import "./page.css"
type Props = {
    searchParams: Promise<SearchParams>
}

const MovieInfoPage:FC<Props>  = async ({searchParams}) => {
    const {data} = await searchParams

    let movie = null
    if (typeof data === "string") {
        movie = JSON.parse(data) as IMovie
    }
    return (
        <>{
              movie&&<MovieInfoComponent movie={movie}/>
        }
    </>);
};

export default MovieInfoPage