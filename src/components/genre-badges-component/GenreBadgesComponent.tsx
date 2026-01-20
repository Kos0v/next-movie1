import {GenreBadgeComponent} from "@/components/genre-badge-component/GenreBadgeComponent";
import {getGenres} from "@/services/api.services";


export const GenreBadgesComponent = async () => {
    const genres = await getGenres()
    return (
        <div className="genres-box">
            {
                genres.map(genre => <GenreBadgeComponent genre={genre} key={genre.id} isClickAble={true}/>)
            }
        </div>
    );
};