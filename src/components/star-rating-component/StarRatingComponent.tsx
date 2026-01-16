"use client"

import dynamic from "next/dynamic";

const Rating = dynamic(() => import("@mui/material/Rating"),{ssr: false});
interface StarComponentProps {
    rating: number
}

const StarRatingComponent = ({rating}: StarComponentProps) => {
    return (
        <Rating name={"customized-10"} defaultValue={rating / 2} precision={0.1} readOnly={true}/>
    );
};

export default StarRatingComponent;
