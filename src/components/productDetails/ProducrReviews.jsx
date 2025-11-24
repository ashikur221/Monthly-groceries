import React from "react";
import ReviewArea from "./ReviewArea";
import ReviewList from "./ReviewList";
import ReviewForm from "./ReviewForm";

const ProducrReviews = () => {
  return (
    <div className="flex flex-col gap-[120px]">
      <ReviewArea />
      <ReviewList />
      <ReviewForm/>
    </div>
  );
};

export default ProducrReviews;
