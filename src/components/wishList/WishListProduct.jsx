import React, { useState } from "react";
import { Heart, Trash2, ShoppingCart } from "lucide-react";

const WishListProduct = () => {
  const [wishlistItems, setWishlistItems] = useState([
    {
      id: 1,
      name: "Organic Brown Eggs",
      type: "Dairy & Protein",
      quantity: "1kg",
      weight: "600gm",
      price: 5.88,
      inWishlist: true,
      image:
        "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=150&h=150&fit=crop",
    },
    {
      id: 2,
      name: "Fresh Cow Milk",
      type: "Dairy",
      quantity: "1L",
      weight: "",
      price: 5.88,
      inWishlist: true,
      image:
        "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=150&h=150&fit=crop",
    },
    {
      id: 3,
      name: "Chocolate Cookies",
      type: "Snacks & Biscuits",
      quantity: "1kg",
      weight: "500gm",
      price: 5.88,
      inWishlist: true,
      image:
        "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=150&h=150&fit=crop",
    },
    {
      id: 4,
      name: "Green Bell Pepper",
      type: "Vegetable",
      quantity: "500g",
      weight: "500gm",
      price: 5.88,
      inWishlist: true,
      image:
        "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=150&h=150&fit=crop",
    },
  ]);

  const removeFromWishlist = (id) => {
    setWishlistItems(wishlistItems.filter((item) => item.id !== id));
  };

  const addToCart = (id) => {
    console.log("Added to cart:", id);
  };

  return (
    <div className="w-full mb-10">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <h1 className="text-2xl font-semibold text-gray-900 mb-6">Wishlist</h1>

        {/* Responsive Table Wrapper */}
        <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white">
          <table className="w-full min-w-[700px]">
            <thead className="bg-gray-200">
              <tr className="text-sm font-semibold text-gray-700 text-left">
                <th className="p-4 w-[40%]">Product</th>
                <th className="p-4 w-[15%]">Price</th>
                <th className="p-4 w-[15%]">Stock Status</th>
                <th className="p-4 w-[30%]">Action</th>
              </tr>
            </thead>

            <tbody>
              {wishlistItems.map((item) => (
                <tr
                  key={item.id}
                  className="border-t border-gray-200 hover:bg-gray-50 transition"
                >
                  {/* Product */}
                  <td className="p-4">
                    <div className="flex items-center gap-4">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 rounded-lg object-cover"
                      />
                      <div>
                        <h3 className="font-medium text-gray-900 ">
                          {item.name}
                        </h3>
                        <p className="text-sm py-1.5 text-gray-600">{item.type}</p>
                        <div className="flex gap-3 text-sm text-gray-600 mt-1">
                          {item.quantity && <span>{item.quantity}</span>}
                          {item.weight && <span>{item.weight}</span>}
                        </div>
                      </div>
                    </div>
                  </td>

                  {/* Price */}
                  <td className="p-4">
                    <span className="text-lg font-semibold text-gray-900">
                      ${item.price.toFixed(2)}
                    </span>
                  </td>

                  {/* Stock */}
                  <td className="p-4">
                    <span className="inline-block px-4 py-1 border border-primaryColor text-primaryColor rounded-full text-xs font-semibold bg-[#FDF5FF]">
                      In Stock
                    </span>
                  </td>

                  {/* Actions */}
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => addToCart(item.id)}
                        className="px-4 py-2 bg-primaryColor text-white rounded-lg font-semibold text-sm flex items-center gap-2"
                      >
                        <ShoppingCart size={16} />
                        <span className="hidden sm:inline">Add To Basket</span>
                      </button>

                      <button
                        onClick={() => removeFromWishlist(item.id)}
                        className="p-2 border-2 border-gray-300 rounded-lg text-gray-600 hover:bg-gray-100"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Empty State */}
        {wishlistItems.length === 0 && (
          <div className="bg-white rounded-lg p-12 text-center mt-6">
            <Heart size={48} className="mx-auto text-gray-400 mb-4" />
            <p className="text-gray-600 text-lg">Your wishlist is empty</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default WishListProduct;
