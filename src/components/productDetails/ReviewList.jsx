import React from 'react'
import { Star, ChevronDown } from 'lucide-react'

const ReviewList = () => {
  const reviews = [
    {
      id: 1,
      userName: "User Name",
      verified: true,
      timeAgo: "1 Month Ago",
      title: "Always Fresh and Delicious Red Apples",
      description: "Lorem ipsum dolor sit amet consectetur. Vulputate ultricorr odio aliquam nunc sem. Duis mattis pcu aucitor augur graunda quam vel facilisi. Tincidunt tortor mauris sem risus rutrum adipiscing imperdiet. Phasellus amet ut amet lobortum arcu. Viverra eu fermentum cursus nisl euismod risus neque porttitor sed consectetur elementum. Viverra imperdiet duis vehicula unc. Metus lectus ultricies ipsum elit consectetur ac est mi. Orci ipsum amet eget. Mi lorem consectetur ante aliquam adipiscing viverra nisl enim.",
      rating: 5.0,
      reviewCount: 542,
      images: [
        "https://images.unsplash.com/photo-1560806674-104fa65919f2?w=150&h=150&fit=crop",
        "https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=150&h=150&fit=crop",
        "https://images.unsplash.com/photo-1535920527894-b400b62fe5b0?w=150&h=150&fit=crop"
      ]
    },
    {
      id: 2,
      userName: "User Name",
      verified: true,
      timeAgo: "1 Month Ago",
      title: "Always Fresh and Delicious Red Apples",
      description: "Lorem ipsum dolor sit amet consectetur. Vulputate ultricorr odio aliquam nunc sem. Duis mattis pcu aucitor augur graunda quam vel facilisi. Tincidunt tortor mauris sem risus rutrum adipiscing imperdiet. Phasellus amet ut amet lobortum arcu. Viverra eu fermentum cursus nisl euismod risus neque porttitor sed consectetur elementum. Viverra imperdiet duis vehicula unc. Metus lectus ultricies ipsum elit consectetur ac est mi. Orci ipsum amet eget. Mi lorem consectetur ante aliquam adipiscing viverra nisl enim.",
      rating: 5.0,
      reviewCount: 542,
      images: [
        "https://images.unsplash.com/photo-1560806674-104fa65919f2?w=150&h=150&fit=crop",
        "https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=150&h=150&fit=crop"
      ]
    },
    {
      id: 3,
      userName: "User Name",
      verified: true,
      timeAgo: "1 Month Ago",
      title: "Always Fresh and Delicious Red Apples",
      description: "Lorem ipsum dolor sit amet consectetur. Vulputate ultricorr odio aliquam nunc sem. Duis mattis pcu aucitor augur graunda quam vel facilisi. Tincidunt tortor mauris sem risus rutrum adipiscing imperdiet. Phasellus amet ut amet lobortum arcu. Viverra eu fermentum cursus nisl euismod risus neque porttitor sed consectetur elementum. Viverra imperdiet duis vehicula unc. Metus lectus ultricies ipsum elit consectetur ac est mi. Orci ipsum amet eget. Mi lorem consectetur ante aliquam adipiscing viverra nisl enim.",
      rating: 5.0,
      reviewCount: 542,
      images: [
        "https://images.unsplash.com/photo-1560806674-104fa65919f2?w=150&h=150&fit=crop"
      ]
    }
  ]

  const renderStars = (rating) => {
    return (
      <div className="flex gap-1">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            size={16}
            className="fill-yellow-400 text-yellow-400"
          />
        ))}
      </div>
    )
  }

  return (
    <div className="w-full ">
      <div className="">
        {/* Header */}
        <div className="flex md:justify-between md:flex-row flex-col gap-4 md:items-center items-start lg:mb-8 mb-4">
          <div>
            <h1 className="lg:text-2xl text-lg font-semibold mb-2">Review List</h1>
            <p className="text-sm text-gray-600">Showing 1/12 Of 1122 Result</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-700">Sort By:</span>
            <button className="flex items-center gap-1 text-sm text-gray-700 hover:text-gray-900">
              Default Shorting
              <ChevronDown size={16} />
            </button>
          </div>
        </div>

        {/* Reviews Container */}
        <div className="md:space-y-6 space-y-3">
          {reviews.map((review) => (
            <div key={review.id} className="bg-white rounded-lg lg:p-6 p-4 shadow-sm">
              {/* User Info */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gray-300 rounded-full flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-gray-900">{review.userName}</h3>
                    <p className="text-xs text-gray-600">Verified</p>
                  </div>
                </div>
                <span className="text-sm text-gray-600">{review.timeAgo}</span>
              </div>

              {/* Review Title */}
              <h2 className="text-base font-semibold text-gray-900 mb-3">{review.title}</h2>

              {/* Review Description */}
              <p className="text-sm text-gray-700 mb-4 leading-relaxed">{review.description}</p>

              {/* Rating */}
              <div className="flex items-center gap-2 mb-4">
                <div className="flex gap-1">
                  {renderStars(review.rating)}
                </div>
                <span className="text-sm text-gray-600">{review.rating.toFixed(1)} ({review.reviewCount} reviews)</span>
              </div>

              {/* Images */}
              <div className="flex gap-3">
                {review.images.map((image, idx) => (
                  <img
                    key={idx}
                    src={image}
                    alt={`Review ${idx + 1}`}
                    className="w-24 h-24 rounded object-cover"
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ReviewList