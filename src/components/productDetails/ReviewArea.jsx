import React from "react";

const ReviewArea = () => {
  const ratings = [
    { stars: 5, count: 432, percentage: 85 },
    { stars: 4, count: 98, percentage: 60 },
    { stars: 3, count: 45, percentage: 35 },
    { stars: 2, count: 12, percentage: 15 },
    { stars: 1, count: 8, percentage: 10 },
  ];

  const averageRating = 5.0;
  const totalReviews = 595;

  const renderStars = (count) => {
    return Array.from({ length: count }).map((_, i) => (
      <span key={i} className="text-yellow-400 text-lg">
        ★
      </span>
    ));
  };

  return (
    <div className="flex flex-col lg:gap-8 gap-3 lg:p-6 p-3 bg-white">
      {/* Left Section - Rating Summary */}
      <div className="flex lg:gap-12 gap-5 md:flex-row flex-col">
        <div className="flex flex-col items-center gap-3">
          <div className="text-5xl font-bold text-gray-900">
            {averageRating}
          </div>
          <div className="text-gray-600 text-sm">Out of 5</div>
          <div className="flex gap-1">{renderStars(5)}</div>
          <div className="text-gray-600 text-sm mt-2">
            <span className="font-semibold text-gray-900">{totalReviews}</span>
            <span> (345 reviews)</span>
          </div>
        </div>

        {/* Right Section - Rating Bars */}
        <div className="flex-1">
          {ratings.map((rating, index) => (
            <div key={index} className="flex items-center gap-4 mb-4">
              <div className="flex items-center gap-2 w-16">
                <span className="text-gray-700 text-sm font-medium">
                  0{rating.stars}
                </span>
                <span className="text-gray-500 text-sm">Star</span>
              </div>

              <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-orange-400 rounded-full transition-all"
                  style={{ width: `${rating.percentage}%` }}
                ></div>
              </div>

              {/* <span className="text-gray-600 text-sm w-12 text-right">
                {rating.count}
              </span> */}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ReviewArea;
