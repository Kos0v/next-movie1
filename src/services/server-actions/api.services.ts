'use server'
import {IGenresResponse} from "@/model/IGenresResponse";
import {IGenre} from "@/model/IGenre";

export const getGenres = async (): Promise<IGenre[]> => {
    const {genres}: IGenresResponse = await fetch('https://api.themoviedb.org/3/genre/movie/list', {
        headers: {
            "Authorization": process.env.NEXT_PUBLIC_AUTH_TOKEN || "no token",
        }
    }).then((res) => res.json());
    return genres;
}