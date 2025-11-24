import React, { useState } from "react";
import ProductDescription from "./ProductDescription";
import AdditionalInfo from "./AdditionalInfo";
import ProducrReviews from "./ProducrReviews";

const ProductTabSection = () => {
  const [activeTab, setActiveTab] = useState("description");

  const tabs = [
    { id: "description", label: "Description" },
    { id: "additional", label: "Additional Information" },
    { id: "reviews", label: "Reviews" },
  ];

  return (
    <div className="w-full  p-6 bg-white">
      {/* Tab Navigation */}
      <div className="flex justify-center items-center border-b border-gray-200">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-6 py-3 text-[24px] font-semibold transition-colors ${
              activeTab === tab.id
                ? "text-purple-600 border-b-2 border-purple-600"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="mt-6">
        {activeTab === "description" && <ProductDescription />}

        {activeTab === "additional" && <AdditionalInfo />}

        {activeTab === "reviews" && <ProducrReviews />}
      </div>
    </div>
  );
};

export default ProductTabSection;
