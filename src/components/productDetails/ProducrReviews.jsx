import React from "react";
import ReviewArea from "./ReviewArea";
import ReviewList from "./ReviewList";
import ReviewForm from "./ReviewForm";

const ProducrReviews = () => {
  return (
    <div className="flex flex-col xl:gap-[120px] lg:gap-[60px] gap-10">
      <ReviewArea />
      <ReviewList />
      <ReviewForm/>
    </div>
  );
};

export default ProducrReviews;
