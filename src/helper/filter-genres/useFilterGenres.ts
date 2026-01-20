import {IGenre} from "@/model/IGenre";
import {getGenres} from "@/services/api.services";

export const filterGenres = async (genres: number[]): Promise<IGenre[]> => {
    const allGenres = await getGenres();
    return allGenres.filter(value => genres.includes(value.id))
};
