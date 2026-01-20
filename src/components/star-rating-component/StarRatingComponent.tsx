import Rating from '@mui/material/Rating';

type StarComponentProps = {
    rating: number;
};

const StarRatingComponent = ({ rating }: StarComponentProps) => {
    return (
        <Rating
            name="customized-10"
            value={rating / 2}     // use value instead of defaultValue
            precision={0.1}
            readOnly
        />
    );
};

export default StarRatingComponent;
