'use server'
import {IGenresResponse} from "@/model/IGenresResponse";
import {IGenre} from "@/model/IGenre";
import {IMovie} from "@/model/IMovie";
import {IMoviesResponse} from "@/model/IMovieResponse";

export const getGenres = async (): Promise<IGenre[]> => {
    const {genres}: IGenresResponse = await fetch('https://api.themoviedb.org/3/genre/movie/list', {
        headers: {
            "Authorization": process.env.NEXT_PUBLIC_AUTH_TOKEN,
        }
    }).then((res) => res.json());
    return genres;
}
export const getAllMovie = async ( params:string ): Promise<IMovie[]> => {
    const {results}: IMoviesResponse = await fetch('https://api.themoviedb.org/3/discover/movie?'+params, {
        headers: {
            "Authorization": process.env.NEXT_PUBLIC_AUTH_TOKEN,
        }
    }).then((res) => res.json());

    return results;
}
export const searchMovie = async (query:string ): Promise<IMovie[]> => {
    const {results}: IMoviesResponse = await fetch('https://api.themoviedb.org/3/search/movie?'+query, {
        headers: {
            "Authorization": process.env.NEXT_PUBLIC_AUTH_TOKEN,
        }
    }).then((res) => res.json());

    return results;
}