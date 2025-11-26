import React, { useState } from "react";
import image1 from "@/assets/images/image1.png";
import image2 from "@/assets/images/image2.png";
import image3 from "@/assets/images/image3.png";

const LeftImageSlide = () => {
  const images = [image1, image2, image3, image1];

  const [mainImage, setMainImage] = useState(images[0] || "");
  return (
    <div className="flex flex-col items-center lg:space-y-4 space-y-2.5">
      {/* Main Image */}
      <div className="w-full  relative ">
        <img
          alt="Main Product Image"
          src={mainImage}
          className="object-cover w-full xmd:h-auto h-[300px] rounded-lg"
        />
      </div>

      {/* Thumbnails */}
      <div className="grid grid-cols-4  gap-4">
        {images.map((img, idx) => (
          <div
            key={idx}
            className="relative md:h-24 h-14 cursor-pointer rounded-lg overflow-hidden border border-gray-200 flex items-center justify-center"
            onClick={() => setMainImage(img)}
          >
            <img
              src={img}
              alt={`Thumbnail ${idx + 1}`}
              className="object-cover w-full h-auto rounded-lg"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default LeftImageSlide;
