import { JSX } from "react";

interface RatingProps {
    ratingValue: number;
}

function Rating({ ratingValue }: RatingProps): JSX.Element {
    return <span className="product_rating">Average Rating: {ratingValue}</span>;
}

export default Rating;