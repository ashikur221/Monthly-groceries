import React, { useState } from "react";
import { Star, Upload } from "lucide-react";
import { useForm } from "react-hook-form";

const ReviewForm = () => {
  const [images, setImages] = useState([]);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: "",
      email: "",
      rating: 0,
      title: "",
      review: "",
      images: [],
    },
  });

  const rating = watch("rating");

  // ⭐ Handle rating selection
  const handleStarClick = (value) => {
    setValue("rating", value, { shouldValidate: true });
  };

  // 📁 File upload
  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);

    const mapped = files.map((file) => ({
      file,
      preview: URL.createObjectURL(file),
    }));

    const updatedImages = [...images, ...mapped];
    setImages(updatedImages);
    setValue("images", updatedImages);
  };

  // Drag events
  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();

    const files = Array.from(e.dataTransfer.files);

    const mapped = files.map((file) => ({
      file,
      preview: URL.createObjectURL(file),
    }));

    const updatedImages = [...images, ...mapped];

    setImages(updatedImages);
    setValue("images", updatedImages);
  };

  // ❌ Remove image
  const removeImage = (idx) => {
    const updated = images.filter((_, i) => i !== idx);
    setImages(updated);
    setValue("images", updated);
  };

  // Submit
  const onSubmit = (data) => {
    console.log("🔥 Final Submitted Data:", data);
  };

  return (
    <div className="">
      <div className="">
        <h1 className="md:text-2xl text-xl font-semibold text-gray-900 mb-2">
          Add Your Review
        </h1>
        <p className="text-sm text-gray-600 lg:mb-8 mb-4">
          Your email address will not be published. Required fields are marked
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Name + Email */}
          <div className="grid sm:grid-cols-2 gap-6">
            {/* Name */}
            <div>
              <label className="text-sm font-medium text-gray-900 mb-2 block">
                Your Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                {...register("name", { required: "Name is required" })}
                placeholder="Enter Your Name"
                className="w-full px-4 py-2 bg-gray-100 border border-gray-200 rounded text-sm"
              />
              {errors.name && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.name.message}
                </p>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="text-sm font-medium text-gray-900 mb-2 block">
                Email Address <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /\S+@\S+\.\S+/,
                    message: "Enter a valid email",
                  },
                })}
                placeholder="Enter your Gmail"
                className="w-full px-4 py-2 bg-gray-100 border border-gray-200 rounded text-sm"
              />
              {errors.email && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.email.message}
                </p>
              )}
            </div>
          </div>

          {/* Rating */}
          <div>
            <label className="text-sm font-medium text-gray-900 mb-3 block">
              Your Ratings <span className="text-red-500">*</span>
            </label>

            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => handleStarClick(star)}
                  className="focus:outline-none"
                >
                  <Star
                    size={32}
                    className={`${
                      star <= rating
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-gray-300"
                    } cursor-pointer transition-colors hover:text-yellow-400`}
                  />
                </button>
              ))}
            </div>

            {errors.rating && (
              <p className="text-red-500 text-xs mt-1">
                Rating is required
              </p>
            )}
          </div>

          {/* Review Title */}
          <div>
            <label className="text-sm font-medium text-gray-900 mb-2 block">
              Add Review Title <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              {...register("title", { required: "Review title is required" })}
              placeholder="Write title here"
              className="w-full px-4 py-2 bg-gray-100 border border-gray-200 rounded text-sm"
            />
            {errors.title && (
              <p className="text-red-500 text-xs mt-1">
                {errors.title.message}
              </p>
            )}
          </div>

          {/* Detailed Review */}
          <div>
            <label className="text-sm font-medium text-gray-900 mb-2 block">
              Add Detailed Review <span className="text-red-500">*</span>
            </label>
            <textarea
              rows="6"
              {...register("review", {
                required: "Review description is required",
              })}
              placeholder="Write here"
              className="w-full px-4 py-3 bg-gray-100 border border-gray-200 rounded text-sm resize-none"
            />
            {errors.review && (
              <p className="text-red-500 text-xs mt-1">
                {errors.review.message}
              </p>
            )}
          </div>

          {/* Upload Box */}
          <div>
            <label className="text-sm font-medium text-gray-900 mb-3 block">
              Photo/Video (Optional)
            </label>

            <div
              onDragOver={handleDragOver}
              onDrop={handleDrop}
              className="w-full bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg p-8 flex flex-col items-center justify-center cursor-pointer hover:bg-gray-50 transition"
            >
              <Upload size={32} className="text-gray-400 mb-2" />
              <p className="text-sm text-gray-600 mb-2">Drag a Photo or Video</p>

              <label className="text-sm text-primaryColor underline cursor-pointer">
                Browse
                <input
                  type="file"
                  multiple
                  accept="image/*,video/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>
            </div>

            {/* Previews */}
            {images.length > 0 && (
              <div className="mt-4 grid grid-cols-4 gap-3">
                {images.map((img, idx) => (
                  <div key={idx} className="relative">
                    <img
                      src={img.preview}
                      alt="preview"
                      className="w-full h-24 object-cover rounded"
                    />
                    <button
                      type="button"
                      onClick={() => removeImage(idx)}
                      className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Submit */}
          <div>
            <button
              type="submit"
              className="px-8 py-2 bg-gray-500 hover:bg-gray-600 text-white font-medium rounded"
            >
              Submit
            </button>
          </div>
        </form>

        
      </div>
    </div>
  );
};

export default ReviewForm;
