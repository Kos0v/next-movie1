'use server'
import {IMovie} from "@/model/IMovie";
import {IMoviesResponse} from "@/model/IMovieResponse";




export const getAllMovie = async (  ): Promise<IMovie[]> => {
    const {results}: IMoviesResponse = await fetch('https://api.themoviedb.org/3/discover/movie', {
        headers: {
            "Authorization": process.env.NEXT_PUBLIC_AUTH_TOKEN || "no token",
        }
    }).then((res) => res.json());

    return results;
}