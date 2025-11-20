
import Rating from "@mui/material/Rating";


interface StarComponentProps {
    rating: number
}

const StarRatingComponent = ({rating}: StarComponentProps) => {
    return (
        <Rating name={"customized-10"} defaultValue={rating/2} precision={0.1} readOnly={true}/>
    );
};

export default StarRatingComponent;