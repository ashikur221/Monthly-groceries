import React, { useState } from 'react';
import { Trash2, Plus, Minus } from 'lucide-react';
import { Link } from 'react-router-dom';

const CartProducts = () => {
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: 'Apples',
      type: 'Fresh Fruit',
      color: 'Red',
      price: 34.0,
      quantity: 1,
      subtotal: 34.0,
        image:
        "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=150&h=150&fit=crop",
    },
    {
      id: 2,
      name: 'Bananas',
      type: 'Fresh Fruit',
      color: 'Yellow',
      price: 34.0,
      quantity: 1,
      subtotal: 34.0,
       image:
        "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=150&h=150&fit=crop",
    },
    {
      id: 3,
      name: 'Grapes',
      type: 'Organic Fruits',
      color: 'Purple',
      price: 34.0,
      quantity: 1,
      subtotal: 34.0,
      image:
        "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=150&h=150&fit=crop",
    },
    {
      id: 4,
      name: 'Bread',
      type: 'Bakery',
      color: 'Brown',
      price: 34.0,
      quantity: 1,
      subtotal: 34.0,
       image:
        "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=150&h=150&fit=crop",
    },
  ]);

  const [couponCode, setCouponCode] = useState('');

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) return;
    setCartItems(
      cartItems.map((item) =>
        item.id === id
          ? { ...item, quantity: newQuantity, subtotal: item.price * newQuantity }
          : item
      )
    );
  };

  const removeItem = (id) => {
    setCartItems(cartItems.filter((item) => item.id !== id));
  };

  const subtotal = cartItems.reduce((sum, item) => sum + item.subtotal, 0);
  const shipping = 24.0;
  const total = subtotal + shipping;

  return (
    <div className="w-full px-4 sm:px-6 md:px-8 lg:px-10 xl:px-16 2xl:px-20 3xl:px-24">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Left Side - Cart Items */}
        <div className="lg:col-span-2">
          {/* Header */}
          <div className="mb-6">
            <h1 className="text-2xl font-semibold text-gray-900">Shopping Cart</h1>
            <p className="text-gray-600 text-sm">
              ({cartItems.length.toString().padStart(2, '0')} items)
            </p>
          </div>

          {/* Table Header */}
          <div className="bg-gray-200 rounded-lg overflow-hidden mb-4">
            <div className="grid grid-cols-5 gap-4 p-4 text-sm font-semibold text-gray-800">
              <div className="col-span-2">Product Details</div>
              <div>Price</div>
              <div>Quantity</div>
              <div>Subtotal</div>
            </div>
          </div>

          {/* Cart Items */}
          <div className="space-y-4">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-lg p-4 shadow-sm"
              >
                <div className="grid grid-cols-5 gap-4 items-center">
                  {/* Product Details */}
                  <div className="col-span-2 flex gap-4">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-20 rounded-lg object-cover"
                    />
                    <div>
                      <h3 className="font-semibold text-gray-900 text-sm">{item.name}</h3>
                      <p className="text-xs text-gray-600 mt-1">Type: {item.type}</p>
                      <div className="flex gap-2 mt-2">
                        <div className="flex gap-1">
                          <span className="w-3 h-3 rounded-full bg-red-500"></span>
                          <span className="w-3 h-3 rounded-full bg-green-500"></span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Price */}
                  <div>
                    <span className="text-sm font-semibold text-gray-900">
                      ${item.price.toFixed(2)}
                    </span>
                  </div>

                  {/* Quantity */}
                  <div>
                    <div
                      className="inline-flex items-center gap-2 px-3 py-1 rounded-lg text-white"
                      style={{ backgroundColor: '#A342BE' }}
                    >
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="hover:opacity-90 p-1 rounded"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="text-sm font-semibold w-6 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="hover:opacity-90 p-1 rounded"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>

                  {/* Subtotal & Delete */}
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-gray-900">
                      ${item.subtotal.toFixed(2)}
                    </span>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side - Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-[#FDF5FF] rounded-lg border-primaryColor p-6 shadow-sm sticky top-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">Order Summary</h2>

            {/* Apply Coupon */}
            <div className="mb-6">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  placeholder="Apply Coupons"
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-[var(--primaryColor)]"
                />
                <button
                  className="px-4 py-2 bg-primaryColor hover:opacity-90 text-white rounded-lg font-semibold text-sm transition"
                >
                  Apply
                </button>
              </div>
            </div>

            {/* Summary Details */}
            <div className="space-y-3 mb-6 border-b border-gray-200 pb-6">
              <div className="flex justify-between text-sm">
                <span className="text-gray-700">Sub Total:</span>
                <span className="font-semibold text-gray-900">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-700">Shipping</span>
                <span className="font-semibold text-gray-900">${shipping.toFixed(2)}</span>
              </div>
            </div>

            {/* Total */}
            <div className="flex justify-between items-center mb-6">
              <span className="text-gray-700 font-semibold">Total</span>
              <span className="text-2xl font-bold text-primaryColor">
                ${total.toFixed(2)}
              </span>
            </div>

            {/* Checkout Button */}
            <Link
            to={`/checkout`}
              className="w-full py-3 px-4 text-center flex justify-center items-center  bg-primaryColor hover:opacity-90 text-white font-semibold rounded-lg transition"
            >
              Proceed Checkout
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartProducts;
