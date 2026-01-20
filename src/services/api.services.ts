'use server'
import {IGenresResponse} from "@/model/IGenresResponse";
import {IGenre} from "@/model/IGenre";
import {IMovie} from "@/model/IMovie";
import {IMoviesResponse} from "@/model/IMovieResponse";
import axios from "axios";

const axiosInstance = axios.create({
    baseURL: 'https://api.themoviedb.org/3',
    headers: {Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI4YWI4MzA4MTZmMGIxZGFlOWQzNjljZjUxNWZmYWMzZSIsIm5iZiI6MTc1NzYyNTUxNC4zNywic3ViIjoiNjhjMzNjYWFlNDJhYWM5ZjYzYTE0NTU3Iiwic2NvcGVzIjpbImFwaV9yZWFkIl0sInZlcnNpb24iOjF9.Kqx3re8HpqA_T0M73qCjfRS8rF5tC1WJ7lndfXh2HrQ'}
}) //не бачу сенсу додавати токен через інтерсептор так як ключ статичний

export const getMovies = async (params: string): Promise<IMovie[]> => {
    const {data: {results}} = await axiosInstance.get<IMoviesResponse>("/discover/movie?" + params);
    return results;
}
export const getGenres = async (): Promise<IGenre[]> => {
    const {data: {genres}} = await axiosInstance.get<IGenresResponse>("/genre/movie/list");
    return genres;
}
export const searchMovie = async (query: string): Promise<IMovie[]> => {
    const {data} = await axiosInstance.get<IMoviesResponse>("/search/movie?" + query);
    return data.results;
}