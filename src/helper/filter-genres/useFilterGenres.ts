import {getGenres} from "@/services/server-actions/api.services";
import {IGenre} from "@/model/IGenre";
export const filterGenres = async (genres:number[]):Promise<IGenre[]> => {
    const  allGenres = await getGenres();
    return  allGenres.filter(value => genres.includes(value.id))
};
